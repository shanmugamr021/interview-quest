import { useState } from 'react'
import { PageTitle } from '../../components/ui/PageTitle'
import { FAQ, HELP_SECTIONS } from '../../content/help'
import { goTo } from '../../lib/navigate'

/** Full help: how each part of the app works, plus common questions. Text comes from content/help.ts. */
export function HelpView() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <div className="stack">
      <PageTitle>Help</PageTitle>
      <p className="muted">Everything about how Interview Quest works. Look for the small <b>?</b> next to headings for quick tips on a page.</p>
      <nav className="chips" aria-label="Help sections">
        {HELP_SECTIONS.map(s => <a key={s.id} className="chip" href={`#help-${s.id}`}>{s.icon} {s.title}</a>)}
        <a className="chip" href="#help-faq">❓ FAQ</a>
      </nav>
      {HELP_SECTIONS.map(s => (
        <section key={s.id} id={`help-${s.id}`} className="card">
          <h2>{s.icon} {s.title}</h2>
          <ul className="help-list">{s.points.map(t => <li key={t}>{t}</li>)}</ul>
        </section>
      ))}
      <section id="help-faq" className="card">
        <h2>❓ Frequently asked questions</h2>
        {FAQ.map((f, i) => (
          <div key={f.q} className="faq">
            <button className="faq-q" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>{open === i ? '▾' : '▸'} {f.q}</button>
            {open === i && <p className="muted">{f.a}</p>}
          </div>
        ))}
      </section>
      <p className="muted small">Want to know more about the app itself? <button className="link-btn" onClick={() => goTo('about')}>About Interview Quest</button></p>
    </div>
  )
}
