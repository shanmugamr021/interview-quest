import { RATES, claudeVoiceAvailable, speak, updateVoice, useSpeech, useVoiceSettings, type ClaudeVoice } from './speech'
import { IN_CLAUDE } from '../../claude/runtime'

const CLAUDE_VOICES: [ClaudeVoice, string][] = [['', 'Your Claude voice'], ['buttery', 'Buttery'], ['airy', 'Airy'], ['glassy', 'Glassy'], ['rounded', 'Rounded']]
import { BrowserVoicePick } from './BrowserVoicePick'
import { AzureSetup } from './AzureSetup'

const SAMPLE = 'Hi Shan. This is how I will read your answers. Dependency injection gives a class what it needs, instead of the class creating it.'

/** Speed, voice and engine settings, with a Try button. Saved in this browser only. */
export function VoicePanel({ onClose }: { onClose: () => void }) {
  const s = useSpeech()
  const v = useVoiceSettings()
  return (
    <div className="voice-panel">
      <div className="row-between"><strong className="small">Voice settings</strong><button className="link-btn small" onClick={onClose}>Done</button></div>
      <div className="btns" role="radiogroup" aria-label="Voice engine">
        {IN_CLAUDE && claudeVoiceAvailable() && <button role="radio" aria-checked={v.engine === 'claude'} className={v.engine === 'claude' ? 'primary' : ''} onClick={() => updateVoice({ engine: 'claude' })}>Claude voice</button>}
        <button role="radio" aria-checked={v.engine === 'browser'} className={v.engine === 'browser' ? 'primary' : ''} onClick={() => updateVoice({ engine: 'browser' })}>Browser voice (free)</button>
        <button role="radio" aria-checked={v.engine === 'azure'} className={v.engine === 'azure' ? 'primary' : ''} onClick={() => updateVoice({ engine: 'azure' })}>Azure neural voice</button>
      </div>
      {v.engine === 'claude' ? (
        <label className="small voice-pick">
          Voice
          <select value={v.claudeVoice} onChange={e => updateVoice({ claudeVoice: e.target.value as ClaudeVoice })}>
            {CLAUDE_VOICES.map(([id, name]) => <option key={id} value={id}>{name}</option>)}
          </select>
        </label>
      ) : v.engine === 'browser' ? <BrowserVoicePick /> : <AzureSetup />}
      {v.engine === 'claude' && v.rate > 1.5 && <p className="small muted">Claude voices go up to 1.5×.</p>}
      <div className="btns" role="radiogroup" aria-label="Speed">
        {RATES.map(r => (
          <button key={r} role="radio" aria-checked={v.rate === r} className={v.rate === r ? 'primary' : ''} onClick={() => updateVoice({ rate: r })}>{r}×</button>
        ))}
      </div>
      <button onClick={() => speak('voice-preview', SAMPLE)}>▶ Try this voice</button>
      {s.error && <p className="small voice-error" role="status">{s.error}</p>}
    </div>
  )
}
