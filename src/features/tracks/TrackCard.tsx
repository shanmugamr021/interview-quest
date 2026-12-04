import { QuestionList } from '../../components/QuestionList'
import { Ring } from '../../components/ui/Ring'
import type { Question, Track } from '../../content/loader'
import { trackCompletion, useProgress } from '../../game/store'
import { useQuiz } from '../quiz/QuizContext'

interface Props { track: Track; open: boolean; onToggle: () => void; onRead: (q: Question) => void }

/** One track: completion ring, summary, Practice/Boss buttons and an expandable question list. */
export function TrackCard({ track, open, onToggle, onRead }: Props) {
  const p = useProgress()
  const { start } = useQuiz()
  const c = trackCompletion(p, track.id)
  return (
    <section className="card">
      <div className="track-head" onClick={onToggle}>
        <Ring pct={c.pct} />
        <div className="grow">
          <h2>{track.icon} {track.title} {p.bossWins.includes(track.id) && <span title="Boss defeated">🐉✓</span>}</h2>
          <p className="muted">{c.done} complete · {c.seen} attempted · {c.total} questions · {track.topics.join(' · ')}</p>
        </div>
        <div className="btns">
          <button className="primary" onClick={e => { e.stopPropagation(); start('practice', track.id) }}>Practice</button>
          <button onClick={e => { e.stopPropagation(); start('boss', track.id) }}>🐉 Boss</button>
        </div>
      </div>
      {open && <QuestionList questions={track.questions} onOpen={onRead} />}
    </section>
  )
}
