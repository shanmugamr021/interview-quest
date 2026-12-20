import { autoVoice, updateVoice, useSpeech, useVoiceSettings, voices } from './speech'
import { onlyRobotic, quality, rankVoices } from './voices'

const LABEL = { natural: 'Natural (sounds human)', good: 'Good (online)', basic: 'Basic (robotic)' } as const

/** Voice list, most natural first, with a tip when this browser has only robotic voices. */
export function BrowserVoicePick() {
  useSpeech() // re-render when the browser finishes loading its voices
  const v = useVoiceSettings()
  const all = rankVoices(voices())
  const auto = autoVoice()
  const groups = (['natural', 'good', 'basic'] as const).map(q => ({ q, list: all.filter(x => quality(x) === q) })).filter(g => g.list.length)
  return (
    <>
      <label className="small voice-pick">
        Voice
        <select value={v.voiceURI} onChange={e => updateVoice({ voiceURI: e.target.value })}>
          <option value="">Best available{auto ? ` (${auto.name})` : ''}</option>
          {groups.map(g => (
            <optgroup key={g.q} label={LABEL[g.q]}>
              {g.list.map(x => <option key={x.voiceURI} value={x.voiceURI}>{x.name} ({x.lang})</option>)}
            </optgroup>
          ))}
        </select>
      </label>
      {!all.length && <p className="muted small">Your browser hasn't listed its voices yet. They usually appear after the first Listen.</p>}
      {onlyRobotic(all) && (
        <p className="small voice-tip">
          This browser only has robotic voices. For natural, human-sounding voices for free, open Interview Quest in <b>Microsoft Edge</b>
          (look for voices named "Online (Natural)", like Neerja or Prabhat), or switch to <b>Azure neural voice</b> above.
        </p>
      )}
    </>
  )
}
