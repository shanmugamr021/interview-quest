import { useState } from 'react'
import { ActionCard } from '../../components/ui/ActionCard'
import { TrackFilter } from '../../components/ui/TrackFilter'
import { XP } from '../../game/store'
import { MODES } from '../quiz/modes'
import { useQuiz } from '../quiz/QuizContext'

export function PlayView() {
  const [track, setTrack] = useState('all')
  const { start } = useQuiz()
  return (
    <div className="stack">
      <h1>Play</h1>
      <TrackFilter value={track} onChange={setTrack} quizOnly />
      <div className="grid3">
        {MODES.map(m => (
          <ActionCard key={m.id} icon={m.icon} title={m.name} desc={m.desc} onClick={() => start(m.id, track)}
            disabled={m.id === 'boss' && track === 'all'} hint={m.id === 'boss' && track === 'all' ? 'Pick a track for boss rounds' : undefined} />
        ))}
      </div>
      <p className="muted small">XP: advanced +{XP.correct.advanced}, expert +{XP.correct.expert}, first-try bonus +{XP.firstTryBonus}, streak multiplier up to +50%.</p>
    </div>
  )
}
