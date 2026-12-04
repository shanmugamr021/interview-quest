import { Bar } from '../../components/ui/Bar'
import { formatClock } from './useCountdown'

interface Props {
  title: string
  index: number
  total: number
  secondsLeft?: number
  lives?: number
  mistakes: number
  xp: number
  combo: number
  onExit: () => void
}

export function QuizHeader({ title, index, total, secondsLeft, lives, mistakes, xp, combo, onExit }: Props) {
  const endless = lives !== undefined
  return (
    <>
      <div className="quiz-top">
        <button className="ghost" onClick={onExit}>← Exit</button>
        <strong>{title}</strong>
        <span className="pill">{index + 1} / {endless ? '∞' : total}</span>
        {secondsLeft !== undefined && <span className={`pill ${secondsLeft < 30 ? 'danger' : ''}`}>⏱ {formatClock(secondsLeft)}</span>}
        {endless && <span className="pill">{'❤️'.repeat(Math.max(lives - mistakes, 0))}{'🖤'.repeat(Math.min(mistakes, lives))}</span>}
        {combo >= 2 && <span className="pill combo" key={combo}>🔥 Combo x{combo}</span>}
        <span className="pill xp">+{xp} XP</span>
      </div>
      <Bar variant="progress-bar" pct={(index / total) * 100} />
    </>
  )
}
