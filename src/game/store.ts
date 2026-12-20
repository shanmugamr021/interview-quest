// Progress store: lives only in this browser (localStorage). No server, no database.
import { useSyncExternalStore } from 'react'
import { ALL_QUESTIONS, QUIZ_QUESTIONS as QUESTIONS, QUESTION_BY_ID, TRACKS, type Question } from '../content/questions'
import { emitGame } from './events'
import { activeProfileId, progressKey } from './profiles'
import { afterReview, firstReview, newer, type ReviewState } from '../lib/srs'
import { ID_ALIASES } from '../content/idAliases'

export interface QuestionProgress {
  attempts: number
  correct: number
  lastResult: 'correct' | 'wrong'
  lastAt: string // date only (YYYY-MM-DD) to keep the record small
}

export interface SessionLog {
  at: string // date only
  mode: string
  track: string
  score: number
  total: number
  xp: number
}

export interface Progress {
  schemaVersion: 1
  xp: number
  questions: Record<string, QuestionProgress>
  bookmarks: string[]
  known: string[] // flashcards marked "I know this"
  badges: Record<string, string> // badgeId -> earned date
  streak: { count: number; best: number; lastDay: string | null }
  sessions: SessionLog[]
  bossWins: string[] // track ids
  dailyDone: string | null
  questsClaimed: string[] // `${date}:${questId}`
  review: Record<string, ReviewState> // spaced-repetition schedule per item
  resetAt: Record<string, string> // track id -> when that section was last reset (ISO time)
}

const empty = (): Progress => ({
  schemaVersion: 1,
  xp: 0,
  questions: {},
  bookmarks: [],
  known: [],
  badges: {},
  streak: { count: 0, best: 0, lastDay: null },
  sessions: [],
  bossWins: [],
  dailyDone: null,
  questsClaimed: [],
  review: {},
  resetAt: {},
})

const keyOf = () => progressKey(activeProfileId())

/** Moves progress saved on merged (removed) question ids onto the id that stayed. Safe to run more than once. */
export function migrateIds(p: Progress): Progress {
  const to = (id: string) => ID_ALIASES[id] ?? id
  const moved = (ids: string[] | undefined) => (ids ?? []).some(id => id in ID_ALIASES)
  if (!moved(Object.keys(p.questions ?? {})) && !moved(Object.keys(p.review ?? {})) && !moved(p.bookmarks) && !moved(p.known)) return p
  const questions: Record<string, QuestionProgress> = {}
  for (const [id, qp] of Object.entries(p.questions ?? {})) {
    const k = to(id), had = questions[k]
    questions[k] = !had ? qp : {
      attempts: had.attempts + qp.attempts,
      correct: had.correct + qp.correct,
      lastResult: had.lastAt >= qp.lastAt ? had.lastResult : qp.lastResult,
      lastAt: had.lastAt >= qp.lastAt ? had.lastAt : qp.lastAt,
    }
  }
  const review: Record<string, ReviewState> = {}
  for (const [id, r] of Object.entries(p.review ?? {})) { const k = to(id); review[k] = review[k] ? newer(review[k], r) : r }
  return {
    ...p,
    questions,
    review,
    bookmarks: [...new Set((p.bookmarks ?? []).map(to))],
    known: [...new Set((p.known ?? []).map(to))],
  }
}

function load(): Progress {
  try {
    const raw = localStorage.getItem(keyOf())
    if (!raw) return empty()
    return migrateIds({ ...empty(), ...(JSON.parse(raw) as Progress) })
  } catch {
    return empty()
  }
}

let state: Progress = load()
let loadedFor = activeProfileId()
const listeners = new Set<() => void>()

/** Call after the active profile changes: loads that user's record. */
export function reloadForProfile() {
  if (loadedFor === activeProfileId()) return
  loadedFor = activeProfileId()
  state = load()
  listeners.forEach(l => l())
}

