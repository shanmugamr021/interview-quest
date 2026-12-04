# Rendering & Hooks Internals

## Q: What triggers a React component to re-render?
id: react-001
level: advanced
tags: rendering, reconciliation
- [ ] Only a change in props
- [x] Its state changes, its parent re-renders, or a context it consumes changes
- [ ] Any change to any variable in the module
- [ ] Only calling `forceUpdate`

### Explanation
A component re-renders when:
1. **Its own state** changes (`setState`, `useReducer` dispatch) with a new value (compared with `Object.is`).
2. **Its parent re-renders**: by default all children re-render, even if their props are equal.
3. A **context** it reads with `useContext` gets a new value.
4. (Store subscriptions such as Redux `useSelector` returning a new value.)

A common misconception is "components re-render when props change". In reality they re-render when the parent renders; props comparison only happens if you wrap the child in `React.memo`.

```mermaid
flowchart TD
    S[setState in Parent] --> P[Parent renders]
    P --> C1[Child A renders]
    P --> C2[Child B memo: props equal?]
    C2 -- yes --> SKIP[skip]
    C2 -- no --> C2R[Child B renders]
```

## Q: What is reconciliation and why are `key` props important?
id: react-002
level: advanced
tags: reconciliation, keys, lists
- [ ] Keys improve CSS performance
- [x] React diffs the new element tree with the previous one; keys identify list items so React can keep state and DOM for the right item when the list reorders
- [ ] Keys are only needed for class components
- [ ] Keys must be array indexes

### Explanation
React's diff heuristics:
- Different element **type** at the same position: unmount old subtree, mount new.
- Same type: keep the instance and update props.
- In lists, match children by **key**.

Using the **array index** as key breaks when items are inserted, removed or sorted: state (like input text) sticks to the wrong row.

```tsx
{todos.map(t => <TodoRow key={t.id} todo={t} />)}   // good
{todos.map((t, i) => <TodoRow key={i} todo={t} />)}  // buggy on reorder
```

Trick: change a component's `key` to **reset its state** completely, e.g. `<ProfileForm key={userId} />`.

## Q: Why does this code log the old value: `setCount(count + 1); console.log(count);`?
id: react-003
level: advanced
tags: state, batching, closures
- [ ] Because setState is broken in strict mode
- [x] State updates are queued and applied on the next render; `count` in this render's closure is a constant snapshot
- [ ] Because console.log is asynchronous
- [ ] Because count must be a ref

### Explanation
Each render has its own **snapshot** of props and state. `setCount` schedules a re-render; it does not mutate `count` in the current closure.

```tsx
function Counter() {
  const [count, setCount] = useState(0);
  const handleClick = () => {
    setCount(count + 1);
    setCount(count + 1);   // still 0 + 1: result is 1, not 2
    setCount(c => c + 1);  // updater uses latest queued value
  };
}
```

Use the **updater function** form when the next state depends on the previous one. React 18 also **automatically batches** multiple updates (even in timeouts and promises) into one render.

## Q: What is a stale closure in `useEffect`, and how do you fix it?
id: react-004
level: advanced
tags: useEffect, closures
- [ ] An effect that runs too often
- [x] An effect or callback that captured values from an old render because they were missing from the dependency array
- [ ] A memory leak caused by refs
- [ ] An effect that runs on the server

### Explanation
```tsx
useEffect(() => {
  const id = setInterval(() => {
    setCount(count + 1);   // count is always 0 here
  }, 1000);
  return () => clearInterval(id);
}, []); // missing dependency
```

The interval callback closes over `count` from the first render. Fixes:
- Updater form: `setCount(c => c + 1)` (best here).
- Add the dependency: `[count]` (re-creates the interval each change).
- Keep the latest value in a `useRef`.
- React 19.2 adds `useEffectEvent` for reading latest values inside effects without re-running them.

Keep the `react-hooks/exhaustive-deps` ESLint rule on.

