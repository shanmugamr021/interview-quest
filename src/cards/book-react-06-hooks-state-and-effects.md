# Book · Hooks: state and effects
track: react
order: 45
tags: book
source: Shan's React Book (Books section)

What are React hooks and the top hooks? :: Compare them side by side:
  > _**Hook**: Use_
  > **useState**: remember a value
  > **useEffect**: sync with something outside React
  > **useContext**: read shared context
  > **useReducer**: state with actions
  > **useRef**: value or DOM node that does not re-render
  > **useMemo / useCallback**: cache a value / function
  > **useLayoutEffect**: measure the DOM before paint
  > **useTransition, useDeferredValue**: keep the UI responsive
  > **useActionState, useOptimistic, use**: forms and async (React 19)
  > Simple: Do not recite the whole table in an interview. Name useState, useEffect and useContext with a sentence each, then say you know the others for specific needs.
  > 🎤 **Say it in the interview:** Hooks are functions that let function components use state and React features. The most used are useState for state, useEffect for side effects, useContext for shared values, useRef for persistent references, and useMemo and useCallback for optimisation.
  > ❓ **Likely follow-up:** Can a hook be called in a class? No.
What problem do hooks solve? :: Before hooks, reusing stateful logic needed wrappers, related code was split across lifecycle methods, and this caused bugs. Hooks put related logic together and let it be reused.
  > Simple: In a class, subscribing to chat lived in componentDidMount, updating in componentDidUpdate and unsubscribing in componentWillUnmount, mixed with unrelated code. With hooks the whole chat logic sits in one place and can move into useChat().
  > 🎤 **Say it in the interview:** Hooks let me reuse stateful logic without wrapper components, keep related code together and avoid the confusion of this in classes.
  > ❓ **Likely follow-up:** How was logic reused before? Higher order components and render props.
What is the advantage of hooks over lifecycle methods? :: One effect can hold both setup and cleanup for one concern, instead of spreading it over three methods.
  > Simple: You stop asking "which moment is this?" and ask "what must stay in step, and how do I undo it?"
  > 🎤 **Say it in the interview:** One effect holds the setup and cleanup for one concern, and several effects separate unrelated concerns, which is clearer than splitting across lifecycle methods.
  > ❓ **Likely follow-up:** Can a component have many effects? Yes, and it is good practice.
What is useState and how does it work? :: It returns the current value and a setter. Calling the setter schedules a new render. const [count, setCount] = useState(0); setCount(c => c + 1); // based on the latest value setUser(u => ({ ...u, name: 'Shan' })); // never mutate objects State updates are batched and are not visible until the next render.
  > _**setCount(count + 1);**: // based on this render's value_
  > **render shows**: click calls · React stores · component
  > `and the cycle repeats from the first box`
  > Simple: The key idea is a snapshot. Inside one render, count is a fixed number. setCount(c => c + 1); setCount(c => c + 1); // adds 2 In the first line both calls say "set it to 0 + 1". In the second, each call receives the latest value.
  > 🎤 **Say it in the interview:** useState gives a component a piece of state and a setter. Calling the setter schedules a re-render with the new value. I use the functional form when the next value depends on the previous one, and I never mutate state directly.
  > ❓ **Likely follow-up:** Why does console.log after set show the old value? The variable belongs to the current render; the new value appears in the next one.
What does useState return? :: An array of two items: the state value and the function that updates it.
  > Simple: The square brackets are array destructuring, which lets you choose your own names.
  > 🎤 **Say it in the interview:** It returns an array with the current value and a function to update it.
  > ❓ **Likely follow-up:** Why an array and not an object? So each use can name the two items freely.
