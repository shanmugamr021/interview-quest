# Book · Performance hooks and refs
track: react
order: 47
tags: book
source: Shan's React Book (Books section)

What is useCallback? What does it take and return? :: It takes a function and a dependency array, and returns the same function until a dependency changes. Useful when passing callbacks to memoised children.
  > `const save = useCallback(() => api.save(id), [id]);`
  > Simple: Two functions that look the same are still different objects. A memoised child compares props by reference, so a new function each time makes it re-render anyway.
  > 🎤 **Say it in the interview:** useCallback memoises a function, returning the same reference until its dependencies change. It helps when passing callbacks to memoised children or using them in effect dependencies.
  > ❓ **Likely follow-up:** Is it useful with a plain div? No benefit.
What is useMemo? :: It caches the result of a calculation. With the React Compiler (1.0, October 2025) you rarely need to write these by hand.
  > `const total = useMemo(() => items.reduce((s, i) => s + i.price, 0), [items]);`
  > Simple: Use it when a calculation is noticeably slow, such as filtering thousands of rows, or when a stable object reference matters.
  > 🎤 **Say it in the interview:** useMemo caches the result of a calculation between renders until dependencies change. It is an optimisation, so the code must be correct without it.
  > ❓ **Likely follow-up:** useMemo and useCallback? One caches a value, the other a function.
What is useRef? :: A box (ref.current) that survives renders and does not cause a re-render when changed. Used for DOM access, timer ids and previous values.
  > `const inputRef = useRef(null);`
  > `<input ref={inputRef} />`
  > `<button onClick={() => inputRef.current.focus()}>Focus</button>`
  > Simple: A ref is a pocket: put something in, it stays, and nobody is notified. For DOM access, React puts the element into ref.current after rendering.
  > 🎤 **Say it in the interview:** useRef returns a mutable object that persists across renders and does not trigger re-rendering. I use it for DOM elements, timer ids and values not shown on screen.
  > ❓ **Likely follow-up:** Why not read ref.current during render? It may not be set yet, and rendering should be pure.
What is useLayoutEffect? Compare with useEffect :: Compare them side by side:
  > _**Point**: useEffect · useLayoutEffect_
  > **Runs**: after the browser paints · after DOM update, before paint
  > **Blocks painting**: no · yes
  > **Use**: most side effects · measuring and positioning
  > **DOM updated**: useLayoutEffect · browser paints · useEffect
  > Simple: The difference is whether the user can see the in between state. useLayoutEffect finishes before the browser paints, so a correction is invisible.
  > 🎤 **Say it in the interview:** useLayoutEffect runs synchronously after DOM changes and before paint, while useEffect runs after paint. The first can block rendering, so I use it only when needed.
  > ❓ **Likely follow-up:** What about server rendering? Layout effects do not run on the server.
When should you use useLayoutEffect? :: When you must read the layout and change it before the user sees it, for example placing a tooltip, to avoid flicker.
  > Simple: A tooltip must know its own height to decide whether to open above or below. Measuring after paint would show it jumping.
  > 🎤 **Say it in the interview:** When I must measure the DOM and adjust it before the user sees it, to avoid flicker.
  > ❓ **Likely follow-up:** Default choice? useEffect. CHAPTER 9
