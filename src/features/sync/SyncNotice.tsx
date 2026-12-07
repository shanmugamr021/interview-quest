import { resumeSync, useSyncState } from '../../game/driveSync'

/** Slim bar under the top menu while saving to Google Drive is paused (for example after a page reload). One click reconnects. */
export function SyncNotice() {
  const s = useSyncState()
  if (s.syncing) return null
  return (
    <div className="sync-notice" role="status">
      <span>
        {s.connecting ? 'Reconnecting to Google Drive…' : 'Saving to Google Drive is paused. Your progress is still kept in this browser.'}
        {s.error && <b className="sync-notice-err"> {s.error}</b>}
      </span>
      <button className="primary" disabled={s.connecting} onClick={() => resumeSync('reconnect').catch(() => { /* shown above */ })}>Reconnect</button>
    </div>
  )
}
