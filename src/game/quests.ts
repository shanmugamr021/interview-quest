import { today, type Progress } from './store'

export interface Quest {
  id: string
  icon: string
  title: string
  reward: number
  target: number
  value: (p: Progress) => number
}

const isToday = (iso: string) => iso.slice(0, 10) === today()

/** Three fixed daily quests. Progress is derived from saved data, so nothing extra is tracked. */
export const QUESTS: Quest[] = [
  {
    id: 'answer-10', icon: '📝', title: 'Answer 10 questions', reward: 40, target: 10,
    value: p => Object.values(p.questions).filter(q => isToday(q.lastAt)).length,
  },
  {
    id: 'finish-sprint', icon: '⚡', title: 'Finish a Sprint or Boss round', reward: 30, target: 1,
    value: p => p.sessions.filter(s => isToday(s.at) && (s.mode === 'sprint' || s.mode === 'boss')).length,
  },
  {
    id: 'score-80', icon: '🎯', title: 'Score 80%+ in any quiz', reward: 50, target: 1,
    value: p => p.sessions.filter(s => isToday(s.at) && s.total >= 5 && s.score / s.total >= 0.8).length,
  },
]

export const isClaimed = (p: Progress, q: Quest) => p.questsClaimed.includes(`${today()}:${q.id}`)
