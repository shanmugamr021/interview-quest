import { useState } from 'react'
import { QuestionModal } from '../../components/QuestionModal'
import { TRACKS, type Question } from '../../content/loader'
import { TrackCard } from './TrackCard'
import { PageTitle } from '../../components/ui/PageTitle'

export function TracksView() {
  const [open, setOpen] = useState<string | null>(null)
  const [onlyBooks, setOnlyBooks] = useState(false)
  const [reading, setReading] = useState<Question | null>(null)
  const visible = onlyBooks ? TRACKS.filter(t => t.questions.some(q => q.tags.includes('book'))) : TRACKS
  return (
    <div className="stack">
      <PageTitle tip="tracks">Tracks</PageTitle>
      <div className="chips">
        <button className={!onlyBooks ? 'chip on' : 'chip'} onClick={() => setOnlyBooks(false)}>Everything</button>
        <button className={onlyBooks ? 'chip on' : 'chip'} onClick={() => setOnlyBooks(true)}>📖 From my books</button>
      </div>
      {visible.map(t => (
        <TrackCard key={t.id} track={t} onlyBooks={onlyBooks} open={open === t.id} onToggle={() => setOpen(open === t.id ? null : t.id)} onRead={setReading} />
      ))}
      {reading && <QuestionModal q={reading} onClose={() => setReading(null)} />}
    </div>
  )
}
