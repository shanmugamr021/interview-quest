// Keeps progress in the Claude page's own private store (db, under data/users/<you>/).
// Same merge rules as the old Drive sync: the stored copy is merged in once, then every change is saved.
import { useSyncExternalStore } from 'react'
import { mergeProgress, onProgressChange, progressSnapshot } from '../game/store'
import { IN_CLAUDE, capability } from './runtime'

type Snap = { exists: boolean; data: () => Record<string, unknown> | undefined; metadata?: { fromCache?: boolean } }
type DocRef = { get: () => Promise<Snap>; set: (v: Record<string, unknown>) => Promise<void> }
type Db = { doc: (path: string) => DocRef }
type User = { id: () => Promise<string> }

export interface SaveState { ready: boolean; saving: boolean; lastAt: number | null; error: string }
let state: SaveState = { ready: false, saving: false, lastAt: null, error: '' }
const listeners = new Set<() => void>()
const set = (p: Partial<SaveState>) => { state = { ...state, ...p }; listeners.forEach(l => l()) }
export const useSaveState = () => useSyncExternalStore(cb => { listeners.add(cb); return () => { listeners.delete(cb) } }, () => state)

let ref: DocRef | null = null
let timer: ReturnType<typeof setTimeout> | undefined
let writing = false
let again = false

async function push() {
  if (!ref) return
  if (writing) { again = true; return }
  writing = true; set({ saving: true })
  try {
    await ref.set({ json: progressSnapshot(), at: Date.now() })
    set({ saving: false, lastAt: Date.now(), error: '' })
  } catch (e) {
    set({ saving: false, error: `Couldn't save to Claude just now (${(e as { code?: string }).code ?? (e as Error).message}). Your progress is kept in this browser and will save on the next change.` })
  } finally {
    writing = false
    if (again) { again = false; void push() }
  }
}

async function start() {
  const [db, user] = await Promise.all([capability<Db>('db'), capability<User>('user')])
  if (!db || !user) { set({ error: 'Saving to Claude is not available in this view. Progress stays in this browser.' }); return }
  try {
    const id = await user.id()
    const doc = db.doc(`data/users/${id}/progress`)
    let snap: Snap | null = null
    for (let i = 0; i < 3; i++) { // a cached "not found" doesn't mean nothing is stored
      snap = await doc.get()
      if (snap.exists || !snap.metadata?.fromCache) break
      await new Promise(r => setTimeout(r, 1500))
    }
    if (snap?.exists) {
      const json = snap.data()?.json
      if (typeof json === 'string' && json) mergeProgress(json)
    } else if (snap?.metadata?.fromCache) {
      set({ error: 'Could not reach your saved progress yet. Reload the page to try again; nothing was overwritten.' })
      return
    }
    ref = doc
    set({ ready: true })
    await push()
    onProgressChange(() => { clearTimeout(timer); timer = setTimeout(() => void push(), 1200) })
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && timer) { clearTimeout(timer); timer = undefined; void push() } })
  } catch (e) {
    set({ error: `Couldn't load saved progress (${(e as Error).message}). Progress stays in this browser.` })
  }
}

if (IN_CLAUDE) void start()
