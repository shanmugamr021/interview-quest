import { TRACK_META, type Question } from '../../content/questions'
import { isComplete, type Progress } from '../../game/store'

export const LevelTag = ({ level }: { level: Question['level'] }) => <span className={`tag level-${level}`}>{level}</span>

export const SourceTags = ({ tags }: { tags: string[] }) => (
  <>
    {tags.includes('book') && <span className="tag" title="From my books">📖 Book</span>}
    {tags.includes('scaler') && <span className="tag" title="Scaler">Scaler</span>}
    {tags.includes('algodaily') && <span className="tag" title="AlgoDaily">AlgoDaily</span>}
  </>
)

export const TrackTag = ({ q, withTopic }: { q: Question; withTopic?: boolean }) => (
  <span className="tag">{TRACK_META[q.track]?.icon} {withTopic ? q.topic : TRACK_META[q.track]?.title}</span>
)

/** ✅ complete, ❌ attempted but last answer wrong, ⬜ not tried. */
export const StatusIcon = ({ p, id }: { p: Progress; id: string }) => (
  <span aria-label="status">{isComplete(p, id) ? '✅' : p.questions[id] ? '❌' : '⬜'}</span>
)
