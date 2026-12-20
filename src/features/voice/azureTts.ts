/**
 * Optional Azure neural voice. Shan's own Azure Speech key and region stay in this browser
 * (localStorage) and go only to Azure's own speech endpoint. Nothing is committed to the repo.
 */
export interface AzureConfig { key: string; region: string; voice: string }

const cache = new Map<string, Promise<string>>()
const esc = (s: string) => s.replace(/[<>&'"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' })[c]!)

/** Returns an object URL with the spoken MP3 for one chunk. Cached, so Resume and Back don't fetch again. */
export function azureAudio(text: string, cfg: AzureConfig): Promise<string> {
  const k = `${cfg.region}|${cfg.voice}|${text}`
  let p = cache.get(k)
  if (!p) {
    p = fetchAudio(text, cfg)
    p.catch(() => cache.delete(k))
    cache.set(k, p)
    if (cache.size > 200) cache.delete(cache.keys().next().value!)
  }
  return p
}

async function fetchAudio(text: string, cfg: AzureConfig): Promise<string> {
  const region = cfg.region.trim().toLowerCase().replace(/[^a-z0-9]/g, '')
  const lang = cfg.voice.split('-').slice(0, 2).join('-')
  const ssml = `<speak version="1.0" xml:lang="${lang}"><voice name="${esc(cfg.voice)}">${esc(text)}</voice></speak>`
  const r = await fetch(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
    method: 'POST',
    headers: { 'Ocp-Apim-Subscription-Key': cfg.key.trim(), 'Content-Type': 'application/ssml+xml', 'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3' },
    body: ssml,
  })
  if (r.status === 401 || r.status === 403) throw new Error('Azure refused the key. Check the key and the region.')
  if (r.status === 429) throw new Error('Azure free limit reached for now. Using the browser voice.')
  if (!r.ok) throw new Error(`Azure speech error ${r.status}. Using the browser voice.`)
  return URL.createObjectURL(await r.blob())
}
