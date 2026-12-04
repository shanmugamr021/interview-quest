// Google sign-in (Google Identity Services). Browser only: the ID token is decoded here, not verified by a server.
import { useSyncExternalStore } from 'react'
import { adoptUser } from '../game/profiles'
import { reloadForProfile } from '../game/store'

export interface User { sub: string; name: string; email: string; picture?: string }

const USER_KEY = 'interview-quest-user-v1'
const CLIENT_KEY = 'interview-quest-google-client-id'
const DAY = 86400000

/** Client ID: set at build time (VITE_GOOGLE_CLIENT_ID) or pasted once in the app. It is public by design. */
export const getClientId = (): string => {
  const built = import.meta.env.VITE_GOOGLE_CLIENT_ID as string | undefined
  if (built) return built
  try { return localStorage.getItem(CLIENT_KEY) ?? '' } catch { return '' }
}
export const setClientId = (id: string) => { try { localStorage.setItem(CLIENT_KEY, id.trim()) } catch { /* ignore */ } notify() }
export const clientIdIsBuiltIn = () => Boolean(import.meta.env.VITE_GOOGLE_CLIENT_ID)

function readUser(): User | null {
  try {
    const raw = localStorage.getItem(USER_KEY)
    if (!raw) return null
    const { user, until } = JSON.parse(raw) as { user: User; until: number }
    return until > Date.now() ? user : null
  } catch { return null }
}

let user: User | null = readUser()
if (user) adoptUser(user.sub, user.name)
const listeners = new Set<() => void>()
const notify = () => listeners.forEach(l => l())

export const useUser = () => useSyncExternalStore(cb => { listeners.add(cb); return () => listeners.delete(cb) }, () => user)

function decode(credential: string): User {
  const part = credential.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
  const json = decodeURIComponent(atob(part).split('').map(c => '%' + c.charCodeAt(0).toString(16).padStart(2, '0')).join(''))
  const p = JSON.parse(json) as { sub: string; name?: string; email?: string; picture?: string }
  return { sub: p.sub, name: p.name ?? p.email ?? 'User', email: p.email ?? '', picture: p.picture }
}

export function handleCredential(credential: string) {
  user = decode(credential)
  try { localStorage.setItem(USER_KEY, JSON.stringify({ user, until: Date.now() + 30 * DAY })) } catch { /* ignore */ }
  adoptUser(user.sub, user.name)
  reloadForProfile()
  notify()
}

export function signOut() {
  user = null
  try { localStorage.removeItem(USER_KEY) } catch { /* ignore */ }
  window.google?.accounts?.id?.disableAutoSelect?.()
  notify()
}
