# TypeScript and advanced JavaScript
track: react
order: 30
source: written for React and Angular interviews

What is TypeScript? :: A typed superset of JavaScript that compiles to JavaScript. Types are checked at compile time and erased at runtime.
`interface` versus `type`? :: Both describe shapes. Interfaces can be merged and extended, which suits public object contracts. Type aliases can also express unions, tuples and mapped types.
What is a union type? :: A value that is one of several types: `type Id = string | number`. Narrow it with `typeof`, `in` or a discriminant before use.
What is a discriminated union? :: Union members share a literal field: `type Shape = { kind: 'circle'; r: number } | { kind: 'square'; size: number }`. A switch on `kind` narrows the type safely.
`any` versus `unknown`? :: `any` turns off checking. `unknown` accepts anything but forces you to narrow before use, so it is the safe choice for untrusted data.
What is `never`? :: A type with no values, for functions that never return and for exhaustiveness checks: `const x: never = shape` errors if a case is missing.
What are generics? :: Type parameters that keep functions and types reusable while type-safe: `function first<T>(a: T[]): T | undefined`.
What are generic constraints? :: `<T extends { id: string }>` limits what T can be, so you can use `t.id` inside.
What does `keyof` do? :: Produces a union of a type's property names: `keyof User` is `'id' | 'name'`.
What are indexed access types? :: `User['name']` gives the type of that property.
What are mapped types? :: Build new types by looping over keys: `type ReadonlyAll<T> = { readonly [K in keyof T]: T[K] }`.
Name common utility types. :: `Partial`, `Required`, `Readonly`, `Pick`, `Omit`, `Record`, `ReturnType`, `Parameters`, `Awaited`, `NonNullable`.
What are conditional types? :: `T extends U ? X : Y`, used with `infer` to extract types: `type ElementOf<T> = T extends (infer E)[] ? E : never`.
What are template literal types? :: String types built from other types, written with backtick template syntax. For example on plus Capitalize of 'click' | 'hover' gives the type 'onClick' | 'onHover'.
What is type narrowing? :: TypeScript refines a type after checks like `typeof x === 'string'`, `instanceof`, `in` or a truthiness check.
What is a type guard? :: A function returning `value is Type`, which narrows the type where it is called.
What does `satisfies` do? :: Checks a value against a type without widening it, so you keep the exact literal types: `const cfg = {...} satisfies Config`.
What is `as const`? :: Makes a literal deeply readonly with the narrowest types, for example a tuple of string literals instead of `string[]`.
Type assertion versus type annotation? :: Annotation (`const a: User = ...`) is checked. Assertion (`x as User`) overrides the compiler and can hide bugs.
What does `strict` mode enable? :: `strictNullChecks`, `noImplicitAny`, strict function types and more. Always on for new projects.
How do you type React props and events? :: `function Button({ label, onClick }: { label: string; onClick: (e: React.MouseEvent<HTMLButtonElement>) => void })`.
How do you type `useState` with null? :: `const [user, setUser] = useState<User | null>(null);`
How do you type a custom hook that returns a tuple? :: Return `as const` or annotate: `function useToggle(): [boolean, () => void]`.
Explain the JavaScript event loop. :: The call stack runs synchronous code. When empty, all microtasks run (promise callbacks, queueMicrotask), then one macrotask (timers, I/O, events), then rendering, and it repeats.
Output order: `setTimeout(() => log(1)); Promise.resolve().then(() => log(2)); log(3);`? :: 3, 2, 1. Sync code first, then the microtask (promise), then the macrotask (timer).
What is a closure? :: A function that remembers variables from the scope where it was created, even after that scope finished. Used for private state, factories and callbacks.
Classic closure bug with `var` in a loop? :: `for (var i = 0; i < 3; i++) setTimeout(() => log(i))` logs 3, 3, 3 because `var` shares one variable. `let` creates a new binding per iteration and logs 0, 1, 2.
What is hoisting? :: Declarations move to the top of their scope. `var` is hoisted as undefined, functions are fully hoisted, `let`/`const` are hoisted but in the temporal dead zone until declared.
How does `this` work in JavaScript? :: It depends on how a function is called: method call (the object), plain call (undefined in strict mode), `new` (the new object), `call/apply/bind` (explicit). Arrow functions take `this` from the enclosing scope.
`==` versus `===`? :: `===` compares without type conversion. `==` converts types first and has surprising rules. Always use `===`.
What is prototypal inheritance? :: Objects link to a prototype object and look up missing properties along the chain. `class` syntax is sugar over this.
Shallow copy versus deep copy? :: Spread and `Object.assign` copy one level, nested objects are shared. Use `structuredClone` for a deep copy.
What are `Promise.all`, `allSettled`, `race` and `any`? :: all: all succeed or first failure rejects. allSettled: waits for all with statuses. race: first to settle. any: first to succeed.
What is debouncing versus throttling? :: Debounce runs once after events stop for a delay (search box). Throttle runs at most once per interval (scroll handler).
What are ES modules? :: `import`/`export` syntax with static structure, which enables tree shaking and lazy loading with dynamic `import()`.
What is optional chaining and nullish coalescing? :: `a?.b?.c` stops at null or undefined. `x ?? 'default'` uses the default only for null or undefined, unlike `||` which also replaces 0 and ''.
What are `map`, `filter` and `reduce`? :: Array methods that return a transformed array, a subset and a single accumulated value, without mutating the original.
What is immutability and why does React care? :: Creating new objects instead of changing existing ones. React compares references to detect changes, so mutation can skip re-renders.
What are WeakMap and WeakRef? :: Collections and references that do not keep objects alive, useful for caches keyed by objects without memory leaks.
What is a generator function? :: `function*` that can pause with `yield` and resume, producing values lazily. Async generators combine with `for await`.
