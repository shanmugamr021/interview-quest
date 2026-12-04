export type View = 'home' | 'tracks' | 'play' | 'flash' | 'notes' | 'progress' | 'profile'

export const NAV: { id: View; label: string; icon: string }[] = [
  { id: 'home', label: 'Home', icon: '🏠' },
  { id: 'tracks', label: 'Tracks', icon: '🗺️' },
  { id: 'play', label: 'Play', icon: '🎮' },
  { id: 'flash', label: 'Flashcards', icon: '🃏' },
  { id: 'notes', label: 'Notes', icon: '📚' },
  { id: 'progress', label: 'Progress', icon: '📈' },
  { id: 'profile', label: 'Me', icon: '👤' },
]
