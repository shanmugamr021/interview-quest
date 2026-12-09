import { useState } from 'react'
import { AnswerBox } from '../../components/AnswerBox'
import { Markdown } from '../../components/Markdown'
import { PageTitle } from '../../components/ui/PageTitle'
import { LevelTag, SourceTags, StatusIcon } from '../../components/ui/Tags'
import { TRACK_META, type Question } from '../../content/questions'
import { isComplete, markKnown, toggleBookmark, useProgress } from '../../game/store'
import { compressQuestion, cramChaptersOf, cramTracks, type CramChapter } from '../../lib/cram'
import { fmtTime } from '../../lib/time'
import { useBackButton } from '../../lib/useBackButton'

type FilterMode = 'all' | 'todo' | 'starred'

/** Interview: compressed ~1-hour quick-reference chapters across every track. */
export function InterviewView() {
  const p = useProgress()
  const tracks = cramTracks()
  const [track, setTrack] = useState(tracks[0])
  const [openId, setOpenId] = useState<string | null>(null)
  useBackButton(openId !== null, () => setOpenId(null))

  const chapters = cramChaptersOf(track)
  const openChapter = openId ? chapters.find(c => c.id === openId) ?? null : null
  if (openChapter) {
    return (
      <CramSheet
        chapter={openChapter}
        chapters={chapters}
        onSelect={c => { setOpenId(c.id); window.scrollTo({ top: 0 }) }}
        onBack={() => { setOpenId(null); window.scrollTo({ top: 0 }) }}
      />
    )
  }

  const totalMin = chapters.reduce((s, c) => s + c.minutes, 0)
  const totalQ = chapters.reduce((s, c) => s + c.items.length, 0)
  const here = chapters.find(c => c.items.some(q => !isComplete(p, q.id))) ?? chapters[0]

  return (
    <div className="stack">
      <PageTitle tip="interview">Interview</PageTitle>
      <p className="muted">Compressed ~1-hour quick-reference chapters for rapid pre-interview revision. Open any session to scan core answers and interview talking points together.</p>
      <div className="btns" role="tablist">
        {tracks.map(t => (
          <button key={t} role="tab" aria-selected={t === track} className={t === track ? 'primary' : ''} onClick={() => setTrack(t)}>
            {TRACK_META[t]?.icon} {TRACK_META[t]?.title ?? t}
          </button>
        ))}
      </div>
      <div className="card time-plan">
        <div><strong>{chapters.length}</strong><span className="muted small"> ~1h sessions · {totalQ} questions · ≈ {fmtTime(totalMin)} quick-ref</span></div>
      </div>
      {here && <button className="primary" onClick={() => { setOpenId(here.id); window.scrollTo({ top: 0 }) }}>Open next: 1h Session {here.n} · {here.title}</button>}
      <ol className="chapter-list">
        {chapters.map(c => {
          const done = c.items.filter(q => isComplete(p, q.id)).length
          return (
            <li key={c.id}>
              <button className={`card chapter-row${here?.id === c.id ? ' here' : ''}`} onClick={() => { setOpenId(c.id); window.scrollTo({ top: 0 }) }}>
                <span className="chapter-n">{c.n}</span>
                <span className="chapter-main">
                  <strong>
                    {c.title}{' '}
                    {c.items.some(q => q.tags.includes('book')) && <span className="tag">📖 Book</span>}
                    {c.items.some(q => q.tags.includes('scaler')) && <span className="tag">Scaler</span>}
                    {c.items.some(q => q.tags.includes('algodaily')) && <span className="tag">AlgoDaily</span>}
                  </strong>
                  <span className="muted small">
                    {c.items.length} questions · ⏱ ~{fmtTime(c.minutes)} · {done}/{c.items.length} done
                  </span>
                  <span className="bar"><span style={{ width: `${c.items.length ? Math.round((done / c.items.length) * 100) : 0}%` }} /></span>
                </span>
                <span className="chapter-go" aria-hidden="true">›</span>
              </button>
            </li>
          )
        })}
      </ol>
    </div>
  )
}

