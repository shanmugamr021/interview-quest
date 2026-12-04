// Sync progress to Google Drive's hidden app-data folder. Browser only: Google Identity Services + Drive REST.
// Needs a public OAuth client ID (pasted once in the app). Scope is drive.appdata: the app cannot see other files.
import { activeProfileId } from './profiles'
import { mergeProgress, onProgressChange, progressSnapshot } from './store'

const CLIENT_KEY = 'interview-quest-google-client-id'
const SCOPE = 'https://www.googleapis.com/auth/drive.appdata'
const API = 'https://www.googleapis.com'

interface TokenResponse { access_token?: string; expires_in?: number; error?: string }
interface TokenClient { requestAccessToken(o?: { prompt?: string }): void }
declare global {
  interface Window { google?: { accounts: { oauth2: { initTokenClient(c: { client_id: string; scope: string; callback: (r: TokenResponse) => void; error_callback?: (e: { type: string }) => void }): TokenClient } } } }
}

export const getClientId = () => { try { return localStorage.getItem(CLIENT_KEY) ?? '' } catch { return '' } }
export const setClientId = (id: string) => { try { localStorage.setItem(CLIENT_KEY, id.trim()) } catch { /* ignore */ } }

let token: { value: string; expires: number } | null = null
let stop: (() => void) | null = null
let timer: ReturnType<typeof setTimeout> | undefined

function loadGis(): Promise<void> {
  if (window.google) return Promise.resolve()
  return new Promise((resolve, reject) => {
    const s = document.createElement('script')
    s.src = 'https://accounts.google.com/gsi/client'
    s.onload = () => resolve()
    s.onerror = () => reject(new Error('Could not load Google sign-in'))
    document.head.appendChild(s)
  })
}

async function signIn(): Promise<string> {
  const clientId = getClientId()
  if (!clientId) throw new Error('Paste your Google client ID first')
  await loadGis()
  return new Promise((resolve, reject) => {
    const client = window.google!.accounts.oauth2.initTokenClient({
      client_id: clientId,
      scope: SCOPE,
      callback: r => {
        if (r.access_token) {
          token = { value: r.access_token, expires: Date.now() + (r.expires_in ?? 3600) * 1000 - 60000 }
          resolve(r.access_token)
        } else reject(new Error(r.error ?? 'Sign-in failed'))
      },
      error_callback: e => reject(new Error(e.type === 'popup_closed' ? 'Sign-in window closed' : `Sign-in failed (${e.type})`)),
    })
    client.requestAccessToken({ prompt: token ? '' : 'consent' })
  })
}

async function authed(path: string, init: RequestInit = {}, retry = true): Promise<Response> {
  if (!token || token.expires < Date.now()) await signIn()
  const res = await fetch(`${API}${path}`, { ...init, headers: { ...init.headers, Authorization: `Bearer ${token!.value}` } })
  if (res.status === 401 && retry) { token = null; return authed(path, init, false) }
  if (!res.ok) throw new Error(`Drive error ${res.status}`)
  return res
}

const fileName = () => `interview-quest-${activeProfileId()}.json`

async function findId(): Promise<string | null> {
  const q = encodeURIComponent(`name='${fileName()}'`)
  const res = await authed(`/drive/v3/files?spaces=appDataFolder&q=${q}&fields=files(id)`)
  return ((await res.json()) as { files: { id: string }[] }).files[0]?.id ?? null
}

async function push() {
  const id = await findId()
  const body = progressSnapshot()
  if (id) {
    await authed(`/upload/drive/v3/files/${id}?uploadType=media`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body })
    return
  }
  const boundary = 'iq' + Math.random().toString(36).slice(2)
  const meta = JSON.stringify({ name: fileName(), parents: ['appDataFolder'], mimeType: 'application/json' })
  const multipart = `--${boundary}\r\nContent-Type: application/json\r\n\r\n${meta}\r\n--${boundary}\r\nContent-Type: application/json\r\n\r\n${body}\r\n--${boundary}--`
  await authed('/upload/drive/v3/files?uploadType=multipart', { method: 'POST', headers: { 'Content-Type': `multipart/related; boundary=${boundary}` }, body: multipart })
}

async function pull() {
  const id = await findId()
  if (id) mergeProgress(await (await authed(`/drive/v3/files/${id}?alt=media`)).text())
}

/** Sign in (must run from a click), merge the Drive copy, then keep it updated after each change. */
export async function connectDrive() {
  await signIn()
  await pull()
  await push()
  try { localStorage.setItem('interview-quest-drive-on', '1') } catch { /* ignore */ }
  stop?.()
  stop = onProgressChange(() => { clearTimeout(timer); timer = setTimeout(() => { push().catch(() => {}) }, 1500) })
}

export const wasConnected = () => { try { return localStorage.getItem('interview-quest-drive-on') === '1' } catch { return false } }

export function disconnectDrive() {
  stop?.(); stop = null; token = null
  try { localStorage.removeItem('interview-quest-drive-on') } catch { /* ignore */ }
}
