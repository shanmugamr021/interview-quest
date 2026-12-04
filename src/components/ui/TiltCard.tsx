import { useRef, type ReactNode } from 'react'

/** Card that tilts toward the pointer in 3D (CSS perspective). Disabled for reduced motion. */
export function TiltCard({ children, className = 'card', max = 5 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  function move(e: React.PointerEvent) {
    const el = ref.current
    if (!el || reduced || e.pointerType === 'touch') return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.transform = `perspective(900px) rotateX(${(-y * max).toFixed(2)}deg) rotateY(${(x * max).toFixed(2)}deg)`
  }
  const reset = () => { if (ref.current) ref.current.style.transform = '' }

  return <div ref={ref} className={`${className} tilt`} onPointerMove={move} onPointerLeave={reset}>{children}</div>
}