function save(next: Progress) {
  announce(state, next)
  state = next
  try {
    localStorage.setItem(keyOf(), JSON.stringify(trim(next)))
  } catch {
    /* storage unavailable: progress stays in memory for this session */
  }
  listeners.forEach(l => l())
}

/** Dates only (no timestamps). History is capped far above normal use so nothing is lost in practice. */
const MAX_SESSIONS = 5000

function trim(p: Progress): Progress {
  return { ...p, sessions: p.sessions.slice(0, MAX_SESSIONS) }
}

/** Tell the UI about level-ups and new badges caused by this change. */
function announce(prev: Progress, next: Progress) {
  if (prev === next) return
  const before = levelInfo(prev.xp).level
  const after = levelInfo(next.xp)
  if (next.xp > prev.xp) emitGame('xp', { amount: next.xp - prev.xp })
  if (after.level > before) emitGame('levelup', { level: after.level, title: after.title })
  for (const id of Object.keys(next.badges)) {
    if (!prev.badges[id]) {
      const b = BADGES.find(x => x.id === id)
      if (b) emitGame('badge', { id, name: b.name, icon: b.icon })
    }
  }
}

export function useProgress(): Progress {
  return useSyncExternalStore(
    cb => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    () => state,
  )
}

export const today = () => new Date().toISOString().slice(0, 10)

// ---------- Levels ----------
export const LEVEL_TITLES = ['Junior Dev', 'Developer', 'Senior Dev', 'Tech Lead', 'Architect', 'Principal', 'Distinguished']

export function xpForLevel(level: number) {
  // total XP needed to reach `level` (level 1 = 0)
  return Math.round(100 * Math.pow(level - 1, 1.5))
}

export function levelInfo(xp: number) {
  let level = 1
  while (xpForLevel(level + 1) <= xp) level++
  const floor = xpForLevel(level)
  const ceil = xpForLevel(level + 1)
  const title = LEVEL_TITLES[Math.min(Math.floor((level - 1) / 5), LEVEL_TITLES.length - 1)]
  return { level, title, into: xp - floor, span: ceil - floor, pct: ((xp - floor) / (ceil - floor)) * 100 }
}

// ---------- XP rules ----------
export const XP = {
  correct: { advanced: 25, expert: 40 },
  firstTryBonus: 10,
  wrong: 3,
  flashKnown: 5,
  review: 2,
  bossWin: 400,
  daily: 50,
  sprintPerfect: 100,
}

function streakMultiplier(count: number) {
  return 1 + Math.min(Math.floor(count / 7) * 0.1, 0.5)
}

function touchStreak(p: Progress): Progress['streak'] {
  const t = today()
  const s = p.streak
  if (s.lastDay === t) return s
  const y = new Date(Date.now() - 86400000).toISOString().slice(0, 10)
  const count = s.lastDay === y ? s.count + 1 : 1
  return { count, best: Math.max(s.best, count), lastDay: t }
}

/** Record an answer. `combo` = correct answers in a row before this one (adds up to +10 XP). Returns XP gained. */
export function recordAnswer(q: Question, chosen: number, combo = 0): number {
  const isCorrect = chosen === q.answer
  const prev = state.questions[q.id]
  const now = today()
  const streak = touchStreak(state)
  let gained = isCorrect ? XP.correct[q.level] : XP.wrong
  if (isCorrect && !prev) gained += XP.firstTryBonus
  if (isCorrect) gained += Math.min(combo, 5) * 2
  gained = Math.round(gained * streakMultiplier(streak.count))

  const qp: QuestionProgress = {
    attempts: (prev?.attempts ?? 0) + 1,
    correct: (prev?.correct ?? 0) + (isCorrect ? 1 : 0),
    lastResult: isCorrect ? 'correct' : 'wrong',
    lastAt: now,
  }
  const review = isCorrect && !state.review[q.id] ? { ...state.review, [q.id]: firstReview(now) } : state.review
  const next = { ...state, xp: state.xp + gained, streak, review, questions: { ...state.questions, [q.id]: qp } }
  save(withBadges(next))
  return gained
}

