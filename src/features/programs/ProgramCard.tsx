import { useState } from 'react'
import { Markdown } from '../../components/Markdown'
import type { Program } from '../../content/programs'
import { markKnown, XP, useProgress } from '../../game/store'

const COLOR = { easy: 'tag ok', medium: 'tag', hard: 'tag expert' } as const

/** One coding problem: statement first, solution on request, and a "solved" button. */
export function ProgramCard({ p, defaultOpen = false }: { p: Program; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen)
  const [show, setShow] = useState(false)
  const solved = useProgress().known.includes(p.id)
  return (
    <article className="card program">
      <button className="program-head" aria-expanded={open} onClick={() => setOpen(o => !o)}>
        <span>{solved ? '✅' : '⬜'}</span>
        <strong className="grow">{p.question}</strong>
        <span className={COLOR[p.difficulty]}>{p.difficulty}</span>
        <span aria-hidden="true">{open ? '▾' : '▸'}</span>
      </button>
      {open && (
        <div className="stack">
          <Markdown>{p.statement}</Markdown>
          {show ? <Markdown>{p.solution}</Markdown> : <button className="primary" onClick={() => setShow(true)}>Show solution</button>}
          {show && (
            <div className="btns">
              <button className={solved ? '' : 'primary'} onClick={() => markKnown(p.id, !solved)}>
                {solved ? 'Mark as not solved' : `✔ I can solve this (+${XP.flashKnown} XP)`}
              </button>
            </div>
          )}
        </div>
      )}
    </article>
  )
}
