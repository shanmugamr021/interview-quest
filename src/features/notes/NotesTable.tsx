import { TRACK_META, type Question } from '../../content/questions'
import { SourceTags, StatusIcon } from '../../components/ui/Tags'
import { useProgress } from '../../game/store'
import { kindOf } from '../../lib/kind'
import { KIND_LABEL, levelOf, type SortKey } from '../../lib/notesMeta'
import { subtopicOf } from '../../lib/subtopic'
import { plain } from '../../lib/text'

interface Props {
  rows: Question[]
  sort: SortKey
  desc: boolean
  onSort: (key: SortKey) => void
  onOpen: (q: Question) => void
}

const HEADS: { key: SortKey | null; label: string; cls: string }[] = [
  { key: 'status', label: '', cls: 'c-status' },
  { key: 'question', label: 'Question', cls: 'c-question' },
  { key: 'topic', label: 'Topic', cls: 'c-topic' },
  { key: 'subtopic', label: 'Subtopic', cls: 'c-sub' },
  { key: 'type', label: 'Type', cls: 'c-type' },
  { key: 'level', label: 'Level', cls: 'c-level' },
]

/** Sortable table of study items. On narrow screens each row becomes a compact card. */
export function NotesTable({ rows, sort, desc, onSort, onOpen }: Props) {
  const p = useProgress()
  return (
    <>
    <div className="mobile-sort" role="group" aria-label="Sort">
      <span className="muted small">Sort:</span>
      {HEADS.filter(h => h.key && h.label).map(h => (
        <button key={h.key} className={h.key === sort ? 'chip on' : 'chip'} onClick={() => onSort(h.key!)}>
          {h.label} {h.key === sort ? (desc ? '↓' : '↑') : '↕'}
        </button>
      ))}
    </div>
    <div className="card notes-table-wrap">
      <table className="notes-table">
        <thead>
          <tr>
            {HEADS.map(h => (
              <th key={h.cls} className={h.cls} aria-sort={h.key && h.key === sort ? (desc ? 'descending' : 'ascending') : undefined}>
                <span className="th-inner">
                  {h.label}
                  {h.key && (
                    <button className={h.key === sort ? 'sort-btn on' : 'sort-btn'} onClick={() => onSort(h.key!)} aria-label={`Sort by ${h.label || 'status'}`} title="Sort by this column">
                      {h.key === sort ? (desc ? '↓' : '↑') : '↕'}
                    </button>
                  )}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(q => {
            const kind = kindOf(q)
            const level = levelOf(q)
            return (
              <tr key={q.id} onClick={() => onOpen(q)} tabIndex={0} onKeyDown={e => e.key === 'Enter' && onOpen(q)}>
                <td className="c-status"><StatusIcon p={p} id={q.id} /></td>
                <td className="c-question">
                  {plain(q.question)}
                  {' '}<SourceTags tags={q.tags} />
                  {p.bookmarks.includes(q.id) && <span title="Bookmarked"> ★</span>}
                  {q.hasDiagram && <span title="Has diagram"> 📊</span>}
                </td>
                <td className="c-topic">
                  <span className="muted small">{TRACK_META[q.track]?.icon} {TRACK_META[q.track]?.title}</span>
                  <div>{q.topic}</div>
                </td>
                <td className="c-sub"><span className="tag">{subtopicOf(q)}</span></td>
                <td className="c-type"><span className="tag">{KIND_LABEL[kind]}</span></td>
                <td className="c-level">{level === '—' ? <span className="muted">—</span> : <span className={`tag level-${level}`}>{level}</span>}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
      {!rows.length && <p className="muted center">Nothing matches these filters.</p>}
    </div>
    </>
  )
}
