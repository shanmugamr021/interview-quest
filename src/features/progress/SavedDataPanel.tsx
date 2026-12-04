import { useState } from 'react'
import { HelpTip } from '../../components/ui/HelpTip'
import { QUESTION_BY_ID } from '../../content/loader'
import { resumeSync, useSyncState } from '../../game/driveSync'
import { levelInfo, overallCompletion, useProgress } from '../../game/store'
import { kindOf } from '../../lib/kind'

/** Where progress is saved (Google Drive status) and a list of exactly what is stored. */
export function SavedDataPanel() {
  const p = useProgress()
  const sync = useSyncState()
  const [busy, setBusy] = useState(false)
  const lvl = levelInfo(p.xp)
  const overall = overallCompletion(p)
  const knownKinds = p.known.map(id => QUESTION_BY_ID.get(id)).filter(Boolean).map(q => kindOf(q!))
  const answered = Object.keys(p.questions).length
  const rows: [string, string][] = [
    ['XP and level', `${p.xp} XP · Level ${lvl.level} (${lvl.title})`],
    ['Streak', `${p.streak.count} days now, best ${p.streak.best}`],
    ['Items complete', `${overall.done} of ${overall.total}`],
    ['Quiz questions answered', String(answered)],
    ['Flashcards known', String(knownKinds.filter(k => k === 'card').length)],
    ['Programs solved', String(knownKinds.filter(k => k === 'program').length)],
    ['Badges earned', String(Object.keys(p.badges).length)],
    ['Bookmarks', String(p.bookmarks.length)],
    ['Boss rounds won', String(p.bossWins.length)],
    ['Recent sessions kept', String(p.sessions.length)],
  ]

  async function retry() {
    setBusy(true)
    try { await resumeSync() } catch { /* the error is shown below */ }
    setBusy(false)
  }

  return (
    <section className="card">
      <h2>Saved data <HelpTip id="sync" /></h2>
      <p className={sync.syncing ? 'sync-ok' : 'sync-warn'}>
        {sync.syncing
          ? `✅ Saved to Google Drive${sync.lastAt ? ` · last synced ${new Date(sync.lastAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}` : ''}`
          : '⚠️ Not saving to Google Drive right now. Progress is still kept in this browser.'}
      </p>
      {sync.error && <p className="small" style={{ color: 'var(--bad)' }}>{sync.error}</p>}
      {!sync.syncing && <button className="primary" disabled={busy} onClick={retry}>{busy ? 'Waiting for Google…' : 'Retry saving to Drive'}</button>}
      {sync.file && <p className="muted small">Drive file: {sync.file} (in the app's hidden folder)</p>}
      <h3>What is saved</h3>
      <dl className="saved-list">
        {rows.map(([k, v]) => <div key={k}><dt className="muted">{k}</dt><dd>{v}</dd></div>)}
      </dl>
    </section>
  )
}
