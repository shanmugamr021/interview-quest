import { HelpTip } from '../../components/ui/HelpTip'
import type { TIPS } from '../../content/help'
import { TrackBars } from '../../components/TrackBars'
import { overallCompletion, useProgress } from '../../game/store'
import { ActivityHeatmap } from './ActivityHeatmap'
import { BackupPanel } from './BackupPanel'
import { DrivePanel } from './DrivePanel'
import { SyncPanel } from './SyncPanel'
import { BadgeGrid } from './BadgeGrid'
import { SessionTable } from './SessionTable'
import { PageTitle } from '../../components/ui/PageTitle'

export function ProgressView() {
  const p = useProgress()
  const overall = overallCompletion(p)
  return (
    <div className="stack">
      <PageTitle tip="progress">Progress</PageTitle>
      <section className="grid3">
        <Stat value={`${overall.done}/${overall.total}`} label="questions complete" />
        <Stat value={String(p.xp)} label="total XP" tip="xp" />
        <Stat value={`🔥 ${p.streak.count} (best ${p.streak.best})`} label="day streak" />
      </section>
      <section className="card"><h2>Completion by track</h2><TrackBars showPct /></section>
      <ActivityHeatmap />
      <BadgeGrid />
      <SessionTable />
      <DrivePanel />
      <SyncPanel />
      <BackupPanel />
    </div>
  )
}

const Stat = ({ value, label, tip }: { value: string; label: string; tip?: keyof typeof TIPS }) => (
  <div className="card stat"><b>{value}</b><span className="muted">{label} {tip && <HelpTip id={tip} />}</span></div>
)
