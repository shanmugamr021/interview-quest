export interface Popup { id: number; text: string; kind: 'xp' | 'badge' }

/** Stack of short-lived notices (aria-live so screen readers hear them). */
export function Popups({ popups }: { popups: Popup[] }) {
  return (
    <div className="popups" aria-live="polite">
      {popups.map(p => <div key={p.id} className={`popup ${p.kind}`}>{p.text}</div>)}
    </div>
  )
}
