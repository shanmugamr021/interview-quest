# Book · Practical coding tasks
track: react
order: 61
tags: book
source: Shan's React Book (Books section)

Build a todo list :: Compare them side by side:
  > `function Todos() {`
  > `const [items, setItems] = useState([]);`
  > `const [text, setText] = useState('');`
  > `function add(e) {`
  > `e.preventDefault();`
  > `if (!text.trim()) return;`
  > Simple: Points to say aloud: each item has a stable id; add, toggle and remove create new arrays (spread, map, filter); empty text is rejected; the form handles the Enter key for free.
  > 🎤 **Say it in the interview:** I keep the list and the input in state, update immutably and key each row by id.
  > ❓ **Likely follow-up:** How would you persist it? A useLocalStorage hook or an API.
Write a useFetch hook with loading, error and cancel :: Compare them side by side:
  > `function useFetch(url) {`
  > `const [state, setState] = useState({ data: null, error: null, loading: true });`
  > `useEffect(() => {`
  > `const c = new AbortController();`
  > `setState({ data: null, error: null, loading: true });`
  > `fetch(url, { signal: c.signal })`
  > Simple: Three things interviewers look for: fetch does not fail on 404 so check r.ok; abort when the URL changes or the component leaves; one state object keeps data, error and loading consistent.
  > 🎤 **Say it in the interview:** The hook fetches on URL change, tracks loading and error and aborts stale requests. In production I would use a query library for caching.
  > ❓ **Likely follow-up:** What is missing compared with TanStack Query? Caching, deduplication, retries and background refresh.
Write a useDebounce hook :: Compare them side by side:
  > `function useDebounce(value, ms = 300) {`
  > `const [out, setOut] = useState(value);`
  > `useEffect(() => {`
  > `const id = setTimeout(() => setOut(value), ms);`
  > `return () => clearTimeout(id);`
  > `}, [value, ms]);`
  > Simple: Every change starts a timer, and the cleanup cancels the previous one. Only a pause longer than ms lets a timer finish.
  > 🎤 **Say it in the interview:** It returns a value that updates only after the input has stopped changing for a set time.
  > ❓ **Likely follow-up:** Debounce or throttle? Debounce waits for a pause; throttle allows at most one run per interval.
Build a search box using the debounce hook :: Compare them side by side:
  > `function Search() {`
  > `const [q, setQ] = useState('');`
  > `const term = useDebounce(q.trim());`
  > `` const { data, loading, error } = useFetch(`/api/search?q=${encodeURIComponent(term)}`); ``
  > `return (<>`
  > `<input value={q} onChange={e => setQ(e.target.value)} aria-label="Search" />`
  > Simple: It combines the two hooks above. encodeURIComponent keeps characters such as & safe. Four states are shown: loading, error, empty and results.
  > 🎤 **Say it in the interview:** I debounce the term, fetch with cancellation and render every state.
  > ❓ **Likely follow-up:** How do you avoid searching an empty term? Let the hook accept null and skip the request.
Write a useLocalStorage hook :: Compare them side by side:
  > `function useLocalStorage(key, initial) {`
  > `const [value, setValue] = useState(() => {`
  > `try { return JSON.parse(localStorage.getItem(key)) ?? initial; }`
  > `catch { return initial; }`
  > `});`
  > `useEffect(() => { localStorage.setItem(key, JSON.stringify(value)); }, [key, value]);`
  > Simple: Passing a function to useState reads storage only on the first render. try protects against broken JSON or blocked storage.
  > 🎤 **Say it in the interview:** It initialises state from storage lazily and writes back in an effect.
  > ❓ **Likely follow-up:** What about server rendering? localStorage does not exist there, so read it after mount.
Build a countdown timer with start, pause and reset :: Compare them side by side:
  > `function Countdown({ from = 60 }) {`
  > `const [left, setLeft] = useState(from);`
  > `const [running, setRunning] = useState(false);`
  > `useEffect(() => {`
  > `if (!running || left === 0) return;`
  > `const id = setTimeout(() => setLeft(l => l - 1), 1000);`
  > Simple: The effect schedules one second at a time. Pausing runs the cleanup, which cancels the pending tick. It stops by itself at zero.
  > 🎤 **Say it in the interview:** I keep time left and a running flag, and schedule the next tick in an effect with cleanup.
  > ❓ **Likely follow-up:** Is it exact? Timers drift; for accuracy compare with a stored end time.
