import { useEffect, useMemo, useState } from 'react'
import type { Question } from '../content/loader'
import { TRACK_META } from '../content/loader'
import { recordAnswer, toggleBookmark, useProgress } from '../game/store'
import { Markdown } from './Markdown'

export interface QuizResult {
  score: number
  total: number
  xp: number
  timedOut: boolean
}

interface Props {
  title: string
  questions: Question[]
  timeLimitSec?: number
  lives?: number
  hideExplanationUntilEnd?: boolean
  onFinish: (r: QuizResult) => void
  onExit: () => void
}

export function QuizRunner({ title, questions, timeLimitSec, lives, hideExplanationUntilEnd, onFinish, onExit }: Props) {
  const progress = useProgress()
  const [index, setIndex] = useState(0)
  const [chosen, setChosen] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [xp, setXp] = useState(0)
  const [mistakes, setMistakes] = useState(0)
  const [gain, setGain] = useState<number | null>(null)
  const [left, setLeft] = useState(timeLimitSec ?? 0)
  const q = questions[index]

  // Shuffle options per question but keep track of the original index.
  const order = useMemo(() => {
    const idx = q ? q.options.map((_, i) => i) : []
    for (let i = idx.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[idx[i], idx[j]] = [idx[j], idx[i]]
    }
    return idx
  }, [q])

  useEffect(() => {
    if (!timeLimitSec) return
    const t = setInterval(() => setLeft(s => s - 1), 1000)
    return () => clearInterval(t)
  }, [timeLimitSec])

  useEffect(() => {
    if (timeLimitSec && left <= 0) onFinish({ score, total: questions.length, xp, timedOut: true })
  }, [left, timeLimitSec, onFinish, score, questions.length, xp])

  if (!q) return null

  const answered = chosen !== null
  const isRight = chosen === q.answer
  const outOfLives = lives !== undefined && mistakes >= lives

  function choose(original: number) {
    if (answered) return
    setChosen(original)
    const g = recordAnswer(q, original)
    setGain(g)
    setXp(x => x + g)
    if (original === q.answer) setScore(s => s + 1)
    else setMistakes(m => m + 1)
  }

  function next() {
    if (index + 1 >= questions.length || outOfLives) {
      onFinish({ score, total: lives !== undefined ? index + 1 : questions.length, xp, timedOut: false })
      return
    }
    setIndex(i => i + 1)
    setChosen(null)
    setGain(null)
  }

  const bookmarked = progress.bookmarks.includes(q.id)
  const mm = Math.max(left, 0)

  return (
    <div className="quiz">
      <div className="quiz-top">
        <button className="ghost" onClick={onExit}>← Exit</button>
        <strong>{title}</strong>
        <span className="pill">
          {index + 1} / {lives !== undefined ? '∞' : questions.length}
        </span>
        {timeLimitSec ? <span className={`pill ${mm < 30 ? 'danger' : ''}`}>⏱ {Math.floor(mm / 60)}:{String(mm % 60).padStart(2, '0')}</span> : null}
        {lives !== undefined ? <span className="pill">{'❤️'.repeat(Math.max(lives - mistakes, 0))}{'🖤'.repeat(Math.min(mistakes, lives))}</span> : null}
        <span className="pill xp">+{xp} XP</span>
      </div>
      <div className="progress-bar"><div style={{ width: `${(index / questions.length) * 100}%` }} /></div>

      <div className="card question-card">
        <div className="q-meta">
          <span className="tag">{TRACK_META[q.track]?.icon} {TRACK_META[q.track]?.title}</span>
          <span className={`tag level-${q.level}`}>{q.level}</span>
          <span className="tag muted">{q.topic}</span>
          <button className="icon-btn" title="Bookmark" onClick={() => toggleBookmark(q.id)}>{bookmarked ? '★' : '☆'}</button>
        </div>
        <h2 className="q-text"><Markdown>{q.question}</Markdown></h2>
        <div className="options">
          {order.map((orig, i) => {
            let cls = 'option'
            if (answered && orig === q.answer) cls += ' right'
            else if (answered && orig === chosen) cls += ' wrong'
            return (
              <button key={orig} className={cls} onClick={() => choose(orig)} disabled={answered}>
                <span className="opt-key">{String.fromCharCode(65 + i)}</span>
                <Markdown>{q.options[orig]}</Markdown>
              </button>
            )
          })}
        </div>

        {answered && (
          <div className={`feedback ${isRight ? 'ok' : 'bad'}`}>
            <span>{isRight ? '✅ Correct!' : '❌ Not quite.'} <b>+{gain} XP</b></span>
            <button className="primary" onClick={next}>
              {index + 1 >= questions.length || outOfLives ? 'See results' : 'Next →'}
            </button>
          </div>
        )}
        {answered && !hideExplanationUntilEnd && (
          <div className="explanation">
            <h3>Explanation</h3>
            <Markdown>{q.explanation}</Markdown>
          </div>
        )}
      </div>
    </div>
  )
}
