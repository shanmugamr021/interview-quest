export type View = 'home' | 'learn' | 'tracks' | 'play' | 'flash' | 'review' | 'code' | 'notes' | 'books' | 'progress' | 'profile' | 'help' | 'about'

export const NAV: { id: View; label: string; icon: string }[] = [
  { id: 'home', label: 'Home', icon: '🏠' },
  { id: 'learn', label: 'Learn', icon: '🧭' },
  { id: 'tracks', label: 'Tracks', icon: '🗺️' },
  { id: 'play', label: 'Play', icon: '🎮' },
  { id: 'flash', label: 'Flashcards', icon: '🃏' },
  { id: 'review', label: 'Review', icon: '🔁' },
  { id: 'code', label: 'Programs', icon: '💻' },
  { id: 'notes', label: 'Notes', icon: '📚' },
  { id: 'books', label: 'Books', icon: '📖' },
  { id: 'progress', label: 'Progress', icon: '📈' },
  { id: 'profile', label: 'Me', icon: '👤' },
]
