import { useState } from 'react'
import { Markdown } from '../../components/Markdown'
import type { Question as Program } from '../../content/questions'
import { markKnown, XP, useProgress } from '../../game/store'
import { SourceTags } from '../../components/ui/Tags'
import { ReadAloud } from '../voice/ReadAloud'
import { spoken } from '../voice/spoken'

const COLOR = { easy: 'tag ok', medium: 'tag', hard: 'tag expert' } as const

/** One coding problem: statement first, solution on request, and a "solved" button. */
export function ProgramCard({ p, open, onToggle }: { p: Program; open: boolean; onToggle: () => void }) {
  const [show, setShow] = useState(false)
  const solved = useProgress().known.includes(p.id)
  const diff = p.difficulty ?? 'medium'
  return (
    <article className="card program">
      <button className="program-head" aria-expanded={open} onClick={onToggle}>
        <span>{solved ? '✅' : '⬜'}</span>
        <strong className="grow">{p.question}</strong>
        <SourceTags tags={p.tags} />
        <span className={COLOR[diff]}>{diff}</span>
        <span aria-hidden="true">{open ? '▾' : '▸'}</span>
      </button>
      {open && (
        <div className="stack">
          <ReadAloud id={`program-${p.id}-${show ? 's' : 'q'}`} q={p} label={show ? 'Listen with solution' : 'Listen'}
            text={() => `Problem. ${spoken(p.question)}. ${spoken(p.statement ?? '')}${show ? ` Solution. ${spoken(p.solution ?? '')}` : ''}`} />
          <Markdown>{p.statement ?? ''}</Markdown>
          <button className={show ? '' : 'primary'} aria-expanded={show} onClick={() => setShow(v => !v)}>{show ? '▾ Hide solution' : '▸ Show solution'}</button>
          {show && <Markdown>{p.solution ?? ''}</Markdown>}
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
