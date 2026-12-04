import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { XP, addXp, logSession, today, useProgress, winBoss } from '../../game/store'
import { toast } from '../../lib/toast'
import { buildQuiz, type Mode, type QuizConfig } from './modes'
import type { QuizResult } from './QuizRunner'

export type FinishedQuiz = QuizResult & { quiz: QuizConfig }

interface QuizApi {
  active: QuizConfig | null
  result: FinishedQuiz | null
  start: (mode: Mode, track: string) => void
  finish: (r: QuizResult) => void
  exit: () => void
  clearResult: () => void
}

const Ctx = createContext<QuizApi | null>(null)

export function QuizProvider({ children }: { children: ReactNode }) {
  const p = useProgress()
  const [active, setActive] = useState<QuizConfig | null>(null)
  const [result, setResult] = useState<FinishedQuiz | null>(null)

  const start = useCallback((mode: Mode, track: string) => {
    const quiz = buildQuiz(mode, track, p)
    if (!quiz.questions.length) return toast('Nothing to play here yet. Try another mode or track.')
    setResult(null)
    setActive(quiz)
  }, [p])

  const finish = useCallback((r: QuizResult) => {
    if (!active) return
    const bonus = applyModeRewards(active, r, p.dailyDone)
    logSession({ mode: active.mode, track: active.track, score: r.score, total: r.total, xp: r.xp + bonus })
    setResult({ ...r, xp: r.xp + bonus, quiz: active })
    setActive(null)
  }, [active, p.dailyDone])

  const api = useMemo<QuizApi>(() => ({
    active, result, start, finish,
    exit: () => setActive(null),
    clearResult: () => setResult(null),
  }), [active, result, start, finish])

  return <Ctx.Provider value={api}>{children}</Ctx.Provider>
}

/** Boss win, perfect sprint and daily bonuses. Returns bonus XP added. */
function applyModeRewards(quiz: QuizConfig, r: QuizResult, dailyDone: string | null): number {
  const pct = r.total ? r.score / r.total : 0
  if (quiz.mode === 'boss' && pct >= 0.8 && quiz.track !== 'all') winBoss(quiz.track)
  if (quiz.mode === 'sprint' && r.score === r.total && r.total >= 10) { addXp(XP.sprintPerfect); return XP.sprintPerfect }
  if (quiz.mode === 'daily' && dailyDone !== today()) { addXp(XP.daily, { dailyDone: today() }); return XP.daily }
  return 0
}

export function useQuiz() {
  const api = useContext(Ctx)
  if (!api) throw new Error('useQuiz must be used inside QuizProvider')
  return api
}
