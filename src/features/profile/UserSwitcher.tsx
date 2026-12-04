import { useState } from 'react'
import { addProfile, removeProfile, setActiveProfile, useProfiles } from '../../game/profiles'
import { reloadForProfile } from '../../game/store'

/** Pick, add or remove a local user. Each user has a separate small progress record. */
export function UserSwitcher() {
  const { active, list } = useProfiles()
  const [adding, setAdding] = useState(false)
  const [name, setName] = useState('')

  const switchTo = (id: string) => { setActiveProfile(id); reloadForProfile() }
  const create = () => {
    if (!name.trim()) return
    addProfile(name); reloadForProfile(); setName(''); setAdding(false)
  }
  const remove = () => {
    if (list.length > 1 && confirm('Delete this user and their progress?')) { removeProfile(active); reloadForProfile() }
  }

  return (
    <div className="user-switcher">
      <select aria-label="User" value={active} onChange={e => switchTo(e.target.value)}>
        {list.map(p => <option key={p.id} value={p.id}>👤 {p.name}</option>)}
      </select>
      {adding ? (
        <>
          <input autoFocus value={name} maxLength={24} placeholder="Name" onChange={e => setName(e.target.value)} onKeyDown={e => e.key === 'Enter' && create()} />
          <button className="primary" onClick={create}>Add</button>
        </>
      ) : (
        <button className="ghost" onClick={() => setAdding(true)} aria-label="Add user">＋</button>
      )}
      {list.length > 1 && !adding && <button className="ghost" onClick={remove} aria-label="Delete user">🗑</button>}
    </div>
  )
}
