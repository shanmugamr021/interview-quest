# Architecture, State & Performance

## Q: How would you decide where state should live in a React app?
id: react-022
level: advanced
tags: state-management, architecture
- [ ] Put everything in Redux
- [x] Classify it: server state (TanStack Query), URL state (router), local UI state (useState), shared client state (context or a store), and keep it as close as possible to where it is used
- [ ] Put everything in localStorage
- [ ] Use only props from the root

### Explanation
Senior-level answer: **different kinds of state need different tools**.

| Kind | Example | Tool |
| --- | --- | --- |
| Server/cache | lists from API | TanStack Query, RTK Query, SWR |
| URL | filters, page, selected tab | React Router search params |
| Local UI | open/closed, input text | `useState` |
| Shared client | theme, auth user, cart | Context, Zustand, Redux Toolkit |
| Form | inputs + validation | React Hook Form |

Most "Redux everywhere" apps were really caching server data by hand. Lift state only as high as needed; colocate otherwise.

## Q: What does TanStack Query (React Query) give you over fetching in useEffect?
id: react-023
level: advanced
tags: data-fetching, tanstack-query
- [ ] It replaces HTTP with WebSockets
- [x] Caching with keys, deduplication, background refetching, stale-while-revalidate, retries, pagination and mutation invalidation
- [ ] It only works with GraphQL
- [ ] Server-side rendering only

### Explanation
```tsx
const { data, isPending, error } = useQuery({
  queryKey: ['orders', { page }],
  queryFn: () => api.getOrders(page),
  staleTime: 60_000,
});

const qc = useQueryClient();
const mutation = useMutation({
  mutationFn: api.createOrder,
  onSuccess: () => qc.invalidateQueries({ queryKey: ['orders'] }),
});
```

It treats server data as a **cache** with a lifecycle (fresh, stale, garbage collected). Two components asking for the same key share one request. Handles race conditions, focus refetch and optimistic updates. Much less hand-written loading/error state.

## Q: What does Redux Toolkit change compared with classic Redux?
id: react-024
level: advanced
tags: redux, rtk
- [ ] It removes the store
- [x] `configureStore` and `createSlice` cut boilerplate, Immer allows "mutating" syntax safely, and RTK Query handles data fetching
- [ ] It makes Redux asynchronous by default
- [ ] It replaces React Context

### Explanation
```ts
const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [] as CartItem[] },
  reducers: {
    added(state, action: PayloadAction<CartItem>) {
      state.items.push(action.payload);   // Immer produces an immutable update
    },
  },
});

export const store = configureStore({ reducer: { cart: cartSlice.reducer } });
export type RootState = ReturnType<typeof store.getState>;
```

- Action types/creators generated automatically.
- DevTools and thunk configured by default.
- Serializability and immutability checks in development.
- **RTK Query** for API caching.

Redux's core principles remain: single store, read-only state, pure reducers.

## Q: How do you render a list of 50,000 rows smoothly?
id: react-025
level: advanced
tags: performance, virtualization
- [ ] Use `React.memo` on the table
- [x] Virtualize (windowing): render only the visible rows plus a buffer, e.g. TanStack Virtual or react-window
- [ ] Use index as key
- [ ] Render all rows inside a Fragment

### Explanation
Rendering 50,000 DOM nodes is slow regardless of React. **Virtualization** renders ~20-50 visible rows and positions them inside a container with the full scroll height.

```tsx
const rowVirtualizer = useVirtualizer({
  count: rows.length,
  getScrollElement: () => parentRef.current,
  estimateSize: () => 36,
});

<div ref={parentRef} style={{ height: 600, overflow: 'auto' }}>
  <div style={{ height: rowVirtualizer.getTotalSize(), position: 'relative' }}>
    {rowVirtualizer.getVirtualItems().map(v => (
      <Row key={v.key} row={rows[v.index]} style={{ transform: `translateY(${v.start}px)` }} />
    ))}
  </div>
</div>
```

