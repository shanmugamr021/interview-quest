import type { Question } from '../content/questions'

export type Kind = 'all' | 'quiz' | 'card' | 'program'

export const KINDS: { id: Kind; label: string }[] = [
  { id: 'all', label: 'Everything' },
  { id: 'quiz', label: '📝 Quiz questions' },
  { id: 'card', label: '🃏 Cards' },
  { id: 'program', label: '💻 Programs' },
]

/** Quiz question (has options), coding program (tagged "program") or one-line study card. */
export const kindOf = (q: Question): Exclude<Kind, 'all'> =>
  q.options.length ? 'quiz' : q.tags.includes('program') ? 'program' : 'card'

export const matchesKind = (q: Question, k: Kind) => k === 'all' || kindOf(q) === k
