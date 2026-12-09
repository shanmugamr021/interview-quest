import { TRACKS } from '../content/questions'
import { trackCompletion, useProgress } from '../game/store'
import { Bar } from './ui/Bar'

/** One completion bar per track. */
export function TrackBars({ showPct }: { showPct?: boolean }) {
  const p = useProgress()
  return (
    <div className="track-mini">
      {TRACKS.map(t => {
        const c = trackCompletion(p, t.id)
        return (
          <div key={t.id} className="mini">
            <span>{t.icon} {t.title}</span>
            <Bar pct={c.pct} />
            <span className="muted small">{showPct ? `${Math.round(c.pct)}% · ` : ''}{c.done}/{c.total}</span>
          </div>
        )
      })}
    </div>
  )
}
