// Saves the full progress record to a visible "Interview Quest" folder in the user's Google Drive.
// Scope is drive.file: the app can only see files and folders it created. Browser only: Drive REST with the sign-in token.
import { useSyncExternalStore } from 'react'
import { canReadClaudeCopies, clearToken, currentToken, requestToken, type TokenMode } from '../auth/googleToken'
import { mergeProgress, onProgressChange, progressSnapshot } from './store'
import { IN_CLAUDE } from '../claude/runtime'

const API = 'https://www.googleapis.com'
const FOLDER_NAME = 'Interview Quest'
const FOLDER_MIME = 'application/vnd.google-apps.folder'
const PROGRESS_FILE = 'progress.json'
const APP_PROP = { app: 'interview-quest' }

export interface DriveFileInfo { name: string; modified: string; size: number }
export interface SyncState { claudeAt: number | null; claudeFile: string; syncing: boolean; connecting: boolean; lastAt: number | null; error: string; folderId: string; files: DriveFileInfo[] }

let stop: (() => void) | null = null
let timer: ReturnType<typeof setTimeout> | undefined
let folderId = ''
let backupsId = ''
let backedUpDay = ''
let state: SyncState = { claudeAt: null, claudeFile: '', syncing: false, connecting: false, lastAt: null, error: '', folderId: '', files: [] }
const listeners = new Set<() => void>()
const set = (patch: Partial<SyncState>) => { state = { ...state, ...patch }; listeners.forEach(l => l()) }

export const isSyncing = () => state.syncing
/** React hook: Drive sync status, the folder id and the files saved there. */
export const useSyncState = (): SyncState => useSyncExternalStore(cb => { listeners.add(cb); return () => listeners.delete(cb) }, () => state)
export const folderUrl = (id: string) => `https://drive.google.com/drive/folders/${id}`

async function authed(path: string, init: RequestInit = {}): Promise<Response> {
  const token = currentToken()
  if (!token) throw new Error('Drive access expired')
  const res = await fetch(`${API}${path}`, { ...init, headers: { ...init.headers, Authorization: `Bearer ${token}` } })
  if (res.status === 401) { clearToken(); throw new Error('Drive access expired') }
  if (res.status === 403) throw new Error('Google Drive refused access (403). Sign out, sign in again and tick the Drive permission.')
  if (!res.ok) throw new Error(`Drive error ${res.status}`)
  return res
}

const list = async (q: string, fields = 'files(id,name)') =>
  ((await (await authed(`/drive/v3/files?q=${encodeURIComponent(q)}&fields=${encodeURIComponent(fields)}&pageSize=100`)).json()) as { files: { id: string; name: string; modifiedTime?: string; size?: string; mimeType?: string }[] }).files

async function ensureFolder(name: string, parent?: string): Promise<string> {
  const inParent = parent ? ` and '${parent}' in parents` : ''
  const found = await list(`mimeType='${FOLDER_MIME}' and name='${name}' and trashed=false${inParent}`)
  if (found[0]) return found[0].id
  const meta = { name, mimeType: FOLDER_MIME, parents: parent ? [parent] : undefined, appProperties: APP_PROP }
  const res = await authed('/drive/v3/files?fields=id', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(meta) })
  return ((await res.json()) as { id: string }).id
}

/** Create or overwrite a JSON file inside a folder. Returns the file id. */
async function upsert(name: string, parent: string, body: string): Promise<string> {
  const found = await list(`name='${name}' and '${parent}' in parents and trashed=false`)
  if (found[0]) {
    await authed(`/upload/drive/v3/files/${found[0].id}?uploadType=media`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body })
    return found[0].id
  }
  const boundary = 'iq' + Math.random().toString(36).slice(2)
  const meta = JSON.stringify({ name, parents: [parent], mimeType: 'application/json', appProperties: APP_PROP })
  const multipart = `--${boundary}\r\nContent-Type: application/json\r\n\r\n${meta}\r\n--${boundary}\r\nContent-Type: application/json\r\n\r\n${body}\r\n--${boundary}--`
  const res = await authed('/upload/drive/v3/files?uploadType=multipart&fields=id', { method: 'POST', headers: { 'Content-Type': `multipart/related; boundary=${boundary}` }, body: multipart })
  return ((await res.json()) as { id: string }).id
}

async function refreshFiles() {
  const files = await list(`'${folderId}' in parents and trashed=false`, 'files(id,name,modifiedTime,size,mimeType)')
  const info: DriveFileInfo[] = files.filter(f => f.mimeType !== FOLDER_MIME).map(f => ({ name: f.name, modified: f.modifiedTime ?? '', size: Number(f.size ?? 0) }))
  const backups = await list(`'${backupsId}' in parents and trashed=false`)
  if (backups.length) info.push({ name: `Backups/ (${backups.length} daily copies)`, modified: '', size: 0 })
  set({ files: info.sort((a, b) => a.name.localeCompare(b.name)) })
}

