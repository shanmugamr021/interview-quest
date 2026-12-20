import { RATES, speak, updateVoice, useSpeech, useVoiceSettings } from './speech'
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
        <button role="radio" aria-checked={v.engine === 'browser'} className={v.engine === 'browser' ? 'primary' : ''} onClick={() => updateVoice({ engine: 'browser' })}>Browser voice (free)</button>
        <button role="radio" aria-checked={v.engine === 'azure'} className={v.engine === 'azure' ? 'primary' : ''} onClick={() => updateVoice({ engine: 'azure' })}>Azure neural voice</button>
      </div>
      {v.engine === 'browser' ? <BrowserVoicePick /> : <AzureSetup />}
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
