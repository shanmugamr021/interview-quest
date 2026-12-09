import { useState } from 'react'
import { ALL_QUESTIONS, QUIZ_QUESTIONS } from '../../content/questions'
import { ActionCard } from '../../components/ui/ActionCard'
import { TrackFilter } from '../../components/ui/TrackFilter'
import { XP, useProgress, weakQuestions } from '../../game/store'
import { MODES } from '../quiz/modes'
import { useQuiz } from '../quiz/QuizContext'
import { HelpTip } from '../../components/ui/HelpTip'
import { PageTitle } from '../../components/ui/PageTitle'

export function PlayView() {
  const [track, setTrack] = useState('all')
  const { start } = useQuiz()
  const p = useProgress()
  const mistakes = weakQuestions(p).filter(q => track === 'all' || q.track === track).length
  const poolCount = track === 'all' ? QUIZ_QUESTIONS.length : QUIZ_QUESTIONS.filter(q => q.track === track).length
  return (
    <div className="stack">
      <PageTitle tip="play">Play</PageTitle>
      <TrackFilter value={track} onChange={setTrack} quizOnly />
      <p className="muted small">Game modes · {poolCount} multiple-choice quiz questions (all {ALL_QUESTIONS.length} questions are in Learn, Flashcards & Library) <HelpTip id="modes" /></p>
      <div className="grid3">
        {MODES.map(m => (
          <ActionCard key={m.id} icon={m.icon} title={m.name} desc={offHint(m.id, track, mistakes) ?? m.desc} onClick={() => start(m.id, track)}
            disabled={isOff(m.id, track, mistakes)} hint={offHint(m.id, track, mistakes)} />
        ))}
      </div>
      <p className="muted small">XP: advanced +{XP.correct.advanced}, expert +{XP.correct.expert}, first-try bonus +{XP.firstTryBonus}, streak multiplier up to +50%. <HelpTip id="xp" /></p>
    </div>
  )
}

const isOff = (mode: string, track: string, mistakes: number) => (mode === 'boss' && track === 'all') || (mode === 'review' && mistakes === 0)

function offHint(mode: string, track: string, mistakes: number) {
  if (mode === 'boss' && track === 'all') return 'Pick a track for boss rounds'
  if (mode === 'review' && mistakes === 0) return 'No mistakes to fix yet'
  return undefined
}
