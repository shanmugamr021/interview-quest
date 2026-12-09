import { useState } from 'react'
import { ALL_QUESTIONS, TRACKS } from '../../content/questions'
import { ConfirmDialog } from '../../components/ui/ConfirmDialog'
import { resetSection, useProgress } from '../../game/store'
import { reviewPool } from '../../lib/reviewQueue'

/** Per-section progress with a "start again" button. XP and other sections are not touched. */
export function SectionReset() {
  const p = useProgress()
  const [ask, setAsk] = useState<string | null>(null)
  const section = TRACKS.find(t => t.id === ask)
  return (
    <section className="card stack">
      <h2>Sections</h2>
      <p className="muted small">Start a section from the beginning if you want to learn it again. Your XP and the other sections stay as they are.</p>
      {TRACKS.filter(t => ALL_QUESTIONS.some(q => q.track === t.id)).map(t => {
        const read = reviewPool(p, t.id).length
        return (
          <div key={t.id} className="row-between">
            <span>{t.icon} {t.title} <span className="muted small">· {read} read</span></span>
            <button disabled={!read && !p.bossWins.includes(t.id)} onClick={() => setAsk(t.id)}>Reset</button>
          </div>
        )
      })}
      {section && (
        <ConfirmDialog
          title={`Reset ${section.title}?`}
          message="This clears your answers, known cards, review schedule and boss win for this section only. XP and other sections are kept. It cannot be undone."
          confirmLabel="Reset section"
          onCancel={() => setAsk(null)}
          onConfirm={() => { resetSection(section.id); setAsk(null) }}
        />
      )}
    </section>
  )
}
