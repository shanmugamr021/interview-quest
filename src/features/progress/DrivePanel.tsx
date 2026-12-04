import { useState } from 'react'
import { connectDrive, disconnectDrive, getClientId, setClientId, wasConnected } from '../../game/driveSync'

/** Sign in with Google and keep progress in the app's hidden Google Drive folder. */
export function DrivePanel() {
  const [clientId, setId] = useState(getClientId())
  const [on, setOn] = useState(false)
  const [msg, setMsg] = useState('')
  const returning = wasConnected()

  async function connect() {
    setClientId(clientId)
    setMsg('Opening Google sign-in…')
    try { await connectDrive(); setOn(true); setMsg('Connected. Progress now saves to your Google Drive.') }
    catch (e) { setMsg((e as Error).message) }
  }

  return (
    <section className="card">
      <h2>Google Drive sync</h2>
      <p className="muted">
        Sign in with Google to keep progress in a hidden app folder in your Drive. The app can’t see your other files. Use the same Google account and user name on each device.
      </p>
      <label className="small">Google client ID (public, from Google Cloud Console)
        <input value={clientId} onChange={e => setId(e.target.value)} placeholder="1234-abc.apps.googleusercontent.com" style={{ width: '100%' }} />
      </label>
      <div className="btns">
        <button className="primary" disabled={!clientId.trim()} onClick={connect}>{on ? 'Sync now' : returning ? 'Reconnect Google Drive' : 'Sign in with Google'}</button>
        {(on || returning) && <button onClick={() => { disconnectDrive(); setOn(false); setMsg('Disconnected. Your Drive file is untouched.') }}>Disconnect</button>}
      </div>
      {msg && <p className="small">{msg}</p>}
    </section>
  )
}
