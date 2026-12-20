import { useSyncExternalStore } from 'react'
import { getFocus } from './chatStore'

/**
 * Link with the "Interview Quest chat" page in Claude. That page asks Claude (free, no key in this app).
 * When Interview Quest is opened from that page's "Open Interview Quest" button, the two tabs talk with postMessage.
 * Only that page's own frame origin is trusted, so no other site can answer or read the chat.
 */
export const CHAT_PAGE_URL = 'https://claude.ai/artifact/CvHU5tsG7aV7FK33cJGqea'
const PAGE_ORIGIN = 'https://608517dc-1661-49cc-bde5-ec0184a1620b.frame.claudeusercontent.com'

type Waiter = { resolve: (text: string) => void; reject: (e: Error) => void; timer: number }
let link: { win: Window; claudeOk: boolean } | null = null
const waiters = new Map<string, Waiter>()
const listeners = new Set<() => void>()
const emit = () => listeners.forEach(l => l())

export const isLinked = () => !!link && !link.win.closed
export const useLinked = () => useSyncExternalStore(cb => { listeners.add(cb); const t = setInterval(cb, 3000); return () => { listeners.delete(cb); clearInterval(t) } }, isLinked)

addEventListener('message', e => {
  if (e.origin !== PAGE_ORIGIN || !e.source) return
  const d = e.data || {}
  const src = e.source as Window
  if (d.format === 'iq-claude-ready') {
    link = { win: src, claudeOk: d.ok !== false }
    try { src.postMessage({ format: 'iq-ack' }, PAGE_ORIGIN) } catch { /* closed */ }
    emit()
    return
  }
  if (d.format === 'iq-context') {
    try { src.postMessage({ format: 'iq-context-data', requestId: d.requestId, focus: getFocus() }, PAGE_ORIGIN) } catch { /* closed */ }
    return
  }
  if (d.format === 'iq-answer' && typeof d.requestId === 'string') {
    const w = waiters.get(d.requestId)
    if (!w) return
    waiters.delete(d.requestId); clearTimeout(w.timer)
    if (d.error) w.reject(new Error(String(d.error)))
    else w.resolve(typeof d.text === 'string' ? d.text : '')
  }
})

/** Says hello to the page that opened this tab; only the Interview Quest chat page answers. Sends no chat text. */
try { window.opener?.postMessage({ format: 'iq-hello' }, PAGE_ORIGIN) } catch { /* no opener */ }

/** Asks Claude through the linked chat page. */
export function askClaude(messages: { role: 'user' | 'assistant'; content: string }[]): Promise<string> {
  if (!isLinked()) return Promise.reject(new Error('not-linked'))
  const requestId = Math.random().toString(36).slice(2)
  return new Promise((resolve, reject) => {
    const timer = window.setTimeout(() => { waiters.delete(requestId); reject(new Error('Claude took too long. Is the chat page still open? Send it again.')) }, 180_000)
    waiters.set(requestId, { resolve, reject, timer })
    link!.win.postMessage({ format: 'iq-ask', requestId, messages, focus: getFocus() }, PAGE_ORIGIN)
  })
}

/** A self-contained prompt to paste into the chat page when the tabs aren't linked (for example on a phone). */
export function pastePrompt(question: string): string {
  const f = getFocus()
  if (!f) return question
  return `About this Interview Quest question (${f.track}, ${f.topic}):\n${f.question}${f.answer ? `\nCorrect answer: ${f.answer}` : ''}\n\n${question}`
}
