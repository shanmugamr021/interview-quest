import { useEffect, useRef, useState } from 'react'
import { addProfile, removeProfile, setActiveProfile, useProfiles } from '../../game/profiles'
import { reloadForProfile } from '../../game/store'

/** Compact user chip in the top bar. Opens a small menu to switch, add or delete users. */
export function UserSwitcher() {
  const { active, list } = useProfiles()
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const box = useRef<HTMLDivElement>(null)
  const current = list.find(p => p.id === active) ?? list[0]

  useEffect(() => {
    if (!open) return
    const close = (e: MouseEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false) }
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('mousedown', close); document.removeEventListener('keydown', esc) }
  }, [open])

  const switchTo = (id: string) => { setActiveProfile(id); reloadForProfile(); setOpen(false) }
  const create = () => {
    if (!name.trim()) return
    addProfile(name); reloadForProfile(); setName(''); setOpen(false)
  }
  const remove = (id: string) => {
    if (list.length > 1 && confirm('Delete this user and their progress?')) {
      removeProfile(id); reloadForProfile()
    }
  }

  return (
    <div className="user-menu" ref={box}>
      <button className="user-chip" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(o => !o)}>
        <span className="avatar">{current.name.charAt(0).toUpperCase()}</span>
        <span className="user-name">{current.name}</span>
        <span aria-hidden="true">▾</span>
      </button>
      {open && (
        <div className="user-pop" role="menu">
          <p className="muted small">Switch user</p>
          {list.map(p => (
            <div key={p.id} className={`user-row ${p.id === active ? 'on' : ''}`}>
              <button role="menuitem" onClick={() => switchTo(p.id)}>
                <span className="avatar sm">{p.name.charAt(0).toUpperCase()}</span> {p.name}{p.id === active && ' ✓'}
              </button>
              {list.length > 1 && <button className="icon-btn" aria-label={`Delete ${p.name}`} onClick={() => remove(p.id)}>🗑</button>}
            </div>
          ))}
          <div className="user-add">
            <input value={name} maxLength={24} placeholder="New user name" onChange={e => setName(e.target.value)} onKeyDown={e => e.key === 'Enter' && create()} />
            <button className="primary" disabled={!name.trim()} onClick={create}>Add</button>
          </div>
        </div>
      )}
    </div>
  )
}
