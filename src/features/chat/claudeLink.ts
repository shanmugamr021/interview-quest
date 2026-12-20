import { useSyncExternalStore } from 'react'
import { getFocus, type Focus } from './chatStore'
import { IN_CLAUDE, getSample, type SampleFn } from '../../claude/runtime'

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

let direct: SampleFn | null = null
if (IN_CLAUDE) void getSample().then(s => { direct = s; emit() })
export const isLinked = () => (IN_CLAUDE ? !!direct : !!link && !link.win.closed)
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
if (!IN_CLAUDE) try { window.opener?.postMessage({ format: 'iq-hello' }, PAGE_ORIGIN) } catch { /* no opener */ }

/** Asks Claude through the linked chat page. */
export function askClaude(messages: { role: 'user' | 'assistant'; content: string }[]): Promise<string> {
  if (IN_CLAUDE) {
    if (!direct) return Promise.reject(new Error('Claude is not available in this view.'))
    return direct(withRules(messages, getFocus()), { modelTier: 'default', cache: false }).then(r => r.text, (e: { code?: string; message?: string }) => {
      throw new Error(e?.code === 'not_granted' ? 'Claude chat is turned off for this page. Allow it when Claude asks, then send again.' : e?.code === 'rate_limited' ? 'Claude is busy. Wait a minute and send again.' : (e?.message || 'Claude did not answer. Send it again.'))
    })
  }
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

/** The chat's instructions and the open question, put in front of the first message (sample() has no system prompt). */
function withRules(msgs: { role: 'user' | 'assistant'; content: string }[], f: Focus | null) {
  const s = (v: unknown) => String(v ?? '').slice(0, 3500)
  const ctx = f ? `\n\nThe question open in the app right now (use it when he says "this"):\nTrack: ${s(f.track)}  Topic: ${s(f.topic)}\nQuestion: ${s(f.question)}${f.answer ? `\nCorrect answer: ${s(f.answer)}` : ''}${f.explanation ? `\nApp's explanation: ${s(f.explanation)}` : ''}` : ''
  const rules = `You are the study chat inside Interview Quest, Shan's interview-prep app. He is a senior full-stack developer preparing for .NET 8 / C#, React, Azure, Angular, SQL Server, system design and DSA interviews.
How to answer:
- Start with the direct answer, in plain friendly English. Short paragraphs or a short list.
- Use a small code sample in a fenced block (C#, TypeScript or SQL) only when it really helps.
- When it fits, end with "In the interview:" and two or three sentences he could say.
- Keep it under about 250 words unless he asks for depth. If he asks you to quiz him, ask one question at a time and wait.
- Answers are often read aloud, so avoid tables and long symbol-heavy lines.
- Be accurate. If you are not sure about an API or a version detail, say so. Never invent APIs.${ctx}`
  const out = msgs.map(m => ({ ...m }))
  while (out.length && out[0].role !== 'user') out.shift()
  if (out.length) out[0].content = rules + '\n\n---\n\n' + out[0].content
  return out
}
