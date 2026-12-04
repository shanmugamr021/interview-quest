import { FilterMenu } from '../../components/ui/FilterMenu'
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

interface Props {
  value: NotesFilterState
  onChange: (patch: Partial<NotesFilterState>) => void
  topics: string[]
  subtopics: string[]
  levels: string[]
}

const STATUS_LABEL: Record<string, string> = { new: 'New', tried: 'Attempted', done: 'Done' }

/** Row of filter buttons for the Notes list. Sorting lives on the table column headers. */
export function NotesFilters({ value, onChange, topics, subtopics, levels }: Props) {
  return (
    <div className="filter-row">
      <FilterMenu label="Topic" value={value.topic} options={topics} allLabel="All" onChange={topic => onChange({ topic, subtopic: 'all' })} />
      <FilterMenu label="Subtopic" value={value.subtopic} options={subtopics} allLabel="All" onChange={subtopic => onChange({ subtopic })} />
      <FilterMenu label="Level" value={value.level} options={levels} allLabel="Any" onChange={level => onChange({ level })} />
      <FilterMenu label="Status" value={value.status} options={['new', 'tried', 'done']} allLabel="Any" format={v => STATUS_LABEL[v]} onChange={status => onChange({ status: status as NotesFilterState['status'] })} />
      <HelpTip id="notesFilters" />
    </div>
  )
}
