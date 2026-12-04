import { useMemo, useState } from 'react'
import { PROGRAMS } from '../../content/programs'
import { useProgress } from '../../game/store'
import { ProgramCard } from './ProgramCard'
import { PageTitle } from '../../components/ui/PageTitle'

const RANK = { easy: 0, medium: 1, hard: 2 } as const
// Within a topic: easy first, then medium, then hard (stable, so book order is kept inside each level).
const ORDERED = PROGRAMS.map((p, i) => ({ p, i })).sort((a, b) => RANK[a.p.difficulty] - RANK[b.p.difficulty] || a.i - b.i).map(x => x.p)
const TOPICS = [...new Set(PROGRAMS.map(p => p.topic))]

/** Coding problems grouped by topic: C# basics, LINQ, SQL queries, advanced SQL. */
export function ProgramsView() {
  const known = useProgress().known
  const [topic, setTopic] = useState(TOPICS[0])
  const [query, setQuery] = useState('')
  const list = useMemo(() => {
    const s = query.trim().toLowerCase()
    return ORDERED.filter(p => (s ? p.question.toLowerCase().includes(s) || p.tags.some(t => t.includes(s)) : p.topic === topic))
  }, [topic, query])
  const solved = PROGRAMS.filter(p => known.includes(p.id)).length

  return (
    <div className="stack">
      <PageTitle tip="programs">Programs</PageTitle>
      <p className="muted small">{solved} of {PROGRAMS.length} solved. Try each one on paper first, then reveal the solution.</p>
      <input className="search" placeholder="Search programs… (e.g. palindrome, rank, groupby)" value={query} onChange={e => setQuery(e.target.value)} />
      {!query && (
        <div className="chips">
          {TOPICS.map(t => (
            <button key={t} className={t === topic ? 'chip on' : 'chip'} onClick={() => setTopic(t)}>
              {t} ({PROGRAMS.filter(p => p.topic === t && known.includes(p.id)).length}/{PROGRAMS.filter(p => p.topic === t).length})
            </button>
          ))}
        </div>
      )}
      {list.map(p => <ProgramCard key={p.id} p={p} />)}
      {!list.length && <p className="card muted">No programs match.</p>}
    </div>
  )
}
