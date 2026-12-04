import { useEffect, useState } from 'react'
import type { Question } from '../content/loader'
import { toggleBookmark, useProgress } from '../game/store'
import { Markdown } from './Markdown'
import { AnswerBox } from './AnswerBox'
import { SwipeCard } from './ui/SwipeCard'
import { TrackTag } from './ui/Tags'

/** Read-only view of a question: correct answer + full explanation (used as "notes"). */
interface Nav { index: number; total: number; onStep: (delta: 1 | -1) => void }

/** Optional `nav` adds Previous/Next buttons, arrow keys and swipe between items. */
export function QuestionModal({ q, onClose, nav }: { q: Question; onClose: () => void; nav?: Nav }) {
  const p = useProgress()
  const [enter, setEnter] = useState<'next' | 'prev' | null>(null)
  const canNext = !!nav && nav.index < nav.total - 1
  const canPrev = !!nav && nav.index > 0
  const step = (d: 'next' | 'prev') => { setEnter(d); nav?.onStep(d === 'next' ? 1 : -1) }
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight' && canNext) step('next')
      else if (e.key === 'ArrowLeft' && canPrev) step('prev')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }) // re-bind each render so the handlers see the latest item

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" onClick={e => e.stopPropagation()}>
        <SwipeCard key={q.id} enter={enter} canNext={canNext} canPrev={canPrev} onSwipe={step}>
        <div className="card">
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
        </SwipeCard>
        {nav && (
          <div className="swipe-bar">
            <button disabled={!canPrev} onClick={() => step('prev')}>‹ Previous</button>
            <span className="muted small">{nav.index + 1} / {nav.total} · swipe or use ← →</span>
            <button className="primary" disabled={!canNext} onClick={() => step('next')}>Next ›</button>
          </div>
        )}
      </div>
    </div>
  )
}
