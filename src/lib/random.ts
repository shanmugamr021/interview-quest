/** Fisher–Yates shuffle, returns a new array. */
export function shuffle<T>(arr: readonly T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/** Deterministic pick of `count` distinct items for a string seed (e.g. today's date). */
export function seededPick<T>(items: readonly T[], seedText: string, count: number): T[] {
  let x = [...seedText].reduce((s, c) => (s * 31 + c.charCodeAt(0)) >>> 0, 7)
  const picked: T[] = []
  while (picked.length < Math.min(count, items.length)) {
    x = (x * 1103515245 + 12345) >>> 0
    const item = items[x % items.length]
    if (!picked.includes(item)) picked.push(item)
  }
  return picked
}
