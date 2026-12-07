import { useState, type ReactNode } from 'react'
import { SideMenu } from '../components/ui/SideMenu'
import { Bar } from '../components/ui/Bar'
import { SyncError, SyncPill } from '../features/sync/SyncNotice'
import { ThemePicker } from '../theme/ThemePicker'
import { UserSwitcher } from '../features/profile/UserSwitcher'
import { levelInfo, useProgress } from '../game/store'
import { NAV, type View } from './views'

/** Top bar (streak, level, XP) + navigation + page container. */
export function Shell({ view, onNavigate, children }: { view: View; onNavigate: (v: View) => void; children: ReactNode }) {
  const p = useProgress()
  const lvl = levelInfo(p.xp)
  const [menu, setMenu] = useState(false)
  return (
    <div className="shell">
      <header className="topbar">
        <button className="icon-btn menu-btn" onClick={() => setMenu(true)} aria-label="Open menu">☰</button>
        <button className="brand" onClick={() => onNavigate('home')}>🎯 Interview Quest</button>
        <div className="hud">
          <span className="pill" title="Day streak">🔥 {p.streak.count}</span>
          <span className="pill">Lv {lvl.level} · {lvl.title}</span>
          <Bar variant="xpbar" pct={lvl.pct} title={`${lvl.into} / ${lvl.span} XP`} />
          <SyncPill />
          <ThemePicker />
          <UserSwitcher />
        </div>
      </header>
      <nav className="nav">
        {NAV.map(n => (
          <button key={n.id} className={view === n.id ? 'active' : ''} aria-current={view === n.id ? 'page' : undefined} onClick={() => onNavigate(n.id)}>
            <span>{n.icon}</span> {n.label}
          </button>
        ))}
      </nav>
      <SideMenu open={menu} view={view} onNavigate={onNavigate} onClose={() => setMenu(false)} />
      <SyncError />
      <main className="main">{children}</main>
      <footer className="footer muted small">
        <button className="link-btn" onClick={() => onNavigate('help')}>Help</button> ·
        <button className="link-btn" onClick={() => onNavigate('about')}>About</button>
      </footer>
    </div>
  )
}
