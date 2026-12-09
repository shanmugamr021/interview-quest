import { useMemo, useState } from 'react'
import { ALL_QUESTIONS } from '../../content/questions'
import { PageTitle } from '../../components/ui/PageTitle'
import { TrackFilter } from '../../components/ui/TrackFilter'
import { useProgress } from '../../game/store'
import { dueItems, reviewPool, schedule } from '../../lib/reviewQueue'
import { ReviewSession, type RoundStats } from './ReviewSession'
import { SectionReset } from './SectionReset'

/** Spaced repetition: items you have read come back after 1, 2, 5, 7 and 14 days to check you still remember them. */
export function ReviewView() {
  const p = useProgress()
  const [track, setTrack] = useState('all')
  const [round, setRound] = useState<ReturnType<typeof dueItems> | null>(null)
  const [done, setDone] = useState<RoundStats | null>(null)
  const due = useMemo(() => dueItems(p, track), [p, track])
  const sch = schedule(p, track)
  const read = reviewPool(p, track).length

  if (round) return <ReviewSession items={round} onDone={s => { setRound(null); setDone(s) }} />
  return (
    <div className="stack">
      <PageTitle tip="review">Review</PageTitle>
      <p className="muted small">Everything you have read comes back after 1, 2, 5, 7 and 14 days, then every 30. Remember it and the gap grows, forget it and it starts again tomorrow.</p>
      <TrackFilter hasItems={t => ALL_QUESTIONS.some(q => q.track === t)} value={track} onChange={t => { setTrack(t); setDone(null) }} />
      {done && <p className="card">Round finished: {done.remembered} remembered, {done.forgot} to practise again. 🎉</p>}
      <section className="card stack">
        <h2>{due.length ? `${due.length} to review today` : 'Nothing due today'}</h2>
        <div className="review-schedule">
          <span className="pill">Today {sch.today}</span><span className="pill">Tomorrow {sch.tomorrow}</span>
          <span className="pill">Next 7 days {sch.week}</span><span className="pill">Later {sch.later}</span>
        </div>
        {read === 0 && <p className="muted">Nothing to review yet. Mark flashcards as known, answer quiz questions correctly or solve programs, and they will appear here.</p>}
        <button className="primary" disabled={!due.length} onClick={() => { setDone(null); setRound(due.slice(0, 20)) }}>
          {due.length ? `Start review (${Math.min(due.length, 20)} now)` : 'All caught up'}
        </button>
      </section>
      <SectionReset />
    </div>
  )
}