Also consider server-side pagination/filtering so the client never receives 50,000 rows.

## Q: How do you find out why a React page is slow?
id: react-026
level: advanced
tags: performance, profiling
- [ ] Add useMemo everywhere first
- [x] Measure first: React DevTools Profiler (what rendered and why), browser Performance panel, Lighthouse / Web Vitals (LCP, INP, CLS), and bundle analysis
- [ ] Rewrite the app in Angular
- [ ] Disable Strict Mode

### Explanation
Process:
1. **Measure** with real data: Web Vitals (LCP, **INP**, CLS).
2. **React Profiler**: flame graph, "why did this render", commit durations.
3. **Performance panel**: long tasks, layout thrashing.
4. **Bundle**: `vite-bundle-visualizer` / source-map-explorer for large dependencies.

Typical fixes: move state down, split contexts, memoize expensive children, virtualize lists, code-split routes, lazy-load heavy libraries (charts, editors), debounce inputs, use `useTransition`, optimize images.

## Q: How does code splitting with `React.lazy` and `Suspense` work?
id: react-027
level: advanced
tags: code-splitting, lazy
- [ ] It compresses the bundle with gzip
- [x] `lazy(() => import('./Page'))` creates a separate chunk loaded on first render; Suspense shows a fallback while it downloads
- [ ] It loads all components in parallel at startup
- [ ] It only works with class components

### Explanation
```tsx
const Reports = lazy(() => import('./pages/Reports'));

<Suspense fallback={<PageSkeleton />}>
  <Routes>
    <Route path="/reports" element={<Reports />} />
  </Routes>
</Suspense>
```

The bundler (Vite/Rollup, webpack) sees the dynamic `import()` and emits a separate chunk. Split at **route** level first, then heavy widgets (charts, rich editors, PDF viewers).

Tips: preload on hover (`import('./pages/Reports')`), wrap with an Error Boundary for chunk-load failures after deployments, avoid too many tiny chunks.

## Q: What are React Server Components (RSC)?
id: react-028
level: expert
tags: rsc, server-components
- [ ] Components that render on a Node server and then hydrate fully on the client
- [x] Components that run only on the server, can access data directly, send no JS to the client, and can render client components (`'use client'`) as children
- [ ] A replacement for REST APIs
- [ ] Class components rendered by Express

### Explanation
With a framework like **Next.js App Router**:

- **Server Components** (default): `async` components can `await db.query(...)`, keep secrets on the server, and their code is **not shipped** to the browser.
- **Client Components** (`'use client'`): have state, effects, event handlers.
- **Server Actions** (`'use server'`): functions called from forms/clients that run on the server.

Difference from classic SSR: SSR renders HTML and then hydrates **all** components; RSC never hydrate server components, reducing bundle size.

```mermaid
flowchart TB
    SC[Server Component: fetch data, no JS shipped] --> CC1[Client Component: interactive button]
    SC --> SC2[Server Component: markdown render]
    CC1 -. props must be serializable .-> SC
```

## Q: What is hydration and what causes hydration mismatch errors?
id: react-029
level: expert
tags: ssr, hydration
- [ ] Hydration is fetching data on the client
- [x] Attaching React event handlers to server-rendered HTML; mismatches happen when the first client render differs from server HTML (dates, random values, window checks)
- [ ] Hydration compresses HTML
- [ ] Hydration happens only in React Native

### Explanation
SSR sends HTML for a fast first paint; then `hydrateRoot` makes it interactive by rendering again on the client and **matching** the existing DOM.

Mismatch causes:
- `new Date()` / `Math.random()` in render.
- `typeof window !== 'undefined'` branches.
- Locale differences, invalid HTML nesting (`<div>` inside `<p>`), browser extensions.

Fix: render consistent output, move client-only values into `useEffect`, or use `suppressHydrationWarning` for known text differences (e.g. timestamps).

