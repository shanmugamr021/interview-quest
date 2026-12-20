import { useState } from 'react'
import { AnswerBox } from '../../components/AnswerBox'
import { Markdown } from '../../components/Markdown'
import { PageTitle } from '../../components/ui/PageTitle'
import { LevelTag, SourceTags, StatusIcon } from '../../components/ui/Tags'
import { type Question } from '../../content/questions'
import { isComplete, markKnown, toggleBookmark, useProgress } from '../../game/store'
import { CRAM_SHEETS, CRAM_SHEET_BY_TRACK, simpleExplanation, type CramTrackSheet } from '../../lib/cram'
import { fmtTime } from '../../lib/time'
import { useBackButton } from '../../lib/useBackButton'
import { ReadAloud } from '../voice/ReadAloud'
import { questionSpeech, spoken } from '../voice/spoken'

type FilterMode = 'all' | 'todo' | 'starred'

/** Interview: one compressed ~1-hour final refreshment sheet per track/topic (.NET 1h, React 1h, Azure 1h, ...). */
export function InterviewView() {
  const p = useProgress()
  const [openTrack, setOpenTrack] = useState<string | null>(null)
  useBackButton(openTrack !== null, () => setOpenTrack(null))

  const activeSheet = openTrack ? CRAM_SHEET_BY_TRACK.get(openTrack) ?? null : null
  if (activeSheet) {
    return (
      <FinalRefresherSheet
        sheet={activeSheet}
        onSelect={tr => { setOpenTrack(tr); window.scrollTo({ top: 0 }) }}
        onBack={() => { setOpenTrack(null); window.scrollTo({ top: 0 }) }}
      />
    )
  }

  const totalMin = CRAM_SHEETS.reduce((s, x) => s + x.minutes, 0)
  const totalPicked = CRAM_SHEETS.reduce((s, x) => s + x.items.length, 0)

  return (
    <div className="stack">
      <PageTitle tip="interview">Interview</PageTitle>
      <p className="muted">
        Final 1-hour refreshment per subject — high-yield questions picked across every chapter of each track so you can revise an entire technology in ~1 hour right before an interview.
      </p>
      <div className="card time-plan">
        <div><strong>{CRAM_SHEETS.length} subjects</strong><span className="muted small"> · 1 hour each · {totalPicked} key questions · ≈ {fmtTime(totalMin)} total</span></div>
      </div>
      <ol className="chapter-list">
        {CRAM_SHEETS.map((s, idx) => {
          const done = s.items.filter(q => isComplete(p, q.id)).length
          return (
            <li key={s.id}>
              <button className="card chapter-row" onClick={() => { setOpenTrack(s.track); window.scrollTo({ top: 0 }) }}>
                <span className="chapter-n">{idx + 1}</span>
                <span className="chapter-main">
                  <strong>{s.icon} {s.title} — 1h Final Refresher</strong>
                  <span className="muted small">
                    {s.items.length} key questions (from {s.chapterCount} chapters · {s.totalTrackQuestions} total) · ⏱ ~{fmtTime(s.minutes)} · {done}/{s.items.length} done
                  </span>
                  <span className="bar"><span style={{ width: `${s.items.length ? Math.round((done / s.items.length) * 100) : 0}%` }} /></span>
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

function FinalRefresherSheet({ sheet: s, onSelect, onBack }: {
  sheet: CramTrackSheet
  onSelect: (track: string) => void
  onBack: () => void
}) {
  const p = useProgress()
  const [filter, setFilter] = useState<FilterMode>('all')
  const [expanded, setExpanded] = useState<Set<string>>(new Set())

  const curIdx = CRAM_SHEETS.findIndex(x => x.track === s.track)
  const prev = CRAM_SHEETS[curIdx - 1]
  const next = CRAM_SHEETS[curIdx + 1]

  const todoCount = s.items.filter(q => !isComplete(p, q.id)).length
  const starredCount = s.items.filter(q => p.bookmarks.includes(q.id)).length

  const visible = s.items.filter(q => {
    if (filter === 'todo') return !isComplete(p, q.id)
    if (filter === 'starred') return p.bookmarks.includes(q.id)
    return true
  })

  const toggleExpand = (id: string) =>
    setExpanded(prevSet => { const n = new Set(prevSet); if (!n.delete(id)) n.add(id); return n })
  const allExpanded = visible.length > 0 && visible.every(q => expanded.has(q.id))
  const setAllExpanded = (on: boolean) =>
    setExpanded(on ? new Set(visible.map(q => q.id)) : new Set())

  return (
    <div className="stack">
      <div className="row-between">
        <button className="link-btn" onClick={onBack}>‹ All 1h refreshers</button>
        <span className="muted small">{s.items.length} key questions across {s.chapterCount} chapters · ⏱ ~{fmtTime(s.minutes)}</span>
      </div>
      <h1 className="chapter-title">{s.icon} <span className="mark">{s.title}</span> · 1h Final Refresher</h1>
      <div className="chapter-nav muted small">
        {prev ? <button className="link-btn" onClick={() => onSelect(prev.track)}>‹ {prev.icon} {prev.title} (1h)</button> : <span>First subject</span>}
        {next ? <button className="link-btn" onClick={() => onSelect(next.track)}>{next.icon} {next.title} (1h) ›</button> : <span>Last subject</span>}
      </div>

      <div className="chips">
        <button className={filter === 'all' ? 'chip on' : 'chip'} onClick={() => setFilter('all')}>All ({s.items.length})</button>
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
        {!visible.length && <p className="card muted">No items match this filter in {s.title}.</p>}
      </div>
    </div>
  )
}

function CramCard({ q, num, open, onToggle }: { q: Question; num: number; open: boolean; onToggle: () => void }) {
  const p = useProgress()
  const simple = simpleExplanation(q)
  const done = isComplete(p, q.id)
  const starred = p.bookmarks.includes(q.id)

  return (
    <article className="card cram-item">
      <div className="cram-head">
        <StatusIcon p={p} id={q.id} />
        <strong className="cram-q grow">{num}. {q.question}</strong>
        <span className="tag muted">{q.part ?? q.topic}</span>
        <SourceTags tags={q.tags} />
        {(q.options.length > 0 || q.tags.includes('program')) && <LevelTag level={q.level} />}
        <button className="icon-btn" aria-label="Bookmark" onClick={() => toggleBookmark(q.id)}>{starred ? '★' : '☆'}</button>
      </div>
      <p className="cram-summary">{simple}</p>
      <ReadAloud id={`cram-${q.id}-${open ? 'full' : 'short'}`} q={q} label={open ? 'Listen to full' : 'Listen'}
        text={() => open ? questionSpeech(q) : `Question. ${spoken(q.question)} In short. ${spoken(simple)}`} />
      <div className="cram-actions">
        <button className="link-btn small" onClick={onToggle}>{open ? '▾ Hide full' : '▸ Full details'}</button>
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
