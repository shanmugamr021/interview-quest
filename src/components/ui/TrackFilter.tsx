import type { ReactNode } from 'react'
import { TRACKS } from '../../content/loader'

/** Chip row to pick "All" or one track. Extra chips (toggles) can be passed as children. */
export function TrackFilter({ value, onChange, children }: { value: string; onChange: (track: string) => void; children?: ReactNode }) {
  return (
    <div className="chips">
      <button className={value === 'all' ? 'chip on' : 'chip'} onClick={() => onChange('all')}>🌐 All</button>
      {TRACKS.map(t => (
        <button key={t.id} className={value === t.id ? 'chip on' : 'chip'} onClick={() => onChange(t.id)}>
          {t.icon} {t.title}
        </button>
      ))}
      {children}
    </div>
  )
}
