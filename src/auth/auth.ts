// Google sign-in (Google Identity Services token flow). Browser only: the profile comes straight from Google's userinfo endpoint.
import { useSyncExternalStore } from 'react'
import { startSync, stopSync } from '../game/driveSync'
import { adoptUser } from '../game/profiles'
import { reloadForProfile } from '../game/store'
import { fetchProfile, requestToken } from './googleToken'
import { IN_CLAUDE } from '../claude/runtime'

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

const SIGNED_IN_DAYS = 180
function keepSignedIn(u: User) {
  try { localStorage.setItem(USER_KEY, JSON.stringify({ user: u, until: Date.now() + SIGNED_IN_DAYS * DAY })) } catch { /* ignore */ }
}
export const currentEmail = () => user?.email ?? ''

function readUser(): User | null {
  try {
    const raw = localStorage.getItem(USER_KEY)
    if (!raw) return null
    const { user, until } = JSON.parse(raw) as { user: User; until: number }
    return until > Date.now() ? user : null
  } catch { return null }
}

// As a Claude page you are already signed in to Claude: no Google sign-in, progress saves to the page's private store.
let user: User | null = IN_CLAUDE ? { sub: 'claude-page', name: 'Shan', email: '' } : readUser()
if (user) {
  adoptUser(user.sub, user.name)
  if (!IN_CLAUDE) keepSignedIn(user) // every visit extends the sign-in, so you are only asked again after months away
}
const listeners = new Set<() => void>()
const notify = () => listeners.forEach(l => l())

export const useUser = () => useSyncExternalStore(cb => { listeners.add(cb); return () => listeners.delete(cb) }, () => user)

/** One Google popup: identity + Drive access. Then switch to this account's progress and start saving to Drive. */
export async function signInWithGoogle() {
  const accessToken = await requestToken()
  const p = await fetchProfile(accessToken)
  user = { sub: p.sub, name: p.name ?? p.email ?? 'User', email: p.email ?? '', picture: p.picture }
  keepSignedIn(user)
  adoptUser(user.sub, user.name)
  reloadForProfile()
  notify()
  startSync().catch(() => { /* the Saved data card shows the error and a Retry button */ })
}

export function signOut() {
  user = null
  try { localStorage.removeItem(USER_KEY) } catch { /* ignore */ }
  stopSync()
  notify()
}
