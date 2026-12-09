import { useState } from 'react'
import { AnswerBox } from '../../components/AnswerBox'
import { Markdown } from '../../components/Markdown'
import { LevelTag, TrackTag } from '../../components/ui/Tags'
import { TiltCard } from '../../components/ui/TiltCard'
import type { Question } from '../../content/loader'
import { XP } from '../../game/store'
import { bookPageFor, openInBook } from '../../lib/bookLink'

/** Question on the front; answer and explanation after reveal; self-rating at the bottom. */
export function Flashcard({ q, onRate }: { q: Question; onRate: (known: boolean) => void }) {
  const [flipped, setFlipped] = useState(false)
  const inBook = bookPageFor(q)
  return (
    <TiltCard className="flash card elite">
      <div className="q-meta"><TrackTag q={q} withTopic /><LevelTag level={q.level} /></div>
      <h2><Markdown>{q.question}</Markdown></h2>
      {!flipped ? (
        <button className="primary" onClick={() => setFlipped(true)}>Reveal answer</button>
      ) : (
        <>
          {q.options.length > 0 && <AnswerBox q={q} />}
          <Markdown>{q.explanation}</Markdown>
          {inBook && (
            <button className="book-link" onClick={() => openInBook(inBook.book, inBook.page)}>
              📖 Code and diagram in your book, page {inBook.page}
            </button>
          )}
          <div className="btns sticky">
            <button onClick={() => onRate(false)}>😕 Still learning</button>
            <button className="primary" onClick={() => onRate(true)}>😎 I know this (+{XP.flashKnown} XP)</button>
          </div>
        </>
      )}
    </TiltCard>
  )
}
