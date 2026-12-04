import { KINDS, type Kind } from '../../lib/kind'

/** Chip row to show everything, only quiz questions, only cards or only coding programs. */
export function KindFilter({ value, onChange }: { value: Kind; onChange: (k: Kind) => void }) {
  return (
    <div className="chips">
      {KINDS.map(k => (
        <button key={k.id} className={value === k.id ? 'chip on' : 'chip'} onClick={() => onChange(k.id)}>{k.label}</button>
      ))}
    </div>
  )
}
