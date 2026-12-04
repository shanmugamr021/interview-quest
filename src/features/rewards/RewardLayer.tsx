import { Suspense, useEffect, useState } from 'react'
import { lazySafe } from '../../lib/lazySafe'
import { onGame } from '../../game/events'
import { LevelUpDialog } from './LevelUpDialog'
import { Popups, type Popup } from './Popups'

const WinBurst = lazySafe(() => import('../three/WinBurst'))

let nextId = 1

/** Listens to game events: floating +XP, badge toasts and a level-up celebration with a 3D burst. */
export function RewardLayer() {
  const [popups, setPopups] = useState<Popup[]>([])
  const [levelUp, setLevelUp] = useState<{ level: number; title: string } | null>(null)

  useEffect(() => {
    const add = (text: string, kind: Popup['kind']) => {
      const id = nextId++
      setPopups(p => [...p.slice(-4), { id, text, kind }])
      setTimeout(() => setPopups(p => p.filter(x => x.id !== id)), kind === 'badge' ? 3500 : 1600)
    }
    const offs = [
      onGame('xp', e => add(`+${e.amount} XP`, 'xp')),
      onGame('badge', e => add(`${e.icon} Badge unlocked: ${e.name}`, 'badge')),
      onGame('levelup', setLevelUp),
    ]
    return () => offs.forEach(off => off())
  }, [])

  return (
    <>
      <Popups popups={popups} />
      {levelUp && (
        <>
          <Suspense fallback={null}><div className="fullscreen-burst"><WinBurst intensity={1.6} /></div></Suspense>
          <LevelUpDialog level={levelUp.level} title={levelUp.title} onClose={() => setLevelUp(null)} />
        </>
      )}
    </>
  )
}
