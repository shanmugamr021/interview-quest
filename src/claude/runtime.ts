// Runs Interview Quest as a Claude page (artifact). Built with VITE_TARGET=claude.
// In the GitHub Pages build IN_CLAUDE is false and nothing here is used.

export const IN_CLAUDE = import.meta.env.VITE_TARGET === 'claude'

type ClaudeHost = { use: (name: string) => Promise<unknown> }
const host = (): ClaudeHost | undefined => (globalThis as unknown as { claude?: ClaudeHost }).claude

/** A page capability (db, user, sample, tts, downloads), or null when this view can't run it. */
export function capability<T = unknown>(name: string): Promise<T | null> {
  if (!IN_CLAUDE) return Promise.resolve(null)
  const h = host()
  if (!h?.use) return Promise.resolve(null)
  return h.use(name).then(v => (v ?? null) as T | null, () => null)
}

export interface SampleFn {
  (input: string | { role: 'user' | 'assistant'; content: string }[], opts?: { onText?: (p: { text: string }) => void; modelTier?: 'quick' | 'default' | 'complex'; cache?: boolean }): Promise<{ text: string }>
}
export interface Tts {
  speak: (text: string, opts?: { voice?: string; rate?: number; language?: string }) => Promise<void>
  stop: () => void
  setRate?: (r: number) => void
}
let samplePromise: Promise<SampleFn | null> | null = null
let ttsPromise: Promise<Tts | null> | null = null
export const getSample = () => (samplePromise ??= capability<SampleFn>('sample'))
export const getTts = () => (ttsPromise ??= capability<Tts>('tts'))
