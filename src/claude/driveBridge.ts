// Keeps the Claude page and the GitHub Pages app in step through the "Interview Quest" folder in Google Drive.
// Reads the GitHub app's progress.json (it rewrites that file after every change) and merges it in.
// Writes a dated "progress-from-claude-…json" copy there, which the GitHub app reads back and merges.
// Claude's Drive connector can add files but not change their contents, so each sync adds a new small file.
import { useSyncExternalStore } from 'react'
import { mergeProgress, onProgressChange, progressSnapshot } from '../game/store'
import { IN_CLAUDE, capability } from './runtime'
import { progressLoaded } from './claudeStore'

const FOLDER_NAME = 'Interview Quest'
const SERVERS = ['Google Drive', 'Google Drive 27b7d555'] // the connector that sees the folder is used
const AUTO_PUSH_MS = 20 * 60 * 1000

type Result = { payload?: unknown; content?: { type?: string; text?: string; resource?: { blob?: string; text?: string } }[] }
type Mcp = { callTool: (server: string, tool: string, input: Record<string, unknown>) => Promise<Result> }
type DFile = { id: string; title?: string; name?: string; modifiedTime?: string; mimeType?: string }

export interface BridgeState { cleaned: number; available: boolean; busy: boolean; lastPull: number | null; lastPush: number | null; error: string; note: string }
let state: BridgeState = { cleaned: 0, available: false, busy: false, lastPull: null, lastPush: null, error: '', note: '' }
const listeners = new Set<() => void>()
const set = (p: Partial<BridgeState>) => { state = { ...state, ...p }; listeners.forEach(l => l()) }
export const useBridge = () => useSyncExternalStore(cb => { listeners.add(cb); return () => { listeners.delete(cb) } }, () => state)

let mcp: Mcp | null = null
let server = ''
let folderId = ''
let dirty = false
let lastPushedBody = ''

const payloadOf = (r: Result): unknown => {
  if (r?.payload !== undefined) return r.payload
  const t = r?.content?.find(c => c.type === 'text')?.text
  if (t) { try { return JSON.parse(t) } catch { return t } }
  return undefined
}
const filesOf = (r: Result): DFile[] => {
  const p = payloadOf(r) as { files?: DFile[] } | undefined
  return Array.isArray(p?.files) ? p!.files! : []
}
const fromB64 = (b: string) => new TextDecoder().decode(Uint8Array.from(atob(b.replace(/\s/g, '')), c => c.charCodeAt(0)))

/** The file's text, whatever shape the connector returns it in. */
function textOf(r: Result): string {
  for (const c of r?.content ?? []) {
    if (c.resource?.blob) return fromB64(c.resource.blob)
    if (c.resource?.text) return c.resource.text
  }
  const p = payloadOf(r) as { content?: string } | string | undefined
  const raw = typeof p === 'string' ? p : p?.content
  if (typeof raw !== 'string') throw new Error('The Drive file came back empty')
  const s = raw.trim()
  if (s.startsWith('{')) return s
  return fromB64(s)
}

async function call(tool: string, input: Record<string, unknown>) {
  return mcp!.callTool(server, tool, input)
}

async function findFolder(): Promise<boolean> {
  for (const s of SERVERS) {
    try {
      const r = await mcp!.callTool(s, 'search_files', { query: `title = '${FOLDER_NAME}' and mimeType = 'application/vnd.google-apps.folder' and trashed = false`, excludeContentSnippets: true })
      for (const f of filesOf(r)) {
        const kids = filesOf(await mcp!.callTool(s, 'search_files', { query: `parentId = '${f.id}' and title = 'progress.json'`, excludeContentSnippets: true }))
        if (kids.length) { server = s; folderId = f.id; return true }
      }
    } catch { /* this connector isn't connected, or can't see the folder */ }
  }
  return false
}

/** Merge the newest copy saved by the GitHub Pages app. */
export async function pullFromDrive() {
  if (!mcp || !folderId) return
  const files = filesOf(await call('search_files', { query: `parentId = '${folderId}' and title = 'progress.json'`, excludeContentSnippets: true }))
  if (!files[0]) return
  mergeProgress(textOf(await call('download_file_content', { fileId: files[0].id })))
  set({ lastPull: Date.now() })
}

/** Add a dated copy of this page's progress for the GitHub Pages app to read. */
export async function pushToDrive(force = false) {
  if (!mcp || !folderId) return
  const body = progressSnapshot()
  if (!force && body === lastPushedBody) return
  const stamp = new Date().toISOString().slice(0, 16).replace(':', '-')
  await call('create_file', { title: `progress-from-claude-${stamp}.json`, parentId: folderId, contentMimeType: 'application/json', textContent: body, disableConversionToGoogleType: true })
  lastPushedBody = body
  dirty = false
  set({ lastPush: Date.now() })
  await cleanOldCopies().catch(() => { /* cleanup is optional */ })
}

const KEEP_NEWEST = 7
const KEEP_DAYS = 14

/**
 * Old sync copies made by this page go to Drive's trash (recoverable for 30 days).
 * Only "progress-from-claude-…" files in the Interview Quest folder: never progress.json, the Backups folder or anything else.
 * Keeps the newest 7, and every copy from the last 14 days.
 */
async function cleanOldCopies() {
  const files = filesOf(await call('search_files', { query: `parentId = '${folderId}' and title contains 'progress-from-claude-' and trashed = false`, excludeContentSnippets: true, pageSize: 100 }))
    .filter(f => /^progress-from-claude-[\dT-]+\.json$/.test(f.title ?? f.name ?? ''))
    .sort((a, b) => (b.modifiedTime ?? '').localeCompare(a.modifiedTime ?? ''))
  const cutoff = new Date(Date.now() - KEEP_DAYS * 86400000).toISOString()
  const old = files.slice(KEEP_NEWEST).filter(f => (f.modifiedTime ?? '') && (f.modifiedTime ?? '') < cutoff)
  let n = 0
  for (const f of old) {
    try { await call('trash_file', { fileId: f.id }); n++ } catch { /* leave it for next time */ }
  }
  if (n) set({ cleaned: state.cleaned + n })
}

/** Sync now: read the GitHub app's copy, merge, then save ours. */
export async function syncNow() {
  if (state.busy) return
  set({ busy: true, error: '' })
  try {
    if (!folderId && !(await findFolder())) throw new Error('Could not find the "Interview Quest" folder in your Google Drive. Check that Google Drive is connected in Claude.')
    await pullFromDrive()
    await pushToDrive(true)
    set({ busy: false, available: true, note: '' })
  } catch (e) {
    const err = e as { code?: string; message?: string }
    set({ busy: false, error: err.code === 'not_granted' ? 'Google Drive is not allowed on this page yet. Press Sync now and allow it when Claude asks.' : (err.message || 'Drive sync failed') })
  }
}

async function start() {
  mcp = await capability<Mcp>('mcp')
  if (!mcp) { set({ note: 'Google Drive sync is not available in this view.' }); return }
  set({ available: true })
  try {
    if (!(await findFolder())) { set({ note: 'Press Sync now to connect your Google Drive.' }); return }
    await pullFromDrive()
  } catch { set({ note: 'Press Sync now to connect your Google Drive.' }) }
  onProgressChange(() => { dirty = true })
  setInterval(() => { if (dirty && (!state.lastPush || Date.now() - state.lastPush > AUTO_PUSH_MS)) void pushToDrive().catch(() => {}) }, 60 * 1000)
}

// Wait for the page's own store to load first, so Drive merges into the saved progress.
if (IN_CLAUDE) void progressLoaded.then(start)
