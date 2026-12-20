import { useState } from 'react'
import { resumeSync, useSyncState } from '../../game/driveSync'
import { IN_CLAUDE } from '../../claude/runtime'
import { ClaudeSavePill } from '../../claude/ClaudeSavePill'

/** Small button in the top bar while saving to Google Drive is paused (for example after a page reload). One tap reconnects. */
export function SyncPill() {
  return IN_CLAUDE ? <ClaudeSavePill /> : <DriveSyncPill />
}

function DriveSyncPill() {
  const s = useSyncState()
  if (s.syncing) return null
  return (
    <button className="pill sync-pill" disabled={s.connecting} title="Your progress is safe in this browser. Tap to save it to Google Drive again."
      onClick={() => resumeSync('reconnect').catch(() => { /* shown by SyncError */ })}>
      {s.connecting ? '☁️ Connecting…' : '☁️ Drive paused · Reconnect'}
    </button>
  )
}

/** A real failure (not just "paused"): shown once, and it can be closed. */
export function SyncError() {
  const s = useSyncState()
  const [closed, setClosed] = useState('')
  if (IN_CLAUDE) return null
  if (s.syncing || !s.error || closed === s.error) return null
  return (
    <div className="sync-notice" role="alert">
      <span className="sync-notice-err">{s.error}</span>
      <button aria-label="Dismiss" onClick={() => setClosed(s.error)}>✕</button>
    </div>
  )
}
