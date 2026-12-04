import { useEffect } from 'react'
import type { Question } from '../content/loader'
import { toggleBookmark, useProgress } from '../game/store'
import { Markdown } from './Markdown'
import { AnswerBox } from './AnswerBox'
import { TrackTag } from './ui/Tags'

/** Read-only view of a question: correct answer + full explanation (used as "notes"). */
export function QuestionModal({ q, onClose }: { q: Question; onClose: () => void }) {
  const p = useProgress()
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal card" role="dialog" aria-modal="true" onClick={e => e.stopPropagation()}>
        <div className="row-between">
          <TrackTag q={q} withTopic />
          <div className="btns">
            <button className="icon-btn" aria-label="Bookmark" onClick={() => toggleBookmark(q.id)}>{p.bookmarks.includes(q.id) ? '★' : '☆'}</button>
            <button className="ghost" aria-label="Close" onClick={onClose}>✕</button>
          </div>
        </div>
        <h2><Markdown>{q.question}</Markdown></h2>
        {q.options.length > 0 && <AnswerBox q={q} />}
        <Markdown>{q.explanation}</Markdown>
      </div>
    </div>
  )
}
