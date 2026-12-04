import { useEffect, useState } from 'react'
import { connectFolder, disconnectFolder, resumeFolder, savedFolderName, syncSupported } from '../../game/fileSync'
import { useProfiles } from '../../game/profiles'

/** Keeps this user's progress in a JSON file inside a folder you pick, so other devices can use it too. */
export function SyncPanel() {
  const { active, list } = useProfiles()
  const [saved, setSaved] = useState<string | null>(null)
  const [on, setOn] = useState(false)
  const [msg, setMsg] = useState('')

  useEffect(() => { savedFolderName().then(setSaved).catch(() => {}) }, [])

  async function run(fn: () => Promise<string>) {
    try { const name = await fn(); setSaved(name); setOn(true); setMsg(`Syncing to folder “${name}”.`) }
    catch (e) { setMsg((e as Error).name === 'AbortError' ? '' : `Sync failed: ${(e as Error).message}`) }
  }

  if (!syncSupported()) {
    return <section className="card"><h2>Sync across devices</h2><p className="muted">Folder sync needs Chrome or Edge on a computer. Use Export / Import below on this browser.</p></section>
  }
  return (
    <section className="card">
      <h2>Sync across devices</h2>
      <p className="muted">
        Pick a folder that is already synced between your devices (OneDrive, Google Drive, Dropbox). Progress for <b>{list.find(p => p.id === active)?.name}</b> is
        saved there as <code>interview-quest-{active}.json</code>. On another device, choose the same folder and pick the same user name.
      </p>
      <div className="btns">
        {!on && saved && <button className="primary" onClick={() => run(resumeFolder)}>Resume sync · {saved}</button>}
        <button className={on || !saved ? 'primary' : ''} onClick={() => run(connectFolder)}>{saved ? 'Change folder' : 'Choose folder'}</button>
        {saved && <button onClick={() => disconnectFolder().then(() => { setSaved(null); setOn(false); setMsg('Sync turned off.') })}>Turn off</button>}
      </div>
      {msg && <p className="small">{msg}</p>}
    </section>
  )
}
