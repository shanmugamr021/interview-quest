import { RATES, listVoices, updateVoice, useSpeech, useVoiceSettings } from './speech'

/** Speed buttons and a voice picker. Saved in this browser. */
export function VoicePanel({ onClose }: { onClose: () => void }) {
  useSpeech() // re-render when the browser finishes loading its voices
  const v = useVoiceSettings()
  const voices = listVoices()
  return (
    <div className="voice-panel">
      <div className="row-between"><strong className="small">Voice settings</strong><button className="link-btn small" onClick={onClose}>Done</button></div>
      <div className="btns" role="radiogroup" aria-label="Speed">
        {RATES.map(r => (
          <button key={r} role="radio" aria-checked={v.rate === r} className={v.rate === r ? 'primary' : ''} onClick={() => updateVoice({ rate: r })}>{r}×</button>
        ))}
      </div>
      <label className="small voice-pick">
        Voice
        <select value={v.voiceURI} onChange={e => updateVoice({ voiceURI: e.target.value })}>
          <option value="">Device default</option>
          {voices.map(x => <option key={x.voiceURI} value={x.voiceURI}>{x.name} ({x.lang})</option>)}
        </select>
      </label>
      {!voices.length && <p className="muted small">Your browser hasn't listed its voices yet. They usually appear after the first Listen.</p>}
    </div>
  )
}
