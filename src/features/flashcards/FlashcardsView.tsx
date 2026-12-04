import { useMemo, useState } from 'react'
import { TrackFilter } from '../../components/ui/TrackFilter'
import { CARDS } from '../../content/cards'
import { QUESTIONS } from '../../content/loader'

const ALL = [...QUESTIONS, ...CARDS]
import { markKnown, useProgress } from '../../game/store'
import { shuffle } from '../../lib/random'
import { Flashcard } from './Flashcard'

export function FlashcardsView() {
  const p = useProgress()
  const [track, setTrack] = useState('all')
  const [hideKnown, setHideKnown] = useState(true)
  const [i, setI] = useState(0)
  // The deck is reshuffled only when the filters change, not when a card is marked known.
  const deck = useMemo(
    () => shuffle(ALL.filter(q => (track === 'all' || q.track === track) && (!hideKnown || !p.known.includes(q.id)))),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [track, hideKnown],
  )
  const q = deck.length ? deck[i % deck.length] : undefined

  return (
    <div className="stack">
      <h1>Flashcards</h1>
      <TrackFilter value={track} onChange={t => { setTrack(t); setI(0) }}>
        <label className="chip"><input type="checkbox" checked={hideKnown} onChange={e => { setHideKnown(e.target.checked); setI(0) }} /> Hide known</label>
      </TrackFilter>
      <p className="muted small">{p.known.length} cards known · card {deck.length ? (i % deck.length) + 1 : 0} of {deck.length}</p>
      {q ? (
        <Flashcard key={q.id + i} q={q} onRate={known => { markKnown(q.id, known); setI(x => x + 1) }} />
      ) : (
        <p className="card">🎉 You know every card in this deck. Untick “Hide known” to revise.</p>
      )}
    </div>
  )
}
