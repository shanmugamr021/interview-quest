import type { ReactNode } from 'react'
import { QUIZ_QUESTIONS as QUESTIONS, TRACKS } from '../../content/questions'

/** Chip row to pick "All" or one track. Extra chips (toggles) can be passed as children. */
export function TrackFilter({ value, onChange, quizOnly, hasItems, children }: { value: string; onChange: (track: string) => void; quizOnly?: boolean; hasItems?: (track: string) => boolean; children?: ReactNode }) {
  return (
    <div className="chips">
      <button className={value === 'all' ? 'chip on' : 'chip'} onClick={() => onChange('all')}>🌐 All</button>
      {TRACKS.filter(t => !quizOnly || QUESTIONS.some(q => q.track === t.id)).map(t => (
        <button key={t.id} className={value === t.id ? 'chip on' : 'chip'} disabled={hasItems ? !hasItems(t.id) && value !== t.id : false} onClick={() => onChange(t.id)}>
          {t.icon} {t.title}
        </button>
      ))}
      {children}
    </div>
  )
}
