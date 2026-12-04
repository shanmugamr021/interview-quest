// Sync progress to Google Drive's hidden app-data folder. Browser only: Google Identity Services + Drive REST.
// Needs a public OAuth client ID (pasted once in the app). Scope is drive.appdata: the app cannot see other files.
import { useSyncExternalStore } from 'react'
import { getClientId } from '../auth/auth'
import { activeProfileId } from './profiles'
import { mergeProgress, onProgressChange, progressSnapshot } from './store'

const SCOPE = 'https://www.googleapis.com/auth/drive.appdata'
const API = 'https://www.googleapis.com'



let token: { value: string; expires: number } | null = null
let stop: (() => void) | null = null
let timer: ReturnType<typeof setTimeout> | undefined

// Whether Drive sync is running in this tab, so the UI can show it.
const listeners = new Set<() => void>()
const emit = () => listeners.forEach(l => l())
export const isSyncing = () => stop !== null
/** React hook: true while Drive sync is active in this tab. */
export const useSyncing = () => useSyncExternalStore(cb => { listeners.add(cb); return () => listeners.delete(cb) }, isSyncing)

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
    const giveUp = setTimeout(() => reject(new Error('Google did not answer. Allow pop-ups for this site, finish the Google window (Continue, then Allow), and try again.')), 90000)
    const client = window.google!.accounts.oauth2.initTokenClient({
      client_id: clientId,
      scope: SCOPE,
      callback: r => {
        clearTimeout(giveUp)
        if (r.access_token && !window.google!.accounts.oauth2.hasGrantedAllScopes(r, SCOPE)) {
          reject(new Error('The Google Drive box was not ticked. Press sync again and tick the Drive permission before Continue.'))
        } else if (r.access_token) {
          token = { value: r.access_token, expires: Date.now() + (r.expires_in ?? 3600) * 1000 - 60000 }
          resolve(r.access_token)
        } else reject(new Error(r.error ?? 'Sign-in failed'))
      },
      error_callback: e => {
        clearTimeout(giveUp)
        reject(new Error(e.type === 'popup_closed' ? 'Sign-in window closed' : e.type === 'popup_failed_to_open' ? 'The Google window was blocked. Allow pop-ups for this site and try again.' : `Sign-in failed (${e.type})`))
      },
    })
    client.requestAccessToken({ prompt: token || wasConnected() ? '' : 'consent' })
  })
}

async function authed(path: string, init: RequestInit = {}, retry = true): Promise<Response> {
  if (!token || token.expires < Date.now()) await signIn()
  const res = await fetch(`${API}${path}`, { ...init, headers: { ...init.headers, Authorization: `Bearer ${token!.value}` } })
  if (res.status === 401 && retry) { token = null; return authed(path, init, false) }
  if (res.status === 403) throw new Error('Google Drive refused access (403). Run sync again and tick the Drive permission in the Google window.')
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
export async function connectDrive(onStep: (text: string) => void = () => {}) {
  onStep('Waiting for Google. Finish the window that opened: Continue, then Allow.')
  await signIn()
  onStep('Reading your Drive copy…')
  await pull()
  onStep('Saving to Drive…')
  await push()
  try { localStorage.setItem('interview-quest-drive-on', '1') } catch { /* ignore */ }
  stop?.()
  stop = onProgressChange(() => { clearTimeout(timer); timer = setTimeout(() => { push().catch(() => {}) }, 1500) })
  emit()
}

export const wasConnected = () => { try { return localStorage.getItem('interview-quest-drive-on') === '1' } catch { return false } }

export function disconnectDrive() {
  stop?.(); stop = null; token = null
  try { localStorage.removeItem('interview-quest-drive-on') } catch { /* ignore */ }
  emit()
}
