import { Suspense } from 'react'
import { lazySafe } from '../../lib/lazySafe'
import { Bar } from '../../components/ui/Bar'
import { Ring } from '../../components/ui/Ring'
import { PROFILE } from '../../content/profile'
import { levelInfo, overallCompletion, useProgress } from '../../game/store'
import { SyncBanner } from '../sync/SyncBanner'
import { DailyQuests } from './DailyQuests'
import { QuickActions } from './QuickActions'
import { RecentBadges } from './RecentBadges'
import { TrackSummary } from './TrackSummary'
import { HelpTip } from '../../components/ui/HelpTip'

// three.js is heavy: load the 3D scene only when Home is shown.
const ProgressOrbs = lazySafe(() => import('../three/ProgressOrbs'))

export function HomeView() {
  const p = useProgress()
  const lvl = levelInfo(p.xp)
  const overall = overallCompletion(p)
  return (
    <div className="stack">
      <section className="hero card hero-3d">
        <Suspense fallback={<div className="orbs-placeholder" />}>
          <ProgressOrbs />
        </Suspense>
        <div className="hero-overlay">
          <div>
            <h1>Vanakkam, {PROFILE.name} 👋 <HelpTip id="home" /></h1>
            <p className="muted">Level {lvl.level} {lvl.title} · {p.xp} XP · {lvl.span - lvl.into} XP to next level</p>
            <Bar variant="xpbar big" pct={lvl.pct} />
          </div>
          <Ring pct={overall.pct} size={96} label={`${overall.done}/${overall.total}`} />
        </div>
      </section>
      <QuickActions />
      <SyncBanner />
      <DailyQuests />
      <TrackSummary />
      <RecentBadges />
    </div>
  )
}
