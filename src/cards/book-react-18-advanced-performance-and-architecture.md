# Book · Advanced: performance and architecture
track: react
order: 57
tags: book
source: Shan's React Book (Books section)

When does React.memo fail to help? :: When props are new objects, arrays or functions every render, or when the context it reads changes.
  > Simple: <Row style={{ margin: 0 }} /> creates a new style object each time, so the comparison always fails.
  > 🎤 **Say it in the interview:** memo does not help when props change identity each render or context changes.
  > ❓ **Likely follow-up:** Fix? Move constants outside or memoise them.
When should you not memoise? :: When rendering is cheap or props always differ; memoisation has its own cost.
  > Simple: Comparing props also costs time.
  > 🎤 **Say it in the interview:** When the component is cheap or its props nearly always change, since memoisation adds overhead and complexity.
  > ❓ **Likely follow-up:** How to decide? Profile.
How do you stop context from re-rendering everything? :: Split contexts, memoise the provider value, keep state close, or use a store with selectors.
  > Simple: value={{ user, logout }} is a new object on each render; wrap it in useMemo or let the compiler do it.
  > 🎤 **Say it in the interview:** I split contexts, memoise values, separate state from dispatch and use selector based stores when needed.
  > ❓ **Likely follow-up:** Why separate dispatch? Its identity is stable, so components that only dispatch do not re-render.
How do you structure a large React app? :: By feature, with shared UI separate, data access in hooks, and rules about imports.
  > `src`
  > `app           routes  features  features`
  > _**providers**: orders · admin_
  > `shared  hooks`
  > `ui`
  > Simple: Code that changes together stays together.
  > 🎤 **Say it in the interview:** I group by feature, keep shared components separate, isolate data access in hooks or services and enforce import boundaries.
  > ❓ **Likely follow-up:** Barrel files? Convenient, but they can hurt build performance and create cycles.
Which component patterns do you know? :: Composition, compound components, render props, higher order components, custom hooks, controlled and uncontrolled APIs.
  > Simple: Name a pattern and the problem it solves: compound components give flexible layout; custom hooks share logic.
  > 🎤 **Say it in the interview:** Composition, compound components, custom hooks, render props and higher order components, preferring hooks and composition today.
  > ❓ **Likely follow-up:** Render prop meaning? A function prop that returns what to render.
Show a compound component :: Compare them side by side:
  > `const Tabs = createContext(null);`
  > `function TabGroup({ children }) {`
  > `const [active, setActive] = useState(0);`
  > `return <Tabs value={{ active, setActive }}>{children}</Tabs>;`
  > `}`
  > `function Tab({ index, children }) {`
  > Simple: Like HTML's select and option: the pieces share state silently through context, and the user arranges them freely.
  > 🎤 **Say it in the interview:** Compound components are related components sharing implicit state through context, giving a flexible API.
  > ❓ **Likely follow-up:** Risk? A child used outside the group; check the context and throw a clear error.
Server state and client state: difference :: Server state is owned by the backend and can be stale; it needs caching and refetching (TanStack Query, RTK Query). Client state belongs to the UI.
  > Simple: Your copy of the order list may be out of date the moment someone else adds an order.
  > 🎤 **Say it in the interview:** Server state is remote, shared and can become stale; client state is local UI information.
  > ❓ **Likely follow-up:** Why not Redux for everything? You would rebuild caching and refreshing yourself.
How does TanStack Query work? :: Compare them side by side:
  > `const { data, isPending, error } = useQuery({ queryKey: ['user', id], queryFn: () => getUser(id) });`
  > `const save = useMutation({ mutationFn: saveUser,`
  > `onSuccess: () => client.invalidateQueries({ queryKey: ['user', id] }) });`
  > Simple: The query key is the cache label. Same key means same data. After a save, invalidating the key refetches it.
  > 🎤 **Say it in the interview:** Queries fetch and cache data by key with loading and error states, and mutations change data and invalidate related keys.
  > ❓ **Likely follow-up:** staleTime? How long data is considered fresh.
What are Web Vitals? :: LCP (main content appears), INP (response to input) and CLS (layout stability).
  > Simple: Typical "good" thresholds are LCP within 2.5 seconds, INP within 200 ms and CLS under 0.1.
  > 🎤 **Say it in the interview:** They are user experience metrics for loading, interactivity and visual stability: LCP, INP and CLS.
  > ❓ **Likely follow-up:** How to measure? Lighthouse in the lab and real user monitoring in the field.
How do you handle a list of 50,000 items? :: Server pagination, or virtualisation with TanStack Virtual or react-window.
  > Simple: Only about 30 rows fit on screen, so only those need to exist.
  > 🎤 **Say it in the interview:** Paginate or filter on the server, or virtualise so only visible rows are rendered.
  > ❓ **Likely follow-up:** Infinite scroll drawback? Memory growth and difficulty returning to a position.
How do you manage errors across an app? :: Error boundaries per route or widget, handling in event handlers and queries, and logging to monitoring.
  > Simple: Different failures need different nets: rendering, events and requests.
  > 🎤 **Say it in the interview:** Error boundaries for rendering, handling in events and queries, a user friendly message and central logging.
  > ❓ **Likely follow-up:** What to log? Context and correlation id, never secrets. CHAPTER 20 Advanced: server rendering, security and testing Full stack topics. The topic from zero Full stack questions ask where code runs and what can be trusted. Remember: anything in the browser is public, and anything the browser sends may be forged.