## Q: How do you secure tokens in a React SPA?
id: react-030
level: expert
tags: security, auth, xss
- [ ] Store JWTs in localStorage, it is safe
- [x] Prefer the BFF pattern with HttpOnly, Secure, SameSite cookies, or use MSAL with in-memory/session storage and short-lived tokens; always defend against XSS
- [ ] Put the client secret in the React environment file
- [ ] Encrypt the token with a key in the JS bundle

### Explanation
Anything in the browser JS bundle (including `.env` values) is **public**: never put client secrets there.

Options:
1. **Backend-for-Frontend (BFF)**: the server does the OAuth code flow and keeps tokens; browser only gets an **HttpOnly** session cookie (JS cannot read it). Add CSRF protection (SameSite + anti-forgery token).
2. **Public client with PKCE** (MSAL React for Entra ID): tokens kept in memory/sessionStorage, short lifetime, silent renewal.

`localStorage` tokens are stolen by any XSS. XSS defence: React escapes by default; avoid `dangerouslySetInnerHTML` (or sanitize with DOMPurify); use a strict **Content-Security-Policy**.

## Q: How would you structure a large React + TypeScript codebase?
id: react-031
level: advanced
tags: architecture, folder-structure
- [ ] One folder per file type: components/, hooks/, utils/ for everything
- [x] Feature-based folders (each feature owns components, hooks, api, types), shared UI kit, clear public APIs between features, and lint rules preventing deep imports
- [ ] Put all code in App.tsx
- [ ] One repository per component

### Explanation
```text
src/
  app/          # providers, router, global styles
  features/
    claims/
      api/        # query hooks, DTOs
      components/
      hooks/
      index.ts    # public API of the feature
    policies/
  shared/
    ui/         # Button, Modal (design system)
    lib/        # fetch client, date utils
```

