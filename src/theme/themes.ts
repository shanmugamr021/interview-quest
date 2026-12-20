export type ThemeId = 'aurora' | 'gold' | 'neon' | 'emerald' | 'crimson' | 'frost' | 'ink'

export const THEMES: { id: ThemeId; name: string; dark: boolean; swatch: [string, string, string] }[] = [
  { id: 'ink', name: 'Ink and Amber (light)', dark: false, swatch: ['#fdfbf7', '#f5b21b', '#17140f'] },
  { id: 'aurora', name: 'Aurora', dark: true, swatch: ['#0b0e1a', '#8b7bff', '#38d6ff'] },
  { id: 'gold', name: 'Royal Gold', dark: true, swatch: ['#0c0a07', '#e8b84a', '#ff8f3d'] },
  { id: 'neon', name: 'Neon Cyber', dark: true, swatch: ['#07060f', '#19d8f0', '#ff2bd6'] },
  { id: 'emerald', name: 'Emerald', dark: true, swatch: ['#06100d', '#2ee6a6', '#38bdf8'] },
  { id: 'crimson', name: 'Crimson Noir', dark: true, swatch: ['#0d0709', '#ff4d6d', '#ff9f43'] },
  { id: 'frost', name: 'Frost (light)', dark: false, swatch: ['#eef3fb', '#2f6fed', '#7c3aed'] },
]

const KEY = 'interview-quest-theme-v2'
const DEFAULT: ThemeId = 'ink'

export function savedTheme(): ThemeId {
  try {
    const v = localStorage.getItem(KEY)
    if (THEMES.some(t => t.id === v)) return v as ThemeId
  } catch { /* storage blocked */ }
  return DEFAULT
}

/** Applies a theme to the page and remembers it. Components read colours from CSS tokens, so nothing else changes. */
export function applyTheme(id: ThemeId) {
  document.documentElement.dataset.iqTheme = id
  try { localStorage.setItem(KEY, id) } catch { /* storage blocked */ }
  window.dispatchEvent(new CustomEvent('iq-theme', { detail: id }))
}
