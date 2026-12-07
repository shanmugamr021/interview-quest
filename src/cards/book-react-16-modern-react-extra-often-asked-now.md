# Book · Modern React (extra, often asked now)
track: react
order: 55
tags: book
source: Shan's React Book (Books section)

What is reconciliation and Fiber? :: Reconciliation is how React compares trees. Fiber is its engine, which splits rendering into small units so urgent work can interrupt less urgent work.
  > `render phase:          commit phase:   effects run`
  > `compute changes          apply to DOM`
  > `(cannot pause)`
  > `(can pause)`
  > Simple: Old React rendered a big tree in one go, blocking typing. Fiber splits it into small units, like pausing a long task to answer the phone. The commit is done in one step so the screen never shows half an update.
  > 🎤 **Say it in the interview:** Reconciliation is comparing the new element tree with the previous one. Fiber is the engine that can split, pause and prioritise rendering, then commit changes together.
  > ❓ **Likely follow-up:** Can the commit be interrupted? No.
What is new in React 19? :: Actions for async updates (useTransition, useActionState, useFormStatus, useOptimistic), the use API, ref as a normal prop, and document metadata support. 19.2 added <Activity> and useEffectEvent.
  > Simple: The theme is less manual work for async actions: pending and error states are tracked for you.
  > 🎤 **Say it in the interview:** React 19 added Actions with related hooks, the use API, ref as a prop and metadata support, and 19.2 added Activity and useEffectEvent.
  > ❓ **Likely follow-up:** Which have you tried? Answer honestly.
What are Server Components? :: Components that run on the server, can read data directly and send no JavaScript for themselves. Client components are marked 'use client'. They are used through frameworks such as Next.js.
  > _**server component**: renders on · client gets · client parts_
  > Simple: A product page can read the database on the server and send only the result, so database libraries never reach the browser. Anything interactive (a button with state) must be a client component.
  > 🎤 **Say it in the interview:** Server Components render on the server, can access backend resources and add no JavaScript to the bundle; client components handle interactivity.
  > ❓ **Likely follow-up:** Can they use useState? No.
What are SSR, SSG and CSR? :: Hydration attaches React to server HTML.
  > _**Type**: HTML is built_
  > **CSR**: in the browser
  > **SSR**: on the server for each request
  > **SSG**: once at build time
  > Simple: Choose by how fresh and how public the page is: dashboard CSR, product page SSR, blog SSG.
  > 🎤 **Say it in the interview:** CSR renders in the browser, SSR on each request on the server and SSG once at build time; hydration makes server HTML interactive.
  > ❓ **Likely follow-up:** What is incremental static regeneration? Rebuilding static pages periodically or on demand, offered by Next.js.
What is an error boundary? :: A component that catches rendering errors in its children and shows a fallback. It does not catch errors in event handlers or async code.
  > Simple: Like a fuse: one faulty circuit does not cut power to the whole house.
  > 🎤 **Say it in the interview:** An error boundary catches rendering errors in its subtree and shows a fallback instead of crashing the whole app.
  > ❓ **Likely follow-up:** What does it not catch? Event handler and asynchronous errors.
What is Strict Mode? :: A development helper that runs components and effects twice to expose impure code and missing cleanup.
  > Simple: It makes hidden bugs appear while you can still fix them. It does nothing extra in production.
  > 🎤 **Say it in the interview:** Strict Mode is a development tool that double invokes rendering and effects and warns about deprecated patterns.
  > ❓ **Likely follow-up:** Should you remove it to stop double calls? No, fix the cleanup. CHAPTER 17 Latest versions: React 18 to 19.3 What changed recently, a favourite interview opener. The topic from zero Interviewers use these to see whether you keep up. Remember the story: 18 made rendering interruptible, 19 simplified async actions, 19.2 and 19.3 added tools for hiding and animating UI. Say clearly what you have used and what you have only read about.
What did React 18 introduce? :: createRoot, concurrent rendering, automatic batching everywhere, useTransition, useDeferredValue, useId, useSyncExternalStore and streaming server rendering.
  > Simple: Automatic batching means three setState calls inside a fetch callback now cause one render instead of three.
  > 🎤 **Say it in the interview:** React 18 introduced createRoot, concurrent features, automatic batching, transitions and streaming SSR.
  > ❓ **Likely follow-up:** Is concurrency on by default? Concurrent rendering is used when you use concurrent features with createRoot.
