import { useEffect } from 'react'
import { NAV, type View } from '../../app/views'

/** Slide-in navigation drawer for phones. */
export function SideMenu({ open, view, onNavigate, onClose }: { open: boolean; view: View; onNavigate: (v: View) => void; onClose: () => void }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const go = (v: View) => { onNavigate(v); onClose() }
  return (
    <>
      <div className={`drawer-scrim${open ? ' open' : ''}`} onClick={onClose} />
      <aside className={`drawer${open ? ' open' : ''}`} aria-hidden={!open} aria-label="Menu">
        <div className="drawer-head"><b>🎯 Interview Quest</b><button className="icon-btn" onClick={onClose} aria-label="Close menu">✕</button></div>
        {NAV.map(n => (
          <button key={n.id} className={view === n.id ? 'active' : ''} aria-current={view === n.id ? 'page' : undefined} onClick={() => go(n.id)}>
            <span>{n.icon}</span> {n.label}
          </button>
        ))}
        <hr />
        <button onClick={() => go('help')}><span>❓</span> Help</button>
        <button onClick={() => go('about')}><span>ℹ️</span> About</button>
      </aside>
    </>
  )
}
