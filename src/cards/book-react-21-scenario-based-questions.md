# Book · Scenario based questions
track: react
order: 60
tags: book
source: Shan's React Book (Books section)

Typing in a search box is laggy because a big list re-renders. :: Keep the input urgent and make the list update less urgent and cheaper.
  > Simple: Each keystroke renders thousands of rows before the letter can appear. Separate the two: the input keeps its own state, the list receives a deferred value and is memoised.
  > 🧩 **Example:**
  > `const [q, setQ] = useState('');`
  > `const slow = useDeferredValue(q);`
  > `<input value={q} onChange={e => setQ(e.target.value)} />`
  > `<BigList query={slow} /> // BigList = memo(...) and virtualised`
  > 🎤 **Say it in the interview:** I would confirm with the Profiler, defer the list with useDeferredValue, memoise it, virtualise long lists and filter on the server if the data is large.
  > ❓ **Likely follow-up:** Would debounce help? Yes for server calls; for rendering, deferring adapts to the device.
An effect calls the API in an endless loop. Why? :: The effect updates something that is in its own dependencies, often an object created on each render.
  > Simple: const options = { id } is a new object every render. The effect depends on it, runs, sets state, renders, creates a new object, and runs again. Another cause is a missing dependency array.
  > 🧩 **Example:**
  > `useEffect(() => { load({ id }).then(setData); }, [id]); // depend on the primitive`
  > 🎤 **Say it in the interview:** I would check the dependency array for values recreated each render, move object creation inside the effect or depend on primitives, and ensure an array exists.
  > ❓ **Likely follow-up:** Should you delete the dependency to silence it? No, that creates stale data bugs.
The list shows wrong checkbox states after deleting an item. :: The list uses the array index as the key.
  > Simple: Delete the first row: the old second row now has index 0, so React thinks it is the old first row and keeps that row's internal state.
  > 🎤 **Say it in the interview:** Index keys make React match the wrong items after changes. I would use a stable unique id as the key.
  > ❓ **Likely follow-up:** Is Math.random a good key? No, it changes every render and remounts everything.
A counter in setInterval stays at 1. :: The callback captured the first value of count.
  > Simple: With [] as dependencies the effect is created once, so count inside it is forever 0, and setCount(0 + 1) repeats.
  > 🧩 **Example:**
  > `setCount(c => c + 1); // uses the latest value`
  > 🎤 **Say it in the interview:** This is a stale closure. I would use the functional update or include count in the dependencies with proper cleanup.
  > ❓ **Likely follow-up:** Which is better? The updater, because the timer is not recreated each second.
Old search results replace new ones. :: Responses arrive out of order.
  > Simple: The slow answer for "re" can arrive after the answer for "react". Cancel or ignore older requests.
  > 🧩 **Example:**
  > `useEffect(() => {`
  > `const c = new AbortController();`
  > `search(q, c.signal).then(setResults).catch(e => { if (e.name !== 'AbortError') setError(e); });`
  > `return () => c.abort();`
  > `}, [q]);`
  > 🎤 **Say it in the interview:** It is a race condition. I would abort the previous request in the effect cleanup or use a query library keyed by the search text.
  > ❓ **Likely follow-up:** Why handle AbortError separately? Cancelling is expected and should not show an error.
A context change re-renders the whole app. :: One large context holds unrelated values and a new object each render.
  > Simple: Every consumer of a context re-renders when its value changes. Split by concern, so a theme change does not touch the user consumers, and memoise the value.
  > 🎤 **Say it in the interview:** I would split the context, memoise the provider value, move frequently changing state down or use a store with selectors, and verify with the Profiler.
  > ❓ **Likely follow-up:** Does React.memo stop context re-renders? No, a consumer still re-renders.
Users see a white screen after one widget throws. :: There is no error boundary, so React removes the whole tree.
  > Simple: Place boundaries around independent areas, and log the error.
  > 🧩 **Example:**
  > `<ErrorBoundary fallback={<p>This panel failed.</p>}><SalesChart /></ErrorBoundary>`
  > 🎤 **Say it in the interview:** I would add error boundaries per route and widget with a retry option, log to monitoring and fix the cause.
  > ❓ **Likely follow-up:** Does a boundary catch an error in a click handler? No; use try catch there.
After a new release, users get "failed to load chunk" errors. :: Their open page asks for old hashed files that no longer exist.
  > Simple: The page loaded yesterday refers to Reports-a1.js; today's deployment has Reports-b2.js. Keep previous assets for a while, do not cache index.html for long, and reload once on that specific error.
  > 🎤 **Say it in the interview:** It is a version mismatch after deployment. I would keep old assets available, set correct caching and handle the load error by prompting a reload.
  > ❓ **Likely follow-up:** Why reload only once? To avoid an endless reload loop.
The same request is made by five components. :: Each component fetches for itself with no shared cache.
  > Simple: A query library gives all five the same cache key, so one request serves them. Lifting the fetch to a parent is the simple alternative.
  > 🎤 **Say it in the interview:** I would centralise the data with TanStack Query or RTK Query, or fetch once higher up, so requests are deduplicated and cached.
  > ❓ **Likely follow-up:** How long is the data considered fresh? Set a stale time that matches how often it changes.
