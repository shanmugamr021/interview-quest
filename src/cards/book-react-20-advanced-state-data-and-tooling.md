# Book · Advanced: state, data and tooling
track: react
order: 59
tags: book
source: Shan's React Book (Books section)

What does lifting state up mean? :: Move shared state to the nearest common parent and pass it down.
  > Simple: Two components that show the same thing must not each keep a copy, or they drift apart. A temperature shown in Celsius and Fahrenheit boxes is the classic case: the parent holds one number and both boxes are calculated from it.
  > 🎤 **Say it in the interview:** When siblings need the same data, I move the state to their closest common parent and pass values and change handlers down as props.
  > ❓ **Likely follow-up:** When is it a problem? When it must climb very high, causing prop drilling and wide re-renders; then use context or a store.
What is derived state and why avoid storing it? :: Anything you can calculate from props or state; calculate it during render.
  > Simple: If you store both items and total, every update must remember to change both. Forgetting once gives a wrong screen.
  > 🧩 **Example:**
  > `const total = items.reduce((s, i) => s + i.price, 0); // always correct`
  > 🎤 **Say it in the interview:** I keep the minimum state and derive the rest during render, memoising only if the calculation is expensive.
  > ❓ **Likely follow-up:** When is useEffect plus setState for this wrong? Nearly always: it renders once with stale data and then again.
When should state live in the URL? :: When it must survive refresh, be shared by link or work with the Back button.
  > Simple: Search text, filters, page number and selected tab are good examples. If a colleague opens your link they should see the same view.
  > 🧩 **Example:**
  > `const [params, setParams] = useSearchParams();`
  > `const page = Number(params.get('page') ?? 1);`
  > 🎤 **Say it in the interview:** Navigational state such as filters and pagination belongs in the URL, so it is bookmarkable and restorable.
  > ❓ **Likely follow-up:** What should never go in a URL? Secrets and personal data.
What problem does RTK Query solve? :: It generates data fetching hooks with caching and invalidation inside Redux Toolkit.
  > Simple: Without it you write a thunk, three reducer cases and selectors for every endpoint.
  > 🧩 **Example:**
  > `const api = createApi({ baseQuery: fetchBaseQuery({ baseUrl: '/api' }),`
  > `` endpoints: b => ({ getUser: b.query({ query: id => `users/${id}` }) }) }); ``
  > `const { data, isLoading } = api.useGetUserQuery(7);`
  > 🎤 **Say it in the interview:** RTK Query handles fetching, caching, loading states and refetching, so I do not hand write thunks for server data.
  > ❓ **Likely follow-up:** How is the cache refreshed after an update? With tags: a mutation invalidates the tags a query provides.
Why are selectors memoised in Redux? :: A selector that returns a new array each time makes the component re-render every time.
  > Simple: useSelector compares the returned value by reference. filter always creates a new array. createSelector remembers the result until the inputs change.
  > 🧩 **Example:**
  > `const selectOpen = createSelector([s => s.todos], todos => todos.filter(t => !t.done));`
  > 🎤 **Say it in the interview:** Memoised selectors keep the same reference when inputs are unchanged, which avoids unnecessary re-renders and repeated work.
  > ❓ **Likely follow-up:** What if you need several fields? Select them separately or compare with shallowEqual.
Vite and webpack: what is the difference? :: Vite gives a very fast development server and a simpler setup; webpack is older and highly configurable.
  > Simple: During development Vite serves your source as native modules and transforms only what the browser asks for, so start up stays quick even as the project grows. Both produce optimised bundles for production.
  > 🎤 **Say it in the interview:** Vite is the modern default for new single page apps because of fast start and hot reload with little configuration; webpack remains common in existing projects.
  > ❓ **Likely follow-up:** What is tree shaking? Removing exports that are never used from the final bundle.
How do environment variables work in a React build? :: They are written into the bundle at build time and are visible to users.
  > Simple: In Vite only names starting with VITE_ are exposed, read through import.meta.env.VITE_API_URL. A front end cannot keep a secret: anything in the bundle can be read.
  > 🎤 **Say it in the interview:** I use environment variables for non secret configuration such as API addresses; secrets stay on the server.
  > ❓ **Likely follow-up:** One build for many environments? Load a small configuration file at run time.
How do you make a React app accessible? :: Use real HTML elements, labels, keyboard support and focus management.
  > Simple: A clickable div cannot be reached by keyboard and is not announced as a button. A real button gives both for free. After opening a dialog, move focus into it and return it on close.
  > 🧩 **Example:**
  > `<label htmlFor={id}>Email</label>`
  > `<input id={id} aria-invalid={!!error} aria-describedby={id + '-err'} />`
  > 🎤 **Say it in the interview:** I start with semantic HTML, label every control, support keyboard and focus, and check with automated tools and a screen reader.
  > ❓ **Likely follow-up:** What does ARIA do? It adds meaning for assistive technology when HTML alone cannot; it does not add behaviour.
What is the difference between CSR frameworks and a framework :: Plain React renders in the browser; Next.js adds routing, server rendering, Server Components and data features.
  > Simple: Choose a plain Vite app for internal tools behind a login. Choose a framework when first load speed, search ranking or server side data access matter.
  > 🎤 **Say it in the interview:** A Vite app is a client rendered single page application, while Next.js is a full stack React framework with server rendering and file based routing.
  > ❓ **Likely follow-up:** What does file based routing mean? The folder and file names define the routes.
How would you upgrade React 18 to 19? :: Read the upgrade guide, update step by step, run codemods and tests.
  > Simple: Move to 18.3 first, which warns about things removed in 19 (legacy context, string refs, ReactDOM.render). Then upgrade, update types and check third party libraries.
  > 🎤 **Say it in the interview:** I upgrade to 18.3 to surface warnings, fix them, move to 19 with codemods and verify libraries and tests before releasing.
  > ❓ **Likely follow-up:** What is a codemod? A script that rewrites source code automatically. CHAPTER 22
