import { useEffect, useRef, useState, type ReactNode } from 'react'
import { clientIdIsBuiltIn, getClientId, handleCredential, setClientId, useUser } from './auth'

function loadGoogle(): Promise<void> {
  if (window.google?.accounts?.id) return Promise.resolve()
  return new Promise((resolve, reject) => {
    const s = document.createElement('script')
    s.src = 'https://accounts.google.com/gsi/client'
    s.async = true
    s.onload = () => resolve()
    s.onerror = () => reject(new Error('Could not load Google sign-in. Check your connection.'))
    document.head.appendChild(s)
  })
}

/** Shows the app only after a Google sign-in. */
export function LoginGate({ children }: { children: ReactNode }) {
  const user = useUser()
  if (user) return <>{children}</>
  return <LoginScreen />
}

function LoginScreen() {
  const btn = useRef<HTMLDivElement>(null)
  const [error, setError] = useState('')
  const [draft, setDraft] = useState('')
  const clientId = getClientId()

  useEffect(() => {
    if (!clientId || !btn.current) return
    let cancelled = false
    loadGoogle().then(() => {
      if (cancelled || !btn.current) return
      window.google!.accounts.id!.initialize({ client_id: clientId, callback: r => handleCredential(r.credential), auto_select: true })
      window.google!.accounts.id!.renderButton(btn.current, { theme: 'outline', size: 'large', shape: 'pill', text: 'signin_with', width: 280 })
    }).catch(e => setError((e as Error).message))
    return () => { cancelled = true }
  }, [clientId])

  return (
    <div className="login">
      <div className="card login-card">
        <div className="big-icon">🎯</div>
        <h1>Interview Quest</h1>
        <p className="muted">Sign in with Google to continue. Your progress is saved per Google account.</p>
        {clientId ? (
          <div ref={btn} className="login-btn" />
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
