import { useState } from 'react'
import { updateVoice, useVoiceSettings } from './speech'
import { AZURE_VOICES } from './voices'

/** Key, region and voice for Azure's neural voices. The key stays in this browser and goes only to Azure. */
export function AzureSetup() {
  const v = useVoiceSettings()
  const [key, setKey] = useState(v.azure.key)
  const [region, setRegion] = useState(v.azure.region)
  const saved = key === v.azure.key && region === v.azure.region
  return (
    <div className="azure-setup">
      <p className="muted small">
        Uses your own Azure Speech resource. The free F0 tier gives 0.5 million characters a month. Your key is saved only in this browser
        and sent only to Azure's speech service. Without a key, the browser voice is used.
      </p>
      <label className="small voice-pick">
        Speech key
        <input type="password" autoComplete="off" spellCheck={false} value={key} placeholder="Key 1 from your Speech resource" onChange={e => setKey(e.target.value)} />
      </label>
      <label className="small voice-pick">
        Region
        <input autoComplete="off" spellCheck={false} value={region} placeholder="centralindia" onChange={e => setRegion(e.target.value)} />
      </label>
      <button className={saved ? '' : 'primary'} disabled={saved} onClick={() => updateVoice({ azure: { ...v.azure, key: key.trim(), region: region.trim() || 'centralindia' } })}>{saved ? (v.azure.key ? 'Saved' : 'No key yet') : 'Save key'}</button>
      <label className="small voice-pick">
        Azure voice
        <select value={v.azure.voice} onChange={e => updateVoice({ azure: { ...v.azure, voice: e.target.value } })}>
          {AZURE_VOICES.map(x => <option key={x.id} value={x.id}>{x.label}</option>)}
        </select>
      </label>
      {v.azure.key && <button className="link-btn small" onClick={() => { setKey(''); updateVoice({ azure: { ...v.azure, key: '' }, engine: 'browser' }) }}>Remove key from this browser</button>}
    </div>
  )
}
