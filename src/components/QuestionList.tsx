import type { Question } from '../content/loader'
import { useProgress } from '../game/store'
import { plain } from '../lib/text'
import { LevelTag, StatusIcon } from './ui/Tags'

/** Clickable list of questions with completion status, bookmark and diagram markers. */
export function QuestionList({ questions, onOpen, className = 'qlist' }: { questions: Question[]; onOpen: (q: Question) => void; className?: string }) {
  const p = useProgress()
  return (
    <ol className={className}>
      {questions.map(q => (
        <li key={q.id} onClick={() => onOpen(q)} tabIndex={0} onKeyDown={e => e.key === 'Enter' && onOpen(q)}>
          <StatusIcon p={p} id={q.id} />
          <span className="grow">{plain(q.question)}</span>
          {q.tags.includes('book') && <span className="tag" title="From my books">📖 Book</span>}
          {p.bookmarks.includes(q.id) && <span title="Bookmarked">★</span>}
          {q.hasDiagram && <span title="Has diagram">📊</span>}
          <LevelTag level={q.level} />
        </li>
      ))}
    </ol>
  )
}