export function addXp(amount: number, patch: Partial<Progress> = {}) {
  save(withBadges({ ...state, ...patch, xp: state.xp + amount, streak: touchStreak(state) }))
}

export function logSession(log: Omit<SessionLog, 'at'>) {
  save({ ...state, sessions: [{ ...log, at: today() }, ...state.sessions].slice(0, MAX_SESSIONS) })
}

export function toggleBookmark(id: string) {
  const has = state.bookmarks.includes(id)
  save({ ...state, bookmarks: has ? state.bookmarks.filter(b => b !== id) : [...state.bookmarks, id] })
}

export function markKnown(id: string, known: boolean) {
  const has = state.known.includes(id)
  if (known === has) return
  const nextKnown = known ? [...state.known, id] : state.known.filter(k => k !== id)
  const review = known && !state.review[id] ? { ...state.review, [id]: firstReview(today()) } : state.review
  save(withBadges({ ...state, known: nextKnown, review, xp: state.xp + (known ? XP.flashKnown : 0), streak: touchStreak(state) }))
}

/** Record a spaced-repetition answer for an item that was already read. */
export function recordReview(id: string, remembered: boolean) {
  const cur = state.review[id] ?? { box: 0, due: today(), last: '' }
  save(withBadges({ ...state, review: { ...state.review, [id]: afterReview(cur, remembered, today()) }, xp: state.xp + (remembered ? XP.review : 0), streak: touchStreak(state) }))
}

/** Start one section (track) again: clears its scores, known cards, review schedule and boss win. XP and other sections stay. */
export function resetSection(trackId: string) {
  const ids = new Set(ALL_QUESTIONS.filter(q => q.track === trackId).map(q => q.id))
  const without = <T,>(o: Record<string, T>) => Object.fromEntries(Object.entries(o).filter(([id]) => !ids.has(id)))
  save({
    ...state,
    questions: without(state.questions),
    review: without(state.review),
    known: state.known.filter(id => !ids.has(id)),
    bookmarks: state.bookmarks,
    bossWins: state.bossWins.filter(t => t !== trackId),
    resetAt: { ...state.resetAt, [trackId]: new Date().toISOString() },
  })
}

export function winBoss(trackId: string) {
  if (state.bossWins.includes(trackId)) return addXp(XP.bossWin / 4)
  addXp(XP.bossWin, { bossWins: [...state.bossWins, trackId] })
}

export function claimQuest(id: string, reward: number) {
  const key = `${today()}:${id}`
  if (state.questsClaimed.includes(key)) return
  save(withBadges({ ...state, xp: state.xp + reward, questsClaimed: [...state.questsClaimed, key].slice(-60) }))
}

// ---------- Completion ----------
// A quiz question is complete once answered correctly. A study card is complete once marked "I know this".
export const isComplete = (p: Progress, id: string) => (p.questions[id]?.correct ?? 0) > 0 || p.known.includes(id)

export function trackCompletion(p: Progress, trackId: string) {
  const qs = ALL_QUESTIONS.filter(q => q.track === trackId)
  const done = qs.filter(q => isComplete(p, q.id)).length
  const seen = qs.filter(q => p.questions[q.id] || p.known.includes(q.id)).length
  return { done, seen, total: qs.length, pct: qs.length ? (done / qs.length) * 100 : 0 }
}

export function overallCompletion(p: Progress) {
  const done = ALL_QUESTIONS.filter(q => isComplete(p, q.id)).length
  return { done, total: ALL_QUESTIONS.length, pct: (done / ALL_QUESTIONS.length) * 100 }
}

export function weakQuestions(p: Progress) {
  return QUESTIONS.filter(q => p.questions[q.id]?.lastResult === 'wrong')
}

// ---------- Badges ----------
export interface Badge {
  id: string
  name: string
  icon: string
  desc: string
  test: (p: Progress) => boolean
}

