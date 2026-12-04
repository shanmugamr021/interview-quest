/** Circular completion indicator. */
export function Ring({ pct, size = 56, label }: { pct: number; size?: number; label?: string }) {
  const r = size / 2 - 5
  const c = 2 * Math.PI * r
  const mid = size / 2
  return (
    <svg width={size} height={size} className="ring" role="img" aria-label={`${Math.round(pct)}% complete`}>
      <circle cx={mid} cy={mid} r={r} className="ring-bg" />
      <circle cx={mid} cy={mid} r={r} className="ring-fg" strokeDasharray={c}
        strokeDashoffset={c * (1 - pct / 100)} transform={`rotate(-90 ${mid} ${mid})`} />
      <text x="50%" y="54%" textAnchor="middle" dominantBaseline="middle">{label ?? `${Math.round(pct)}%`}</text>
    </svg>
  )
}
