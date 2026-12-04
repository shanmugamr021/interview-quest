import { useState, type ReactNode } from 'react'
import { clientIdIsBuiltIn, getClientId, setClientId, signInWithGoogle, useUser } from './auth'

/** Shows the app only after a Google sign-in. */
export function LoginGate({ children }: { children: ReactNode }) {
  const user = useUser()
  if (user) return <>{children}</>
  return <LoginScreen />
}

function LoginScreen() {
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [draft, setDraft] = useState('')
  const clientId = getClientId()

  async function signIn() {
    setBusy(true); setError('')
    try { await signInWithGoogle() } catch (e) { setError((e as Error).message) }
    setBusy(false)
  }

  return (
    <div className="login">
      <div className="card login-card">
        <div className="big-icon">🎯</div>
        <h1>Interview Quest</h1>
        <p className="muted">Sign in with Google to continue. Your progress is saved to your Google account, so it follows you to every device.</p>
        {clientId ? (
          <>
            <button className="primary login-btn" disabled={busy} onClick={signIn}>{busy ? 'Waiting for Google…' : 'Sign in with Google'}</button>
            <p className="muted small">In the Google window, press Continue, then <b>tick the Google Drive box</b> and press Continue again.</p>
          </>
        ) : (
          <div className="stack">
            <p className="small">Google sign-in is not set up yet. Paste your Google OAuth client ID (public, from Google Cloud Console → Credentials).</p>
            <input value={draft} placeholder="1234-abc.apps.googleusercontent.com" onChange={e => setDraft(e.target.value)} />
            <button className="primary" disabled={!draft.trim()} onClick={() => setClientId(draft)}>Save and continue</button>
          </div>
        )}
        {error && <p className="small" style={{ color: 'var(--bad)' }}>{error}</p>}
        {clientId && !clientIdIsBuiltIn() && <button className="ghost small" onClick={() => setClientId('')}>Change client ID</button>}
      </div>
    </div>
  )
}