Principles: colocate by feature, depend downward (features use shared, not each other's internals), strict TypeScript, absolute imports, ESLint boundaries, and tests next to code. For multiple apps, a monorepo (Nx / Turborepo) with shared packages.

## Q: What TypeScript patterns make React components safer?
id: react-032
level: advanced
tags: typescript, props
- [ ] Use `any` for props to keep it flexible
- [x] Discriminated unions for variant props, generics for reusable components, `ComponentProps<'button'>` to extend native props, and `satisfies` for config objects
- [ ] Avoid types for children
- [ ] Use PropTypes only

### Explanation
```tsx
// Discriminated union: impossible prop combinations are compile errors
type AlertProps =
  | { kind: 'success'; message: string }
  | { kind: 'error'; message: string; retry: () => void };

// Generic component
function Select<T>({ items, getLabel, onChange }: {
  items: T[]; getLabel: (item: T) => string; onChange: (item: T) => void;
}) { /* ... */ }

// Extending native props
type ButtonProps = React.ComponentProps<'button'> & { variant?: 'primary' | 'ghost' };

const routes = { home: '/', reports: '/reports' } satisfies Record<string, string>;
```

Also validate API responses at runtime (Zod), since TypeScript types disappear at runtime.

## Q: Compound components vs render props vs custom hooks: when do you use each?
id: react-033
level: expert
tags: patterns, composition
- [ ] They are interchangeable in every case
- [x] Compound components share implicit state among related children (Tabs, Menu); render props hand rendering control to the caller; custom hooks share logic without UI (most common today)
- [ ] Only HOCs should be used
- [ ] Render props are required for hooks

### Explanation
**Compound components** (via context):
```tsx
<Tabs defaultValue="a">
  <Tabs.List><Tabs.Trigger value="a">A</Tabs.Trigger></Tabs.List>
  <Tabs.Panel value="a">Content</Tabs.Panel>
</Tabs>
```

**Render props**: `<DataTable rows={rows} renderRow={r => <Row r={r} />} />`.

**Custom hooks**: `const { open, toggle } = useDisclosure();` (headless logic, you own markup).

Modern libraries (Radix UI, shadcn/ui, TanStack Table) combine headless hooks with compound components for flexible, accessible APIs.

## Q: How do you test React components effectively?
id: react-034
level: advanced
tags: testing, rtl
- [ ] Test component internal state and private methods
- [x] Use React Testing Library to test behaviour as a user would (roles, labels), mock the network with MSW, and keep a few E2E tests with Playwright
- [ ] Only snapshot tests
- [ ] Test only in production

### Explanation
```tsx
test('shows error for invalid email', async () => {
  render(<SignupForm />);
  await userEvent.type(screen.getByLabelText(/email/i), 'wrong');
  await userEvent.click(screen.getByRole('button', { name: /sign up/i }));
  expect(await screen.findByText(/valid email/i)).toBeInTheDocument();
});
```

Testing pyramid: many unit tests (pure functions, hooks with `renderHook`), integration tests with RTL + **MSW** (Mock Service Worker), few E2E tests with **Playwright**. Avoid implementation details (class names, internal state), prefer accessible queries (`getByRole`) which also improve accessibility. Vitest is the common runner with Vite.

## Q: What accessibility (a11y) practices should a senior React developer enforce?
id: react-035
level: advanced
tags: accessibility, a11y
- [ ] Accessibility is only the designer's job
- [x] Semantic HTML first, labelled inputs, keyboard navigation and focus management, ARIA only when needed, colour contrast, and automated checks (eslint-plugin-jsx-a11y, axe)
- [ ] Use divs with onClick for all buttons
- [ ] Add aria-label to every element

### Explanation
- Use `<button>`, `<a href>`, `<nav>`, `<main>`, headings in order.
- Every input has a `<label htmlFor>`; errors linked with `aria-describedby`.
- **Keyboard**: everything reachable with Tab, visible focus ring, no keyboard traps.
- **Focus management**: move focus into modals, return it on close; on route change focus the page heading.
- ARIA: "no ARIA is better than bad ARIA". Use headless libraries (Radix) for complex widgets.
- Contrast 4.5:1 for text, respect `prefers-reduced-motion`.
- Tooling: `eslint-plugin-jsx-a11y`, axe DevTools, Playwright + `@axe-core/playwright`.

## Q: What is the difference between `React.memo`, `useMemo` and `PureComponent`?
id: react-036
level: advanced
tags: memoization
- [ ] They all memoize API responses
- [x] React.memo skips re-rendering a function component when props are shallowly equal; useMemo caches a computed value inside a component; PureComponent is the class-component equivalent of React.memo
- [ ] useMemo memoizes whole components
- [ ] PureComponent is a hook

### Explanation
```tsx
const UserCard = memo(function UserCard({ user }: { user: User }) {
  return <div>{user.name}</div>;
}); // skips render when `user` reference is the same

function Parent({ users }: { users: User[] }) {
  const sorted = useMemo(() => [...users].sort(byName), [users]); // cached value
  return sorted.map(u => <UserCard key={u.id} user={u} />);
}
```

`memo` accepts a custom comparison as the second argument. Shallow comparison means a new object/array/function prop each render defeats it, which is why `useMemo`/`useCallback` are often paired with `memo`.

## Q: How does React batch state updates in React 18+?
id: react-037
level: advanced
tags: batching, react18
- [ ] Only inside React event handlers
- [x] Automatic batching groups updates from any source (events, promises, timeouts) into a single render; `flushSync` opts out
- [ ] Batching was removed in React 18
- [ ] Each setState always causes its own render

### Explanation
Before React 18, updates inside `setTimeout` or `fetch().then` were **not** batched, causing multiple renders. With `createRoot`, React batches **all** updates in the same tick:

```tsx
fetch('/api').then(() => {
  setLoading(false);
  setData(result);   // one render, not two
});
```

To force synchronous DOM update (e.g. scroll to a newly added item):

```tsx
import { flushSync } from 'react-dom';
flushSync(() => setItems(next));
listRef.current?.lastElementChild?.scrollIntoView();
```

## Q: What are portals used for?
id: react-038
level: advanced
tags: portals, modals
- [ ] Linking to other websites
- [x] Rendering children into a DOM node outside the parent hierarchy (modals, tooltips) while keeping React context and event bubbling through the React tree
- [ ] Lazy loading routes
- [ ] Server-side rendering

### Explanation
```tsx
function Modal({ children }: { children: React.ReactNode }) {
  return createPortal(
    <div className="backdrop"><div role="dialog" aria-modal="true">{children}</div></div>,
    document.body
  );
}
```

Solves `overflow: hidden` and `z-index` stacking problems of parents. Events still bubble to **React** ancestors (not DOM ancestors), and context still works. Remember focus trapping and `Esc` handling for accessibility (or use the native `<dialog>` element).

## Q: How do you handle micro-frontends with React?
id: react-039
level: expert
tags: micro-frontends, architecture
- [ ] Copy the code into every app
- [x] Compose independently deployed apps at runtime (Module Federation, import maps) or build time, sharing React as a singleton and a design system, with contracts for routing and events
- [ ] Use iframes for every component
- [ ] Micro-frontends require Angular

### Explanation
Micro-frontends let teams deploy UI parts independently.

Approaches:
- **Module Federation** (webpack/Rspack, Vite plugin): host loads remote modules at runtime; share `react`/`react-dom` as **singletons** to avoid duplicate React instances (which breaks hooks).
- **Import maps / single-spa**.
- **Iframes**: strong isolation, poor UX integration.

Costs: version drift, duplicated dependencies, cross-app state, consistent styling. Use only when org scale justifies it; a modular monorepo is often enough.

```mermaid
flowchart TB
    Shell[Shell app: routing, auth, layout] --> A[Claims MFE - team A]
    Shell --> B[Policies MFE - team B]
    Shell --> C[Reports MFE - team C]
    DS[Shared design system + React singleton] -.-> A & B & C
```

## Q: What is the difference between `useEffect` cleanup timing on unmount vs dependency change?
id: react-040
level: advanced
tags: useEffect, cleanup
- [ ] Cleanup runs only on unmount
- [x] Cleanup runs before the effect re-runs (with the old values) and on unmount
- [ ] Cleanup runs before every render
- [ ] Cleanup never runs in production

### Explanation
```tsx
useEffect(() => {
  const conn = createConnection(roomId);
  conn.connect();
  return () => conn.disconnect();
}, [roomId]);
```

Sequence when `roomId` changes from `general` to `travel`:
1. Render with `travel`.
2. Cleanup from previous effect: disconnect `general`.
3. Run effect: connect `travel`.

On unmount, the last cleanup runs. Think of effects as **synchronizing** with an external system, not as lifecycle methods.

## Q: When do you NOT need an effect?
id: react-041
level: advanced
tags: useEffect, best-practices
- [ ] When fetching data from an API in a client app without a library
- [x] When deriving data from props/state, handling user events, or resetting state on prop change; compute during render or in event handlers instead
- [ ] When subscribing to browser events
- [ ] When synchronizing with a third-party widget

### Explanation
Common unnecessary effects:

```tsx
// Bad: derived state via effect (extra render, can get out of sync)
const [fullName, setFullName] = useState('');
useEffect(() => setFullName(first + ' ' + last), [first, last]);

// Good: compute during render
const fullName = `${first} ${last}`;
```

- **Event-specific logic** (POST on submit, show toast after click) goes in the event handler.
- **Reset state when a prop changes**: use a `key`.
- **Expensive derivation**: `useMemo`.

Effects are for synchronizing with **external systems**: network, DOM APIs, subscriptions, timers, non-React widgets.

## Q: How do you implement optimistic updates with TanStack Query?
id: react-042
level: expert
tags: optimistic-ui, tanstack-query
- [ ] Wait for the server and then update the UI
- [x] In `onMutate` cancel queries, snapshot the cache, write the expected result; on error roll back from the snapshot; on settle invalidate to resync
- [ ] Use setTimeout to fake success
- [ ] It is not supported

### Explanation
```tsx
useMutation({
  mutationFn: api.toggleTodo,
  onMutate: async (id: string) => {
    await qc.cancelQueries({ queryKey: ['todos'] });
    const previous = qc.getQueryData<Todo[]>(['todos']);
    qc.setQueryData<Todo[]>(['todos'], old =>
      old?.map(t => (t.id === id ? { ...t, done: !t.done } : t)));
    return { previous };
  },
  onError: (_err, _id, ctx) => qc.setQueryData(['todos'], ctx?.previous),
  onSettled: () => qc.invalidateQueries({ queryKey: ['todos'] }),
});
```

The UI feels instant; the server remains the source of truth. React 19's `useOptimistic` offers a similar pattern for Actions.

## Q: How do you share code between a React web app and a .NET backend contract safely?
id: react-043
level: advanced
tags: api-contracts, openapi, typescript
- [ ] Hand-write TypeScript interfaces and hope they match
- [x] Generate a typed TypeScript client from the API's OpenAPI document (NSwag, Kiota, openapi-typescript) in CI, so contract changes fail the build
- [ ] Use `any` for API responses
- [ ] Share C# DLLs with the browser

### Explanation
ASP.NET Core 9+ emits OpenAPI with `Microsoft.AspNetCore.OpenApi` (Swashbuckle on .NET 8). Generate clients:

```bash
npx openapi-typescript https://localhost:5001/openapi/v1.json -o src/api/schema.d.ts
```

```ts
import createClient from 'openapi-fetch';
import type { paths } from './schema';
const api = createClient<paths>({ baseUrl: '/api' });
const { data, error } = await api.GET('/orders/{id}', { params: { path: { id: 42 } } });
```

Benefits: renamed fields become compile errors, not runtime bugs. Pair with Zod runtime validation for untrusted data.

## Q: How do you make a React app resilient to slow or failing networks?
id: react-044
level: advanced
tags: resilience, ux
- [ ] Show a blank screen until everything loads
- [x] Skeleton/loading states per section, retries with backoff, error boundaries with retry buttons, timeouts via AbortController, cached data while revalidating, and offline indicators
- [ ] Reload the whole page on any error
- [ ] Hide errors from users

### Explanation
- **Granular loading**: Suspense boundaries / skeletons per widget, not one global spinner.
- **Retries**: TanStack Query retries 3 times with exponential backoff by default (don't retry 4xx).
- **Timeouts**: `AbortSignal.timeout(10_000)`.
- **Stale-while-revalidate**: show cached data immediately.
- **Error boundaries** with "Try again" that resets the query.
- **Offline**: `navigator.onLine`, PWA service worker caching, queue mutations.
- **Chunk load errors** after deploy: catch and prompt reload.

## Q: What are the trade-offs between CSS Modules, Tailwind and CSS-in-JS?
id: react-045
level: advanced
tags: styling, css
- [ ] They have identical performance and DX
- [x] CSS Modules scope plain CSS at build time; Tailwind uses utility classes with tiny output; runtime CSS-in-JS (styled-components) adds runtime cost and conflicts with Server Components
- [ ] Tailwind cannot be used with React
- [ ] CSS Modules require a runtime library

### Explanation
| Approach | Pros | Cons |
| --- | --- | --- |
| CSS Modules | Plain CSS, scoped, zero runtime | Separate files, dynamic styles need variables |
| Tailwind | Fast to build, consistent design tokens, purged small CSS | Long class lists, learning curve |
| Runtime CSS-in-JS | Co-located, dynamic props | Runtime cost, SSR complexity, not RSC friendly |
| Zero-runtime CSS-in-JS (vanilla-extract, Panda) | Typed, static output | Build setup |

Senior answer mentions design tokens (CSS variables), theming (dark mode), and consistency via a component library.
