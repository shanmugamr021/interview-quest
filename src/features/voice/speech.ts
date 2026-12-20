import { useSyncExternalStore } from 'react'
import { azureAudio, type AzureConfig } from './azureTts'
import { bestVoice } from './voices'
import { IN_CLAUDE, getTts, type Tts } from '../../claude/runtime'

/**
 * Read-aloud engine. Default: the browser's own speech (free, no key), auto-picking its most natural voice.
 * Optional: Azure neural voice with Shan's own key, kept in this browser only.
 * Text is spoken in short chunks so Pause, Back and Forward work the same on phones and computers.
 */
export type ClaudeVoice = '' | 'buttery' | 'airy' | 'glassy' | 'rounded'
export interface VoiceSettings { rate: number; voiceURI: string; engine: 'browser' | 'azure' | 'claude'; azure: AzureConfig; claudeVoice: ClaudeVoice }
export interface SpeechState { id: string | null; status: 'idle' | 'playing' | 'paused'; index: number; total: number; error: string }

const KEY = 'iq-voice-v1'
export const RATES = [0.75, 1, 1.25, 1.5, 1.75, 2]
const DEFAULTS: VoiceSettings = { rate: 1, voiceURI: '', engine: IN_CLAUDE ? 'claude' : 'browser', claudeVoice: '', azure: { key: '', region: 'centralindia', voice: 'en-IN-NeerjaNeural' } }
const synth: SpeechSynthesis | null = typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null
const azureOn = () => settings.engine === 'azure' && !!settings.azure.key.trim()
// Claude voice: only in the Claude page build. Falls back to the browser voice if Claude can't speak here.
let tts: Tts | null = null
if (IN_CLAUDE) void getTts().then(t => { tts = t; emit() })
const claudeOn = () => IN_CLAUDE && settings.engine === 'claude' && !!tts
export const claudeVoiceAvailable = () => !!tts
export const speechSupported = () => !!synth || azureOn() || claudeOn()

let settings: VoiceSettings = load()
let state: SpeechState = { id: null, status: 'idle', index: 0, total: 0, error: '' }
let chunks: string[] = []
let gen = 0
let audio: HTMLAudioElement | null = null
let fallback = false // Azure failed during this reading: finish it with the browser voice
const listeners = new Set<() => void>()
const emit = () => listeners.forEach(l => l())
const set = (patch: Partial<SpeechState>) => { state = { ...state, ...patch }; emit() }

function load(): VoiceSettings {
  try { const s = JSON.parse(localStorage.getItem(KEY) || '{}'); return { ...DEFAULTS, ...s, azure: { ...DEFAULTS.azure, ...(s.azure ?? {}) } } } catch { return DEFAULTS }
}
export const voices = () => synth?.getVoices() ?? []
synth?.addEventListener?.('voiceschanged', emit)

/** The voice used when none is chosen: the most natural one this browser has. */
export const autoVoice = () => bestVoice(voices())

function halt() {
  try { if (claudeSpeaking) { claudeSpeaking = false; tts?.stop() } } catch { /* ignore */ }
  synth?.cancel()
  if (audio) { audio.onended = null; audio.onerror = null; audio.pause(); audio = null }
}

function play(g: number, i: number) {
  if (g !== gen) return
  if (i >= chunks.length) { set({ id: null, status: 'idle', index: 0 }); return }
  set({ index: i, status: 'playing' })
  if (claudeOn() && !fallback) return playClaude(g, i)
  if (azureOn() && !fallback) return playAzure(g, i)
  if (!synth) return set({ id: null, status: 'idle' })
  const u = new SpeechSynthesisUtterance(chunks[i])
  u.rate = settings.rate
  const v = (settings.voiceURI && voices().find(x => x.voiceURI === settings.voiceURI)) || autoVoice()
  if (v) { u.voice = v; u.lang = v.lang } else u.lang = 'en-IN'
  u.onend = () => play(g, i + 1)
  u.onerror = e => { if (g === gen && e.error !== 'interrupted' && e.error !== 'canceled') set({ id: null, status: 'idle' }) }
  synth.speak(u)
}

let claudeSpeaking = false
function playClaude(g: number, i: number) {
  claudeSpeaking = true
  const rate = Math.min(1.5, Math.max(0.7, settings.rate))
  tts!.speak(chunks[i], { rate, ...(settings.claudeVoice ? { voice: settings.claudeVoice } : {}) }).then(() => {
    if (g === gen) { claudeSpeaking = false; play(g, i + 1) }
  }, (e: { code?: string }) => {
    if (g !== gen) return
    claudeSpeaking = false
    if (e?.code === 'viewer_stopped') { set({ id: null, status: 'idle', index: 0 }); return }
    fallback = true
    set({ error: `Claude voice stopped (${e?.code ?? 'error'}), using the browser voice for now.` })
    play(g, i)
  })
}

function playAzure(g: number, i: number) {
  azureAudio(chunks[i], settings.azure).then(url => {
    if (g !== gen) return
    const a = new Audio(url)
    a.playbackRate = settings.rate
    audio = a
    a.onended = () => play(g, i + 1)
    a.onerror = () => { if (g === gen) { fallback = true; play(g, i) } }
    a.play().catch(() => { if (g === gen) { fallback = true; play(g, i) } })
    if (chunks[i + 1]) void azureAudio(chunks[i + 1], settings.azure).catch(() => {}) // fetch the next one early
  }, (e: Error) => {
    if (g !== gen) return
    fallback = true
    set({ error: e.message })
    play(g, i)
  })
}

function startAt(i: number) {
  const g = ++gen
  halt()
  // Some browsers drop an utterance queued in the same tick as cancel().
  setTimeout(() => play(g, i), 60)
}

/** Starts reading `text` under `id`; any other reading stops. */
export function speak(id: string, text: string) {
  chunks = splitChunks(text, claudeOn() ? 600 : 220)
  if (!chunks.length) return
  fallback = false
  set({ id, total: chunks.length, index: 0, status: 'playing', error: '' })
  startAt(0)
}
export function pause() { if (state.status !== 'playing') return; gen++; halt(); set({ status: 'paused' }) }
export function resume() { if (state.status === 'paused') { set({ status: 'playing' }); startAt(state.index) } }
export function stop() { gen++; halt(); set({ id: null, status: 'idle', index: 0 }) }
export function skip(delta: 1 | -1) { if (state.id) { const i = Math.min(Math.max(0, state.index + delta), chunks.length - 1); set({ index: i, status: 'playing' }); startAt(i) } }

export function updateVoice(patch: Partial<VoiceSettings>) {
  settings = { ...settings, ...patch, azure: { ...settings.azure, ...(patch.azure ?? {}) } }
  try { localStorage.setItem(KEY, JSON.stringify(settings)) } catch { /* private mode */ }
  fallback = false
  emit()
  if (state.status === 'playing') startAt(state.index) // apply the new speed or voice now
}

const subscribe = (cb: () => void) => { listeners.add(cb); return () => { listeners.delete(cb) } }
export const getVoiceSettings = () => settings
export const onVoiceChange = subscribe
export const useSpeech = () => useSyncExternalStore(subscribe, () => state)
export const useVoiceSettings = () => useSyncExternalStore(subscribe, () => settings)
/** The id being read right now (for cleanups that run outside render). */
export const currentId = () => state.id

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
