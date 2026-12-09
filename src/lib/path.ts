import { ALL_QUESTIONS, TRACK_META, type Question } from '../content/questions'
import { isComplete, type Progress } from '../game/store'

/** One chapter = all items of one topic in one track, in study order. Chapters follow the book order. */
export interface Chapter {
  id: string
  track: string
  n: number // 1-based position inside the track
  title: string
  isBook: boolean
  items: Question[]
}

const clean = (t: string) => t.replace(/^Book\s*·\s*/, '')

const byTrack = new Map<string, Chapter[]>()
for (const q of ALL_QUESTIONS) {
  const list = byTrack.get(q.track) ?? []
  let ch = list[list.length - 1]
  const key = q.part ?? q.topic
  const id = `${q.track}::${key}`
  const existing = list.find(c => c.id === id)
  if (existing) ch = existing
  else { ch = { id, track: q.track, n: list.length + 1, title: clean(key), isBook: false, items: [] }; list.push(ch) }
  if (q.tags.includes('book')) ch.isBook = true
  ch.items.push(q)
  byTrack.set(q.track, list)
}

export const CHAPTERS = byTrack
export const chaptersOf = (track: string) => byTrack.get(track) ?? []
export const trackIds = () => [...byTrack.keys()].sort((a, b) => (TRACK_META[a]?.order ?? 99) - (TRACK_META[b]?.order ?? 99))
export const CHAPTER_BY_ID = new Map([...byTrack.values()].flat().map(c => [c.id, c]))

export interface Where {
  chapter: Chapter
  total: number // chapters in the track
  pos: number // 1-based position of the item inside its chapter
  prev?: Chapter
  next?: Chapter
}

export function whereIs(q: Pick<Question, 'track' | 'topic' | 'id' | 'part'>): Where | null {
  const list = chaptersOf(q.track)
  const i = list.findIndex(c => c.id === `${q.track}::${q.part ?? q.topic}`)
  if (i < 0) return null
  const chapter = list[i]
  return { chapter, total: list.length, pos: chapter.items.findIndex(x => x.id === q.id) + 1, prev: list[i - 1], next: list[i + 1] }
}

export const chapterProgress = (p: Progress, c: Chapter) => {
  const done = c.items.filter(q => isComplete(p, q.id)).length
  return { done, total: c.items.length, pct: c.items.length ? Math.round((done / c.items.length) * 100) : 0 }
}

/** First chapter that is not finished in the track (or the last one). */
export const firstOpenChapter = (p: Progress, track: string) => {
  const list = chaptersOf(track)
  return list.find(c => chapterProgress(p, c).done < c.items.length) ?? list[list.length - 1]
}

const POS_KEY = 'iq-learn-pos'
export const savePos = (chapterId: string, index = 0) => { try { localStorage.setItem(POS_KEY, JSON.stringify({ chapterId, index })) } catch { /* ignore */ } }
export const loadPos = (): { chapterId: string; index: number } | null => {
  try { return JSON.parse(localStorage.getItem(POS_KEY) ?? 'null') } catch { return null }
}
