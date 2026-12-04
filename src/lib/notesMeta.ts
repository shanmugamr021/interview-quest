import type { Program } from '../content/programs'
import type { Question } from '../content/loader'
import { isComplete, type Progress } from '../game/store'
import { kindOf } from './kind'
import { subtopicOf } from './subtopic'

export type Status = 'new' | 'tried' | 'done'
export type SortKey = 'order' | 'question' | 'topic' | 'subtopic' | 'type' | 'level' | 'status'

export const KIND_LABEL = { quiz: 'Quiz', card: 'Card', program: 'Program' } as const

const LEVEL_RANK: Record<string, number> = { '—': 0, easy: 1, medium: 2, advanced: 3, hard: 4, expert: 5 }
const STATUS_RANK: Record<Status, number> = { new: 0, tried: 1, done: 2 }

/** Quiz: advanced/expert. Program: its own easy/medium/hard. Cards have no level, so a dash. */
export function levelOf(q: Question): string {
  const kind = kindOf(q)
  if (kind === 'program') return (q as Program).difficulty
  return kind === 'quiz' ? q.level : '—'
}

export function statusOf(p: Progress, id: string): Status {
  return isComplete(p, id) ? 'done' : p.questions[id] ? 'tried' : 'new'
}

/** Comparator for a sort key. "order" keeps the original book order (the input order). */
export function compareBy(key: SortKey, p: Progress): (a: Question, b: Question) => number {
  switch (key) {
    case 'question': return (a, b) => a.question.localeCompare(b.question)
    case 'topic': return (a, b) => a.track.localeCompare(b.track) || a.topic.localeCompare(b.topic)
    case 'subtopic': return (a, b) => subtopicOf(a).localeCompare(subtopicOf(b))
    case 'type': return (a, b) => kindOf(a).localeCompare(kindOf(b))
    case 'level': return (a, b) => LEVEL_RANK[levelOf(a)] - LEVEL_RANK[levelOf(b)]
    case 'status': return (a, b) => STATUS_RANK[statusOf(p, a.id)] - STATUS_RANK[statusOf(p, b.id)]
    default: return () => 0
  }
}
