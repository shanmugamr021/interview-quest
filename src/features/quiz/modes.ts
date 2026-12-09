import { QUIZ_QUESTIONS as QUESTIONS, TRACK_META, type Question } from '../../content/questions'
import { isComplete, today, weakQuestions, type Progress } from '../../game/store'
import { seededPick, shuffle } from '../../lib/random'

export type Mode = 'practice' | 'sprint' | 'survival' | 'boss' | 'daily' | 'mock' | 'review'

export interface QuizConfig {
  mode: Mode
  track: string
  title: string
  questions: Question[]
  timeLimitSec?: number
  lives?: number
  hideExplanationUntilEnd?: boolean
}

export const MODES: { id: Mode; name: string; icon: string; desc: string }[] = [
  { id: 'practice', name: 'Practice', icon: '📝', desc: '10 questions, explanation after each answer' },
  { id: 'sprint', name: 'Sprint', icon: '⚡', desc: '10 questions in 5 minutes. 10/10 = +100 XP' },
  { id: 'survival', name: 'Survival', icon: '❤️', desc: 'Keep going until 3 mistakes' },
  { id: 'boss', name: 'Boss Round', icon: '🐉', desc: '20 questions, 15 minutes, pass at 80% for +400 XP' },
  { id: 'mock', name: 'Interview Simulation', icon: '🎤', desc: '15 mixed questions, 25 minutes, answers revealed at the end' },
  { id: 'review', name: 'Fix My Mistakes', icon: '🔁', desc: 'Retry every question you last got wrong' },
]

/** Build the question set and rules for a mode. Pure: no state changes. */
export function buildQuiz(mode: Mode, track: string, p: Progress): QuizConfig {
  const pool = track === 'all' ? QUESTIONS : QUESTIONS.filter(q => q.track === track)
  const name = track === 'all' ? 'All tracks' : TRACK_META[track]?.title ?? track
  switch (mode) {
    case 'sprint':
      return { mode, track, title: `Sprint · ${name}`, questions: shuffle(pool).slice(0, 10), timeLimitSec: 300 }
    case 'survival':
      return { mode, track, title: `Survival · ${name}`, questions: shuffle(pool), lives: 3 }
    case 'boss':
      return { mode, track, title: `Boss Round · ${name}`, questions: shuffle(pool).slice(0, 20), timeLimitSec: 900 }
    case 'mock':
      return { mode, track: 'all', title: 'Interview Simulation', questions: shuffle(QUESTIONS).slice(0, 15), timeLimitSec: 1500, hideExplanationUntilEnd: true }
    case 'daily':
      return { mode, track: 'all', title: `Daily Challenge · ${today()}`, questions: seededPick(QUESTIONS, today(), 5) }
    case 'review':
      return { mode, track, title: `Fix My Mistakes · ${name}`, questions: shuffle(weakQuestions(p).filter(q => track === 'all' || q.track === track)) }
    default: {
      // Practice follows the study order (file order), so topics build up gradually.
      const fresh = pool.filter(q => !isComplete(p, q.id))
      const done = pool.filter(q => isComplete(p, q.id))
      return { mode, track, title: `Practice · ${name}`, questions: [...fresh, ...done].slice(0, 10) }
    }
  }
}
