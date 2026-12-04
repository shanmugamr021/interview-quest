import { BadgeTile } from '../../components/BadgeTile'
import { BADGES, useProgress } from '../../game/store'

export function RecentBadges() {
  const p = useProgress()
  const earned = BADGES.filter(b => p.badges[b.id]).slice(-6)
  return (
    <section className="card">
      <h2>Recent badges</h2>
      <div className="badges">
        {earned.map(b => <BadgeTile key={b.id} badge={b} earnedOn={p.badges[b.id]} />)}
        {!earned.length && <p className="muted">Answer your first question to earn <b>First Blood</b> 🩸</p>}
      </div>
    </section>
  )
}
