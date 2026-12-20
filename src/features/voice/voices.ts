/** Picks the most natural voice the browser offers. Neural "Natural" voices (free in Microsoft Edge) sound human; old local voices sound robotic. */
export type Quality = 'natural' | 'good' | 'basic'

export function quality(v: SpeechSynthesisVoice): Quality {
  if (/natural|neural|premium|enhanced|siri/i.test(v.name)) return 'natural'
  if (/google|online/i.test(v.name) || !v.localService) return 'good'
  return 'basic'
}
const Q_RANK: Record<Quality, number> = { natural: 0, good: 1, basic: 2 }
const langRank = (lang: string) => (lang === 'en-IN' ? 0 : /^en-(US|GB)/.test(lang) ? 1 : lang.startsWith('en') ? 2 : 5)

/** Best first: quality, then Indian English, US/UK English, other English, other languages. */
export function rankVoices(all: SpeechSynthesisVoice[]): SpeechSynthesisVoice[] {
  const score = (v: SpeechSynthesisVoice) => (langRank(v.lang) >= 5 ? 100 : 0) + Q_RANK[quality(v)] * 10 + langRank(v.lang)
  return [...all].sort((a, b) => score(a) - score(b) || a.name.localeCompare(b.name))
}

export const bestVoice = (all: SpeechSynthesisVoice[]) => rankVoices(all).find(v => v.lang.startsWith('en'))

/** True when the browser has English voices but none of them sound natural. */
export const onlyRobotic = (all: SpeechSynthesisVoice[]) => {
  const en = all.filter(v => v.lang.startsWith('en'))
  return en.length > 0 && !en.some(v => quality(v) !== 'basic')
}

/** Azure neural voices offered in the Azure mode. */
export const AZURE_VOICES = [
  { id: 'en-IN-NeerjaNeural', label: 'Neerja (Indian English, female)' },
  { id: 'en-IN-PrabhatNeural', label: 'Prabhat (Indian English, male)' },
  { id: 'en-US-AriaNeural', label: 'Aria (US English, female)' },
  { id: 'en-US-GuyNeural', label: 'Guy (US English, male)' },
  { id: 'en-US-JennyNeural', label: 'Jenny (US English, female)' },
  { id: 'en-GB-SoniaNeural', label: 'Sonia (UK English, female)' },
]
