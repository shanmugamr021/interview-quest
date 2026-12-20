import { useEffect, useRef } from 'react'
import { Markdown } from '../../components/Markdown'
import { ReadAloud } from '../voice/ReadAloud'
import { spoken } from '../voice/spoken'
import type { ChatMsg } from './chatStore'

const START = ['Explain this question simply', 'Give me a real-world example', 'How would I answer this in an interview?', 'Quiz me with 3 questions on this topic']

/** The conversation, newest at the bottom. Each answer has its own Listen button. */
export function ChatMessages({ msgs, busy, onPick }: { msgs: ChatMsg[]; busy: boolean; onPick: (text: string) => void }) {
  const end = useRef<HTMLDivElement>(null)
  useEffect(() => { end.current?.scrollIntoView({ block: 'end' }) }, [msgs.length, busy])
  return (
    <div className="chat-log" aria-live="polite">
      {!msgs.length && (
        <div className="stack">
          <p className="muted small">Ask about any question or concept while you practise. Press 💬 Ask on a card to talk about that question.</p>
          <div className="btns">{START.map(s => <button key={s} className="small" onClick={() => onPick(s)}>{s}</button>)}</div>
        </div>
      )}
      {msgs.map(m => (
        <div key={m.at + m.role} className={`chat-msg ${m.role === 'user' ? 'me' : 'claude'}${m.error ? ' err' : ''}`}>
          {m.about && <p className="chat-about small">About: {m.about}</p>}
          {m.role === 'user' || m.error ? <p className="chat-text">{m.text}</p> : <Markdown>{m.text}</Markdown>}
          {m.role === 'assistant' && !m.error && <ReadAloud id={`chat-${m.at}`} text={() => spoken(m.text)} />}
        </div>
      ))}
      {busy && <div className="chat-msg claude"><p className="muted">Thinking…</p></div>}
      <div ref={end} />
    </div>
  )
}
