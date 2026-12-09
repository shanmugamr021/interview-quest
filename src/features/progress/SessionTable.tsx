import { TRACK_META } from '../../content/questions'
import { useProgress } from '../../game/store'

export function SessionTable() {
  const p = useProgress()
  return (
    <section className="card">
      <h2>Recent sessions</h2>
      {p.sessions.length ? (
        <table className="table">
          <thead><tr><th>When</th><th>Mode</th><th>Track</th><th>Score</th><th>XP</th></tr></thead>
          <tbody>
            {p.sessions.slice(0, 15).map(s => (
              <tr key={s.at}>
                <td>{new Date(s.at).toLocaleString()}</td><td>{s.mode}</td>
                <td>{TRACK_META[s.track]?.title ?? 'All'}</td><td>{s.score}/{s.total}</td><td>+{s.xp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : <p className="muted">No sessions yet.</p>}
    </section>
  )
}
