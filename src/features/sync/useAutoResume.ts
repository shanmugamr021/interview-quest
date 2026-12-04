import { useEffect } from 'react'
import { isSyncing, resumeSync } from '../../game/driveSync'

/** After a page reload the Drive token is gone. Get a new one on the first click or key press (Google only opens its window from a user action). */
export function useAutoResume() {
  useEffect(() => {
    if (isSyncing()) return
    const cleanup = () => { window.removeEventListener('pointerdown', resume); window.removeEventListener('keydown', resume) }
    function resume() {
      cleanup()
      if (!isSyncing()) resumeSync().catch(() => { /* status and Retry are shown on the Progress page */ })
    }
    window.addEventListener('pointerdown', resume)
    window.addEventListener('keydown', resume)
    return cleanup
  }, [])
}
