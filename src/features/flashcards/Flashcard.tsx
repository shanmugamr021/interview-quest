import { useState } from 'react'
import { AnswerBox } from '../../components/AnswerBox'
import { Markdown } from '../../components/Markdown'
import { LevelTag, SourceTags, TrackTag } from '../../components/ui/Tags'
import { TiltCard } from '../../components/ui/TiltCard'
import type { Question } from '../../content/questions'
import { XP } from '../../game/store'
import { useUserSettings } from '../../lib/settings'
import { WhereBar } from '../../components/ui/WhereBar'
import { ReadAloud } from '../voice/ReadAloud'
import { questionSpeech } from '../voice/spoken'

/** Question on the front; answer and explanation after reveal (or immediately if reveal option is off); self-rating at the bottom. */
export function Flashcard({ q, onRate }: { q: Question; onRate: (known: boolean) => void }) {
  const [flipped, setFlipped] = useState(false)
  const { revealRequired } = useUserSettings()
  const revealed = flipped || !revealRequired
  return (
    <TiltCard className="flash card elite">
      <div className="q-meta"><TrackTag q={q} withTopic /><SourceTags tags={q.tags} /><LevelTag level={q.level} /></div>
      <WhereBar q={q} links={revealed} />
      <h2><Markdown>{q.question}</Markdown></h2>
      <ReadAloud key={`${q.id}-${revealed}`} id={`card-${q.id}-${revealed ? 'a' : 'q'}`} q={q} primary label={revealed ? 'Listen' : 'Listen to question'} text={() => questionSpeech(q, revealed)} />
      {!revealed ? (
        <button className="primary" onClick={() => setFlipped(true)}>Reveal answer</button>
      ) : (
        <>
          {q.options.length > 0 && <AnswerBox q={q} />}
          <Markdown>{q.explanation}</Markdown>
          <div className="btns sticky">
            <button onClick={() => onRate(false)}>😕 Still learning</button>
            <button className="primary" onClick={() => onRate(true)}>😎 I know this (+{XP.flashKnown} XP)</button>
          </div>
        </>
      )}
    </TiltCard>
  )
}