## Q: What is the correct way to fetch data in `useEffect` to avoid race conditions?
id: react-005
level: advanced
tags: useEffect, data-fetching, race-condition
- [ ] Make the effect callback itself `async`
- [x] Use an `ignore` flag or `AbortController` in the cleanup so responses from outdated requests are discarded
- [ ] Fetch in the render body
- [ ] Use setTimeout before setting state

### Explanation
If `userId` changes quickly, an older request may resolve **after** the newer one and overwrite the correct data.

```tsx
useEffect(() => {
  const controller = new AbortController();
  fetch(`/api/users/${userId}`, { signal: controller.signal })
    .then(r => r.json())
    .then(setUser)
    .catch(err => { if (err.name !== 'AbortError') setError(err); });
  return () => controller.abort();   // cleanup cancels the stale request
}, [userId]);
```

The effect callback cannot be `async` because it must return a cleanup function, not a Promise.

In real apps prefer **TanStack Query**, SWR, or framework loaders, which handle caching, deduplication and race conditions.

## Q: When does `useMemo` or `useCallback` actually improve performance?
id: react-006
level: advanced
tags: memoization, performance
- [ ] Always: wrap every function and value
- [x] When the value is expensive to compute, or when stable references are needed for memoized children or effect dependencies
- [ ] Only in class components
- [ ] When the component has no props

### Explanation
Memoization has a cost (memory + dependency comparison). It helps when:
1. **Expensive computation**: filtering/sorting thousands of rows.
2. **Referential stability**: passing a callback or object to a `React.memo` child, or using it as a `useEffect` dependency.

```tsx
const visible = useMemo(() => filterTodos(todos, tab), [todos, tab]);
const onSelect = useCallback((id: string) => setSelected(id), []);
return <BigList items={visible} onSelect={onSelect} />;   // BigList = memo(...)
```

Without `React.memo` on the child, `useCallback` alone does nothing useful. The **React Compiler** (stable in 2025) auto-memoizes, reducing manual `useMemo`/`useCallback`.

## Q: What is the difference between `useEffect` and `useLayoutEffect`?
id: react-007
level: advanced
tags: useLayoutEffect, rendering
- [ ] useLayoutEffect runs on the server only
- [x] useLayoutEffect runs synchronously after DOM mutations but before the browser paints; useEffect runs after paint
- [ ] They are identical
- [ ] useEffect blocks painting

### Explanation
Commit sequence:
1. React updates the DOM.
2. **`useLayoutEffect`** runs: you can measure layout (`getBoundingClientRect`) and synchronously set state; the user never sees the intermediate state.
3. Browser **paints**.
4. **`useEffect`** runs (non-blocking).

Use `useLayoutEffect` for tooltips/popovers positioning or avoiding flicker; everything else uses `useEffect`, because layout effects block painting.

```mermaid
flowchart LR
    R[Render] --> C[Commit DOM changes] --> LE[useLayoutEffect] --> P[Browser paint] --> E[useEffect]
```

## Q: What does `useRef` give you that state does not?
id: react-008
level: advanced
tags: useRef
- [ ] A value that triggers re-render when changed
- [x] A mutable container that persists across renders without causing re-renders
- [ ] Global state shared between components
- [ ] Access to server data

### Explanation
`useRef` returns `{ current }`, the same object for the component's lifetime.

Uses:
- DOM access: `<input ref={inputRef} />` then `inputRef.current?.focus()`.
- Instance variables: timer ids, previous values, latest callbacks, AbortControllers.

Do not read or write `ref.current` during rendering (except lazy init); the UI would not update consistently.

```tsx
function Stopwatch() {
  const intervalRef = useRef<number | null>(null);
  const start = () => { intervalRef.current = window.setInterval(tick, 10); };
  const stop = () => { if (intervalRef.current) clearInterval(intervalRef.current); };
}
```

React 19: `ref` is a normal prop for function components, so `forwardRef` is no longer needed.