Build pagination :: Compare them side by side:
  > `function Paged({ items, size = 10 }) {`
  > `const [page, setPage] = useState(1);`
  > `const pages = Math.max(1, Math.ceil(items.length / size));`
  > `const view = items.slice((page - 1) * size, page * size);`
  > `return (<>`
  > `<ul>{view.map(i => <li key={i.id}>{i.name}</li>)}</ul>`
  > Simple: Page 2 with size 10 takes items 10 to 19. Only the page number is state; the count and visible items are derived.
  > 🎤 **Say it in the interview:** I store the current page, derive the slice and disable buttons at the ends.
  > ❓ **Likely follow-up:** Server side version? Send page and size to the API and show the total it returns.
Build an accordion :: Compare them side by side:
  > `function Accordion({ sections }) {`
  > `const [open, setOpen] = useState(null);`
  > `return sections.map(s => (`
  > `<div key={s.id}>`
  > `<button aria-expanded={open === s.id} onClick={() => setOpen(open === s.id ? null : s.id)}>{s.title}</button>`
  > `{open === s.id && <p>{s.body}</p>}`
  > Simple: One piece of state, the open id, guarantees only one section is open. For many open at once, store a Set of ids.
  > 🎤 **Say it in the interview:** I keep the open section id in the parent and toggle it on click, with aria-expanded for accessibility.
  > ❓ **Likely follow-up:** How to keep the content state when closed? Hide it with Activity or CSS instead of removing it.
Build a form with validation :: Compare them side by side:
  > `function Signup({ onSave }) {`
  > `const [form, setForm] = useState({ email: '', password: '' });`
  > `const [tried, setTried] = useState(false);`
  > `const errors = {`
  > `email: /\S+@\S+\.\S+/.test(form.email) ? '' : 'Enter a valid email',`
  > `password: form.password.length >= 8 ? '' : 'Use at least 8 characters'`
  > Simple: Errors are derived, not stored. Messages appear after the first submit attempt, so the user is not scolded while still typing.
  > 🎤 **Say it in the interview:** I keep the values in state, derive errors each render and show them after submit.
  > ❓ **Likely follow-up:** Is client validation enough? No, the server validates again.
Build a protected route :: Compare them side by side:
  > `function Protected() {`
  > `const { user, loading } = useAuth();`
  > `const location = useLocation();`
  > `if (loading) return <p>Checking sign in...</p>;`
  > `return user ? <Outlet /> : <Navigate to="/login" replace state={{ from: location }} />;`
  > `}`
  > Simple: The loading branch matters: without it a signed in user is sent to login for a moment after refresh. state.from lets the login page return the user.
  > 🎤 **Say it in the interview:** A layout route checks authentication, shows a loading state, then renders the child or redirects.
  > ❓ **Likely follow-up:** Does this secure the data? No, the API must check.
Build a cart with useReducer :: Compare them side by side:
  > `function cart(state, a) {`
  > `switch (a.type) {`
  > `case 'add': {`
  > `const found = state.find(i => i.id === a.item.id);`
  > `return found`
  > `? state.map(i => i.id === a.item.id ? { ...i, qty: i.qty + 1 } : i)`
  > Simple: The reducer is pure, so it can be tested by calling it with a state and an action. Adding an existing item increases quantity instead of duplicating it.
  > 🎤 **Say it in the interview:** I model changes as actions in a reducer, update immutably and derive the total.
  > ❓ **Likely follow-up:** How to share it across pages? Put state and dispatch in context, or use Redux Toolkit.
Logic round: group, count and sort data :: Compare them side by side:
  > `const counts = words.reduce((m, w) => (m[w] = (m[w] ?? 0) + 1, m), {});`
  > `const top = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 3);`
  > `const unique = [...new Set(words)];`
  > `const flat = (a) => a.reduce((r, x) => r.concat(Array.isArray(x) ? flat(x) : x), []);`
  > Simple: Dry run for ['a','b','a']: counts becomes {a:1}, then {a:1,b:1}, then {a:2,b:1}; sorted entries give a first. flat calls itself for nested arrays.
  > 🎤 **Say it in the interview:** I use reduce for grouping, entries and sort for ranking and Set for uniqueness.
  > ❓ **Likely follow-up:** Complexity? Counting is O(n); sorting the k distinct words is O(k log k). CHAPTER 24
