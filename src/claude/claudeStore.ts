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
let markLoaded: () => void = () => {}
/** Resolves once the saved progress has been read (or couldn't be). */
export const progressLoaded = new Promise<void>(r => { markLoaded = r })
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
  try { await load() } finally { markLoaded() }
}

async function load() {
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

// ---------- Preferences (reveal-answer setting, theme, voice) ----------
// A Claude page's own browser storage can be reset when a new version loads, so these also live in the private store.
import { getUserSettings, onUserSettingsChange, updateUserSettings } from '../lib/settings'
import { applyTheme, savedTheme, THEMES, type ThemeId } from '../theme/themes'
import { getVoiceSettings, onVoiceChange, updateVoice, type VoiceSettings } from '../features/voice/speech'

type Prefs = { revealRequired?: boolean; theme?: string; voice?: Partial<Pick<VoiceSettings, 'rate' | 'engine' | 'voiceURI' | 'claudeVoice'>> }
const currentPrefs = (): Prefs => {
  const v = getVoiceSettings()
  return { revealRequired: getUserSettings().revealRequired, theme: document.documentElement.dataset.iqTheme || savedTheme(), voice: { rate: v.rate, engine: v.engine, voiceURI: v.voiceURI, claudeVoice: v.claudeVoice } }
}

async function startPrefs() {
  const [db, user] = await Promise.all([capability<Db>('db'), capability<User>('user')])
  if (!db || !user) return
  try {
    const id = await user.id()
    const doc = db.doc(`data/users/${id}/prefs`)
    const snap = await doc.get()
    if (!snap.exists && snap.metadata?.fromCache) return // unsure what's stored: don't overwrite
    if (snap.exists) {
      const p = (snap.data() ?? {}) as Prefs
      if (typeof p.revealRequired === 'boolean') updateUserSettings({ revealRequired: p.revealRequired })
      if (p.theme && THEMES.some(t => t.id === p.theme)) applyTheme(p.theme as ThemeId)
      if (p.voice) updateVoice(p.voice)
    }
    let last = JSON.stringify(currentPrefs())
    let t: ReturnType<typeof setTimeout> | undefined
    const save = () => {
      clearTimeout(t)
      t = setTimeout(() => {
        const next = JSON.stringify(currentPrefs())
        if (next === last) return
        last = next
        doc.set(JSON.parse(next) as Record<string, unknown>).catch(() => { last = '' })
      }, 800)
    }
    if (!snap.exists) { last = ''; save() }
    onUserSettingsChange(save)
    onVoiceChange(save)
    window.addEventListener('iq-theme', save)
  } catch { /* preferences stay in this browser */ }
}

if (IN_CLAUDE) void startPrefs()
