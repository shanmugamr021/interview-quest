/** Big clickable card: icon, title, one-line description. */
export function ActionCard({ icon, title, desc, onClick, disabled, hint }: {
  icon: string; title: string; desc: string; onClick: () => void; disabled?: boolean; hint?: string
}) {
  return (
    <button className="card action" onClick={onClick} disabled={disabled} title={hint}>
      <span className="big-icon">{icon}</span>
      <b>{title}</b>
      <span className="muted">{desc}</span>
    </button>
  )
}
