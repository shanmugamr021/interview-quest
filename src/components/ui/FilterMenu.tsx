import { useEffect, useRef, useState } from 'react'

interface Props {
  label: string
  value: string
  onChange: (v: string) => void
  options: string[]
  /** Text for the "no filter" choice, e.g. "All topics". */
  allLabel: string
  /** Optional display text for an option value (e.g. capitalise). */
  format?: (v: string) => string
}

/** Chip-style filter button that opens a styled list. Highlighted while a filter is active. */
export function FilterMenu({ label, value, onChange, options, allLabel, format = v => v }: Props) {
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const active = value !== 'all'

  useEffect(() => {
    if (!open) return
    const out = (e: MouseEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false) }
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('mousedown', out)
    document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('mousedown', out); document.removeEventListener('keydown', esc) }
  }, [open])

  const pick = (v: string) => { onChange(v); setOpen(false) }
  return (
    <div className="fmenu" ref={box}>
      <button type="button" className={active ? 'chip on fmenu-btn' : 'chip fmenu-btn'} aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen(o => !o)}>
        <span className="fmenu-label">{label}:</span> <b>{active ? format(value) : allLabel}</b> <span aria-hidden="true">▾</span>
      </button>
      {open && (
        <ul className="fmenu-pop" role="listbox" aria-label={label}>
          {[{ v: 'all', t: allLabel }, ...options.map(o => ({ v: o, t: format(o) }))].map(o => (
            <li key={o.v} role="option" aria-selected={o.v === value}>
              <button type="button" className={o.v === value ? 'on' : ''} onClick={() => pick(o.v)}>{o.v === value ? '✓ ' : ''}{o.t}</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
