import { StatusIcon } from '../../components/ui/Tags'
import { QUIZ_QUESTIONS as QUESTIONS } from '../../content/questions'
import { PROFILE } from '../../content/profile'
import { useProgress } from '../../game/store'
import { plain } from '../../lib/text'

/** Resume-based STAR prompts per project, with related questions from the bank to revise. */
export function MockInterview({ onStart }: { onStart: () => void }) {
  const p = useProgress()
  return (
    <section className="card">
      <div className="row-between">
        <h2>🎤 Resume mock interview</h2>
        <button className="primary" onClick={onStart}>Start simulation</button>
      </div>
      <p className="muted">Practise answering these out loud with the STAR method (Situation, Task, Action, Result), about 2 minutes each.</p>
      {PROFILE.stories.map(s => {
        const related = QUESTIONS.filter(q => q.tags.some(t => s.relatedTags.includes(t))).slice(0, 4)
        return (
          <details key={s.project} className="story">
            <summary><b>{s.project}</b></summary>
            <ul>{s.prompts.map(x => <li key={x}>{x}</li>)}</ul>
            {related.length > 0 && (
              <p className="small">Revise: {related.map(q => (
                <span key={q.id} className="chip static"><StatusIcon p={p} id={q.id} /> {plain(q.question).slice(0, 60)}…</span>
              ))}</p>
            )}
          </details>
        )
      })}
    </section>
  )
}
