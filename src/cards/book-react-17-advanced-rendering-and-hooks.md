# Book · Advanced: rendering and hooks
track: react
order: 56
tags: book
source: Shan's React Book (Books section)

What causes a component to re-render? :: Its state changes, its parent renders, or a context it reads changes.
  > Simple: A child re-renders when its parent does, even if its props are equal, unless it is memoised.
  > 🎤 **Say it in the interview:** A component re-renders when its state changes, its parent re-renders or a consumed context changes.
  > ❓ **Likely follow-up:** Do prop changes alone trigger it? Props change only because the parent rendered.
Does a re-render mean the DOM changed? :: No. Rendering computes the elements; only differences are committed to the DOM.
  > Simple: If the new elements equal the old, nothing in the page is touched.
  > 🎤 **Say it in the interview:** No. React compares the result and commits only real differences.
  > ❓ **Likely follow-up:** So are re-renders free? No, they cost computation, usually small.
How does reconciliation use type and key? :: A different element type at the same place destroys and rebuilds the subtree. The same type is updated. Keys match list items between renders.
  > Simple: Replacing a div with a section around a form destroys the form and its typed text.
  > 🎤 **Say it in the interview:** Same type at the same position is updated; a different type remounts; keys identify siblings in lists.
  > ❓ **Likely follow-up:** Why not define components inside components? A new type each render remounts it every time.
How can a key be used to reset state? :: Compare them side by side:
  > `<ProfileForm key={userId} userId={userId} /> // new key: fresh state`
  > Simple: Switching from user 1 to user 2 should not keep user 1's half typed note.
  > 🎤 **Say it in the interview:** Changing a component's key makes React discard it and mount a fresh one, resetting its state.
  > ❓ **Likely follow-up:** Alternative with an effect? Possible but renders stale data first.
What is automatic batching? :: Several state updates in the same event, timeout or promise are applied in one render.
  > Simple: One render for several updates avoids flicker between half updated states.
  > 🎤 **Say it in the interview:** React groups multiple state updates into one render, including those in promises and timeouts since version 18.
  > ❓ **Likely follow-up:** How to force an immediate update? flushSync, rarely.
