import { useState } from 'react'
import { Markdown } from '../../components/Markdown'
import { LevelTag, TrackTag } from '../../components/ui/Tags'
import { WhereBar } from '../../components/ui/WhereBar'
import { recordAnswer, toggleBookmark, useProgress } from '../../game/store'
import type { QuizConfig } from './modes'
import { OptionList } from './OptionList'
import { QuizHeader } from './QuizHeader'
import { useCountdown } from './useCountdown'
import { ReadAloud } from '../voice/ReadAloud'
import { questionSpeech, spoken } from '../voice/spoken'

export interface QuizResult { score: number; total: number; xp: number; timedOut: boolean }

interface Props extends QuizConfig {
  onFinish: (r: QuizResult) => void
  onExit: () => void
}

/** Runs one quiz: shows a question, records the answer, awards XP, moves on. */
export function QuizRunner({ title, questions, timeLimitSec, lives, hideExplanationUntilEnd, onFinish, onExit }: Props) {
  const p = useProgress()
  const [index, setIndex] = useState(0)
  const [chosen, setChosen] = useState<number | null>(null)
  const [stats, setStats] = useState({ score: 0, xp: 0, mistakes: 0, gain: 0, combo: 0 })
  const secondsLeft = useCountdown(timeLimitSec, () => onFinish({ score: stats.score, total: questions.length, xp: stats.xp, timedOut: true }))
  const q = questions[index]
  if (!q) return null

  const answered = chosen !== null
  const isLast = index + 1 >= questions.length || (lives !== undefined && stats.mistakes >= lives)

  function choose(original: number) {
    if (answered) return
    setChosen(original)
    const right = original === q.answer
    const gain = recordAnswer(q, original, stats.combo)
    setStats(s => ({ score: s.score + (right ? 1 : 0), xp: s.xp + gain, mistakes: s.mistakes + (right ? 0 : 1), gain, combo: right ? s.combo + 1 : 0 }))
  }

  function next() {
    if (isLast) return onFinish({ score: stats.score, total: lives !== undefined ? index + 1 : questions.length, xp: stats.xp, timedOut: false })
    setIndex(i => i + 1)
    setChosen(null)
  }

  return (
    <div className="quiz">
      <QuizHeader title={title} index={index} total={questions.length} secondsLeft={timeLimitSec ? secondsLeft : undefined}
        lives={lives} mistakes={stats.mistakes} xp={stats.xp} combo={stats.combo} onExit={onExit} />
      <div className="card question-card">
        <div className="q-meta">
          <TrackTag q={q} /><LevelTag level={q.level} /><span className="tag muted">{q.topic}</span>
          <button className="icon-btn" aria-label="Bookmark" onClick={() => toggleBookmark(q.id)}>{p.bookmarks.includes(q.id) ? '★' : '☆'}</button>
        </div>
        <WhereBar q={q} links={answered} />
        <h2 className="q-text"><Markdown>{q.question}</Markdown></h2>
        <ReadAloud key={`${q.id}-${answered}`} id={`quiz-${q.id}-${answered ? 'a' : 'q'}`} q={answered ? q : undefined} primary={answered}
          label={answered ? 'Listen' : 'Listen to question'}
          text={() => answered ? questionSpeech(q, !hideExplanationUntilEnd) : `Question. ${spoken(q.question)} ${q.options.map((o, i) => `Option ${i + 1}. ${spoken(o)}.`).join(' ')}`} />
        <OptionList q={q} chosen={chosen} onChoose={choose} />
        {answered && (
          <div className={`feedback ${chosen === q.answer ? 'ok' : 'bad'}`}>
            <span>{chosen === q.answer ? '✅ Correct!' : '❌ Not quite.'} <b>+{stats.gain} XP</b></span>
            <button className="primary" onClick={next}>{isLast ? 'See results' : 'Next →'}</button>
          </div>
        )}
        {answered && !hideExplanationUntilEnd && (
          <div className="explanation"><h3>Explanation</h3><Markdown>{q.explanation}</Markdown></div>
        )}
      </div>
    </div>
  )
}
