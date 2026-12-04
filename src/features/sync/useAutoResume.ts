import { useEffect } from 'react'
import { connectDrive, isSyncing, wasConnected } from '../../game/driveSync'

/** If Drive sync was on before, resume it on the first click or key press (Google only allows its sign-in popup from a user action). */
export function useAutoResume() {
  useEffect(() => {
    if (!wasConnected() || isSyncing()) return
    const resume = () => {
      cleanup()
      if (!isSyncing()) connectDrive().catch(() => { /* the banner on Home lets the user retry */ })
    }
    const cleanup = () => { window.removeEventListener('pointerdown', resume); window.removeEventListener('keydown', resume) }
    window.addEventListener('pointerdown', resume)
    window.addEventListener('keydown', resume)
    return cleanup
  }, [])
}