What is useEffect and how does it work? :: It runs after the screen is updated, to synchronise with an external system: network, timers, subscriptions, DOM libraries. }, [tick]);
  > _**useEffect(() => {**: // cleanup_
  > `const id = setInterval(tick, 1000);`
  > `return () => clearInterval(id);`
  > `render`
  > `paint screen`
  > `run effect`
  > `on change:`
  > Simple: Rendering should only calculate what to show. Things like starting a timer or calling a server change the outside world, so they go into an effect, which runs after the screen is painted. Cleanup is the opposite of setup: connect and disconnect, add listener and remove it. It runs before the effect runs again and when the component leaves.
  > 🎤 **Say it in the interview:** useEffect runs side effects after rendering, to synchronise a component with external systems. It can return a cleanup function, and its dependency array controls when it runs again.
  > ❓ **Likely follow-up:** What happens without cleanup for an interval? Timers keep running and multiply, causing leaks and wrong values.
What is the dependency array? :: It lists the values the effect reads. The effect runs again only when one of them changes.
  > _**Written as**: Runs_
  > **no array**: after every render
  > **[]**: once after mount (twice in development Strict Mode)
  > **[a, b]**: after mount and when a or b change
  > Simple: React compares each item with its value from the last render. Objects and functions created during render are always "different", which re-runs the effect every time.
  > 🎤 **Say it in the interview:** The dependency array lists the reactive values used by the effect. With no array it runs after every render, with an empty array once on mount, and otherwise whenever a listed value changes.
  > ❓ **Likely follow-up:** May you leave a used value out? No, the effect would see stale values; the linter warns about it.
What does an empty array mean? :: The effect depends on nothing from the component, so it runs on mount and cleans up on unmount.
  > Simple: "Nothing I use can change." Suits one time connections. In development Strict Mode runs it, cleans it and runs it again, which is deliberate.
  > 🎤 **Say it in the interview:** The effect runs after the first render and its cleanup runs on unmount.
  > ❓ **Likely follow-up:** Why do I see two API calls locally? Strict Mode's double invocation in development.
How do you run effects conditionally? :: Put the condition inside the effect and list the values as dependencies: if (!userId) return;.
  > Simple: Hooks cannot be inside if, but the code inside the hook can be.
  > 🧩 **Example:**
  > `useEffect(() => { if (!userId) return; loadUser(userId); }, [userId]);`
  > 🎤 **Say it in the interview:** I call useEffect at the top level and put the condition inside it, with the values in the dependency array.
  > ❓ **Likely follow-up:** Why not wrap useEffect in an if? It would change the order of hooks between renders.
Give three uses of useEffect :: Fetching data, subscribing to events or sockets, and updating things outside React (document title, a chart library). Do not use an effect to compute a value from props or state: calculate it during render.
  > `useEffect(() => {`
  > `const ctrl = new AbortController();`
  > `` fetch(`/api/users/${id}`, { signal: ctrl.signal }) ``
  > `.then(r => r.json()).then(setUser).catch(() => {});`
  > `return () => ctrl.abort();`
  > `}, [id]);`
  > Simple: Test whether you need an effect: is something outside React involved? A request, a subscription or a DOM library: yes. Adding two numbers from state: no.
  > 🎤 **Say it in the interview:** Typical uses are fetching data, subscribing to events or sockets with cleanup, and synchronising with non React things like the document title or a chart library.
  > ❓ **Likely follow-up:** What should handle a button click's request? The event handler, not an effect.
What are the rules of hooks? :: • Call hooks only at the top level (not inside loops or conditions). • Call them only from components or custom hooks. • Custom hook names start with use. React identifies hooks by call order, so the order must not change.
  > Simple: React does not know your variable names. It remembers state by position: first hook, second hook. If a condition skips one, every later hook receives the wrong memory.
  > 🎤 **Say it in the interview:** Hooks must be called at the top level, in the same order every render, and only from components or custom hooks.
  > ❓ **Likely follow-up:** Is use also bound by this? The use API is an exception and may be called conditionally.
What are custom hooks? :: Your own functions that use hooks, to share logic (not state).
  > `function useToggle(start = false) {`
  > `const [on, setOn] = useState(start);`
  > `return [on, () => setOn(v => !v)];`
  > `}`
  > Simple: When two components need the same behaviour, move the hook calls into a function. Each component using it gets its own state.
  > 🎤 **Say it in the interview:** A custom hook is a function starting with use that combines other hooks to share logic between components. It shares behaviour, not state.
  > ❓ **Likely follow-up:** Give examples. useDebounce, useFetch, useLocalStorage. CHAPTER 7
