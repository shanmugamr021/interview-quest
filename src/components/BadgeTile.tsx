import type { Badge } from '../game/store'

/** A badge: coloured when earned (shows date), greyed out otherwise. */
export function BadgeTile({ badge, earnedOn, showDetail }: { badge: Badge; earnedOn?: string; showDetail?: boolean }) {
  return (
    <div className={`badge ${earnedOn ? 'earned' : ''}`} title={badge.desc}>
      <span>{badge.icon}</span>
      {badge.name}
      {showDetail && <small>{earnedOn ?? badge.desc}</small>}
    </div>
  )
}
