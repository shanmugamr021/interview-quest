import { useEffect, useState } from 'react'
import type { Question } from '../content/questions'
import { toggleBookmark, useProgress } from '../game/store'
import { Markdown } from './Markdown'
import { AnswerBox } from './AnswerBox'
import { ReaderFooter } from './ui/ReaderFooter'
import { SwipeCard } from './ui/SwipeCard'
import { TiltCard } from './ui/TiltCard'
import { SourceTags, TrackTag } from './ui/Tags'
import { WhereBar } from './ui/WhereBar'
import { ReadAloud } from '../features/voice/ReadAloud'
import { questionSpeech } from '../features/voice/spoken'

interface Nav { index: number; total: number; onStep: (delta: 1 | -1) => void }

/** Read-only view of a question (answer + explanation) as a centered 3D card. Optional `nav` adds Previous/Next buttons, arrow keys and swipe between items. */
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
      <div className="modal reader" role="dialog" aria-modal="true" onClick={e => e.stopPropagation()}>
        <div className="stage">
          <SwipeCard key={q.id} enter={enter} canNext={canNext} canPrev={canPrev} onSwipe={step}>
            <TiltCard className="elite elite-card" max={4}>
              <header className="elite-head">
                <div className="q-meta"><TrackTag q={q} withTopic /><SourceTags tags={q.tags} /></div>
                <div className="btns">
                  <button className="icon-btn" aria-label="Bookmark" onClick={() => toggleBookmark(q.id)}>{p.bookmarks.includes(q.id) ? '★' : '☆'}</button>
                  <button className="icon-btn" aria-label="Close" onClick={onClose}>✕</button>
                </div>
              </header>
              <div className="elite-body">
                <WhereBar q={q} />
                <h2><Markdown>{q.question}</Markdown></h2>
                <ReadAloud id={`modal-${q.id}`} q={q} primary text={() => questionSpeech(q)} />
                {q.options.length > 0 && <AnswerBox q={q} />}
                <Markdown>{q.explanation}</Markdown>
              </div>
            </TiltCard>
          </SwipeCard>
        </div>
        {nav && <ReaderFooter index={nav.index} total={nav.total} canPrev={canPrev} canNext={canNext} onPrev={() => step('prev')} onNext={() => step('next')} />}
      </div>
    </div>
  )
}
