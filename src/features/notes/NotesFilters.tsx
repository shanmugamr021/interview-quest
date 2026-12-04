import { HelpTip } from '../../components/ui/HelpTip'
import type { SortKey, Status } from '../../lib/notesMeta'

export interface NotesFilterState {
  topic: string
  subtopic: string
  level: string
  status: 'all' | Status
  sort: SortKey
  desc: boolean
}

export const SORT_LABELS: Record<SortKey, string> = { order: 'Book order', question: 'Question A–Z', topic: 'Topic', level: 'Level', status: 'Status' }

interface Props {
  value: NotesFilterState
  onChange: (patch: Partial<NotesFilterState>) => void
  topics: string[]
  subtopics: string[]
  levels: string[]
}

function Select({ label, value, onChange, children }: { label: string; value: string; onChange: (v: string) => void; children: React.ReactNode }) {
  return (
    <label className="select-field">
      <span className="muted small">{label}</span>
      <select value={value} onChange={e => onChange(e.target.value)}>{children}</select>
    </label>
  )
}

/** Dropdown filters and sort for the Notes list. */
export function NotesFilters({ value, onChange, topics, subtopics, levels }: Props) {
  return (
    <div className="filter-row">
      <Select label="Topic" value={value.topic} onChange={topic => onChange({ topic, subtopic: 'all' })}>
        <option value="all">All topics</option>
        {topics.map(t => <option key={t} value={t}>{t}</option>)}
      </Select>
      <Select label="Subtopic" value={value.subtopic} onChange={subtopic => onChange({ subtopic })}>
        <option value="all">All subtopics</option>
        {subtopics.map(t => <option key={t} value={t}>{t}</option>)}
      </Select>
      <Select label="Level" value={value.level} onChange={level => onChange({ level })}>
        <option value="all">Any level</option>
        {levels.map(l => <option key={l} value={l}>{l}</option>)}
      </Select>
      <Select label="Status" value={value.status} onChange={status => onChange({ status: status as NotesFilterState['status'] })}>
        <option value="all">Any status</option>
        <option value="new">New</option>
        <option value="tried">Attempted</option>
        <option value="done">Done</option>
      </Select>
      <Select label="Sort by" value={value.sort} onChange={sort => onChange({ sort: sort as SortKey })}>
        {(Object.keys(SORT_LABELS) as SortKey[]).map(k => <option key={k} value={k}>{SORT_LABELS[k]}</option>)}
      </Select>
      <button className="chip" aria-pressed={value.desc} onClick={() => onChange({ desc: !value.desc })} title="Reverse the sort order">
        {value.desc ? '↓ Descending' : '↑ Ascending'}
      </button>
      <HelpTip id="notesFilters" />
    </div>
  )
}
