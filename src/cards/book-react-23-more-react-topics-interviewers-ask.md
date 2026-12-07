# Book · More React topics interviewers ask
track: react
order: 62
tags: book
source: Shan's React Book (Books section)

Why do lists need keys? Why not use the index? :: A key tells React which item is which between renders. Use a stable id.
  > `{todos.map(t => <Todo key={t.id} todo={t} />)}`
  > Simple: Imagine students identified by seat number. If one leaves and everyone moves up, seat 2 now holds a different student, but their notebook stays on the desk. With index keys, React keeps the state (a ticked box, typed text) with the position instead of the item. Index keys are acceptable only for lists that never reorder, insert or delete.
  > 🎤 **Say it in the interview:** Keys give list items identity so React can match them across renders. Index keys cause wrong state and wasted work when the list changes.
  > ❓ **Likely follow-up:** Must keys be unique in the whole app? Only among siblings.
What are synthetic events? :: React wraps browser events in a consistent object with the same API in all browsers.
  > `<form onSubmit={e => { e.preventDefault(); save(); }}>`
  > Simple: React listens at the root container and dispatches to your handlers, a form of delegation. Pass the function itself (onClick={save}), not a call (onClick={save()}), which runs during render. Use e.nativeEvent if you need the browser's original event.
  > 🎤 **Say it in the interview:** Synthetic events are React's cross browser wrapper around native events, delegated at the root.
  > ❓ **Likely follow-up:** How do you pass an argument to a handler? onClick={() => remove(id)}.
What is the children prop? :: Whatever you place between a component's tags arrives as children.
  > `function Card({ title, children }) {`
  > `return <section><h2>{title}</h2>{children}</section>;`
  > `}`
  > `<Card title="Bill"><p>Total 500</p></Card>`
  > Simple: It is a picture frame: the card provides the frame, the caller provides the picture. This is composition, and it often removes prop drilling, because the parent builds the inner element with the data already attached.
  > 🎤 **Say it in the interview:** children lets a component wrap arbitrary content, which is the basis of composition in React.
  > ❓ **Likely follow-up:** Can children be a function? Yes, the render prop pattern.
What is the difference between an element and a component? :: An element is a plain object describing what to show. A component is a function that returns elements.
  > Simple: <Welcome /> creates an element: roughly { type: Welcome, props: {} }. Nothing is drawn yet. React later calls Welcome and gets more elements, until only DOM tags remain. Elements are cheap and immutable; each render creates new ones.
  > 🎤 **Say it in the interview:** Elements are immutable descriptions of UI; components are functions that produce them.
  > ❓ **Likely follow-up:** Why not call a component as Welcome()? React would not treat it as a component, so its hooks and state would belong to the caller.
Predict the output: state inside one click :: Logs 0, and the screen shows 1. With setN(p => p + 1) twice it shows 2.
  > `const [n, setN] = useState(0);`
  > `function onClick() {`
  > `setN(n + 1);`
  > `setN(n + 1);`
  > `console.log(n);`
  > `}`
  > Simple: Each render has its own snapshot of n. During this click n is 0, so both calls say "set it to 1". The updater form says "add one to whatever is pending", so the two are applied in turn. State does not change in the middle of a running handler.
  > 🎤 **Say it in the interview:** State is a snapshot per render and updates are batched; use the functional updater when the next value depends on the previous one.
  > ❓ **Likely follow-up:** How do you read the new value? Compute it into a variable, or use it in the next render.
Predict the output: effect order :: First mount: effect 1. When id becomes 2: cleanup 1, effect 2. On unmount: cleanup 2.
  > `useEffect(() => {`
  > `console.log("effect", id);`
  > `return () => console.log("cleanup", id);`
  > `}, [id]);`
  > Simple: Before running an effect again, React cleans up the previous one using the old values, like leaving one chat room before joining another. In development with Strict Mode you also see an extra setup and cleanup on mount. Child effects run before parent effects.
  > 🎤 **Say it in the interview:** Cleanup runs before the next effect and on unmount, with the values from the render that created it.
  > ❓ **Likely follow-up:** Does an effect run before the screen paints? useEffect normally runs after paint; useLayoutEffect runs before it.
What are useActionState and useFormStatus? :: React 19 hooks for forms that call async actions.
  > `const [error, submit, pending] = useActionState(async (prev, formData) => {`
  > `const res = await save(formData.get("name"));`
  > `return res.ok ? null : "Could not save";`
  > `}, null);`
  > `return (`
  > `<form action={submit}>`
  > Simple: Before this you kept separate state for pending and error and wired onSubmit yourself. useActionState bundles result, action and pending flag. useFormStatus (from react-dom) lets a button inside the form know it is submitting without receiving a prop.
  > 🎤 **Say it in the interview:** useActionState manages the result and pending state of an action; useFormStatus exposes the parent form's status to child components.
  > ❓ **Likely follow-up:** Where must useFormStatus be called? In a component rendered inside the form, not in the one that renders the form tag.
