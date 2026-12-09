import { ALL_QUESTIONS, TRACK_META, type Question } from '../content/questions'
import { chaptersOf } from './path'
import { plain } from './text'

export interface CramChapter {
  id: string
  track: string
  n: number
  title: string
  topics: string[]
  minutes: number
  items: Question[]
}

const TARGET_MIN = 60
const MAX_MERGE_MIN = 80
const HARD_CAP_MIN = 115

/** Fast pre-interview quick-reference duration per item (skimming compressed notes rather than first-time study). */
export function cramMinutesFor(q: Question): number {
  if (q.options.length > 0) return 1.5
  if (q.tags.includes('program')) {
    return q.difficulty === 'easy' ? 4 : q.difficulty === 'hard' ? 8 : 6
  }
  return 2
}

interface RawChunk { title: string; items: Question[]; minutes: number }

const sumMinutes = (items: Question[]) => Math.round(items.reduce((s, q) => s + cramMinutesFor(q), 0))

function splitOversizedChapter(title: string, items: Question[]): RawChunk[] {
  const total = sumMinutes(items)
  if (total <= 85) return [{ title, items, minutes: total }]
  const numParts = Math.max(2, Math.round(total / TARGET_MIN))
  const perPart = Math.ceil(items.length / numParts)
  const out: RawChunk[] = []
  for (let p = 0; p < numParts; p++) {
    const slice = items.slice(p * perPart, (p + 1) * perPart)
    if (!slice.length) continue
    out.push({ title: `${title} (Part ${out.length + 1})`, items: slice, minutes: sumMinutes(slice) })
  }
  return out
}

function formatPackTitle(topics: string[]): string {
  if (topics.length === 1) return topics[0]
  if (topics.length === 2) return `${topics[0]} + ${topics[1]}`
  return `${topics[0]} … ${topics[topics.length - 1]} (${topics.length} topics)`
}

function buildTrackPacks(track: string): CramChapter[] {
  const chunks: RawChunk[] = []
  for (const ch of chaptersOf(track)) {
    chunks.push(...splitOversizedChapter(ch.title, ch.items))
  }
  const packs: { topics: string[]; items: Question[]; minutes: number }[] = []
  for (const ch of chunks) {
    const cur = packs[packs.length - 1]
    const shouldMerge = cur && (cur.minutes + ch.minutes <= MAX_MERGE_MIN || (cur.minutes < 35 && cur.minutes + ch.minutes <= HARD_CAP_MIN))
    if (shouldMerge) {
      cur.topics.push(ch.title)
      cur.items.push(...ch.items)
      cur.minutes += ch.minutes
    } else {
      packs.push({ topics: [ch.title], items: [...ch.items], minutes: ch.minutes })
    }
  }
  return packs.map((pk, idx) => ({
    id: `${track}::cram-${idx + 1}`,
    track,
    n: idx + 1,
    title: formatPackTitle(pk.topics),
    topics: pk.topics,
    minutes: Math.max(10, Math.round(pk.minutes)),
    items: pk.items,
  }))
}

const byTrack = new Map<string, CramChapter[]>()
const allTrackIds = [...new Set(ALL_QUESTIONS.map(q => q.track))].sort((a, b) => (TRACK_META[a]?.order ?? 99) - (TRACK_META[b]?.order ?? 99))
for (const tr of allTrackIds) {
  byTrack.set(tr, buildTrackPacks(tr))
}

export const cramTracks = () => allTrackIds
export const cramChaptersOf = (track: string) => byTrack.get(track) ?? []
export const CRAM_CHAPTER_BY_ID = new Map([...byTrack.values()].flat().map(c => [c.id, c]))

export interface CompressedNote {
  summary: string
  sayIt?: string
}

/** Extract a 1–3 line quick-reference takeaway for rapid pre-interview revision. */
export function compressQuestion(q: Question): CompressedNote {
  if (q.options.length > 0) {
    const right = q.options[q.answer] ?? ''
    const firstPara = q.explanation
      .split(/\n\n+/)
      .map(s => s.trim())
      .find(s => s && !s.startsWith('```'))
    const note = firstPara ? plain(firstPara).slice(0, 220) : ''
    return { summary: right, sayIt: note && note !== right ? note : undefined }
  }

  if (q.tags.includes('program')) {
    const stmt = plain(q.statement ?? q.explanation.split('### Solution')[0]).slice(0, 200)
    const solParts = (q.solution ?? '').split(/```\n/)
    const tail = solParts.length > 1 ? plain(solParts[solParts.length - 1]).trim() : ''
    return { summary: stmt, sayIt: tail || undefined }
  }

  const lines = q.explanation.split('\n').map(l => l.trim()).filter(Boolean)
  const sayLine = lines.find(l => l.includes('Say it in the interview:'))
  const sayIt = sayLine ? plain(sayLine.replace(/^.*Say it in the interview:\**\s*/i, '')) : undefined

  const coreLine = lines.find(l =>
    !l.startsWith('```') &&
    !l.startsWith('🗣️') &&
    !l.startsWith('🧩') &&
    !l.startsWith('💡') &&
    !l.startsWith('🎤') &&
    !l.startsWith('❓') &&
    !/^Compare them side by side:?$/i.test(l) &&
    !l.startsWith('_**'),
  )
  const fallback = lines.find(l => !l.startsWith('```')) ?? ''
  const summary = plain(coreLine ?? fallback).slice(0, 260)
  return { summary, sayIt: sayIt && sayIt !== summary ? sayIt : undefined }
}