function CramSheet({ chapter: c, chapters, onSelect, onBack }: {
  chapter: CramChapter
  chapters: CramChapter[]
  onSelect: (c: CramChapter) => void
  onBack: () => void
}) {
  const p = useProgress()
  const [filter, setFilter] = useState<FilterMode>('all')
  const [expanded, setExpanded] = useState<Set<string>>(new Set())

  const prev = chapters[c.n - 2]
  const next = chapters[c.n]
  const todoCount = c.items.filter(q => !isComplete(p, q.id)).length
  const starredCount = c.items.filter(q => p.bookmarks.includes(q.id)).length

  const visible = c.items.filter(q => {
    if (filter === 'todo') return !isComplete(p, q.id)
    if (filter === 'starred') return p.bookmarks.includes(q.id)
    return true
  })

  const toggleExpand = (id: string) =>
    setExpanded(s => { const n = new Set(s); if (!n.delete(id)) n.add(id); return n })
  const allExpanded = visible.length > 0 && visible.every(q => expanded.has(q.id))
  const setAllExpanded = (on: boolean) =>
    setExpanded(on ? new Set(visible.map(q => q.id)) : new Set())

  return (
    <div className="stack">
      <div className="row-between">
        <button className="link-btn" onClick={onBack}>‹ All 1h sessions</button>
        <span className="muted small">{TRACK_META[c.track]?.title} · 1h Session {c.n} of {chapters.length} · ⏱ ~{fmtTime(c.minutes)}</span>
      </div>
      <h1 className="chapter-title" data-n={c.n}>1h Session {c.n}: <span className="mark">{c.title}</span></h1>
      <div className="chapter-nav muted small">
        {prev ? <button className="link-btn" onClick={() => onSelect(prev)}>‹ Prev: {prev.title}</button> : <span>First 1h session</span>}
        {next ? <button className="link-btn" onClick={() => onSelect(next)}>Next: {next.title} ›</button> : <span>Last 1h session</span>}
      </div>

      <div className="chips">
        <button className={filter === 'all' ? 'chip on' : 'chip'} onClick={() => setFilter('all')}>All ({c.items.length})</button>
        <button className={filter === 'todo' ? 'chip on' : 'chip'} onClick={() => setFilter('todo')}>Needs revision ({todoCount})</button>
        <button className={filter === 'starred' ? 'chip on' : 'chip'} onClick={() => setFilter('starred')}>★ Bookmarked ({starredCount})</button>
      </div>

      {visible.length > 0 && (
        <div className="btns">
          <button onClick={() => setAllExpanded(!allExpanded)}>{allExpanded ? '▴ Collapse full details' : '▾ Expand all full details'}</button>
          <span className="muted small">{visible.length} items shown</span>
        </div>
      )}

      <div className="cram-list">
        {visible.map((q, idx) => (
          <CramCard
            key={q.id}
            q={q}
            num={idx + 1}
            open={expanded.has(q.id)}
            onToggle={() => toggleExpand(q.id)}
          />
        ))}
        {!visible.length && <p className="card muted">No items match this filter in Session {c.n}.</p>}
      </div>
    </div>
  )
}

function CramCard({ q, num, open, onToggle }: { q: Question; num: number; open: boolean; onToggle: () => void }) {
  const p = useProgress()
  const note = compressQuestion(q)
  const done = isComplete(p, q.id)
  const starred = p.bookmarks.includes(q.id)

  return (
    <article className="card cram-item">
      <div className="cram-head">
        <StatusIcon p={p} id={q.id} />
        <strong className="cram-q grow">{num}. {q.question}</strong>
        <SourceTags tags={q.tags} />
        {(q.options.length > 0 || q.tags.includes('program')) && <LevelTag level={q.level} />}
        <button className="icon-btn" aria-label="Bookmark" onClick={() => toggleBookmark(q.id)}>{starred ? '★' : '☆'}</button>
      </div>
      <p className="cram-summary">{note.summary}</p>
      {note.sayIt && <p className="cram-say muted small">🎤 {note.sayIt}</p>}
      <div className="cram-actions">
        <button className="link-btn small" onClick={onToggle}>{open ? '▾ Hide full details' : '▸ Full details / code'}</button>
        {q.options.length === 0 && (
          <button className={done ? 'link-btn small' : 'link-btn small mark'} onClick={() => markKnown(q.id, !done)}>
            {done ? '✓ Marked known' : '✔ Mark known'}
          </button>
        )}
      </div>
      {open && (
        <div className="cram-full">
          {q.options.length > 0 && <AnswerBox q={q} />}
          <Markdown>{q.explanation}</Markdown>
        </div>
      )}
    </article>
  )
}
