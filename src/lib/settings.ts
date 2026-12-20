import { useSyncExternalStore } from 'react'

export interface UserSettings {
  /** When true (default), flashcards/review hide the answer behind "Reveal answer". When false, answers show immediately. */
  revealRequired: boolean
}

const KEY = 'iq-user-settings-v1'
const DEFAULT_SETTINGS: UserSettings = { revealRequired: true }

function load(): UserSettings {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return DEFAULT_SETTINGS
    return { ...DEFAULT_SETTINGS, ...(JSON.parse(raw) as Partial<UserSettings>) }
  } catch {
    return DEFAULT_SETTINGS
  }
}

let current: UserSettings = load()
const listeners = new Set<() => void>()

export function updateUserSettings(patch: Partial<UserSettings>) {
  current = { ...current, ...patch }
  try { localStorage.setItem(KEY, JSON.stringify(current)) } catch { /* ignore */ }
  listeners.forEach(l => l())
}

export const getUserSettings = () => current
/** Subscribe to settings changes (used by the Claude page to save them). */
export function onUserSettingsChange(fn: () => void) { listeners.add(fn); return () => { listeners.delete(fn) } }

export function useUserSettings(): UserSettings {
  return useSyncExternalStore(
    cb => { listeners.add(cb); return () => listeners.delete(cb) },
    () => current,
  )
}
