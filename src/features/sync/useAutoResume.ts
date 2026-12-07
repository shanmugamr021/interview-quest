import { useEffect } from 'react'
import { isSyncing, resumeSync } from '../../game/driveSync'

/** After a page reload the Drive token is gone. Get a new one on the first click or key press (Google only opens its window from a user action). */
export function useAutoResume() {
  useEffect(() => {
    if (isSyncing()) return
    const cleanup = () => { window.removeEventListener('pointerdown', resume, true); window.removeEventListener('keydown', resume, true) }
    function resume() {
      cleanup()
      if (!isSyncing()) resumeSync('auto').catch(() => { /* quiet by design */ })
    }
    window.addEventListener('pointerdown', resume, true)
    window.addEventListener('keydown', resume, true)
    return cleanup
  }, [])
}
