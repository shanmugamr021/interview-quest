# Book · Practical coding tasks
track: angular
order: 58
tags: book
source: Shan's Angular Book (Books section)

Build a counter with a signal and a computed value :: Compare them side by side:
  > `` @Component({ selector: 'app-counter', template: ` ``
  > `<button (click)="count.update(c => c + 1)">{{ count() }}</button>`
  > `` <p>Double: {{ double() }}</p>` }) ``
  > `export class Counter {`
  > `count = signal(0);`
  > `double = computed(() => this.count() * 2);`
  > Simple: What is being tested: signal basics and event binding. count is state; double is derived, so it is computed and never set by hand. In the template both are called with (). Extend it with decrement, reset and a minimum of zero.
  > 🎤 **Say it in the interview:** I keep the count in a signal, derive double with computed and update on click, so only the affected text re-renders.
  > ❓ **Likely follow-up:** How would you persist the count? Read from storage at start and write in an effect.
Build a search box that calls an API :: Compare them side by side:
  > `query = new FormControl('', { nonNullable: true });`
  > `results = toSignal(this.query.valueChanges.pipe(`
  > `debounceTime(300), distinctUntilChanged(),`
  > `switchMap(q => this.api.search(q).pipe(catchError(() => of([]))))`
  > `), { initialValue: [] });`
  > Simple: Line by line: valueChanges emits each keystroke; debounceTime waits for a pause; distinctUntilChanged skips repeats; switchMap cancels the older call; the inner catchError keeps typing alive after a failure; toSignal gives the template a value and unsubscribes automatically.
  > 🎤 **Say it in the interview:** I debounce the input, avoid duplicate queries, cancel stale requests with switchMap, handle errors inside and expose the results as a signal.
  > ❓ **Likely follow-up:** What about an empty query? Filter it out or return an empty list without calling the API.
Parent and child communication with input and output :: Compare them side by side:
  > `export class Row {`
  > `item = input.required<Item>();`
  > `remove = output<number>();`
  > `}`
  > `// parent`
  > `@for (i of items(); track i.id) { <app-row [item]="i" (remove)="delete($event)" /> }`
  > Simple: What is being tested: one way data flow. The row never deletes anything itself. It emits the id, and the parent, which owns the list, removes it. @empty covers the no data case.
  > 🎤 **Say it in the interview:** The parent passes each item down through a required input, the child emits an event with the id and the parent updates the list.
  > ❓ **Likely follow-up:** Why not pass the list to the child? The child would then own logic that belongs to the parent and be harder to reuse.
Write a highlight directive :: Compare them side by side:
  > `@Directive({ selector: '[appHighlight]', host: {`
  > `'(mouseenter)': 'on.set(true)', '(mouseleave)': 'on.set(false)',`
  > `'[style.background]': 'on() ? colour() : null' } })`
  > `export class Highlight { colour = input('yellow', { alias: 'appHighlight' }); on = signal(false); }`
  > Simple: Reading it: the selector in square brackets means it is used as an attribute. The host object listens to mouse events on that element and binds its background. The alias allows <p appHighlight="pink">.
  > 🎤 **Say it in the interview:** An attribute directive uses host listeners and bindings to change the element's style, with an input to configure the colour.
  > ❓ **Likely follow-up:** Why host bindings instead of nativeElement.style? They are declarative and safe with server rendering.
Write a custom pipe to shorten text :: Compare them side by side:
  > `@Pipe({ name: 'shorten' })`
  > `export class Shorten implements PipeTransform {`
  > `transform(v: string, max = 20) { return v.length > max ? v.slice(0, max) + '...' : v; }`
  > `}`
  > Simple: What is being tested: the PipeTransform contract: first argument is the value, the rest are parameters, as in {{ title | shorten:10 }}. It is pure by default, so it runs only when the value changes. Handle null if data arrives later.
  > 🎤 **Say it in the interview:** I implement transform, return a shortened string beyond the maximum length and keep the pipe pure.
  > ❓ **Likely follow-up:** How do you test it? Create the class and call transform; no TestBed needed.
Write an interceptor that adds a token and handles errors :: Compare them side by side:
  > `export const authInterceptor: HttpInterceptorFn = (req, next) => {`
  > `const token = inject(Auth).token();`
  > `const router = inject(Router);`
  > `` const authed = token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req; ``
  > `return next(authed).pipe(catchError(err => {`
  > `if (err.status === 401) router.navigate(['/login']);`
  > Simple: Flow: get the token; clone the request with the header (requests cannot be edited); pass it on with next; watch the response; on 401 go to login; rethrow so the caller can still react. inject calls are made before the asynchronous part, while the injection context exists.
  > 🎤 **Say it in the interview:** The functional interceptor adds the bearer header, forwards the request and handles 401 centrally while propagating the error.
  > ❓ **Likely follow-up:** How is it registered? provideHttpClient(withInterceptors([authInterceptor])).
