import { useEffect, useState } from 'react'

/** Thin amber progress bar at the very top that fills as the page is scrolled. */
export function ScrollProgress() {
  const [w, setW] = useState(0)
  useEffect(() => {
    const on = () => {
      const h = document.documentElement
      const max = h.scrollHeight - h.clientHeight
      setW(max > 0 ? Math.min(100, (h.scrollTop / max) * 100) : 0)
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on) }
  })
  return <div className="scroll-progress" aria-hidden="true"><i style={{ width: `${w}%` }} /></div>
}

/** "02 / 05 PRACTICE": where you are in the app, bottom left. */
export function SectionCounter({ n, total, label }: { n: number; total: number; label: string }) {
  return (
    <div className="section-counter" aria-hidden="true">
      <b>{String(n).padStart(2, '0')}</b><span> / {String(total).padStart(2, '0')}</span><em>{label}</em>
    </div>
  )
}
