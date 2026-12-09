import { useMemo, useState } from 'react'
import { ALL_QUESTIONS, PROGRAM_QUESTIONS as PROGRAMS } from '../../content/questions'
import { useProgress } from '../../game/store'
import { ProgramCard } from './ProgramCard'
import { PageTitle } from '../../components/ui/PageTitle'

const RANK = { easy: 0, medium: 1, hard: 2 } as const
// Within a topic: easy first, then medium, then hard (stable, so book order is kept inside each level).
const ORDERED = PROGRAMS.map((p, i) => ({ p, i })).sort((a, b) => RANK[a.p.difficulty ?? 'medium'] - RANK[b.p.difficulty ?? 'medium'] || a.i - b.i).map(x => x.p)
const firstOrder = (t: string) => Math.min(...PROGRAMS.filter(p => p.topic === t).map(p => p.order ?? 100))
const TOPICS = [...new Set(PROGRAMS.map(p => p.topic))].sort((a, b) => firstOrder(a) - firstOrder(b))
// Book topics are split into parts ("Day 12"), picked from a dropdown so the chips stay short.
const PARTS = (t: string) => [...new Set(PROGRAMS.filter(p => p.topic === t && p.part).map(p => p.part!))]

/** Coding problems grouped by topic (C#, LINQ, SQL, DSA, and the Scaler books split by day). */
export function ProgramsView() {
  const known = useProgress().known
  const [topic, setTopic] = useState(TOPICS[0])
  const [query, setQuery] = useState('')
  const parts = useMemo(() => PARTS(topic), [topic])
  const [part, setPart] = useState('')
  const pickTopic = (t: string) => { setTopic(t); setPart(PARTS(t)[0] ?? '') }
  const list = useMemo(() => {
    const s = query.trim().toLowerCase()
    if (s) return ORDERED.filter(p => p.question.toLowerCase().includes(s) || p.tags.some(t => t.includes(s)))
    return ORDERED.filter(p => p.topic === topic && (!part || p.part === part))
  }, [topic, part, query])
  const [openIds, setOpenIds] = useState<Set<string>>(new Set())
  const toggle = (id: string) => setOpenIds(prev => { const n = new Set(prev); if (!n.delete(id)) n.add(id); return n })
  const allOpen = list.length > 0 && list.every(p => openIds.has(p.id))
  const setAll = (open: boolean) => setOpenIds(prev => { const n = new Set(prev); list.forEach(p => (open ? n.add(p.id) : n.delete(p.id))); return n })
  const solved = PROGRAMS.filter(p => known.includes(p.id)).length

  return (
    <div className="stack">
      <PageTitle tip="programs">Programs</PageTitle>
      <p className="muted small">{solved} of {PROGRAMS.length} coding problems solved ({ALL_QUESTIONS.length} total questions in library). Try each one on paper first, then reveal the solution.</p>
      <input className="search" placeholder="Search programs…" value={query} onChange={e => setQuery(e.target.value)} />
      {!query && (
        <div className="chips">
          {TOPICS.map(t => (
            <button key={t} className={t === topic ? 'chip on' : 'chip'} onClick={() => pickTopic(t)}>
              {t} ({PROGRAMS.filter(p => p.topic === t && known.includes(p.id)).length}/{PROGRAMS.filter(p => p.topic === t).length})
            </button>
          ))}
        </div>
      )}
      {!query && parts.length > 0 && (
        <label className="part-pick">
          <span className="muted small">Part</span>
          <select value={part} onChange={e => setPart(e.target.value)}>
            <option value="">All ({PROGRAMS.filter(p => p.topic === topic).length})</option>
            {parts.map(x => <option key={x} value={x}>{x} ({PROGRAMS.filter(p => p.topic === topic && p.part === x).length})</option>)}
          </select>
        </label>
      )}
      {list.length > 0 && (
        <div className="btns">
          <button onClick={() => setAll(!allOpen)}>{allOpen ? '▴ Collapse all' : '▾ Expand all'}</button>
          <span className="muted small">{list.length} programs</span>
        </div>
      )}
      {list.map(p => <ProgramCard key={p.id} p={p} open={openIds.has(p.id)} onToggle={() => toggle(p.id)} />)}
      {!list.length && <p className="card muted">No programs match.</p>}
    </div>
  )
}