What is a stale closure? :: A function keeps the values from the render in which it was created. }, []);
  > _**useEffect(() => {**: // updater avoids stale count_
  > `const id = setInterval(() => setCount(c => c + 1), 1000);`
  > `return () => clearInterval(id);`
  > Simple: A function is like a photograph of the variables at the moment it was made. The interval keeps looking at the old photograph.
  > 🎤 **Say it in the interview:** A stale closure occurs when a callback holds values from an earlier render. I use functional updates, correct dependencies, refs or useEffectEvent.
  > ❓ **Likely follow-up:** Where else does it happen? Event listeners added once.
Why does an effect run twice in development? :: Strict Mode mounts, unmounts and mounts again to check that cleanup is correct.
  > Simple: If connect, disconnect, connect behaves like a single connect, your effect is correct.
  > 🎤 **Say it in the interview:** Strict Mode remounts components in development to reveal missing cleanup.
  > ❓ **Likely follow-up:** Does it happen in production? No.
When do you not need an effect? :: For values derived from props or state, for handling user events, and for resetting state when a prop changes (use a key).
  > Simple: Effects are for the outside world. Using them to move data around React causes extra renders and bugs.
  > 🎤 **Say it in the interview:** Derived values, event responses and state resets do not need effects.
  > ❓ **Likely follow-up:** Where to put analytics for a click? In the click handler.
How do you avoid race conditions in data fetching? :: Compare them side by side:
  > `useEffect(() => {`
  > `let ignore = false;`
  > `fetchUser(id).then(u => { if (!ignore) setUser(u); });`
  > `return () => { ignore = true; };`
  > `}, [id]);`
  > Simple: The cleanup of the previous effect sets its ignore flag, so its late answer is dropped.
  > 🎤 **Say it in the interview:** I ignore or abort the previous request in the cleanup, or use a query library.
  > ❓ **Likely follow-up:** ignore flag or AbortController? Abort also saves network work.
useRef and useState: when each? :: State when a change must appear on screen; a ref when the value must persist but not cause rendering.
  > Simple: Counting renders for debugging: ref. Showing a counter: state.
  > 🎤 **Say it in the interview:** State for values that affect the UI, refs for persistent values that do not.
  > ❓ **Likely follow-up:** Does changing ref.current re-render? No.
What is useImperativeHandle? :: It limits or defines what a parent receives through a ref: useImperativeHandle(ref, () => ({ focus }), []).
  > Simple: Instead of exposing the whole input element, the child offers only focus().
  > 🎤 **Say it in the interview:** It customises the value exposed to a parent through a ref.
  > ❓ **Likely follow-up:** Use often? Rarely; prefer props.
What is useSyncExternalStore? :: It subscribes safely to a store outside React, consistent during concurrent rendering.
  > 🧩 **Example:**
  > `const online = useSyncExternalStore(`
  > `cb => { window.addEventListener('online', cb); window.addEventListener('offline', cb);`
  > `return () => { window.removeEventListener('online', cb); window.removeEventListener('offline', cb); }; },`
  > `() => navigator.onLine);`
  > 🎤 **Say it in the interview:** It subscribes to external data sources safely with concurrent rendering, using subscribe and getSnapshot functions.
  > ❓ **Likely follow-up:** Who uses it? State libraries.
What is useId? :: It generates stable ids for accessibility attributes that match between server and client.
  > Simple: Two copies of a form must not share id="email".
  > 🎤 **Say it in the interview:** useId creates unique, hydration safe ids for linking labels and descriptions.
  > ❓ **Likely follow-up:** Use it as a list key? No.
What does useTransition do? :: It marks updates as non urgent so typing and clicks stay responsive.
  > 🧩 **Example:**
  > `const [pending, start] = useTransition();`
  > `start(() => setTab('reports')); // old tab stays usable while the new one renders`
  > 🎤 **Say it in the interview:** It marks state updates as non blocking, with a pending flag.
  > ❓ **Likely follow-up:** Can it control a text input's value? No, that update must be urgent.
useDeferredValue and debounce: difference :: Deferred value lets React render the slow part later and interrupt it; debounce waits a fixed time and is used to reduce requests.
  > Simple: Debounce waits 300 ms even on a fast machine; deferring waits only as long as the device needs.
  > 🎤 **Say it in the interview:** useDeferredValue lets rendering lag behind without a fixed delay and is interruptible; debounce delays by time and limits calls.
  > ❓ **Likely follow-up:** Does deferring reduce API calls? Not by itself.
What is concurrent rendering? :: React can pause, resume or discard rendering work, so urgent updates go first.
  > Simple: React can set aside a heavy render to handle your typing, then resume.
  > 🎤 **Say it in the interview:** It is React's ability to prepare updates interruptibly and prioritise urgent ones.
  > ❓ **Likely follow-up:** Is it parallel threads? No, it is scheduling on one thread.
What are portals? :: They render children into another DOM node, for modals and tooltips, while events and context behave as in the React tree.
  > Simple: The modal lives elsewhere in the page but still belongs to your component for context and events.
  > 🎤 **Say it in the interview:** A portal renders children into a different DOM node while keeping React tree behaviour.
  > ❓ **Likely follow-up:** Typical uses? Dialogs, tooltips and toasts.
What is forwardRef and is it still needed? :: It passed a ref to a child's element. In React 19 ref is a normal prop for function components.
  > Simple: Old code wraps components in forwardRef; new code simply reads ref from props.
  > 🎤 **Say it in the interview:** It forwarded refs through components; React 19 passes ref as a prop, so it is no longer needed for new function components.
  > ❓ **Likely follow-up:** Must libraries still support it? If they support older React versions. CHAPTER 19 Advanced: performance and architecture Keeping large applications fast and maintainable. The topic from zero Speed comes from doing less and doing it later. Maintainability comes from clear boundaries. Support answers with a small example of a problem and how you measured it.
