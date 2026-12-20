import { useSyncExternalStore } from 'react'
import type { Question } from '../../content/types'
import { TRACK_META } from '../../content/types'

/** The Interview Quest chat: its own history (kept apart from any other app's chat), the question in view, and whether the panel is open. */
export interface ChatMsg { role: 'user' | 'assistant'; text: string; at: number; about?: string; error?: boolean }
export interface Focus { id: string; track: string; topic: string; question: string; answer?: string; explanation?: string }

const KEY = 'iq-chat-v1'
let msgs: ChatMsg[] = load()
let focus: Focus | null = null
let open = false
const listeners = new Set<() => void>()
const emit = () => listeners.forEach(l => l())
const subscribe = (cb: () => void) => { listeners.add(cb); return () => { listeners.delete(cb) } }

function load(): ChatMsg[] {
  try { const v = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(v) ? v : [] } catch { return [] }
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(msgs.slice(-80))) } catch { /* storage full or private mode */ } }

export function addMsg(m: ChatMsg) { msgs = [...msgs, m]; save(); emit() }
export function clearChat() { msgs = []; save(); emit() }
export function setOpen(v: boolean) { open = v; emit() }

/** The question the chat talks about when you say "this". */
export function setFocus(q: Question | null) {
  const next = q ? toFocus(q) : null
  if (next?.id === focus?.id) return
  focus = next; emit()
}
export const getFocus = () => focus

/** Opens the chat about one question. */
export function askAbout(q: Question) { setFocus(q); setOpen(true) }

function toFocus(q: Question): Focus {
  const cut = (s?: string) => (s ? s.slice(0, 3500) : undefined)
  const explanation = [q.statement && `Problem: ${q.statement}`, q.explanation, q.solution && `Solution: ${q.solution}`].filter(Boolean).join('\n\n')
  return {
    id: q.id,
    track: TRACK_META[q.track]?.title ?? q.track,
    topic: q.part ?? q.topic,
    question: q.question,
    answer: q.options.length > 0 ? q.options[q.answer] : undefined,
    explanation: cut(explanation),
  }
}

export const useChatMsgs = () => useSyncExternalStore(subscribe, () => msgs)
export const useChatFocus = () => useSyncExternalStore(subscribe, () => focus)
export const useChatOpen = () => useSyncExternalStore(subscribe, () => open)