React.memo and PureComponent :: Both skip a re-render when props are shallowly equal. memo is for function components, PureComponent for classes.
  > Simple: Shallow means each prop is compared by reference. A new object or inline function every time defeats it. With the React Compiler, much of this is automatic, but interviewers still expect you to explain it.
  > 🎤 **Say it in the interview:** They memoise rendering based on a shallow comparison of props, and are useful only when props are stable and rendering is costly.
  > ❓ **Likely follow-up:** Does memo block updates from context? No, a context change still re-renders the consumer.
What are useInsertionEffect and useDebugValue? :: useInsertionEffect runs before DOM changes are read by layout effects; it exists for CSS-in-JS libraries. useDebugValue labels a custom hook in React DevTools.
  > Simple: You will rarely write either. Knowing the order helps: insertion effects, then layout effects, then ordinary effects.
  > 🎤 **Say it in the interview:** They are niche hooks: one for libraries injecting styles, one for debugging custom hooks.
  > ❓ **Likely follow-up:** Can you set state in useInsertionEffect? No.
How do you handle forms with React Hook Form and Zod? :: The form library tracks fields with few re-renders; a schema defines the rules once.
  > `const schema = z.object({ email: z.string().email(), age: z.coerce.number().min(18) });`
  > `const { register, handleSubmit, formState: { errors } } =`
  > `useForm({ resolver: zodResolver(schema) });`
  > `<input {...register("email")} />`
  > `{errors.email && <p>{errors.email.message}</p>}`
  > Simple: With dozens of controlled inputs, each keystroke can re-render the whole form. React Hook Form mostly uses uncontrolled inputs. Zod gives validation and TypeScript types from one definition. The server must still validate.
  > 🎤 **Say it in the interview:** I use React Hook Form for performance and Zod for shared validation rules, with server validation as the authority.
  > ❓ **Likely follow-up:** How do you infer the type? z.infer<typeof schema>.
What is Zustand and how does it compare with Redux and :: A small store used through a hook, with no provider. A component re-renders only when its selected value changes.
  > `const useCart = create(set => ({`
  > `items: [],`
  > `add: item => set(s => ({ items: [...s.items, item] })),`
  > `}));`
  > `const count = useCart(s => s.items.length);`
  > _**Understand it**: Fits_
  > 🎤 **Say it in the interview:** I pick by the kind of state: context for stable values, a store for shared client state and a query library for server data.
  > ❓ **Likely follow-up:** Do you need a store at all? Often not, once server data is in a query cache.
Next.js: App Router basics :: Files define routes. Components are Server Components unless marked 'use client'.
  > `app`
  > _**layout.tsx**: page.tsx · products · api_
  > `page and loading                 route.ts`
  > Simple: page is the screen, layout wraps pages and stays mounted, loading shows while data arrives, error catches failures and route defines an HTTP endpoint. Server Components can query data directly and send no JavaScript for themselves. Put 'use client' only on parts that need state or events. Caching defaults have changed between versions, so state which version you used.
  > 🎤 **Say it in the interview:** The App Router uses file based routing with nested layouts, Server Components by default and built in loading and error states.
  > ❓ **Likely follow-up:** Can a Server Component use useState? No.
How do you add internationalisation? :: Keep text in translation files by key, format dates and numbers with Intl, and load languages on demand.
  > `new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(125000);`
  > Simple: Do not build sentences by joining strings, because word order differs across languages. Plan for longer text, plural rules and right to left layouts. Libraries such as react-i18next or FormatJS handle keys and plurals.
  > 🎤 **Say it in the interview:** Externalised messages, locale aware formatting with Intl and lazy loaded language files.
  > ❓ **Likely follow-up:** Where should the chosen language live? In the URL or a saved user preference.
How is a React app built and deployed? :: Compare them side by side:
  > _**commit**: install · build · upload static files · CDN_
  > `and test               or container`
  > Simple: A pipeline installs with the lock file, runs lint, type check and tests, then builds. Static builds go to hosts such as Azure Static Web Apps; server rendered apps need a running server. Cache hashed files for long, but not index.html, and configure a fallback route for client routing. Never put secrets in front end variables.
  > 🎤 **Say it in the interview:** CI runs checks and builds, then deploys to static hosting behind a CDN or to a server for SSR, with sensible caching.
  > ❓ **Likely follow-up:** How do you roll back? Redeploy the previous build artefact. CHAPTER 25 JavaScript core (asked in every front end interview) Angular and React are both JavaScript underneath. Many interviews start here, and weak answers here end the round early. Learn these before the framework questions.
