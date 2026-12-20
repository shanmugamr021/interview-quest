import { createElement, useState, type ReactNode } from 'react'
import { IN_CLAUDE } from '../claude/runtime'
import { SideMenu } from '../components/ui/SideMenu'
import { SyncError, SyncPill } from '../features/sync/SyncNotice'
import { ThemePicker } from '../theme/ThemePicker'
import { UserSwitcher } from '../features/profile/UserSwitcher'
import { useProgress } from '../game/store'
import { ScrollProgress, SectionCounter } from '../components/ui/ScrollMarks'
import { GROUPS, NAV, type View } from './views'
import { ChatPanel, ChatTopButton } from '../features/chat/ChatPanel'

/** Top bar (streak, level, XP) + navigation + page container. */
export function Shell({ view, onNavigate, children }: { view: View; onNavigate: (v: View) => void; children: ReactNode }) {
  const p = useProgress()
  const group = GROUPS.find(g => g.views.includes(view)) ?? GROUPS[0]
  const [menu, setMenu] = useState(false)
  return (
    <div className="shell">
      <ScrollProgress />
      <SectionCounter n={GROUPS.indexOf(group) + 1} total={GROUPS.length} label={group.label} />
      <header className="topbar">
        <button className="icon-btn menu-btn" onClick={() => setMenu(true)} aria-label="Open menu">☰</button>
        <button className="brand" onClick={() => onNavigate('home')}><span className="logo">Q</span>Interview Quest<i>.</i></button>
        <nav className="nav" aria-label="Main">
          {GROUPS.map(g => (
            <button key={g.id} className={group.id === g.id ? 'active' : ''} aria-current={group.id === g.id ? 'page' : undefined} onClick={() => onNavigate(g.views[0])}>
              {g.label}
            </button>
          ))}
        </nav>
        <div className="hud">
          <span className="small muted" title="Day streak">{p.streak.count} day streak</span>
          <ChatTopButton />
          <SyncPill />
          <ThemePicker />
          <UserSwitcher />
          {IN_CLAUDE && (
            // Claude's own people, Comment and Share buttons, drawn in this top bar (the page claims Claude's row). Hidden while not offered.
            <span className="claude-tools">{createElement('claude-people')}{createElement('claude-comment')}{createElement('claude-share')}</span>
          )}
        </div>
      </header>
      {group.views.length > 1 && (
        <nav className="subnav" aria-label="Section">
          {group.views.map(v => (
            <button key={v} className={view === v ? 'active' : ''} onClick={() => onNavigate(v)}>{NAV.find(n => n.id === v)?.label}</button>
          ))}
        </nav>
      )}
      <SideMenu open={menu} view={view} onNavigate={onNavigate} onClose={() => setMenu(false)} />
      <SyncError />
      <main className="main">{children}</main>
      <footer className="footer muted small">
        <button className="link-btn" onClick={() => onNavigate('help')}>Help</button> ·
        <button className="link-btn" onClick={() => onNavigate('about')}>About</button>
      </footer>
      <ChatPanel />
    </div>
  )
}
