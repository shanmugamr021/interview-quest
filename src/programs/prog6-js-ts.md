# JavaScript and TypeScript programs
order: 15

## P: Implement debounce
level: medium
tags: javascript, closure, timers
Return a function that runs `fn` only after calls stop for `wait` ms (for a search box).
### Solution
```ts
function debounce<A extends unknown[]>(fn: (...args: A) => void, wait: number) {
  let timer: ReturnType<typeof setTimeout> | undefined
  return (...args: A) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), wait)
  }
}

const search = debounce((q: string) => console.log('search', q), 300)
```
The closure keeps `timer`. Each call cancels the previous timer, so only the last call fires.

## P: Implement throttle
level: medium
tags: javascript, closure, timers
Run `fn` at most once every `limit` ms (for scroll or resize).
### Solution
```ts
function throttle<A extends unknown[]>(fn: (...args: A) => void, limit: number) {
  let last = 0
  return (...args: A) => {
    const now = Date.now()
    if (now - last >= limit) {
      last = now
      fn(...args)
    }
  }
}
```
Calls inside the window are dropped. A trailing call variant also schedules the last dropped call.

## P: Predict the output: event loop order
level: medium
tags: javascript, event-loop, promises
What does this print?
```js
console.log('A')
setTimeout(() => console.log('B'), 0)
Promise.resolve().then(() => console.log('C'))
queueMicrotask(() => console.log('D'))
console.log('E')
```
### Solution
`A, E, C, D, B`.

Synchronous code runs first (A, E). Then the microtask queue drains in order (C, D). Only then the timer macrotask runs (B), even with a 0 ms delay.

## P: Predict the output: closures in a loop
level: easy
tags: javascript, closure, var-let
What do these print?
```js
for (var i = 0; i < 3; i++) setTimeout(() => console.log(i))
for (let j = 0; j < 3; j++) setTimeout(() => console.log(j))
```
### Solution
The first loop prints `3, 3, 3`. The second prints `0, 1, 2`.

`var` is function-scoped, so all callbacks share one `i`, which is 3 when they run. `let` creates a new binding per iteration.

## P: Implement Promise.all
level: hard
tags: javascript, promises
Write `promiseAll(promises)` that resolves with all results in order, or rejects on the first failure.
### Solution
```ts
function promiseAll<T>(items: (T | Promise<T>)[]): Promise<T[]> {
  return new Promise((resolve, reject) => {
    const results: T[] = new Array(items.length)
    let done = 0
    if (items.length === 0) return resolve(results)
    items.forEach((item, i) => {
      Promise.resolve(item).then(value => {
        results[i] = value
        if (++done === items.length) resolve(results)
      }, reject)
    })
  })
}
```
Keep results by index (not push order), count completions and reject on the first error.

## P: Deep clone an object
level: medium
tags: javascript, recursion
Copy nested objects and arrays so changes to the copy do not affect the original.
### Solution
```ts
// Modern built-in: handles Dates, Maps, Sets and cycles
const copy = structuredClone(original)

// Manual version for plain data
function deepClone<T>(value: T): T {
  if (value === null || typeof value !== 'object') return value
  if (Array.isArray(value)) return value.map(deepClone) as T
  return Object.fromEntries(
    Object.entries(value).map(([k, v]) => [k, deepClone(v)])
  ) as T
}
```
`JSON.parse(JSON.stringify(x))` loses Dates, undefined and functions. Mention `structuredClone` first.

## P: Flatten a nested array
level: easy
tags: javascript, recursion, array
[1, [2, [3, [4]]]] → [1, 2, 3, 4].
### Solution
```ts
const flat = [1, [2, [3, [4]]]].flat(Infinity)

function flatten(arr: unknown[]): unknown[] {
  return arr.reduce<unknown[]>(
    (acc, x) => (Array.isArray(x) ? acc.concat(flatten(x)) : acc.concat(x)), [])
}
```
Use `flat(Infinity)` in real code. The recursive version shows you understand reduce.

