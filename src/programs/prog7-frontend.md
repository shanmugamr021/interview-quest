# React and Angular coding tasks
order: 16

## P: React: debounced search box that fetches results
level: medium
tags: react, hooks, useEffect, abortcontroller
Type in a box, call the API 300 ms after typing stops, and ignore out-of-date responses.
### Solution
```tsx
function useDebounced<T>(value: T, delay = 300) {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(t)
  }, [value, delay])
  return debounced
}

function Search() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<string[]>([])
  const q = useDebounced(query)

  useEffect(() => {
    if (!q) { setResults([]); return }
    const ctrl = new AbortController()
    fetch(`/api/search?q=${encodeURIComponent(q)}`, { signal: ctrl.signal })
      .then(r => r.json())
      .then(setResults)
      .catch(e => { if (e.name !== 'AbortError') console.error(e) })
    return () => ctrl.abort()          // cancels the stale request
  }, [q])

  return (
    <>
      <input value={query} onChange={e => setQuery(e.target.value)} aria-label="Search" />
      <ul>{results.map(r => <li key={r}>{r}</li>)}</ul>
    </>
  )
}
```
The effect cleanup aborts the previous request, which prevents race conditions where an old response overwrites a newer one. In real apps TanStack Query handles caching and cancellation.

## P: React: custom useFetch hook
level: medium
tags: react, hooks, custom-hook
Return `{ data, error, loading }` for a URL.
### Solution
```tsx
function useFetch<T>(url: string) {
  const [state, setState] = useState<{ data?: T; error?: Error; loading: boolean }>({ loading: true })
  useEffect(() => {
    const ctrl = new AbortController()
    setState({ loading: true })
    fetch(url, { signal: ctrl.signal })
      .then(r => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json() as Promise<T> })
      .then(data => setState({ data, loading: false }))
      .catch(error => { if (error.name !== 'AbortError') setState({ error, loading: false }) })
    return () => ctrl.abort()
  }, [url])
  return state
}
```
One state object avoids impossible combinations. Abort on unmount or URL change.

## P: React: todo list with add, toggle and delete
level: easy
tags: react, state, immutability
Build a small todo list.
### Solution
```tsx
type Todo = { id: string; text: string; done: boolean }

function Todos() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [text, setText] = useState('')

  const add = (e: React.FormEvent) => {
    e.preventDefault()
    if (!text.trim()) return
    setTodos(t => [...t, { id: crypto.randomUUID(), text: text.trim(), done: false }])
    setText('')
  }
  const toggle = (id: string) => setTodos(t => t.map(x => (x.id === id ? { ...x, done: !x.done } : x)))
  const remove = (id: string) => setTodos(t => t.filter(x => x.id !== id))

  return (
    <form onSubmit={add}>
      <input value={text} onChange={e => setText(e.target.value)} />
      <button>Add</button>
      <ul>
        {todos.map(t => (
          <li key={t.id}>
            <label><input type="checkbox" checked={t.done} onChange={() => toggle(t.id)} /> {t.text}</label>
            <button type="button" onClick={() => remove(t.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </form>
  )
}
```
Points interviewers look for: immutable updates, functional setState, stable keys (not the index) and a real form submit.

## P: React: useReducer for a shopping cart
level: medium
tags: react, useReducer, state
Add items, change quantity and compute the total.
### Solution
```tsx
type Item = { id: number; name: string; price: number; qty: number }
type Action =
  | { type: 'add'; item: Omit<Item, 'qty'> }
  | { type: 'setQty'; id: number; qty: number }
  | { type: 'remove'; id: number }

function cart(state: Item[], action: Action): Item[] {
  switch (action.type) {
    case 'add': {
      const found = state.find(i => i.id === action.item.id)
      return found
        ? state.map(i => (i.id === action.item.id ? { ...i, qty: i.qty + 1 } : i))
        : [...state, { ...action.item, qty: 1 }]
    }
    case 'setQty': return state.map(i => (i.id === action.id ? { ...i, qty: action.qty } : i))
    case 'remove': return state.filter(i => i.id !== action.id)
  }
}

const [items, dispatch] = useReducer(cart, [])
const total = useMemo(() => items.reduce((s, i) => s + i.price * i.qty, 0), [items])
```
A reducer keeps related updates in one pure, testable function. Derive the total, don't store it in state.