const trackDonePct = (p: Progress, t: string) => trackCompletion(p, t).pct

export const BADGES: Badge[] = [
  { id: 'first-blood', name: 'First Blood', icon: '🩸', desc: 'Answer your first question correctly', test: p => Object.values(p.questions).some(q => q.correct > 0) },
  { id: 'ten', name: 'Warming Up', icon: '🔥', desc: 'Complete 10 items', test: p => overallCompletion(p).done >= 10 },
  { id: 'fifty', name: 'Half Century', icon: '🏏', desc: 'Complete 50 items', test: p => overallCompletion(p).done >= 50 },
  { id: 'hundred', name: 'Centurion', icon: '💯', desc: 'Complete 100 items', test: p => overallCompletion(p).done >= 100 },
  { id: 'all', name: 'Interview Ready', icon: '🏆', desc: 'Complete every question and card', test: p => overallCompletion(p).done >= ALL_QUESTIONS.length },
  { id: 'async-master', name: 'Async Master', icon: '⚡', desc: '80% of the .NET track', test: p => trackDonePct(p, 'dotnet') >= 80 },
  { id: 'hooks-hero', name: 'Hooks Hero', icon: '🪝', desc: '80% of the React track', test: p => trackDonePct(p, 'react') >= 80 },
  { id: 'cloud-native', name: 'Cloud Native', icon: '☁️', desc: '80% of the Azure track', test: p => trackDonePct(p, 'azure') >= 80 },
  { id: 'rxjs-ronin', name: 'RxJS Ronin', icon: '🗡️', desc: '80% of the Angular track', test: p => trackDonePct(p, 'angular') >= 80 },
  { id: 'query-tuner', name: 'Query Tuner', icon: '🔍', desc: '80% of the SQL track', test: p => trackDonePct(p, 'sql') >= 80 },
  { id: 'architect', name: 'Architect', icon: '🏗️', desc: '80% of System Design', test: p => trackDonePct(p, 'system-design') >= 80 },
  { id: 'full-stack', name: 'Full Stack', icon: '🧩', desc: '50% in .NET, React and Azure', test: p => ['dotnet', 'react', 'azure'].every(t => trackDonePct(p, t) >= 50) },
  { id: 'boss-slayer', name: 'Boss Slayer', icon: '🐉', desc: 'Win any boss round', test: p => p.bossWins.length > 0 },
  { id: 'boss-legend', name: 'Boss Legend', icon: '👑', desc: 'Win every boss round', test: p => TRACKS.filter(t => QUESTIONS.some(q => q.track === t.id)).every(t => p.bossWins.includes(t.id)) },
  { id: 'streak-7', name: 'Iron Streak', icon: '📅', desc: '7-day streak', test: p => p.streak.best >= 7 },
  { id: 'streak-30', name: 'Unbreakable', icon: '💎', desc: '30-day streak', test: p => p.streak.best >= 30 },
  { id: 'perfectionist', name: 'Perfectionist', icon: '🎯', desc: '10/10 in a Sprint', test: p => p.sessions.some(s => s.mode === 'sprint' && s.score === s.total && s.total >= 10) },
  { id: 'flash-50', name: 'Flash Memory', icon: '🃏', desc: 'Mark 50 flashcards as known', test: p => p.known.length >= 50 },
]

function withBadges(p: Progress): Progress {
  const earned = { ...p.badges }
  let changed = false
  for (const b of BADGES) {
    if (!earned[b.id] && b.test(p)) {
      earned[b.id] = today()
      changed = true
    }
  }
  return changed ? { ...p, badges: earned } : p
}

// ---------- Backup ----------
export async function exportProgress() {
  if (import.meta.env.VITE_TARGET === 'claude') {
    const { capability } = await import('../claude/runtime')
    const dl = await capability<{ save: (f: { filename: string; data: string }) => Promise<unknown> }>('downloads')
    if (!dl) throw new Error('Saving a file is not available here. Use Copy instead.')
    await dl.save({ filename: `interview-quest-progress-${today()}.json`, data: JSON.stringify(state, null, 2) })
    return
  }
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = `interview-quest-progress-${today()}.json`
  a.click()
  URL.revokeObjectURL(a.href)
}

