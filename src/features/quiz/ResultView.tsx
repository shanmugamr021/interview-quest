import { Suspense } from 'react'
import { lazySafe } from '../../lib/lazySafe'
import { AnswerBox } from '../../components/AnswerBox'
import { Markdown } from '../../components/Markdown'
import { useProgress } from '../../game/store'
import { plain } from '../../lib/text'
import type { FinishedQuiz } from './QuizContext'
import { ReadAloud } from '../voice/ReadAloud'
import { questionSpeech } from '../voice/spoken'

const WinBurst = lazySafe(() => import('../three/WinBurst'))

const headline = (pct: number, boss: boolean) =>
  boss && pct >= 80 ? '🐉 Boss defeated!' : pct >= 80 ? '🎉 Excellent!' : pct >= 50 ? '👍 Good effort' : '💪 Keep going'

export function ResultView({ result, onAgain, onDone }: { result: FinishedQuiz; onAgain: () => void; onDone: () => void }) {
  const p = useProgress()
  const pct = result.total ? Math.round((result.score / result.total) * 100) : 0
  return (
    <div className="stack">
      <section className="card hero center hero-3d">
        {pct >= 80 && <Suspense fallback={null}><WinBurst intensity={pct === 100 ? 1.6 : 1} /></Suspense>}
        <div className="hero-overlay">
          <h1>{headline(pct, result.quiz.mode === 'boss')}</h1>
          <p className="muted">{result.quiz.title}{result.timedOut ? ' · time up' : ''}</p>
          <p className="score">{result.score} / {result.total} · {pct}% · <b>+{result.xp} XP</b></p>
          <div className="btns">
            <button className="primary" onClick={onAgain}>Play again</button>
            <button onClick={onDone}>Done</button>
          </div>
        </div>
      </section>
      {result.quiz.hideExplanationUntilEnd && (
        <section className="stack">
          <h2>Review</h2>
          {result.quiz.questions.slice(0, result.total).map(q => (
            <details key={q.id} className="card">
              <summary>{p.questions[q.id]?.lastResult === 'correct' ? '✅' : '❌'} {plain(q.question)}</summary>
              <ReadAloud id={`result-${q.id}`} q={q} text={() => questionSpeech(q)} />
              <AnswerBox q={q} />
              <Markdown>{q.explanation}</Markdown>
            </details>
          ))}
        </section>
      )}
    </div>
  )
}
