import { useState } from 'react'
import { HelpTip } from '../../components/ui/HelpTip'
import { QUESTION_BY_ID } from '../../content/questions'
import { folderUrl, resumeSync, useSyncState } from '../../game/driveSync'
import { levelInfo, overallCompletion, useProgress } from '../../game/store'
import { kindOf } from '../../lib/kind'
import { IN_CLAUDE } from '../../claude/runtime'
import { useSaveState } from '../../claude/claudeStore'

/** Where progress is saved (Google Drive status) and a list of exactly what is stored. */
export function SavedDataPanel() {
  const p = useProgress()
  const sync = useSyncState()
  const saved = useSaveState()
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
    ['Quiz sessions kept', String(p.sessions.length)],
  ]

  async function retry() {
    setBusy(true)
    try { await resumeSync('consent') } catch { /* the error is shown below */ }
    setBusy(false)
  }

  return (
    <section className="card">
      <h2>Saved data <HelpTip id="sync" /></h2>
      {IN_CLAUDE ? (
        <>
          <p className={saved.ready && !saved.error ? 'sync-ok' : 'sync-warn'}>
            {saved.ready && !saved.error
              ? `✅ Saved to your private Claude store${saved.lastAt ? ` · last saved ${new Date(saved.lastAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}` : ''}. It follows you to the Claude app on your phone.`
              : saved.error || 'Loading your saved progress…'}
          </p>
          <p className="small muted">Only you can see it. Your old Google Drive copies stay in the "Interview Quest" folder in Drive.</p>
        </>
      ) : (<>
      <p className={sync.syncing ? 'sync-ok' : 'sync-warn'}>
        {sync.syncing
          ? `✅ Saved to Google Drive${sync.lastAt ? ` · last synced ${new Date(sync.lastAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}` : ''}`
          : '⚠️ Not saving to Google Drive right now. Progress is still kept in this browser.'}
      </p>
      {sync.error && <p className="small" style={{ color: 'var(--bad)' }}>{sync.error}</p>}
      {!sync.syncing && <button className="primary" disabled={busy} onClick={retry}>{busy ? 'Waiting for Google…' : 'Retry saving to Drive'}</button>}
      {sync.folderId && (
        <>
          <p className="small"><a href={folderUrl(sync.folderId)} target="_blank" rel="noreferrer">Open the "Interview Quest" folder in Google Drive ↗</a></p>
          <ul className="drive-files">
            {sync.files.map(f => (
              <li key={f.name}><span>📄 {f.name}</span><span className="muted small">{f.modified ? new Date(f.modified).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' }) : ''}</span></li>
            ))}
          </ul>
        </>
      )}
      </>)}
      <h3>What is saved</h3>
      <dl className="saved-list">
        {rows.map(([k, v]) => <div key={k}><dt className="muted">{k}</dt><dd>{v}</dd></div>)}
      </dl>
    </section>
  )
}