What are Actions in React 19? :: Async functions run in a transition, so React tracks pending state, errors and optimistic updates.
  > `const [error, submit, pending] = useActionState(async (prev, formData) => {`
  > `const result = await saveName(formData.get('name'));`
  > `return result.ok ? null : result.message;`
  > `}, null);`
  > `<form action={submit}><input name="name" /><button disabled={pending}>Save</button></form>`
  > Simple: Before, every form needed loading and error state plus try, catch. The action hook supplies them: error is whatever your function returned, pending is true while it runs.
  > 🎤 **Say it in the interview:** Actions are async functions used in transitions or form action props, where React manages pending state, errors and form reset. useActionState gives the result and pending flag.
  > ❓ **Likely follow-up:** What is useFormStatus? It lets a child of a form read its pending state.
What is useOptimistic? :: It shows the expected result immediately while the request is still running.
  > `const [shown, addOptimistic] = useOptimistic(likes, (current, n) => current + n);`
  > `async function like() { addOptimistic(1); await api.like(); } // inside an action`
  > Simple: A "like" appears instantly, as in social apps. If the request fails, the optimistic value disappears and the real one is shown.
  > 🎤 **Say it in the interview:** useOptimistic shows a temporary expected state while an action is running, reverting to the actual state when it finishes.
  > ❓ **Likely follow-up:** When is it a bad idea? For payments or anything where a false success is harmful.
What is the use API? :: It reads a Promise or a context during render. Unlike hooks it may be called inside conditions. The Promise should come from a cache or a framework, not be created on each render.
  > `const user = use(userPromise); // suspends until resolved`
  > Simple: While the promise is pending, the nearest Suspense fallback is shown; if it rejects, an error boundary handles it.
  > 🎤 **Say it in the interview:** use reads a promise or context during render, integrating with Suspense, and may be called conditionally.
  > ❓ **Likely follow-up:** Why not create the promise in render? A new promise each time would suspend repeatedly.
What other changes came in React 19? :: ref is an ordinary prop (no forwardRef needed), <Context> can be used as the provider, ref callbacks can return cleanup, and title, meta and link tags can be rendered from components.
  > Simple: These mostly remove ceremony.
  > 🎤 **Say it in the interview:** ref is a regular prop, context can be rendered as a provider, ref callbacks support cleanup and document metadata tags can be rendered from components.
  > ❓ **Likely follow-up:** What was forwardRef for? Passing a ref through a function component.
What is Activity (19.2)? :: It hides part of the UI while keeping its state, and unmounts its effects while hidden.
  > `<Activity mode={tab === 'search' ? 'visible' : 'hidden'}><Search /></Activity>`
  > Simple: With &&, switching tabs destroys the search text. Activity hides the tab but keeps what was typed, and stops its effects while hidden.
  > 🎤 **Say it in the interview:** Activity hides a subtree while preserving its state and cleaning up its effects, useful for tabs and back navigation.
  > ❓ **Likely follow-up:** Difference from CSS display none? CSS keeps effects running.
What is useEffectEvent (19.2)? :: It lets an effect call logic that reads the latest props and state without making them dependencies.
  > `const onConnected = useEffectEvent(() => log('connected', theme));`
  > `useEffect(() => { const c = connect(roomId); c.on('open', onConnected); return () => c.close(); }, [roomId]);`
  > Simple: You want to reconnect when the room changes, not when the theme changes, yet the log should use the current theme.
  > 🎤 **Say it in the interview:** useEffectEvent extracts non reactive logic from an effect so it reads the latest values without being a dependency.
  > ❓ **Likely follow-up:** Can it be passed to children? No, it is only for calling from effects.
What is new in React 19.3? :: <ViewTransition> and Fragment refs became stable, with browser() in react-dom and Trusted Types support. It has no breaking changes.
  > Simple: A view transition animates between two states of the screen using the browser's own feature.
  > 🎤 **Say it in the interview:** React 19.3 made ViewTransition and Fragment refs stable and added a few DOM features without breaking changes.
  > ❓ **Likely follow-up:** What is a Fragment ref? A handle to a group of sibling elements without a wrapper.
What is the React Compiler? :: A build tool (1.0 in October 2025) that memoises components and values automatically, reducing manual useMemo and useCallback.
  > Simple: It reads your code at build time and inserts the memoisation you would have written, provided your components follow the rules of React.
  > 🎤 **Say it in the interview:** The React Compiler automatically memoises components and values at build time, reducing manual optimisation.
  > ❓ **Likely follow-up:** Prerequisite? Pure components and correct hook usage.
What changed in the ecosystem? :: Create React App is deprecated (use Vite or a framework), React Router 8 removed react-router-dom, and the React project moved to the React Foundation in 2026.
  > Simple: Mentioning these shows you follow the field.
  > 🎤 **Say it in the interview:** Create React App is deprecated, React Router 8 consolidated its packages and React moved under the React Foundation.
  > ❓ **Likely follow-up:** Starting tool now? Vite or a framework. CHAPTER 18
