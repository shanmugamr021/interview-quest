import { useMemo, useState } from 'react'
import { QuestionModal } from '../../components/QuestionModal'
import { KindFilter } from '../../components/ui/KindFilter'
import { TrackFilter } from '../../components/ui/TrackFilter'
import { ITEMS, type Question } from '../../content/loader'
import { useProgress } from '../../game/store'
import { kindOf, type Kind } from '../../lib/kind'
import { compareBy, levelOf, statusOf, type SortKey } from '../../lib/notesMeta'
import { subtopicOf } from '../../lib/subtopic'
import { NotesFilters, type NotesFilterState } from './NotesFilters'
import { NotesTable } from './NotesTable'
import { PageTitle } from '../../components/ui/PageTitle'

const INITIAL: NotesFilterState = { topic: 'all', subtopic: 'all', level: 'all', status: 'all', sort: 'order', desc: false }
const unique = (xs: string[]) => [...new Set(xs)]

export function NotesView() {
  const p = useProgress()
  const [query, setQuery] = useState('')
  const [track, setTrack] = useState('all')
  const [kind, setKind] = useState<Kind>('all')
  const [onlyStarred, setOnlyStarred] = useState(false)
  const [f, setF] = useState<NotesFilterState>(INITIAL)
  const [reading, setReading] = useState<Question | null>(null)
  const patch = (x: Partial<NotesFilterState>) => setF(s => ({ ...s, ...x }))

  const inScope = (q: Question) => (track === 'all' || q.track === track) && (kind === 'all' || kindOf(q) === kind)
  const scope = useMemo(() => ITEMS.filter(inScope), [track, kind]) // eslint-disable-line react-hooks/exhaustive-deps
  const topics = useMemo(() => unique(scope.map(q => q.topic)), [scope])
  const subtopics = useMemo(() => unique(scope.filter(q => f.topic === 'all' || q.topic === f.topic).map(subtopicOf)).sort(), [scope, f.topic])
  const levels = useMemo(() => unique(scope.map(levelOf).filter(l => l !== '—')), [scope])

  const rows = useMemo(() => {
    const s = query.trim().toLowerCase()
    const list = scope.filter(q =>
      (f.topic === 'all' || q.topic === f.topic) &&
      (f.subtopic === 'all' || subtopicOf(q) === f.subtopic) &&
      (f.level === 'all' || levelOf(q) === f.level) &&
      (f.status === 'all' || statusOf(p, q.id) === f.status) &&
      (!onlyStarred || p.bookmarks.includes(q.id)) &&
      (!s || q.question.toLowerCase().includes(s) || q.tags.some(t => t.includes(s)) || q.explanation.toLowerCase().includes(s)))
    const sorted = [...list].sort(compareBy(f.sort, p))
    return f.desc ? sorted.reverse() : sorted
  }, [scope, query, f, onlyStarred, p])

  const changeTrack = (t: string) => { setTrack(t); patch({ topic: 'all', subtopic: 'all', level: 'all' }) }
  const changeKind = (k: Kind) => { setKind(k); patch({ topic: 'all', subtopic: 'all', level: 'all' }) }
  const onSort = (key: SortKey) => patch(f.sort === key ? { desc: !f.desc } : { sort: key, desc: false })
  const filtered = query || onlyStarred || track !== 'all' || kind !== 'all' || JSON.stringify({ ...f, sort: 'order', desc: false }) !== JSON.stringify(INITIAL)
  const reset = () => { setQuery(''); setTrack('all'); setKind('all'); setOnlyStarred(false); setF(INITIAL) }

  return (
    <div className="stack">
      <PageTitle tip="notes">Notes & search</PageTitle>
      <input className="search" placeholder="Search questions, tags or explanations… (e.g. outbox, signals, RCSI)" value={query} onChange={e => setQuery(e.target.value)} />
      <KindFilter value={kind} onChange={changeKind} />
      <TrackFilter hasItems={t => ITEMS.some(q => q.track === t && (kind === 'all' || kindOf(q) === kind))} value={track} onChange={changeTrack}>
        <button className={onlyStarred ? 'chip on' : 'chip'} onClick={() => setOnlyStarred(b => !b)}>★ Bookmarks ({p.bookmarks.length})</button>
      </TrackFilter>
      <NotesFilters value={f} onChange={patch} topics={topics} subtopics={subtopics} levels={levels} />
      <p className="muted small">
        {rows.length} of {ITEMS.length} results {filtered && <button className="link-btn" onClick={reset}>Clear all filters</button>}
      </p>
      <NotesTable rows={rows} sort={f.sort} desc={f.desc} onSort={onSort} onOpen={setReading} />
      {reading && <QuestionModal q={reading} onClose={() => setReading(null)} />}
    </div>
  )
}