## Q: When is `useReducer` a better choice than `useState`?
id: react-009
level: advanced
tags: useReducer, state-management
- [ ] Never, useState is always better
- [x] When several state fields change together, next state depends on previous state through many transitions, or you want logic testable outside the component
- [ ] Only when using Redux
- [ ] When state is a single boolean

### Explanation
```tsx
type State = { status: 'idle' | 'loading' | 'success' | 'error'; data?: User[]; error?: string };
type Action = { type: 'fetch' } | { type: 'ok'; data: User[] } | { type: 'fail'; error: string };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'fetch': return { status: 'loading' };
    case 'ok': return { status: 'success', data: action.data };
    case 'fail': return { status: 'error', error: action.error };
  }
}
```

Benefits: impossible states are avoided (no `loading=true` and `error` at once), the reducer is a **pure function** easy to unit test, and `dispatch` is stable so it can be passed down without `useCallback`. Combine with Context for small-app global state.

## Q: Why can a single Context provider cause performance problems, and how do you fix it?
id: react-010
level: expert
tags: context, performance
- [ ] Context values are deep-cloned on every render
- [x] Every consumer re-renders whenever the provider value changes identity, even if it uses only part of the value
- [ ] Context cannot hold functions
- [ ] Context only works in class components

### Explanation
```tsx
<AppContext.Provider value={{ user, theme, setTheme }}>   // new object every render
```

Problems: new object each render, and all consumers re-render on any field change.

Fixes:
1. **Memoize** the value: `useMemo(() => ({ user, theme }), [user, theme])`.
2. **Split contexts**: `UserContext`, `ThemeContext`, and separate state from dispatch contexts.
3. Push state down / use composition (`children`).
4. For frequent updates use a store with **selectors** (Zustand, Redux Toolkit, `useSyncExternalStore`) so components subscribe only to the slice they need.

## Q: What is `useSyncExternalStore` for?
id: react-011
level: expert
tags: concurrent, external-store
- [ ] Syncing state with the server via websockets
- [x] Safely subscribing to external mutable stores (Redux, browser APIs) without tearing in concurrent rendering
- [ ] Persisting state to localStorage automatically
- [ ] Replacing useEffect for all side effects

### Explanation
In concurrent rendering, React can pause and resume renders. Reading a mutable external store with `useEffect` + `useState` can cause **tearing**: different components showing different versions of the store in one frame.

```tsx
function useOnlineStatus() {
  return useSyncExternalStore(
    cb => {
      window.addEventListener('online', cb);
      window.addEventListener('offline', cb);
      return () => { window.removeEventListener('online', cb); window.removeEventListener('offline', cb); };
    },
    () => navigator.onLine,   // client snapshot
    () => true                // server snapshot
  );
}
```

Libraries like Redux and Zustand use it internally.

## Q: What problem do `useTransition` and `useDeferredValue` solve?
id: react-012
level: expert
tags: concurrent, transitions
- [ ] They animate CSS transitions
- [x] They mark updates as non-urgent so urgent updates (typing) stay responsive while expensive renders happen in the background and can be interrupted
- [ ] They delay network requests
- [ ] They replace Suspense

### Explanation
Concurrent React has **urgent** updates (typing, clicking) and **transition** updates (filtering a big list, switching tabs).

```tsx
const [query, setQuery] = useState('');
const [isPending, startTransition] = useTransition();

function onChange(e: React.ChangeEvent<HTMLInputElement>) {
  setQuery(e.target.value);                 // urgent: input updates now
  startTransition(() => setFilter(e.target.value)); // can be interrupted
}
```

`useDeferredValue(value)` gives a lagging copy of a value; render the heavy list from the deferred value. Unlike debouncing, there is no fixed delay: React renders the deferred update as soon as the main work is done and abandons stale renders.

## Q: What are the Rules of Hooks and why do they exist?
id: react-013
level: advanced
tags: hooks, rules
- [ ] Hooks must be called inside loops for performance
- [x] Call hooks only at the top level of function components or custom hooks, never conditionally, because React identifies hooks by call order
- [ ] Hooks can be called from any function
- [ ] Hooks must be called inside useEffect

