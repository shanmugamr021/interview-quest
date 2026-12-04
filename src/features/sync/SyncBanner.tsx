import { useState } from 'react'
import { HelpTip } from '../../components/ui/HelpTip'
import { connectDrive, useSyncing } from '../../game/driveSync'

/** Home card shown until Drive sync is on: progress is otherwise stored per browser address (localhost and the live site are separate). */
export function SyncBanner() {
  const syncing = useSyncing()
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)
  if (syncing) return null

  async function turnOn() {
    setBusy(true); setMsg('Opening Google…')
    try { await connectDrive(setMsg); setMsg('') } catch (e) { setMsg((e as Error).message) }
    setBusy(false)
  }

  return (
    <section className="card sync-banner">
      <div className="grow">
        <h2>☁️ Keep your progress in sync <HelpTip id="sync" /></h2>
        <p className="muted">Your points are saved in this browser only. The live site and your local copy are different places, so they can show different points. Turn on Google Drive sync to share one progress file everywhere.</p>
        {msg && <p className="small">{msg}</p>}
      </div>
      <button className="primary" disabled={busy} onClick={turnOn}>Turn on sync</button>
    </section>
  )
}
