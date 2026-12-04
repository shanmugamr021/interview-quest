import { useEffect, useId, useRef, useState } from 'react'
import { TIPS } from '../../content/help'
import { goTo } from '../../lib/navigate'

/** Small "?" button that opens a short explanation. Click, tap or Enter opens it; Escape or an outside click closes it. */
export function HelpTip({ id }: { id: keyof typeof TIPS }) {
  const tip = TIPS[id]
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLSpanElement>(null)
  const popId = useId()

  useEffect(() => {
    if (!open) return
    const out = (e: MouseEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false) }
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('mousedown', out)
    document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('mousedown', out); document.removeEventListener('keydown', esc) }
  }, [open])

  if (!tip) return null
  return (
    <span className="helptip" ref={box}>
      <button type="button" className="helptip-btn" aria-label={`Help: ${tip.title}`} aria-expanded={open} aria-controls={popId} onClick={() => setOpen(o => !o)}>?</button>
      {open && (
        <span id={popId} role="note" className="helptip-pop">
          <b>{tip.title}</b>
          <span>{tip.body}</span>
          <button type="button" className="link-btn" onClick={() => { setOpen(false); goTo('help') }}>Full help</button>
        </span>
      )}
    </span>
  )
}
