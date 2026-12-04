import { BadgeTile } from '../../components/BadgeTile'
import { BADGES, useProgress } from '../../game/store'

export function BadgeGrid() {
  const p = useProgress()
  return (
    <section className="card">
      <h2>Badges ({Object.keys(p.badges).length}/{BADGES.length})</h2>
      <div className="badges">
        {BADGES.map(b => <BadgeTile key={b.id} badge={b} earnedOn={p.badges[b.id]} showDetail />)}
      </div>
    </section>
  )
}
