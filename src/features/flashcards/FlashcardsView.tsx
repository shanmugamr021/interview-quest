import { useMemo, useState } from 'react'
import { HelpTip } from '../../components/ui/HelpTip'
import { KindFilter } from '../../components/ui/KindFilter'
import { TrackFilter } from '../../components/ui/TrackFilter'
import { ALL_QUESTIONS } from '../../content/questions'
import { markKnown, useProgress } from '../../game/store'
import { matchesKind, type Kind } from '../../lib/kind'
import { shuffle } from '../../lib/random'
import { SwipeCard } from '../../components/ui/SwipeCard'
import { Flashcard } from './Flashcard'
import { PageTitle } from '../../components/ui/PageTitle'

export function FlashcardsView() {
  const p = useProgress()
  const [track, setTrack] = useState('all')
  const [kind, setKind] = useState<Kind>('all')
  const [hideKnown, setHideKnown] = useState(true)
  const [random, setRandom] = useState(false) // default: follow the book order, easy to advanced
  const [i, setI] = useState(0)
  // The deck is rebuilt only when the filters change, not when a card is marked known.
  const deck = useMemo(
    () => {
      const cards = ALL_QUESTIONS.filter(q => (track === 'all' || q.track === track) && matchesKind(q, kind) && (!hideKnown || !p.known.includes(q.id)))
      return random ? shuffle(cards) : cards
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [track, kind, hideKnown, random],
  )
  const q = deck.length ? deck[i % deck.length] : undefined

  return (
    <div className="stack">
      <PageTitle tip="flash">Flashcards</PageTitle>
      <KindFilter value={kind} onChange={k => { setKind(k); setI(0) }} />
      <TrackFilter hasItems={t => ALL_QUESTIONS.some(q => q.track === t && matchesKind(q, kind))} value={track} onChange={t => { setTrack(t); setI(0) }}>
        <label className="chip"><input type="checkbox" checked={hideKnown} onChange={e => { setHideKnown(e.target.checked); setI(0) }} /> Hide known</label>
        <label className="chip"><input type="checkbox" checked={random} onChange={e => { setRandom(e.target.checked); setI(0) }} /> 🔀 Shuffle</label>
      </TrackFilter>
      <p className="muted small">{p.known.length} cards known · card {deck.length ? (i % deck.length) + 1 : 0} of {deck.length} ({ALL_QUESTIONS.length} total questions) <HelpTip id="flashOptions" /></p>
      {q ? (
        <>
          <SwipeCard key={q.id + i} enter={null} canNext canPrev={i > 0} onSwipe={d => setI(x => x + (d === 'next' ? 1 : -1))}>
            <Flashcard q={q} onRate={known => { markKnown(q.id, known); setI(x => x + 1) }} />
          </SwipeCard>
          <p className="muted small">Swipe left for the next card, right to go back.</p>
        </>
      ) : (
        <p className="card">🎉 You know every card in this deck. Untick “Hide known” to revise.</p>
      )}
    </div>
  )
}
