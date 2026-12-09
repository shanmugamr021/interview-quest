import { QUIZ_QUESTIONS as QUESTIONS, TRACKS } from '../../content/questions'
import { XP, today, trackCompletion, useProgress, weakQuestions } from '../../game/store'
import { ActionCard } from '../../components/ui/ActionCard'
import { useQuiz } from '../quiz/QuizContext'

/** Daily challenge, continue weakest track, fix mistakes. */
export function QuickActions() {
  const p = useProgress()
  const { start } = useQuiz()
  const weak = weakQuestions(p).length
  const weakest = TRACKS.filter(t => QUESTIONS.some(q => q.track === t.id))  .sort((a, b) => trackCompletion(p, a.id).pct - trackCompletion(p, b.id).pct)[0]
  const dailyDone = p.dailyDone === today()
  return (
    <section className="grid3">
      <ActionCard icon="📅" title="Daily Challenge" onClick={() => start('daily', 'all')}
        desc={dailyDone ? 'Done today. Replay for practice' : `5 questions · +${XP.daily} XP bonus`} />
      <ActionCard icon={weakest.icon} title={`Continue: ${weakest.title}`} desc="Your least completed track"
        onClick={() => start('practice', weakest.id)} />
      <ActionCard icon="🔁" title="Fix My Mistakes" disabled={!weak} onClick={() => start('review', 'all')}
        desc={weak ? `${weak} questions to retry` : 'No mistakes to fix yet'} />
    </section>
  )
}
