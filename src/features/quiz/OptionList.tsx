import { useMemo } from 'react'
import { Markdown } from '../../components/Markdown'
import type { Question } from '../../content/questions'
import { shuffle } from '../../lib/random'

/** Options in random order; reports the ORIGINAL option index on choose. */
export function OptionList({ q, chosen, onChoose }: { q: Question; chosen: number | null; onChoose: (original: number) => void }) {
  const order = useMemo(() => shuffle(q.options.map((_, i) => i)), [q])
  const answered = chosen !== null
  return (
    <div className="options">
      {order.map((orig, i) => {
        const state = answered && orig === q.answer ? ' right' : answered && orig === chosen ? ' wrong' : ''
        return (
          <button key={orig} className={`option${state}`} onClick={() => onChoose(orig)} disabled={answered}>
            <span className="opt-key">{String.fromCharCode(65 + i)}</span>
            <Markdown>{q.options[orig]}</Markdown>
          </button>
        )
      })}
    </div>
  )
}
