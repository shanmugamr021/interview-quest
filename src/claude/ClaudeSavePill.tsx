import { useSaveState } from './claudeStore'

/** Top-bar status for saving to Claude, shown only when something needs attention. */
export function ClaudeSavePill() {
  const s = useSaveState()
  if (!s.error) return null
  return <span className="pill sync-pill" role="status" title={s.error}>⚠ Not saved to Claude</span>
}
