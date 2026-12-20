import { useEffect, useRef, useState } from 'react'
import { toast } from '../../lib/toast'
import { addMsg, clearChat, setFocus, setOpen, useChatFocus, useChatMsgs, useChatOpen } from './chatStore'
import { CHAT_PAGE_URL, askClaude, pastePrompt, useLinked } from './claudeLink'
import { ChatMessages } from './ChatMessages'
import { plain } from '../../lib/text'
import { IN_CLAUDE } from '../../claude/runtime'

/** Interview Quest's own chat window: a button at the bottom right that opens a side panel (full screen on phones). */
export function ChatPanel() {
  const open = useChatOpen()
  const msgs = useChatMsgs()
  const focus = useChatFocus()
  const linked = useLinked()
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)
  const [hint, setHint] = useState(false)
  const box = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (!open) return
    box.current?.focus()
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  async function send(raw = text) {
    const t = raw.trim()
    if (!t || busy) return
    if (!linked) { setText(t); setHint(true); if (IN_CLAUDE) toast('Claude is still connecting. Send again in a moment.'); return }
    setHint(false); setText(''); setBusy(true)
    const about = focus ? plain(focus.question).slice(0, 120) : undefined
    addMsg({ role: 'user', text: t, at: Date.now(), about })
    const history = [...msgs.filter(m => !m.error).slice(-12), { role: 'user' as const, text: t }].map(m => ({ role: m.role, content: m.text }))
    try {
      addMsg({ role: 'assistant', text: (await askClaude(history)) || 'Sorry, no answer came back. Ask again.', at: Date.now() })
    } catch (e) {
      addMsg({ role: 'assistant', text: (e as Error).message === 'not-linked' ? 'The chat page in Claude was closed. Open it again and press Open Interview Quest.' : (e as Error).message, at: Date.now(), error: true })
    } finally { setBusy(false) }
  }

  async function copyForClaude() {
    try { await navigator.clipboard.writeText(pastePrompt(text.trim() || 'Explain this question simply.')); toast('Copied. Paste it in your Interview Quest chat in Claude.') }
    catch { toast('Copy did not work in this browser.') }
  }

  // In the Claude page the Chat button sits in the top bar (ChatTopButton), clear of Claude's own corner button.
  if (!open) return IN_CLAUDE ? null : <button className="chat-fab primary" onClick={() => setOpen(true)} aria-label="Open chat">💬 Chat</button>

  return (
    <aside className="chat-panel" role="dialog" aria-label="Interview Quest chat">
      <header className="chat-head">
        <strong className="grow">💬 Interview chat</strong>
        {!IN_CLAUDE && <span className={`chat-link${linked ? ' on' : ''}`}>{linked ? 'Claude linked' : 'Not linked'}</span>}
        <button className="small" onClick={() => { if (msgs.length) clearChat() }} disabled={!msgs.length}>Clear</button>
        <button className="small" aria-label="Close chat" onClick={() => setOpen(false)}>✕</button>
      </header>
      {focus && (
        <div className="chat-focus small">
          <span className="grow">About: <b>{plain(focus.question).slice(0, 140)}</b></span>
          <button className="link-btn small" aria-label="Stop talking about this question" onClick={() => setFocus(null)}>✕</button>
        </div>
      )}
      <ChatMessages msgs={msgs} busy={busy} onPick={t => void send(t)} />
      {IN_CLAUDE && !linked && <div className="chat-hint small"><p>Connecting to Claude… If Claude asks to allow chat on this page, say yes.</p></div>}
      {!IN_CLAUDE && (hint || !linked) && (
        <div className="chat-hint small">
          {hint && <p><b>Not sent yet.</b></p>}
          <p>Answers come from your <a href={CHAT_PAGE_URL} target="_blank" rel="noopener">Interview Quest chat page in Claude</a>. Open it and press <b>Open Interview Quest</b> there, and this panel links up.</p>
          <p>On your phone, or without the link: <button className="link-btn small" onClick={copyForClaude}>copy the question</button> and paste it into that page.</p>
        </div>
      )}
      <form className="chat-form" onSubmit={e => { e.preventDefault(); void send() }}>
        <label htmlFor="chat-box" className="sr-only">Message</label>
        <textarea id="chat-box" ref={box} rows={2} maxLength={4000} value={text} placeholder="Ask about a question or concept"
          onChange={e => setText(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); void send() } }} />
        <button className="primary" disabled={busy || !text.trim()}>Send</button>
      </form>
    </aside>
  )
}

/** Top-bar Chat button for the Claude page build. */
export function ChatTopButton() {
  const open = useChatOpen()
  if (!IN_CLAUDE) return null
  return <button className="chat-top" aria-label="Open chat" aria-expanded={open} onClick={() => setOpen(!open)}>💬 Chat</button>
}