## P: Group an array of objects by a key
level: easy
tags: javascript, reduce
Group orders by status.
### Solution
```ts
type Order = { id: number; status: 'open' | 'paid' }

function groupBy<T, K extends PropertyKey>(items: T[], key: (t: T) => K): Record<K, T[]> {
  return items.reduce((acc, item) => {
    (acc[key(item)] ??= []).push(item)
    return acc
  }, {} as Record<K, T[]>)
}

// ES2024 built-in:
const byStatus = Object.groupBy(orders, o => o.status)
```

## P: Remove duplicates from an array
level: easy
tags: javascript, set
Remove duplicates from numbers, and from objects by id.
### Solution
```ts
const unique = [...new Set([1, 2, 2, 3])]                    // [1, 2, 3]

const uniqueById = [...new Map(users.map(u => [u.id, u])).values()]
```
A Set keeps unique primitive values. For objects, a Map keyed by id keeps the last item per id.

## P: Implement a simple event emitter
level: medium
tags: javascript, design, pub-sub
Support `on`, `off` and `emit`.
### Solution
```ts
type Handler = (...args: any[]) => void

class Emitter {
  private handlers = new Map<string, Set<Handler>>()
  on(event: string, h: Handler) {
    if (!this.handlers.has(event)) this.handlers.set(event, new Set())
    this.handlers.get(event)!.add(h)
    return () => this.off(event, h)            // unsubscribe function
  }
  off(event: string, h: Handler) { this.handlers.get(event)?.delete(h) }
  emit(event: string, ...args: unknown[]) { this.handlers.get(event)?.forEach(h => h(...args)) }
}
```
Returning an unsubscribe function prevents memory leaks, the same idea as React effect cleanups.

## P: Memoize a function
level: medium
tags: javascript, closure, caching
Cache results of an expensive pure function.
### Solution
```ts
function memoize<A extends unknown[], R>(fn: (...args: A) => R) {
  const cache = new Map<string, R>()
  return (...args: A): R => {
    const key = JSON.stringify(args)
    if (!cache.has(key)) cache.set(key, fn(...args))
    return cache.get(key)!
  }
}
```
Only memoize pure functions. Unbounded caches can leak memory, so add a size limit in real code.

## P: Retry a fetch with a timeout
level: hard
tags: javascript, async, abortcontroller
Fetch JSON, abort after 5 seconds and retry twice.
### Solution
```ts
async function fetchJson<T>(url: string, retries = 2): Promise<T> {
  for (let attempt = 0; ; attempt++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(5000) })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      return (await res.json()) as T
    } catch (err) {
      if (attempt >= retries) throw err
      await new Promise(r => setTimeout(r, 500 * 2 ** attempt))
    }
  }
}
```
`AbortSignal.timeout` cancels the request. `fetch` does not reject on HTTP errors, so check `res.ok`.

## P: Type-safe exhaustive switch
level: medium
tags: typescript, discriminated-union, never
Make the compiler fail when a new shape is added but not handled.
### Solution
```ts
type Shape =
  | { kind: 'circle'; r: number }
  | { kind: 'rect'; w: number; h: number }

function area(s: Shape): number {
  switch (s.kind) {
    case 'circle': return Math.PI * s.r ** 2
    case 'rect': return s.w * s.h
    default: {
      const unreachable: never = s   // error if a case is missing
      return unreachable
    }
  }
}
```

## P: Write your own Pick and Partial utility types
level: hard
tags: typescript, mapped-types, generics
Recreate `Pick<T, K>` and `Partial<T>`, plus a `DeepPartial`.
### Solution
```ts
type MyPick<T, K extends keyof T> = { [P in K]: T[P] }
type MyPartial<T> = { [P in keyof T]?: T[P] }
type DeepPartial<T> = { [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P] }
```
Mapped types loop over keys. `K extends keyof T` stops callers picking keys that do not exist.

## P: Find the first non-repeating character (JavaScript)
level: easy
tags: javascript, map, string
"swiss" → "w".
### Solution
```ts
function firstUnique(s: string): string | null {
  const counts = new Map<string, number>()
  for (const c of s) counts.set(c, (counts.get(c) ?? 0) + 1)
  for (const c of s) if (counts.get(c) === 1) return c
  return null
}
```
Two passes, O(n). A Map keeps insertion order, but scanning the string again is clearer.
