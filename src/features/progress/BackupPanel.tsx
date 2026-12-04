import { useRef, useState } from 'react'
import { exportProgress, importProgress, resetProgress } from '../../game/store'

/** Export / import / reset. Progress lives only in this browser, so backups matter. */
export function BackupPanel() {
  const fileRef = useRef<HTMLInputElement>(null)
  const [msg, setMsg] = useState('')
  const [confirming, setConfirming] = useState(false)

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]
    if (!f) return
    try { await importProgress(f); setMsg('Imported and merged ✔') } catch (err) { setMsg(`Import failed: ${(err as Error).message}`) }
    e.target.value = ''
  }

  return (
    <section className="card">
      <h2>Backup</h2>
      <p className="muted">Progress is saved only in this browser. Export a backup now and then, and import it on another device.</p>
      <div className="btns">
        <button className="primary" onClick={exportProgress}>⬇ Export progress</button>
        <button onClick={() => fileRef.current?.click()}>⬆ Import progress</button>
        <input ref={fileRef} type="file" accept="application/json" hidden onChange={onFile} />
        {!confirming ? (
          <button className="danger-btn" onClick={() => setConfirming(true)}>Reset…</button>
        ) : (
          <>
            <button className="danger-btn" onClick={() => { resetProgress(); setConfirming(false); setMsg('Progress reset') }}>Yes, erase everything</button>
            <button onClick={() => setConfirming(false)}>Cancel</button>
          </>
        )}
      </div>
      {msg && <p className="small">{msg}</p>}
    </section>
  )
}
