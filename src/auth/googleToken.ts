// Google sign-in for the whole app: one popup gives identity (name, email, picture) and access to files the app creates in Drive.
import { currentEmail, getClientId } from './auth'

/** Identity plus drive.file: the app can only see files and folders it created itself, never the rest of the Drive. */
export const SCOPES = 'openid email profile https://www.googleapis.com/auth/drive.file'
const DRIVE_SCOPE = 'https://www.googleapis.com/auth/drive.file'
/** Asked for only when you press "Sync with Claude page": lets the app read the copies the Claude page saves in the same folder. */
const READ_SCOPE = 'https://www.googleapis.com/auth/drive.readonly'
const READ_KEY = 'iq-drive-read-v1'
let wantRead = (() => { try { return localStorage.getItem(READ_KEY) === '1' } catch { return false } })()
let readGranted = false
export const canReadClaudeCopies = () => readGranted

let token: { value: string; expires: number } | null = null

export const currentToken = () => (token && token.expires > Date.now() ? token.value : null)
export const clearToken = () => { token = null }

function loadGis(): Promise<void> {
  if (window.google?.accounts?.oauth2) return Promise.resolve()
  return new Promise((resolve, reject) => {
    const s = document.createElement('script')
    s.src = 'https://accounts.google.com/gsi/client'
    s.async = true
    s.onload = () => resolve()
    s.onerror = () => reject(new Error('Could not load Google sign-in. Check your connection.'))
    document.head.appendChild(s)
  })
}

/** How much Google may show: 'none' never shows a screen (fails if it would have to), 'quiet' only when needed, 'consent' always asks. */
export type TokenMode = 'none' | 'quiet' | 'consent'

/** Opens the Google window (must follow a click or key press). Returning users are recognised by their email, so no account chooser appears. */
export async function requestToken(mode: TokenMode = 'consent', opts: { read?: boolean } = {}): Promise<string> {
  const read = opts.read || wantRead
  const clientId = getClientId()
  if (!clientId) throw new Error('Google sign-in is not set up yet')
  await loadGis()
  return new Promise((resolve, reject) => {
    const giveUp = setTimeout(() => reject(new Error('Google did not answer. Allow pop-ups for this site, finish the Google window (Continue, then tick Google Drive and Continue), and try again.')), 120000)
    const client = window.google!.accounts.oauth2.initTokenClient({
      client_id: clientId,
      scope: read ? `${SCOPES} ${READ_SCOPE}` : SCOPES,
      include_granted_scopes: true,
      hint: currentEmail() || undefined,
      callback: r => {
        clearTimeout(giveUp)
        if (!r.access_token) return reject(new Error(r.error ? `Sign-in failed (${r.error})` : 'Sign-in failed'))
        if (!window.google!.accounts.oauth2.hasGrantedAllScopes(r, DRIVE_SCOPE)) {
          return reject(new Error('The Google Drive box was not ticked. Sign in again and tick it so your progress can be saved.'))
        }
        readGranted = window.google!.accounts.oauth2.hasGrantedAllScopes(r, READ_SCOPE)
        if (opts.read && !readGranted) return reject(new Error('The box to see your Google Drive files was not ticked, so the app can\'t read what the Claude page saved. Try again and tick it.'))
        if (readGranted !== wantRead) { wantRead = readGranted; try { localStorage.setItem(READ_KEY, readGranted ? '1' : '0') } catch { /* ignore */ } }
        token = { value: r.access_token, expires: Date.now() + (r.expires_in ?? 3600) * 1000 - 60000 }
        resolve(r.access_token)
      },
      error_callback: e => {
        clearTimeout(giveUp)
        reject(new Error(e.type === 'popup_closed' ? 'The Google window was closed before finishing.' : e.type === 'popup_failed_to_open' ? 'The Google window was blocked. Allow pop-ups for this site and try again.' : `Sign-in failed (${e.type})`))
      },
    })
    client.requestAccessToken({ prompt: mode === 'consent' ? 'consent' : mode === 'none' ? 'none' : '' })
  })
}

export interface GoogleProfile { sub: string; name?: string; email?: string; picture?: string }

export async function fetchProfile(accessToken: string): Promise<GoogleProfile> {
  const res = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', { headers: { Authorization: `Bearer ${accessToken}` } })
  if (!res.ok) throw new Error(`Could not read your Google profile (${res.status})`)
  return res.json() as Promise<GoogleProfile>
}
