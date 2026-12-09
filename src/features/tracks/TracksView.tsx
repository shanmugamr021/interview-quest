import { useState } from 'react'
import { QuestionModal } from '../../components/QuestionModal'
import { TRACKS, type Question } from '../../content/questions'
import { TrackCard } from './TrackCard'
import { PageTitle } from '../../components/ui/PageTitle'

export function TracksView() {
  const [open, setOpen] = useState<string | null>(null)
  const [reading, setReading] = useState<Question | null>(null)
  return (
    <div className="stack">
      <PageTitle tip="tracks">Tracks</PageTitle>
      {TRACKS.map(t => (
        <TrackCard key={t.id} track={t} open={open === t.id} onToggle={() => setOpen(open === t.id ? null : t.id)} onRead={setReading} />
      ))}
      {reading && <QuestionModal q={reading} onClose={() => setReading(null)} />}
    </div>
  )
}
