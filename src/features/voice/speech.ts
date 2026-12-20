import { useSyncExternalStore } from 'react'

/**
 * Read-aloud engine on the browser's own speech synthesis (free, works offline, no keys).
 * Text is spoken in short chunks: long utterances stop early in some browsers, and chunks
 * let Pause resume from where it stopped (pause() itself is unreliable on phones).
 */
export interface VoiceSettings { rate: number; voiceURI: string }
export interface SpeechState { id: string | null; status: 'idle' | 'playing' | 'paused'; index: number; total: number }

const KEY = 'iq-voice-v1'
export const RATES = [0.75, 1, 1.25, 1.5, 1.75, 2]
const synth: SpeechSynthesis | null = typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null
export const speechSupported = () => !!synth

let settings: VoiceSettings = load()
let state: SpeechState = { id: null, status: 'idle', index: 0, total: 0 }
let chunks: string[] = []
let gen = 0
const listeners = new Set<() => void>()
const emit = () => listeners.forEach(l => l())
const set = (patch: Partial<SpeechState>) => { state = { ...state, ...patch }; emit() }

function load(): VoiceSettings {
  try { return { rate: 1, voiceURI: '', ...JSON.parse(localStorage.getItem(KEY) || '{}') } } catch { return { rate: 1, voiceURI: '' } }
}

/** English voices first, then the rest; Indian English on top when the device has it. */
export function listVoices(): SpeechSynthesisVoice[] {
  const all = synth?.getVoices() ?? []
  const score = (v: SpeechSynthesisVoice) => (v.lang.startsWith('en') ? 0 : 2) + (v.lang === 'en-IN' ? -1 : 0)
  return [...all].sort((a, b) => score(a) - score(b) || a.name.localeCompare(b.name))
}
synth?.addEventListener?.('voiceschanged', emit)

function play(g: number, i: number) {
  if (!synth || g !== gen) return
  if (i >= chunks.length) { set({ id: null, status: 'idle', index: 0 }); return }
  set({ index: i, status: 'playing' })
  const u = new SpeechSynthesisUtterance(chunks[i])
  u.rate = settings.rate
  const v = settings.voiceURI && synth.getVoices().find(x => x.voiceURI === settings.voiceURI)
  if (v) { u.voice = v; u.lang = v.lang } else u.lang = 'en-IN'
  u.onend = () => play(g, i + 1)
  u.onerror = e => { if (g === gen && e.error !== 'interrupted' && e.error !== 'canceled') set({ id: null, status: 'idle' }) }
  synth.speak(u)
}

function startAt(i: number) {
  if (!synth) return
  const g = ++gen
  synth.cancel()
  // Some browsers drop an utterance queued in the same tick as cancel().
  setTimeout(() => play(g, i), 60)
}

/** Starts reading `text` under `id`; any other reading stops. */
export function speak(id: string, text: string) {
  chunks = splitChunks(text)
  if (!chunks.length) return
  set({ id, total: chunks.length, index: 0, status: 'playing' })
  startAt(0)
}
export function pause() { if (!synth || state.status !== 'playing') return; gen++; synth.cancel(); set({ status: 'paused' }) }
export function resume() { if (state.status === 'paused') { set({ status: 'playing' }); startAt(state.index) } }
export function stop() { if (!synth) return; gen++; synth.cancel(); set({ id: null, status: 'idle', index: 0 }) }
export function skip(delta: 1 | -1) { if (state.id) { const i = Math.min(Math.max(0, state.index + delta), chunks.length - 1); set({ index: i, status: 'playing' }); startAt(i) } }

export function updateVoice(patch: Partial<VoiceSettings>) {
  settings = { ...settings, ...patch }
  try { localStorage.setItem(KEY, JSON.stringify(settings)) } catch { /* private mode */ }
  emit()
  if (state.status === 'playing') startAt(state.index) // apply the new speed or voice now
}

const subscribe = (cb: () => void) => { listeners.add(cb); return () => { listeners.delete(cb) } }
export const useSpeech = () => useSyncExternalStore(subscribe, () => state)
export const useVoiceSettings = () => useSyncExternalStore(subscribe, () => settings)

/** Sentences grouped into chunks of about 220 characters. */
export function splitChunks(text: string, max = 220): string[] {
  const parts = text.replace(/\s+/g, ' ').trim().match(/[^.!?;:]+[.!?;:]*\s*/g) ?? []
  const out: string[] = []
  let cur = ''
  for (const p of parts) {
    if ((cur + p).length > max && cur) { out.push(cur.trim()); cur = '' }
    if (p.length > max) { for (let i = 0; i < p.length; i += max) out.push(p.slice(i, i + max).trim()); continue }
    cur += p
  }
  if (cur.trim()) out.push(cur.trim())
  return out.filter(Boolean)
}

/** The id being read right now (for cleanups that run outside render). */
export const currentId = () => state.id
