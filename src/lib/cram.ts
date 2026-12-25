import { ALL_QUESTIONS, TRACK_META, type Question } from '../content/questions'
import { chaptersOf } from './path'
import { plain } from './text'

export interface CramTrackSheet {
  id: string
  track: string
  title: string
  icon: string
  chapterCount: number
  totalTrackQuestions: number
  minutes: number
  items: Question[]
}

const TARGET_MIN = 60
const MAX_MIN = 63

/** Rapid final-refreshment skim time when reading only the 1-line simple explanation (~36-45s per Q&A, ~2m per coding takeaway). */
export function cramMinutesFor(q: Question): number {
  if (q.tags.includes('program')) {
    return q.difficulty === 'easy' ? 1.8 : q.difficulty === 'hard' ? 2.5 : 2
  }
  return q.level === 'expert' ? 0.75 : 0.6
}

const HIGH_VALUE_TAGS = new Set(['hld', 'lld', 'scenario', 'security', 'performance', 'architecture', 'async', 'efcore', 'core-web-vitals', 'bff', 'ai-200', 'rag'])

function priorityScore(q: Question): number {
  let score = 0
  if (q.level === 'expert') score += 3
  if (q.tags.some(t => HIGH_VALUE_TAGS.has(t))) score += 2
  if (q.explanation.includes('In simple words:')) score += 2
  if (q.options.length > 0) score += 1
  return score
}

const INDEX_IN_BANK = new Map(ALL_QUESTIONS.map((q, i) => [q.id, i]))

function buildFinalRefresher(track: string): CramTrackSheet {
  const chapters = chaptersOf(track)
  const totalTrackQuestions = chapters.reduce((s, c) => s + c.items.length, 0)

  const queues = chapters.map(ch =>
    [...ch.items]
      .map((q, i) => ({ q, i, score: priorityScore(q) }))
      .sort((a, b) => b.score - a.score || a.i - b.i)
      .map(x => x.q),
  )

  const picked: Question[] = []
  let mins = 0
  let round = 0
  let progressed = true

  while (progressed && mins < TARGET_MIN) {
    progressed = false
    for (const qList of queues) {
      if (round >= qList.length) continue
      progressed = true
      const candidate = qList[round]
      const cost = cramMinutesFor(candidate)
      if (mins >= 57 && mins + cost > MAX_MIN) continue
      picked.push(candidate)
      mins += cost
      if (mins >= TARGET_MIN) break
    }
    round++
  }

  picked.sort((a, b) => (INDEX_IN_BANK.get(a.id) ?? 0) - (INDEX_IN_BANK.get(b.id) ?? 0))

  const meta = TRACK_META[track] ?? { title: track, icon: '📘', order: 99 }
  return {
    id: track,
    track,
    title: meta.title,
    icon: meta.icon,
    chapterCount: chapters.length,
    totalTrackQuestions,
    minutes: Math.max(15, Math.round(mins)),
    items: picked,
  }
}

const TRACK_IDS = [...new Set(ALL_QUESTIONS.map(q => q.track))]
  .sort((a, b) => (TRACK_META[a]?.order ?? 99) - (TRACK_META[b]?.order ?? 99))

export const CRAM_SHEETS: CramTrackSheet[] = TRACK_IDS.map(buildFinalRefresher)
export const CRAM_SHEET_BY_TRACK = new Map(CRAM_SHEETS.map(s => [s.track, s]))

/** Extract a single crisp simple-words explanation for rapid 1-hour pre-interview revision. */
export function simpleExplanation(q: Question): string {
  if (q.options.length > 0) {
    return q.options[q.answer] ?? ''
  }

  if (q.tags.includes('program')) {
    const solParts = (q.solution ?? '').split(/```\n/)
    const tail = solParts.length > 1 ? plain(solParts[solParts.length - 1]).trim() : ''
    const stmt = plain(q.statement ?? q.explanation.split('### Solution')[0]).trim()
    return (tail || stmt).slice(0, 200)
  }

  const lines = q.explanation.replace(/```[\s\S]*?```/g, '').split('\n').map(l => l.trim()).filter(Boolean)
  const simpleLine = lines.find(l => l.includes('In simple words:') && !/In simple words:\**\s*$/.test(l))
  const coreLine = lines.find(l =>
    !l.startsWith('```') &&
    !l.startsWith('🗣️') &&
    !l.startsWith('🧩') &&
    !l.startsWith('💡') &&
    !l.startsWith('🎤') &&
    !l.startsWith('❓') &&
    !/^Compare them side by side:?$/i.test(l) &&
    !l.startsWith('_**') &&
    !l.startsWith('|'),
  )
  // Prefer crisp direct definition first; fall back to "In simple words:" when definition was a table header
  const candidate = coreLine && !coreLine.startsWith('**')
    ? coreLine
    : (simpleLine ? simpleLine.replace(/^.*In simple words:\**\s*/i, '') : coreLine ?? lines.find(l => !l.startsWith('```')) ?? '')

  return plain(candidate).slice(0, 210)
}