## P: React: infinite scroll with IntersectionObserver
level: hard
tags: react, useRef, performance
Load the next page when the user reaches the bottom of the list.
### Solution
```tsx
function Feed() {
  const [items, setItems] = useState<Post[]>([])
  const [page, setPage] = useState(1)
  const sentinel = useRef<HTMLDivElement>(null)

  useEffect(() => { loadPage(page).then(p => setItems(prev => [...prev, ...p])) }, [page])

  useEffect(() => {
    const el = sentinel.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setPage(p => p + 1)
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <>
      {items.map(p => <PostCard key={p.id} post={p} />)}
      <div ref={sentinel} />
    </>
  )
}
```
Disconnect the observer in cleanup. For thousands of rows, add virtualisation (react-window or TanStack Virtual).

## P: React: error boundary
level: medium
tags: react, error-handling
Show a fallback instead of a blank page when a child component throws.
### Solution
```tsx
class ErrorBoundary extends React.Component<{ fallback: React.ReactNode; children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch(error: Error, info: React.ErrorInfo) { logToServer(error, info.componentStack) }
  render() { return this.state.failed ? this.props.fallback : this.props.children }
}
```
Error boundaries must be class components (or use the react-error-boundary package). They do not catch errors in event handlers or async code.

## P: Angular: typeahead search with RxJS
level: medium
tags: angular, rxjs, switchMap
Search as the user types, wait 300 ms, skip duplicates and cancel stale requests.
### Solution
```ts
@Component({
  selector: 'app-search',
  standalone: true,
  imports: [ReactiveFormsModule, AsyncPipe],
  template: `
    <input [formControl]="query" aria-label="Search" />
    @for (r of results$ | async; track r.id) { <li>{{ r.name }}</li> }
  `,
})
export class SearchComponent {
  private http = inject(HttpClient)
  query = new FormControl('', { nonNullable: true })

  results$ = this.query.valueChanges.pipe(
    debounceTime(300),
    map(q => q.trim()),
    distinctUntilChanged(),
    switchMap(q => (q ? this.http.get<Item[]>('/api/search', { params: { q } }) : of([]))),
    catchError(() => of([])),
  )
}
```
`switchMap` unsubscribes from the previous request when a new term arrives. The async pipe subscribes and unsubscribes for you.

## P: Angular: HTTP interceptor that adds a token and handles 401
level: medium
tags: angular, interceptor, http
Attach a bearer token to API calls and send the user to login on 401.
### Solution
```ts
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService)
  const router = inject(Router)
  const token = auth.token()
  const authReq = token && req.url.startsWith('/api')
    ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
    : req
  return next(authReq).pipe(
    catchError((err: HttpErrorResponse) => {
      if (err.status === 401) router.navigate(['/login'])
      return throwError(() => err)
    }),
  )
}

// app.config.ts
provideHttpClient(withInterceptors([authInterceptor]))
```
Requests are immutable, so `clone` them. Only add tokens for your own API origin.

## P: Angular: signals-based counter store
level: easy
tags: angular, signals, state
Hold a list of items with a computed total using signals.
### Solution
```ts
@Injectable({ providedIn: 'root' })
export class CartStore {
  private readonly items = signal<{ name: string; price: number }[]>([])
  readonly list = this.items.asReadonly()
  readonly total = computed(() => this.items().reduce((s, i) => s + i.price, 0))

  add(item: { name: string; price: number }) {
    this.items.update(list => [...list, item])
  }
}
```
`computed` recalculates only when its signals change. Expose read-only signals and mutate through methods.

## P: Angular: route guard for roles
level: medium
tags: angular, routing, guards
Allow /admin only for users with the Admin role.
### Solution
```ts
export const adminGuard: CanActivateFn = () => {
  const auth = inject(AuthService)
  const router = inject(Router)
  return auth.hasRole('Admin') ? true : router.createUrlTree(['/forbidden'])
}

export const routes: Routes = [
  { path: 'admin', canActivate: [adminGuard], loadComponent: () => import('./admin.component').then(m => m.AdminComponent) },
]
```
Returning a UrlTree redirects cleanly. Guards are only UX: the API must still check permissions.

## P: Angular: reactive form with a custom validator
level: medium
tags: angular, forms, validation
Registration form where password and confirm must match.
### Solution
```ts
const passwordsMatch: ValidatorFn = group => {
  const p = group.get('password')?.value
  const c = group.get('confirm')?.value
  return p === c ? null : { mismatch: true }
}

form = inject(FormBuilder).nonNullable.group(
  {
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
    confirm: ['', Validators.required],
  },
  { validators: passwordsMatch },
)
```
Cross-field validators go on the group, not a single control. Show the error with `form.hasError('mismatch')`.
