import { useEffect, useState } from 'react'
import type { Question } from '../../content/types'
import { askAbout, setFocus } from '../chat/chatStore'
import { currentId, pause, resume, skip, speak, speechSupported, stop, useSpeech } from './speech'
import { VoicePanel } from './VoicePanel'

interface Props {
  /** Unique per thing read, so only one card plays at a time. */
  id: string
  /** The text to read; a function so it is built only when Listen is pressed. */
  text: string | (() => string | Promise<string>)
  /** When given, an "Ask" button opens the chat about this question. */
  q?: Question
  label?: string
  /** The main card on screen: it becomes the chat's "this question" as soon as it shows. */
  primary?: boolean
}

/** Listen / Pause / Stop bar with speed and voice settings. Stops by itself when its card goes away. */
export function ReadAloud({ id, text, q, label = 'Listen', primary }: Props) {
  const s = useSpeech()
  const [settings, setSettings] = useState(false)
  const mine = s.id === id
  // Stop when this card goes away (Next, close, another page).
  useEffect(() => () => { if (currentId() === id) stop() }, [id])
  useEffect(() => { if (primary && q) setFocus(q) }, [primary, q])
  if (!speechSupported() && !q) return null

  const start = () => { if (q) setFocus(q); void Promise.resolve(typeof text === 'function' ? text() : text).then(t => speak(id, t), () => {}) }
  return (
    <div className="read-aloud" role="group" aria-label="Read aloud">
      {speechSupported() && (mine ? (
        <>
          {s.status === 'playing'
            ? <button className="ra-main" onClick={pause} aria-label="Pause reading">⏸ Pause</button>
            : <button className="ra-main primary" onClick={resume} aria-label="Resume reading">▶ Resume</button>}
          <button onClick={() => skip(-1)} aria-label="Back one sentence">⏮</button>
          <button onClick={() => skip(1)} aria-label="Forward one sentence">⏭</button>
          <button onClick={stop} aria-label="Stop reading">⏹</button>
          <span className="muted small" aria-live="polite">{s.index + 1}/{s.total}</span>
        </>
      ) : (
        <button className="ra-main" onClick={start} aria-label={`${label} (read aloud)`}>🔊 {label}</button>
      ))}
      {speechSupported() && <button aria-label="Voice and speed" aria-expanded={settings} onClick={() => setSettings(v => !v)}>⚙</button>}
      {q && <button onClick={() => askAbout(q)} aria-label="Ask Claude about this question">💬 Ask</button>}
      {settings && <VoicePanel onClose={() => setSettings(false)} />}
    </div>
  )
}
