import { useMemo, useState } from 'react'
import { QuestionList } from '../../components/QuestionList'
import { QuestionModal } from '../../components/QuestionModal'
import { KindFilter } from '../../components/ui/KindFilter'
import { TrackFilter } from '../../components/ui/TrackFilter'
import { ITEMS, type Question } from '../../content/loader'
import { useProgress } from '../../game/store'
import { kindOf, type Kind } from '../../lib/kind'

export function NotesView() {
  const p = useProgress()
  const [query, setQuery] = useState('')
  const [track, setTrack] = useState('all')
  const [kind, setKind] = useState<Kind>('all')
  const [onlyStarred, setOnlyStarred] = useState(false)
  const [reading, setReading] = useState<Question | null>(null)

  const results = useMemo(() => {
    const s = query.trim().toLowerCase()
    return ITEMS.filter(q =>
      (track === 'all' || q.track === track) &&
      (kind === 'all' || kindOf(q) === kind) &&
      (!onlyStarred || p.bookmarks.includes(q.id)) &&
      (!s || q.question.toLowerCase().includes(s) || q.tags.some(t => t.includes(s)) || q.explanation.toLowerCase().includes(s)))
  }, [query, track, kind, onlyStarred, p.bookmarks])

  return (
    <div className="stack">
      <h1>Notes & search</h1>
      <input className="search" placeholder="Search questions, tags or explanations… (e.g. outbox, signals, RCSI)" value={query} onChange={e => setQuery(e.target.value)} />
      <KindFilter value={kind} onChange={setKind} />
      <TrackFilter hasItems={t => ITEMS.some(q => q.track === t && (kind === 'all' || kindOf(q) === kind))} value={track} onChange={setTrack}>
        <button className={onlyStarred ? 'chip on' : 'chip'} onClick={() => setOnlyStarred(b => !b)}>★ Bookmarks ({p.bookmarks.length})</button>
      </TrackFilter>
      <p className="muted small">{results.length} results</p>
      <QuestionList questions={results} onOpen={setReading} className="qlist card" />
      {reading && <QuestionModal q={reading} onClose={() => setReading(null)} />}
    </div>
  )
}