### Explanation
React stores hook state in an ordered list per component. On each render it walks that list in **call order**. If a hook is skipped conditionally, every later hook reads the wrong slot.

```tsx
if (isLoggedIn) {
  const [name, setName] = useState('');  // breaks hook order
}
```

Exception: React 19's **`use()`** can be called conditionally because it does not store state in that list.

Custom hooks (`useXxx`) are just functions that call other hooks: they share **logic**, not state.

## Q: What does React Strict Mode do in development?
id: react-014
level: advanced
tags: strict-mode, debugging
- [ ] It enforces TypeScript types
- [x] It double-invokes renders and mounts/unmounts/remounts effects once to surface impure rendering and missing cleanups
- [ ] It disables hooks
- [ ] It runs in production to catch errors

### Explanation
In development only, `<StrictMode>`:
- Renders components **twice** to detect impure render logic.
- Runs effects **mount, cleanup, mount** to verify cleanup is correct (e.g. subscriptions, sockets, timers).
- Warns about deprecated APIs.

If your app breaks under Strict Mode (duplicate API calls that mutate data, event listeners added twice), the code has a real bug: missing cleanup or side effects in render. It has no effect in production builds.

## Q: How do you write a reusable custom hook for debounced values?
id: react-015
level: advanced
tags: custom-hooks
- [ ] Custom hooks must return JSX
- [x] Encapsulate state + effect in a `useDebounce` function that returns the debounced value and clears its timer in cleanup
- [ ] Use a global variable for the timer
- [ ] Debouncing is impossible with hooks

### Explanation
```tsx
export function useDebounce<T>(value: T, delay = 300): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);   // reset on every change
  }, [value, delay]);
  return debounced;
}

const search = useDebounce(input, 400);
const { data } = useQuery({ queryKey: ['search', search], queryFn: () => api.search(search) });
```

Good custom hooks: start with `use`, have a single responsibility, are generic and typed, and clean up their side effects.

## Q: What is the difference between controlled and uncontrolled inputs, and when do form libraries help?
id: react-016
level: advanced
tags: forms, controlled
- [ ] Uncontrolled inputs cannot be submitted
- [x] Controlled inputs get value from React state on every keystroke; uncontrolled inputs keep value in the DOM (refs / FormData). Libraries like React Hook Form use uncontrolled inputs for performance
- [ ] Controlled inputs are always faster
- [ ] They differ only in CSS

### Explanation
**Controlled**: `value={name} onChange={e => setName(e.target.value)}`. React is the source of truth; easy live validation; re-renders per keystroke.

**Uncontrolled**: `defaultValue` + `ref` or read `FormData` on submit. Fewer renders.

Large forms: **React Hook Form + Zod** registers uncontrolled inputs and validates with a schema, re-rendering only fields with errors.

React 19 adds **form Actions**: `<form action={saveAction}>` with `useActionState` and `useFormStatus` for pending/error state without manual handlers.

## Q: What are Error Boundaries and what errors do they NOT catch?
id: react-017
level: advanced
tags: error-boundary, resilience
- [ ] They catch every error in the application
- [x] Class components with `getDerivedStateFromError`/`componentDidCatch` that catch render errors in children, but not errors in event handlers, async code or the boundary itself
- [ ] They only catch network errors
- [ ] They are hooks

### Explanation
```tsx
class ErrorBoundary extends React.Component<{ fallback: React.ReactNode; children: React.ReactNode }, { hasError: boolean }> {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch(error: Error, info: React.ErrorInfo) { logToAppInsights(error, info); }
  render() { return this.state.hasError ? this.props.fallback : this.props.children; }
}
```

Not caught: **event handlers** (use try/catch), **async callbacks** (setTimeout, promises), **SSR**, errors in the boundary itself. Use the `react-error-boundary` package for a hook-friendly API with reset. Place boundaries per route/widget so one failure does not blank the whole app.

