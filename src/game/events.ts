// Tiny typed event bus so the store can announce rewards without importing UI code.
export interface GameEvents {
  xp: { amount: number }
  levelup: { level: number; title: string }
  badge: { id: string; name: string; icon: string }
}

type Handler<K extends keyof GameEvents> = (payload: GameEvents[K]) => void
const handlers: Partial<Record<keyof GameEvents, Set<Handler<never>>>> = {}

export function onGame<K extends keyof GameEvents>(type: K, fn: Handler<K>) {
  const set = (handlers[type] ??= new Set()) as unknown as Set<Handler<K>>
  set.add(fn)
  return () => { set.delete(fn) }
}

export function emitGame<K extends keyof GameEvents>(type: K, payload: GameEvents[K]) {
  ;(handlers[type] as unknown as Set<Handler<K>> | undefined)?.forEach(fn => fn(payload))
}
