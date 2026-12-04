// Per-user profiles, kept in this browser only. Each profile has its own small progress record.
import { useSyncExternalStore } from 'react'

export interface ProfileEntry { id: string; name: string }
interface Registry { active: string; list: ProfileEntry[] }

const REG_KEY = 'interview-quest-profiles-v1'
const LEGACY_KEY = 'interview-quest-progress-v1'
export const progressKey = (id: string) => `interview-quest-progress-v2:${id}`

const slug = (name: string) => name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'user'

function loadRegistry(): Registry {
  try {
    const raw = localStorage.getItem(REG_KEY)
    if (raw) {
      const r = JSON.parse(raw) as Registry
      if (r.list?.length && r.list.some(p => p.id === r.active)) return r
    }
  } catch { /* fall through to default */ }
  const first = { id: 'shan', name: 'Shan' }
  // Carry over progress saved before profiles existed.
  try {
    const legacy = localStorage.getItem(LEGACY_KEY)
    if (legacy) { localStorage.setItem(progressKey(first.id), legacy); localStorage.removeItem(LEGACY_KEY) }
  } catch { /* storage unavailable */ }
  return { active: first.id, list: [first] }
}

let registry = loadRegistry()
const listeners = new Set<() => void>()

function persist(next: Registry) {
  registry = next
  try { localStorage.setItem(REG_KEY, JSON.stringify(next)) } catch { /* in-memory only */ }
  listeners.forEach(l => l())
}

export const activeProfileId = () => registry.active

export function useProfiles(): Registry {
  return useSyncExternalStore(cb => { listeners.add(cb); return () => listeners.delete(cb) }, () => registry)
}

export function addProfile(name: string): string {
  const clean = name.trim().slice(0, 24)
  let id = slug(clean)
  while (registry.list.some(p => p.id === id)) id += '-2'
  persist({ active: id, list: [...registry.list, { id, name: clean || 'User' }] })
  return id
}

export function setActiveProfile(id: string) {
  if (registry.list.some(p => p.id === id)) persist({ ...registry, active: id })
}

export function removeProfile(id: string) {
  if (registry.list.length < 2) return
  try { localStorage.removeItem(progressKey(id)) } catch { /* ignore */ }
  const list = registry.list.filter(p => p.id !== id)
  persist({ active: registry.active === id ? list[0].id : registry.active, list })
}

/** Make the signed-in Google account the only profile. The first sign-in on a browser adopts older local progress. */
export function adoptUser(sub: string, name: string) {
  const id = `g-${sub}`
  try {
    if (!localStorage.getItem(progressKey(id))) {
      const old = localStorage.getItem(progressKey('shan'))
      if (old) localStorage.setItem(progressKey(id), old)
    }
  } catch { /* storage unavailable */ }
  persist({ active: id, list: [{ id, name }] })
}
