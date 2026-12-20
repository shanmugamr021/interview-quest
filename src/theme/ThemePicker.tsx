import { useEffect, useRef, useState } from 'react'
import { THEMES, applyTheme, savedTheme, type ThemeId } from './themes'

/** 🎨 button in the top bar that opens a list of colour themes. */
export function ThemePicker() {
  const [open, setOpen] = useState(false)
  const [cur, setCur] = useState<ThemeId>(savedTheme())
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const off = (e: MouseEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false) }
    document.addEventListener('mousedown', off)
    return () => document.removeEventListener('mousedown', off)
  }, [open])

  useEffect(() => { // a theme restored from the saved copy (Claude page) updates the picker too
    const on = (e: Event) => setCur((e as CustomEvent<ThemeId>).detail)
    window.addEventListener('iq-theme', on)
    return () => window.removeEventListener('iq-theme', on)
  }, [])

  const pick = (id: ThemeId) => { applyTheme(id); setCur(id); setOpen(false) }

  return (
    <div className="theme-picker" ref={box}>
      <button className="icon-btn" aria-label="Change colour theme" aria-expanded={open} onClick={() => setOpen(o => !o)}>🎨</button>
      {open && (
        <ul className="theme-pop" role="listbox" aria-label="Colour theme">
          {THEMES.map(t => (
            <li key={t.id}>
              <button role="option" aria-selected={cur === t.id} className={cur === t.id ? 'on' : ''} onClick={() => pick(t.id)}>
                <span className="swatch" style={{ background: `linear-gradient(135deg, ${t.swatch[0]} 0 40%, ${t.swatch[1]} 40% 70%, ${t.swatch[2]} 70%)` }} />
                {t.name}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
