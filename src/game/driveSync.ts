// Saves progress to Google Drive's hidden app-data folder after sign-in. Browser only: Drive REST with the token from sign-in.
import { useSyncExternalStore } from 'react'
import { clearToken, currentToken, requestToken } from '../auth/googleToken'
import { activeProfileId } from './profiles'
import { mergeProgress, onProgressChange, progressSnapshot } from './store'

const API = 'https://www.googleapis.com'

export interface SyncState { syncing: boolean; lastAt: number | null; error: string; file: string }

let stop: (() => void) | null = null
let timer: ReturnType<typeof setTimeout> | undefined
let state: SyncState = { syncing: false, lastAt: null, error: '', file: '' }
const listeners = new Set<() => void>()
const set = (patch: Partial<SyncState>) => { state = { ...state, ...patch }; listeners.forEach(l => l()) }

export const isSyncing = () => state.syncing
/** React hook: current Drive sync status (running, last time saved, last error). */
export const useSyncState = (): SyncState => useSyncExternalStore(cb => { listeners.add(cb); return () => listeners.delete(cb) }, () => state)

const fileName = () => `interview-quest-${activeProfileId()}.json`

async function authed(path: string, init: RequestInit = {}): Promise<Response> {
  const token = currentToken()
  if (!token) throw new Error('Drive access expired')
  const res = await fetch(`${API}${path}`, { ...init, headers: { ...init.headers, Authorization: `Bearer ${token}` } })
  if (res.status === 401) { clearToken(); throw new Error('Drive access expired') }
  if (res.status === 403) throw new Error('Google Drive refused access (403). Sign out, sign in again and tick the Drive permission.')
  if (!res.ok) throw new Error(`Drive error ${res.status}`)
  return res
}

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
  } else {
    const boundary = 'iq' + Math.random().toString(36).slice(2)
    const meta = JSON.stringify({ name: fileName(), parents: ['appDataFolder'], mimeType: 'application/json' })
    const multipart = `--${boundary}\r\nContent-Type: application/json\r\n\r\n${meta}\r\n--${boundary}\r\nContent-Type: application/json\r\n\r\n${body}\r\n--${boundary}--`
    await authed('/upload/drive/v3/files?uploadType=multipart', { method: 'POST', headers: { 'Content-Type': `multipart/related; boundary=${boundary}` }, body: multipart })
  }
  set({ lastAt: Date.now(), error: '' })
}

async function pull() {
  const id = await findId()
  if (id) mergeProgress(await (await authed(`/drive/v3/files/${id}?alt=media`)).text())
}

/** Merge the Drive copy, save ours, then keep saving after each change. Needs a valid token (call after sign-in). */
export async function startSync() {
  try {
    await pull()
    await push()
    stop?.()
    stop = onProgressChange(() => {
      clearTimeout(timer)
      timer = setTimeout(() => { push().catch(e => set({ error: (e as Error).message })) }, 1500)
    })
    set({ syncing: true, error: '', file: fileName() })
  } catch (e) {
    set({ syncing: false, error: (e as Error).message })
    throw e
  }
}

/** Get a fresh token without the consent screen, then start syncing again. Must follow a click or key press. */
export async function resumeSync() {
  try {
    if (!currentToken()) await requestToken(true)
    await startSync()
  } catch (e) {
    set({ syncing: false, error: (e as Error).message })
    throw e
  }
}

export function stopSync() {
  stop?.(); stop = null
  clearTimeout(timer)
  clearToken()
  set({ syncing: false, lastAt: null, error: '' })
}
