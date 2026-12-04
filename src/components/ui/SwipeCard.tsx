import { useRef, useState, type ReactNode } from 'react'

type Dir = 'next' | 'prev'
const LIMIT = 90

/** Tinder-style card: drag sideways to flip. Left = next, right = previous. Vertical scrolling still works. */
export function SwipeCard({ children, onSwipe, canNext, canPrev, enter }: { children: ReactNode; onSwipe: (d: Dir) => void; canNext: boolean; canPrev: boolean; enter: Dir | null }) {
  const start = useRef<{ x: number; y: number; id: number } | null>(null)
  const [dx, setDx] = useState(0)
  const [leaving, setLeaving] = useState<Dir | null>(null)
  const allowed = (d: number) => (d < 0 ? canNext : canPrev)

  const down = (e: React.PointerEvent) => {
    if (leaving || (e.target as HTMLElement).closest('button, a, input, select, pre, table')) return
    start.current = { x: e.clientX, y: e.clientY, id: e.pointerId }
  }
  const move = (e: React.PointerEvent) => {
    const s = start.current
    if (!s) return
    const d = e.clientX - s.x
    if (Math.abs(d) < 8 || Math.abs(e.clientY - s.y) > Math.abs(d)) return
    ;(e.currentTarget as HTMLElement).setPointerCapture(s.id)
    setDx(allowed(d) ? d : d / 4) // rubber-band when there is nothing further
  }
  const up = () => {
    if (!start.current) return
    start.current = null
    if (Math.abs(dx) > LIMIT && allowed(dx)) {
      const d: Dir = dx < 0 ? 'next' : 'prev'
      setLeaving(d)
      setTimeout(() => { onSwipe(d); setLeaving(null); setDx(0) }, 180)
    } else setDx(0)
  }

  const x = leaving ? (leaving === 'next' ? -500 : 500) : dx
  const style = { transform: `translateX(${x}px) rotate(${x / 25}deg)`, opacity: leaving ? 0 : 1 - Math.min(Math.abs(dx) / 500, 0.4), transition: start.current ? 'none' : 'transform 0.18s ease-out, opacity 0.18s' }
  const hint = Math.abs(dx) > 30 ? (dx < 0 ? 'Next ›' : '‹ Previous') : ''
  return (
    <div className={`swipe-card${enter ? ` enter-${enter}` : ''}`} style={style} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
      {hint && <span className={`swipe-hint ${dx < 0 ? 'right' : 'left'}`}>{hint}</span>}
      {children}
    </div>
  )
}
