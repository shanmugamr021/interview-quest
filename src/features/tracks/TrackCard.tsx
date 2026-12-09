import { QuestionList } from '../../components/QuestionList'
import { Ring } from '../../components/ui/Ring'
import type { Question, Track } from '../../content/loader'
import { goTo } from '../../lib/navigate'
import { trackCompletion, useProgress } from '../../game/store'
import { useQuiz } from '../quiz/QuizContext'

interface Props { track: Track; onlyBooks?: boolean; open: boolean; onToggle: () => void; onRead: (q: Question) => void }

/** One track: completion ring, summary, Practice/Boss buttons and an expandable question list. */
export function TrackCard({ track, onlyBooks = false, open, onToggle, onRead }: Props) {
  const p = useProgress()
  const { start } = useQuiz()
  const c = trackCompletion(p, track.id)
  const items = onlyBooks ? track.questions.filter(q => q.tags.includes('book')) : track.questions
  const quizCount = track.questions.filter(q => q.options.length > 0).length
  return (
    <section className="card">
      <div className="track-head" onClick={onToggle}>
        <Ring pct={c.pct} />
        <div className="grow">
          <h2>{track.icon} {track.title} {p.bossWins.includes(track.id) && <span title="Boss defeated">🐉✓</span>}</h2>
          <p className="muted">{c.done} complete · {c.seen} attempted · {items.length} {onlyBooks ? 'book ' : ''}items{quizCount ? ` (${quizCount} quiz)` : ''} · {track.topics.join(' · ')}</p>
        </div>
        {quizCount > 0 ? (
          <div className="btns">
            <button className="primary" onClick={e => { e.stopPropagation(); start('practice', track.id) }}>Practice</button>
            <button onClick={e => { e.stopPropagation(); start('boss', track.id) }}>🐉 Boss</button>
          </div>
        ) : (
          <button className="primary" onClick={e => { e.stopPropagation(); goTo('code') }}>Open Programs</button>
        )}
      </div>
      {open && <QuestionList questions={items} onOpen={onRead} />}
    </section>
  )
}
