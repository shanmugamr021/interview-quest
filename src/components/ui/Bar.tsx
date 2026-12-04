/** Horizontal progress bar. `variant` maps to a CSS class in components.css. */
export function Bar({ pct, variant = 'bar', title }: { pct: number; variant?: 'bar' | 'xpbar' | 'xpbar big' | 'progress-bar'; title?: string }) {
  return (
    <div className={variant} title={title} role="progressbar" aria-valuenow={Math.round(pct)} aria-valuemin={0} aria-valuemax={100}>
      <div style={{ width: `${Math.min(Math.max(pct, 0), 100)}%` }} />
    </div>
  )
}
