import type { Question } from '../content/loader'

export type Kind = 'all' | 'quiz' | 'card' | 'program' | 'book'

export const KINDS: { id: Kind; label: string }[] = [
  { id: 'all', label: 'Everything' },
  { id: 'quiz', label: '📝 Quiz questions' },
  { id: 'card', label: '🃏 Cards' },
  { id: 'program', label: '💻 Programs' },
  { id: 'book', label: '📖 From my books' },
]

/** Quiz question (has options), coding program (tagged "program") or one-line study card. */
export const kindOf = (q: Question): Exclude<Kind, 'all' | 'book'> =>
  q.options.length ? 'quiz' : q.tags.includes('program') ? 'program' : 'card'

/** Filter test: "book" picks items made from Shan's books (cards and programs tagged "book"); the others match kindOf. */
export const matchesKind = (q: Question, k: Kind) =>
  k === 'all' || (k === 'book' ? q.tags.includes('book') : kindOf(q) === k)
