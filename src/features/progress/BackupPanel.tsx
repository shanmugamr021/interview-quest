import { useRef, useState } from 'react'
import { exportProgress, importProgress, progressSnapshot, resetProgress } from '../../game/store'
import { IN_CLAUDE } from '../../claude/runtime'

/** Export / import / reset: a manual safety net next to automatic Drive saving. */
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
      <p className="muted">A manual backup file, in case you ever need one. Import merges it with your current progress.</p>
      <div className="btns">
        <button className="primary" onClick={() => { exportProgress().then(() => setMsg(IN_CLAUDE ? 'Saved ✔' : ''), e => setMsg((e as Error).message)) }}>⬇ Export progress</button>
        {IN_CLAUDE && <button onClick={() => { navigator.clipboard.writeText(progressSnapshot()).then(() => setMsg('Copied ✔ Paste it into a file to keep it.'), () => setMsg('Copy did not work here.')) }}>Copy progress</button>}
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
