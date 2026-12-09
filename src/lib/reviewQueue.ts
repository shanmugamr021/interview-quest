import { ALL_QUESTIONS, type Question } from '../content/questions'
import { isComplete, today, type Progress } from '../game/store'
import { addDays, type ReviewState } from './srs'

/** Items already read (card known / quiz answered / program solved). Older items without a schedule are due now. */
export function reviewPool(p: Progress, track = 'all'): { q: Question; r: ReviewState }[] {
  const t = today()
  return ALL_QUESTIONS.filter(q => (track === 'all' || q.track === track) && isComplete(p, q.id)).map(q => ({ q, r: p.review[q.id] ?? { box: 0, due: t, last: '' } }))
}

export const dueItems = (p: Progress, track = 'all') => reviewPool(p, track).filter(x => x.r.due <= today()).sort((a, b) => a.r.due.localeCompare(b.r.due))

/** How many reviews fall due today, tomorrow, within a week, and later. */
export function schedule(p: Progress, track = 'all') {
  const t = today()
  const out = { today: 0, tomorrow: 0, week: 0, later: 0 }
  for (const { r } of reviewPool(p, track)) {
    if (r.due <= t) out.today++
    else if (r.due === addDays(t, 1)) out.tomorrow++
    else if (r.due <= addDays(t, 7)) out.week++
    else out.later++
  }
  return out
}