async function push() {
  const body = progressSnapshot()
  await upsert(PROGRESS_FILE, folderId, body)
  const day = new Date().toISOString().slice(0, 10)
  if (backedUpDay !== day) { // one dated copy per day, never deleted
    await upsert(`progress-${day}.json`, backupsId, body)
    backedUpDay = day
  }
  set({ lastAt: Date.now(), error: '' })
  await refreshFiles()
}

async function pull() {
  const found = await list(`name='${PROGRESS_FILE}' and '${folderId}' in parents and trashed=false`)
  if (found[0]) mergeProgress(await (await authed(`/drive/v3/files/${found[0].id}?alt=media`)).text())
}

/** Merge the newest copy the Claude page saved in the same folder (needs the read permission from "Sync with Claude page"). */
async function pullClaude() {
  if (!canReadClaudeCopies()) return
  const files = await list(`name contains 'progress-from-claude' and '${folderId}' in parents and trashed=false`, 'files(id,name,modifiedTime)')
  const newest = files.sort((a, b) => (b.modifiedTime ?? '').localeCompare(a.modifiedTime ?? ''))[0]
  if (!newest) return
  mergeProgress(await (await authed(`/drive/v3/files/${newest.id}?alt=media`)).text())
  set({ claudeAt: Date.now(), claudeFile: newest.name })
}

/** Button: ask once for permission to read the Claude page's copies, merge the newest, then save. Must follow a click. */
export async function syncWithClaude() {
  set({ connecting: true, error: '' })
  try {
    await requestToken('quiet', { read: true })
    if (!folderId) await startSync()
    else { await pull(); await pullClaude(); await push() }
    set({ connecting: false })
  } catch (e) {
    set({ connecting: false, error: (e as Error).message })
    throw e
  }
}

const flush = () => { clearTimeout(timer); timer = undefined; push().catch(e => set({ error: (e as Error).message })) }
const onHide = () => { if (document.visibilityState === 'hidden' && timer) flush() }

/** Merge the Drive copy, save ours, then keep saving after each change. Needs a valid token (call after sign-in). */
export async function startSync() {
  if (IN_CLAUDE) return // the Claude page saves to its own store (src/claude/claudeStore.ts)
  try {
    folderId = await ensureFolder(FOLDER_NAME)
    backupsId = await ensureFolder('Backups', folderId)
    set({ folderId })
    await pull()
    await pullClaude().catch(() => { /* reading the Claude page's copy is optional */ })
    await push()
    stop?.()
    stop = onProgressChange(() => { clearTimeout(timer); timer = setTimeout(flush, 1500) })
    document.addEventListener('visibilitychange', onHide)
    set({ syncing: true, error: '' })
  } catch (e) {
    set({ syncing: false, error: (e as Error).message })
    throw e
  }
}

/**
 * Get a fresh token, then start syncing again. Must follow a click or key press.
 * 'auto' (first click after a reload) never shows a Google screen and stays quiet if it cannot,
 * 'reconnect' (the Reconnect button) shows Google only if it has to, 'consent' (Retry) always asks.
 */
export type ResumeMode = 'auto' | 'reconnect' | 'consent'
const TOKEN_MODE: Record<ResumeMode, TokenMode> = { auto: 'none', reconnect: 'quiet', consent: 'consent' }

let inflight: Promise<void> | null = null
export function resumeSync(mode: ResumeMode = 'reconnect'): Promise<void> {
  if (IN_CLAUDE) return Promise.resolve()
  inflight ??= doResume(mode).finally(() => { inflight = null })
  return inflight
}

async function doResume(mode: ResumeMode) {
  set({ connecting: true, error: '' })
  try {
    if (!currentToken()) await requestToken(TOKEN_MODE[mode])
    await startSync()
    set({ connecting: false })
  } catch (e) {
    // A quiet attempt that needs the user is not an error: the Reconnect bar stays and nothing nags.
    set({ syncing: false, connecting: false, error: mode === 'auto' ? '' : (e as Error).message })
    if (mode !== 'auto') throw e
  }
}

export function stopSync() {
  stop?.(); stop = null
  clearTimeout(timer); timer = undefined
  document.removeEventListener('visibilitychange', onHide)
  clearToken()
  folderId = ''; backupsId = ''; backedUpDay = ''
  set({ syncing: false, connecting: false, lastAt: null, error: '', folderId: '', files: [] })
}
