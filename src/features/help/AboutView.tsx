import { PageTitle } from '../../components/ui/PageTitle'
import { ABOUT } from '../../content/help'
import { goTo } from '../../lib/navigate'

/** What the app is, where its content comes from, what it is built with and how privacy works. */
export function AboutView() {
  return (
    <div className="stack">
      <PageTitle>About</PageTitle>
      <section className="card">
        <h2>🎯 Interview Quest</h2>
        <p>{ABOUT.purpose}</p>
        <p className="muted small">Build date {__BUILD_DATE__}</p>
      </section>
      <section className="card"><h2>📝 Where the content comes from</h2><p>{ABOUT.content}</p></section>
      <section className="card">
        <h2>🧰 Built with</h2>
        <ul className="help-list">{ABOUT.stack.map(t => <li key={t}>{t}</li>)}</ul>
      </section>
      <section className="card"><h2>🔒 Privacy</h2><p>{ABOUT.privacy}</p></section>
      <section className="card">
        <h2>🐞 Report a problem</h2>
        <p>{ABOUT.issues}</p>
        <p><a href={ABOUT.repo} target="_blank" rel="noreferrer">GitHub repository</a> · <button className="link-btn" onClick={() => goTo('help')}>Open Help</button></p>
      </section>
    </div>
  )
}
