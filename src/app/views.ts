export type View = 'home' | 'learn' | 'tracks' | 'play' | 'flash' | 'review' | 'code' | 'notes' | 'books' | 'progress' | 'profile' | 'interview' | 'help' | 'about'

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
  { id: 'interview', label: 'Interview', icon: '⚡' },
]

/** Top navigation: six groups. Old view ids keep working. */
export const GROUPS: { id: string; label: string; views: View[] }[] = [
  { id: 'home', label: 'Today', views: ['home'] },
  { id: 'learn', label: 'Learn', views: ['learn', 'tracks'] },
  { id: 'practice', label: 'Practice', views: ['play', 'flash', 'review', 'code'] },
  { id: 'library', label: 'Library', views: ['notes', 'books'] },
  { id: 'me', label: 'Progress', views: ['progress', 'profile'] },
  { id: 'interview', label: 'Interview', views: ['interview'] },
]
