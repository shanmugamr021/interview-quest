import { useState } from 'react'
import { connectDrive, disconnectDrive, useSyncing, wasConnected } from '../../game/driveSync'
import { HelpTip } from '../../components/ui/HelpTip'

/** Sign in with Google and keep progress in the app's hidden Google Drive folder. */
export function DrivePanel() {
  const on = useSyncing()
  const [msg, setMsg] = useState('')
  const returning = wasConnected()

  async function connect() {
    setMsg('Opening Google sign-in…')
    try { await connectDrive(setMsg); setMsg('Connected. Progress now saves to your Google Drive.') }
    catch (e) { setMsg((e as Error).message) }
  }

  return (
    <section className="card">
      <h2>Google Drive sync <HelpTip id="sync" /></h2>
      <p className="muted">
        Keep progress in a hidden app folder in your Google Drive so every device you sign in on shares it. The app can’t see your other files.
      </p>
      <div className="btns">
        <button className="primary" onClick={connect}>{on ? 'Sync now' : returning ? 'Reconnect Google Drive' : 'Sign in with Google'}</button>
        {(on || returning) && <button onClick={() => { disconnectDrive(); setMsg('Disconnected. Your Drive file is untouched.') }}>Disconnect</button>}
      </div>
      {msg && <p className="small">{msg}</p>}
    </section>
  )
}
