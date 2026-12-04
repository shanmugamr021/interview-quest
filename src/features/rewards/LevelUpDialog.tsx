import { useEffect } from 'react'

export function LevelUpDialog({ level, title, onClose }: { level: number; title: string; onClose: () => void }) {
  useEffect(() => {
    const t = setTimeout(onClose, 5000)
    return () => clearTimeout(t)
  }, [onClose])
  return (
    <div className="levelup" role="dialog" aria-label="Level up" onClick={onClose}>
      <div className="card levelup-card">
        <div className="big-icon">🚀</div>
        <h1>Level {level}!</h1>
        <p className="muted">You are now a <b>{title}</b></p>
        <button className="primary" onClick={onClose}>Keep going</button>
      </div>
    </div>
  )
}