## Q: What happens during the render phase vs the commit phase?
id: react-018
level: expert
tags: fiber, rendering
- [ ] Both phases update the DOM
- [x] Render phase calls components to compute the new tree (pure, interruptible); commit phase applies DOM changes and runs layout effects (synchronous)
- [ ] The commit phase runs on the server
- [ ] Render phase runs effects

### Explanation
**Fiber** architecture splits work:

- **Render phase**: React calls your components and diffs. It must be **pure**: no side effects, because React may pause, restart or discard this work (concurrent rendering, Strict Mode double renders).
- **Commit phase**: React applies DOM mutations, attaches refs, runs `useLayoutEffect`, then schedules `useEffect`. Cannot be interrupted.

This is why side effects belong in effects or event handlers, never in the component body.

```mermaid
flowchart LR
    T[State update] --> RP[Render phase: call components, diff - interruptible]
    RP --> CP[Commit phase: DOM updates, refs, layout effects - sync]
    CP --> PE[Passive effects: useEffect]
```

## Q: What is the `use()` API introduced in React 19?
id: react-019
level: expert
tags: react19, suspense
- [ ] A replacement for useState
- [x] It reads a Promise (suspending until resolved) or a Context, and unlike other hooks can be called conditionally
- [ ] It imports modules dynamically
- [ ] It is only for server components

### Explanation
```tsx
function Comments({ commentsPromise }: { commentsPromise: Promise<Comment[]> }) {
  const comments = use(commentsPromise);  // suspends until resolved
  return comments.map(c => <p key={c.id}>{c.text}</p>);
}

<Suspense fallback={<Spinner />}>
  <Comments commentsPromise={fetchComments(postId)} />
</Suspense>
```

- Works with **Suspense** for loading states and **Error Boundaries** for rejections.
- The Promise should be created outside render (by a framework, a cache, or the parent) or it will be recreated each render.
- `use(ThemeContext)` can appear inside `if` blocks.

## Q: What are the new form features in React 19 (`useActionState`, `useFormStatus`, `useOptimistic`)?
id: react-020
level: expert
tags: react19, forms, actions
- [ ] They are Redux middleware
- [x] Actions let forms call async functions directly; useActionState tracks result/pending, useFormStatus reads parent form status, useOptimistic shows instant UI before the server confirms
- [ ] They only work with class components
- [ ] They replace fetch

### Explanation
```tsx
async function save(prev: State, formData: FormData): Promise<State> {
  const res = await api.updateName(formData.get('name') as string);
  return res.ok ? { ok: true } : { error: 'Failed' };
}

function NameForm() {
  const [state, formAction, isPending] = useActionState(save, {});
  return (
    <form action={formAction}>
      <input name="name" />
      <SubmitButton />
      {state.error && <p>{state.error}</p>}
    </form>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();  // reads the nearest parent <form>
  return <button disabled={pending}>Save</button>;
}
```

`useOptimistic` shows the expected result immediately (e.g. a sent chat message) and rolls back if the action fails.

## Q: What does the React Compiler do?
id: react-021
level: expert
tags: react-compiler, performance
- [ ] Compiles React to WebAssembly
- [x] A build-time tool that automatically memoizes components and values, reducing the need for manual useMemo, useCallback and React.memo
- [ ] Converts class components to hooks
- [ ] Removes unused CSS

### Explanation
The **React Compiler** (babel plugin, stable since late 2025) analyses components and hooks at build time and inserts fine-grained memoization, so only parts that depend on changed values re-compute.

Requirements: code must follow the **Rules of React** (pure render, no mutation of props/state, hooks rules). It skips components it cannot prove safe. ESLint `eslint-plugin-react-hooks` includes compiler diagnostics.

Interview angle: it reduces boilerplate but does not replace understanding re-renders, state placement, list virtualization, or code splitting.
