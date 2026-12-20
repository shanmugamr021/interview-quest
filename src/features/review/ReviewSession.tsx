import { useState } from 'react'
import { AnswerBox } from '../../components/AnswerBox'
import { Markdown } from '../../components/Markdown'
import { TrackTag } from '../../components/ui/Tags'
import { WhereBar } from '../../components/ui/WhereBar'
import type { Question } from '../../content/questions'
import { recordReview, today, XP } from '../../game/store'
import { afterReview, intervalFor, type ReviewState } from '../../lib/srs'
import { useUserSettings } from '../../lib/settings'
import { ReadAloud } from '../voice/ReadAloud'
import { questionSpeech } from '../voice/spoken'

interface Item { q: Question; r: ReviewState }
export interface RoundStats { remembered: number; forgot: number }

const days = (n: number) => (n === 1 ? 'tomorrow' : `in ${n} days`)

/** One due item at a time: recall it, reveal, then say if you remembered. Forgotten items return at the end of the round. */
export function ReviewSession({ items, onDone }: { items: Item[]; onDone: (stats: RoundStats) => void }) {
  const [queue, setQueue] = useState(items)
  const [shown, setShown] = useState(false)
  const { revealRequired } = useUserSettings()
  const [stats, setStats] = useState<RoundStats>({ remembered: 0, forgot: 0 })
  const cur = queue[0]
  if (!cur) return null
  const isShown = shown || !revealRequired

  const answer = (remembered: boolean) => {
    recordReview(cur.q.id, remembered)
    const next = { remembered: stats.remembered + (remembered ? 1 : 0), forgot: stats.forgot + (remembered ? 0 : 1) }
    setStats(next)
    const rest = queue.slice(1)
    const after = remembered ? rest : [...rest, { q: cur.q, r: afterReview(cur.r, false, today()) }]
    if (!after.length) return onDone(next)
    setQueue(after)
    setShown(false)
  }

  return (
    <div className="stack">
      <div className="row-between"><span className="muted small">{queue.length} left in this round</span><button className="link-btn" onClick={() => onDone(stats)}>End round</button></div>
      <div className="card review-card elite" key={cur.q.id + queue.length}>
        <TrackTag q={cur.q} withTopic />
        <WhereBar q={cur.q} links={isShown} />
        <h2><Markdown>{cur.q.question}</Markdown></h2>
        <ReadAloud key={`${cur.q.id}-${isShown}`} id={`review-${cur.q.id}-${isShown ? 'a' : 'q'}`} q={cur.q} primary label={isShown ? 'Listen' : 'Listen to question'} text={() => questionSpeech(cur.q, isShown)} />
        {!isShown ? (
          <>
            <p className="muted">Try to recall the answer first, then check.</p>
            <button className="primary" onClick={() => setShown(true)}>Show answer</button>
          </>
        ) : (
          <>
            {cur.q.options.length > 0 && <AnswerBox q={cur.q} />}
            <Markdown>{cur.q.explanation}</Markdown>
            <div className="btns sticky">
              <button onClick={() => answer(false)}>😕 Forgot · back to day 1</button>
              <button className="primary" onClick={() => answer(true)}>😎 Remembered · {days(intervalFor(cur.r.box + 1))} (+{XP.review} XP)</button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