Write a route guard :: Compare them side by side:
  > `export const adminGuard: CanActivateFn = () =>`
  > `inject(Auth).isAdmin() ? true : inject(Router).createUrlTree(['/forbidden']);`
  > Simple: Reading it: return true to allow, or a UrlTree to redirect. Returning a UrlTree is better than calling navigate and returning false, because the router handles it as one navigation.
  > 🎤 **Say it in the interview:** A functional guard checks the user's role and returns true or a redirect UrlTree.
  > ❓ **Likely follow-up:** Can it be asynchronous? Yes, return an observable or promise.
Build a small signal store for a cart :: Compare them side by side:
  > `@Service()`
  > `export class Cart {`
  > `private _items = signal<Item[]>([]);`
  > `readonly items = this._items.asReadonly();`
  > `readonly total = computed(() => this._items().reduce((s, i) => s + i.price * i.qty, 0));`
  > `add(i: Item) { this._items.update(list => [...list, i]); }`
  > Simple: Design points to say aloud: the writable signal is private; the outside sees a read only version; totals are computed, never stored; every change goes through a method and creates a new array.
  > 🎤 **Say it in the interview:** I encapsulate state in a service with a private signal, expose read only state and computed totals, and provide methods for immutable updates.
  > ❓ **Likely follow-up:** How would you handle adding the same item twice? Find it and increase its quantity in a new array.
Show loading, error and data states :: Compare them side by side:
  > `users = httpResource<User[]>(() => '/api/users');`
  > `// template`
  > `@if (users.isLoading()) { <p>Loading...</p> }`
  > `@else if (users.error()) { <button (click)="users.reload()">Retry</button> }`
  > `@else { @for (u of users.value(); track u.id) { <li>{{ u.name }}</li> } }`
  > Simple: What is being tested: whether you think beyond the happy path. A screen has at least four states: loading, error with retry, empty and data. Add an @empty block to cover the third.
  > 🎤 **Say it in the interview:** I use httpResource and render each state explicitly, with a retry action for errors and a message when there is no data.
  > ❓ **Likely follow-up:** How do you avoid a flashing spinner? Show it after a short delay or keep the old data while reloading.
Paginate a list on the client :: Compare them side by side:
  > `items = signal<string[]>([]); page = signal(1); readonly size = 10;`
  > `pages = computed(() => Math.ceil(this.items().length / this.size));`
  > `view = computed(() => this.items().slice((this.page() - 1) * this.size, this.page() * this.size));`
  > Simple: The arithmetic: page 1 shows items 0 to 9, page 2 shows 10 to 19, so the start is (page - 1) * size. ceil makes 21 items give 3 pages. Reset the page to 1 when the filter changes, and disable Previous and Next at the ends.
  > 🎤 **Say it in the interview:** I keep items and page as signals, compute the page count and the visible slice, and guard the boundaries.
  > ❓ **Likely follow-up:** When must pagination move to the server? When the data is large or changes often.
Logic round: group orders by customer :: Compare them side by side:
  > `const byCustomer = orders.reduce<Record<string, number>>((acc, o) => {`
  > `acc[o.customer] = (acc[o.customer] ?? 0) + o.amount;`
  > `return acc;`
  > `}, {});`
  > Simple: How reduce works: it walks the array carrying an accumulator. Start with {}. For each order, add its amount to that customer's total, using ?? 0 the first time. Dry run with [{customer:'A',amount:5},{customer:'B',amount:3},{customer:'A',amount:2}]: the object becomes {A:5}, then {A:5,B:3}, then {A:7,B:3}.
  > 🎤 **Say it in the interview:** I reduce the array into an object keyed by customer, adding amounts. It is one pass, so O(n).
  > ❓ **Likely follow-up:** How do you sort by total? Use Object.entries and sort on the value.
Logic round: remove duplicates and find the second largest :: Compare them side by side:
  > `const unique = [...new Set(nums)];`
  > `const second = unique.sort((a, b) => b - a)[1];`
  > Simple: Dry run with [5, 1, 5, 3]: the Set gives [5, 1, 3]; sorted descending [5, 3, 1]; index 1 is 3. (a, b) => b - a matters, because the default sort compares as text and would put 10 before 9. With fewer than two unique values the result is undefined, so say how you would handle it.
  > 🎤 **Say it in the interview:** I remove duplicates with a Set and sort numerically in descending order, then take the second element. For large data a single pass tracking two maximums is O(n).
  > ❓ **Likely follow-up:** Write the single pass idea. Keep first and second; when a number exceeds first, move first to second; else if it is between them, update second. CHAPTER 20
