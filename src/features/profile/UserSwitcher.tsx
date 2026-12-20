import { useEffect, useRef, useState } from 'react'
import { signOut, useUser } from '../../auth/auth'
import { goTo } from '../../lib/navigate'
import { ConfirmDialog } from '../../components/ui/ConfirmDialog'
import { updateUserSettings, useUserSettings } from '../../lib/settings'
import { IN_CLAUDE } from '../../claude/runtime'

/** Account chip in the top bar: shows the Google account and offers Sign out. */
export function UserSwitcher() {
  const user = useUser()
  const { revealRequired } = useUserSettings()
  const [open, setOpen] = useState(false)
  const [confirming, setConfirming] = useState(false)
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const close = (e: MouseEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false) }
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('mousedown', close); document.removeEventListener('keydown', esc) }
  }, [open])

  if (!user) return null
  return (
    <div className="user-menu" ref={box}>
      <button className="user-chip" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(o => !o)}>
        {user.picture ? <img className="avatar" src={user.picture} alt="" referrerPolicy="no-referrer" /> : <span className="avatar">{user.name.charAt(0).toUpperCase()}</span>}
        <span className="user-name">{user.name.split(' ')[0]}</span>
        <span aria-hidden="true">▾</span>
      </button>
      {open && (
        <div className="user-pop" role="menu">
          <p><b>{user.name}</b></p>
          {user.email && <p className="muted small">{user.email}</p>}
          <label className="user-setting">
            <input
              type="checkbox"
              checked={revealRequired}
              onChange={e => updateUserSettings({ revealRequired: e.target.checked })}
            />
            <span>
              <b>Reveal answer button</b>
              <small className="muted">Hide card answers until clicked</small>
            </span>
          </label>
          <button role="menuitem" onClick={() => { setOpen(false); goTo('profile') }}>Profile &amp; settings</button>
          <button role="menuitem" onClick={() => { setOpen(false); goTo('help') }}>Help</button>
          <button role="menuitem" onClick={() => { setOpen(false); goTo('about') }}>About</button>
          {!IN_CLAUDE && <button role="menuitem" onClick={() => { setOpen(false); setConfirming(true) }}>Sign out</button>}
        </div>
      )}
      {confirming && (
        <ConfirmDialog
          title="Sign out?"
          message="Your progress stays saved on this device and in Google Drive if sync is on. You'll need to sign in again to continue."
          confirmLabel="Sign out"
          onConfirm={signOut}
          onCancel={() => setConfirming(false)}
        />
      )}
    </div>
  )
}