The bundle is 3 MB and first load is slow. :: Analyse it, then split and remove weight.
  > Simple: A visualiser usually reveals a charting or date library, a whole icon set imported, or admin screens loaded for everyone.
  > 🎤 **Say it in the interview:** I would analyse the bundle, lazy load routes and heavy widgets, replace or tree shake large libraries, enable compression and caching and set a size budget.
  > ❓ **Likely follow-up:** What else delays first paint? Large images, blocking fonts and slow API calls.
A form with 60 fields is slow to type in. :: All fields re-render on each key because one state object lives at the top.
  > Simple: Move state down into field components, or use uncontrolled inputs managed by React Hook Form, which updates only what is needed.
  > 🎤 **Say it in the interview:** I would profile, localise state per section or use React Hook Form with uncontrolled fields, and validate on blur or submit.
  > ❓ **Likely follow-up:** How do you split such a form for users? Into steps, which also reduces what is rendered.
Memory grows after moving between pages. :: Something is not cleaned up.
  > Simple: Look for addEventListener, intervals, sockets, observers and third party widgets without a matching cleanup in effects. Heap snapshots show what is retained.
  > 🎤 **Say it in the interview:** I would compare heap snapshots, find retained nodes and add cleanup functions to the effects that create subscriptions or timers.
  > ❓ **Likely follow-up:** How does Strict Mode help? It runs setup and cleanup twice, exposing missing cleanup early.
You must show different screens by role. :: Hide in the UI, guard routes, and enforce on the server.
  > 🧩 **Example:**
  > `function RequireRole({ role, children }) {`
  > `const { user } = useAuth();`
  > `return user?.roles.includes(role) ? children : <Navigate to="/forbidden" replace />;`
  > `}`
  > 🎤 **Say it in the interview:** I keep roles in an auth context, protect routes with a wrapper, hide unavailable actions and make the API authorise every request.
  > ❓ **Likely follow-up:** Why is hiding not enough? Users can call the API directly.
A modal is hidden behind other content. :: A parent's overflow or stacking context traps it.
  > Simple: A portal renders the dialog at the end of body, outside the trapping parent, while props and events still work.
  > 🧩 **Example:**
  > `return createPortal(<Dialog />, document.body);`
  > 🎤 **Say it in the interview:** I would render the modal with a portal and manage focus and the Escape key, or use the native dialog element.
  > ❓ **Likely follow-up:** Do events still bubble to the React parent? Yes.
Data must stay fresh while the user keeps the page open. :: Choose polling, push, or refetch on focus based on how urgent freshness is.
  > Simple: A dashboard can poll every 30 seconds; a chat needs WebSockets; a settings page can refetch when the tab gets focus.
  > 🎤 **Say it in the interview:** I would choose by freshness need: refetch on focus, polling, server sent events or WebSockets, with cleanup and reconnect handling.
  > ❓ **Likely follow-up:** When is SSE enough? When only the server sends updates.
A user double clicks Pay. :: Block repeat submits and make the server safe against duplicates.
  > Simple: Disable the button while pending, and send an idempotency key so a retried request does not charge twice.
  > 🎤 **Say it in the interview:** I would disable the button during the request, show progress and use an idempotency key on the server.
  > ❓ **Likely follow-up:** Why both? The UI helps the user; the server guarantees correctness.
You must migrate class components to hooks. :: Move gradually, protected by tests.
  > Simple: Hooks and classes live side by side, so convert one component at a time. Think in terms of synchronisation rather than translating each lifecycle method line by line.
  > 🎤 **Say it in the interview:** I would add tests, convert leaf components first, extract shared logic into custom hooks and avoid a big bang rewrite.
  > ❓ **Likely follow-up:** What cannot be converted? Error boundaries still need a class or a library.
The app works locally but refresh gives 404 in production. :: The server has no fallback to index.html.
  > Simple: The route exists only inside JavaScript. Configure the host to return index.html for unknown page paths.
  > 🎤 **Say it in the interview:** I would add the single page app fallback rule on the host and check the base path.
  > ❓ **Likely follow-up:** Should API paths use the fallback? No.
Server rendered page flickers and logs hydration warnings. :: The first client render differs from the server HTML.
  > Simple: Dates, random numbers and window checks during render are usual causes. Render the same first output and update after mount.
  > 🧩 **Example:**
  > `const [ready, setReady] = useState(false);`
  > `useEffect(() => setReady(true), []);`
  > `return <p>{ready ? new Date().toLocaleTimeString() : ''}</p>;`
  > 🎤 **Say it in the interview:** I would find the differing value, make the first render identical and move browser only values into an effect or client only component.
  > ❓ **Likely follow-up:** Is suppressHydrationWarning a fix? Only for a small, expected difference such as a timestamp.
A teammate wraps everything in useMemo. :: Ask for measurement and explain the cost.
  > Simple: Memoisation adds code and memory, and does nothing if a dependency changes each time. The React Compiler handles most cases automatically.
  > 🎤 **Say it in the interview:** I would suggest profiling first, keeping memoisation where it measurably helps and considering the React Compiler.
  > ❓ **Likely follow-up:** Where is it truly useful? Expensive calculations and stable props for memoised children. CHAPTER 23
