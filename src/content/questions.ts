import { ANGULAR_QUESTIONS } from './questions/angular'
import { AZURE_QUESTIONS } from './questions/azure'
import { CODING_QUESTIONS } from './questions/coding'
import { DOTNET_QUESTIONS } from './questions/dotnet'
import { DSA_QUESTIONS } from './questions/dsa'
import { PYSCALER_QUESTIONS } from './questions/pyscaler'
import { REACT_QUESTIONS } from './questions/react'
import { SQL_QUESTIONS } from './questions/sql'
import { SQLSCALER_QUESTIONS } from './questions/sqlscaler'
import { SYSTEM_DESIGN_QUESTIONS } from './questions/system-design'
import { TRACK_META, type Level, type Question, type QuestionInput, type Track } from './types'

export type { Difficulty, Level, Question, QuestionInput, Track } from './types'
export { TRACK_META } from './types'

const RAW_QUESTIONS: QuestionInput[] = [
  ...DOTNET_QUESTIONS,
  ...REACT_QUESTIONS,
  ...AZURE_QUESTIONS,
  ...ANGULAR_QUESTIONS,
  ...SQL_QUESTIONS,
  ...SYSTEM_DESIGN_QUESTIONS,
  ...CODING_QUESTIONS,
  ...DSA_QUESTIONS,
  ...PYSCALER_QUESTIONS,
  ...SQLSCALER_QUESTIONS,
]

function normalize(q: QuestionInput): Question {
  return {
    ...q,
    level: (q.level ?? 'advanced') as Level,
    options: q.options ?? [],
    answer: q.answer ?? -1,
    hasDiagram: q.hasDiagram ?? q.explanation.includes('```mermaid'),
  }
}

const kindRank = (q: Question) => (q.options.length ? 1 : q.tags.includes('program') ? 2 : 0)

/** Single canonical store of all study cards, quiz questions, and coding problems in study order. */
export const ALL_QUESTIONS: Question[] = RAW_QUESTIONS
  .map(normalize)
  .map((q, i) => ({ q, i }))
  .sort((a, b) =>
    (TRACK_META[a.q.track]?.order ?? 99) - (TRACK_META[b.q.track]?.order ?? 99) ||
    kindRank(a.q) - kindRank(b.q) ||
    (a.q.order ?? 0) - (b.q.order ?? 0) ||
    a.i - b.i)
  .map(x => x.q)

export const QUIZ_QUESTIONS: Question[] = ALL_QUESTIONS.filter(q => q.options.length > 0)
export const PROGRAM_QUESTIONS: Question[] = ALL_QUESTIONS.filter(q => q.tags.includes('program'))
export const QUESTION_BY_ID = new Map(ALL_QUESTIONS.map(q => [q.id, q]))

export const TRACKS: Track[] = Object.values(
  ALL_QUESTIONS.reduce<Record<string, Track>>((acc, q) => {
    const meta = TRACK_META[q.track] ?? { title: q.track, icon: '📘', order: 99 }
    acc[q.track] ??= { id: q.track, title: meta.title, icon: meta.icon, topics: [], questions: [] }
    if (!acc[q.track].topics.includes(q.topic)) acc[q.track].topics.push(q.topic)
    acc[q.track].questions.push(q)
    return acc
  }, {}),
).sort((a, b) => (TRACK_META[a.id]?.order ?? 99) - (TRACK_META[b.id]?.order ?? 99))
