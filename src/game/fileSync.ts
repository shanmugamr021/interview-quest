// Sync progress through a JSON file in a folder the user picks (e.g. a OneDrive or Google Drive folder).
// Uses the browser File System Access API (Chrome / Edge on desktop). No server involved.
import { activeProfileId } from './profiles'
import { mergeProgress, onProgressChange, progressSnapshot } from './store'

interface DirHandle {
  name: string
  getFileHandle(name: string, o?: { create: boolean }): Promise<{ getFile(): Promise<File>; createWritable(): Promise<{ write(d: string): Promise<void>; close(): Promise<void> }> }>
  queryPermission(o: { mode: 'readwrite' }): Promise<PermissionState>
  requestPermission(o: { mode: 'readwrite' }): Promise<PermissionState>
}

const DB = 'interview-quest-sync'
export const syncSupported = () => 'showDirectoryPicker' in window

function idb<T>(run: (s: IDBObjectStore) => IDBRequest<T>, mode: IDBTransactionMode = 'readonly'): Promise<T> {
  return new Promise((resolve, reject) => {
    const open = indexedDB.open(DB, 1)
    open.onupgradeneeded = () => open.result.createObjectStore('h')
    open.onerror = () => reject(open.error)
    open.onsuccess = () => {
      const req = run(open.result.transaction('h', mode).objectStore('h'))
      req.onsuccess = () => resolve(req.result)
      req.onerror = () => reject(req.error)
    }
  })
}

const fileName = () => `interview-quest-${activeProfileId()}.json`
let dir: DirHandle | null = null
let stopWatching: (() => void) | null = null
let timer: ReturnType<typeof setTimeout> | undefined

export const savedFolderName = async () => ((await idb<DirHandle | undefined>(s => s.get('dir')))?.name) ?? null

async function push() {
  if (!dir) return
  const f = await (await dir.getFileHandle(fileName(), { create: true })).createWritable()
  await f.write(progressSnapshot())
  await f.close()
}

async function pull() {
  if (!dir) return
  try {
    const file = await (await dir.getFileHandle(fileName())).getFile()
    mergeProgress(await file.text())
  } catch { /* no file yet: first push creates it */ }
}

async function start(handle: DirHandle) {
  dir = handle
  await pull()
  await push()
  stopWatching?.()
  stopWatching = onProgressChange(() => { clearTimeout(timer); timer = setTimeout(() => { push().catch(() => {}) }, 800) })
}

/** Choose (or re-choose) the sync folder. Must be called from a click. */
export async function connectFolder() {
  const handle = await (window as unknown as { showDirectoryPicker(o: object): Promise<DirHandle> }).showDirectoryPicker({ mode: 'readwrite' })
  await idb(s => s.put(handle, 'dir'), 'readwrite')
  await start(handle)
  return handle.name
}

/** Re-open the remembered folder after a reload. Must be called from a click (permission prompt). */
export async function resumeFolder() {
  const handle = await idb<DirHandle | undefined>(s => s.get('dir'))
  if (!handle) throw new Error('No folder saved')
  if ((await handle.queryPermission({ mode: 'readwrite' })) !== 'granted' && (await handle.requestPermission({ mode: 'readwrite' })) !== 'granted') {
    throw new Error('Folder permission denied')
  }
  await start(handle)
  return handle.name
}

/** Pull the latest file now (e.g. after switching user while sync is on). */
export async function syncNow() { await pull(); await push() }

export function disconnectFolder() {
  stopWatching?.(); stopWatching = null; dir = null
  return idb(s => s.delete('dir'), 'readwrite')
}
