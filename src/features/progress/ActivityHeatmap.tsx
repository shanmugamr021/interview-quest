import { useMemo } from 'react'
import { useProgress } from '../../game/store'

/** Questions answered per day for the last 12 weeks. */
export function ActivityHeatmap() {
  const p = useProgress()
  const days = useMemo(() => {
    const counts: Record<string, number> = {}
    Object.values(p.questions).forEach(q => { const d = q.lastAt.slice(0, 10); counts[d] = (counts[d] ?? 0) + 1 })
    return Array.from({ length: 84 }, (_, i) => {
      const d = new Date(Date.now() - (83 - i) * 86400000).toISOString().slice(0, 10)
      return { d, n: counts[d] ?? 0 }
    })
  }, [p.questions])
  return (
    <section className="card">
      <h2>Activity (last 12 weeks)</h2>
      <div className="heat">
        {days.map(x => <div key={x.d} title={`${x.d}: ${x.n}`} className={`cell l${Math.min(Math.ceil(x.n / 5), 4)}`} />)}
      </div>
    </section>
  )
}