export async function importProgress(file: File) {
  mergeProgress(await file.text())
}

export const progressSnapshot = (): string => JSON.stringify(trim(state))

/** Subscribe to every progress change (used by file sync). Returns an unsubscribe function. */
export function onProgressChange(fn: () => void) {
  listeners.add(fn)
  return () => { listeners.delete(fn) }
}

/** Union of two session lists without duplicates, newest first. */
function mergeSessions(a: SessionLog[], b: SessionLog[]): SessionLog[] {
  const seen = new Set<string>()
  return [...a, ...b]
    .filter(s => { const k = `${s.at}|${s.mode}|${s.track}|${s.score}|${s.total}|${s.xp}`; return seen.has(k) ? false : (seen.add(k), true) })
    .sort((x, y) => y.at.localeCompare(x.at))
    .slice(0, MAX_SESSIONS)
}

/** Merge a progress JSON (from a backup or a synced file) into the current user's record. */
export function mergeProgress(text: string) {
  const parsed = JSON.parse(text) as Progress
  if (parsed.schemaVersion !== 1) throw new Error('Unknown progress file version')
  const incoming = migrateIds(parsed)
  state = migrateIds(state)
  // A section reset on either device wins over older data from the other one.
  const resetAt: Record<string, string> = { ...incoming.resetAt }
  for (const [t, at] of Object.entries(state.resetAt ?? {})) if (!resetAt[t] || at > resetAt[t]) resetAt[t] = at
  const staleFor = (side: Record<string, string> | undefined) => (id: string) => {
    const t = QUESTION_BY_ID.get(id)?.track
    return !!t && (side?.[t] ?? '') < (resetAt[t] ?? '')
  }
  const mineStale = staleFor(state.resetAt)
  const theirsStale = staleFor(incoming.resetAt)
  const keep = <T,>(o: Record<string, T> | undefined, stale: (id: string) => boolean) => Object.entries(o ?? {}).filter(([id]) => QUESTION_BY_ID.has(id) && !stale(id))

  // merge: keep the record with more attempts per question
  const questions: Record<string, QuestionProgress> = Object.fromEntries(keep(state.questions, mineStale))
  for (const [id, qp] of keep(incoming.questions, theirsStale)) if (!questions[id] || qp.attempts > questions[id].attempts) questions[id] = qp
  const review: Record<string, ReviewState> = Object.fromEntries(keep(state.review, mineStale))
  for (const [id, r] of keep(incoming.review, theirsStale)) review[id] = review[id] ? newer(review[id], r) : r
  save(
    withBadges({
      ...state,
      xp: Math.max(state.xp, incoming.xp ?? 0),
      questions,
      review,
      resetAt,
      bookmarks: [...new Set([...state.bookmarks, ...(incoming.bookmarks ?? [])])],
      known: [...new Set([...state.known.filter(id => !mineStale(id)), ...(incoming.known ?? []).filter(id => !theirsStale(id))])],
      bossWins: [...new Set([...state.bossWins, ...(incoming.bossWins ?? [])])].filter(t => (state.resetAt?.[t] ?? '') >= (resetAt[t] ?? '') || (incoming.resetAt?.[t] ?? '') >= (resetAt[t] ?? '')),
      sessions: mergeSessions(incoming.sessions ?? [], state.sessions),
      questsClaimed: [...new Set([...state.questsClaimed, ...(incoming.questsClaimed ?? [])])],
      dailyDone: [state.dailyDone, incoming.dailyDone ?? null].filter(Boolean).sort().pop() ?? null,
      streak: incoming.streak?.best > state.streak.best ? incoming.streak : state.streak,
      badges: { ...incoming.badges, ...state.badges },
    }),
  )
}

export function resetProgress() {
  save(empty())
}
