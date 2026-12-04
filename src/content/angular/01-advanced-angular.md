# Advanced Angular

## Q: How does Angular's default change detection work with Zone.js?
id: angular-001
level: advanced
tags: change-detection, zonejs
- [ ] Angular polls the DOM every 100 ms
- [x] Zone.js patches async APIs (events, timers, XHR); after each async task Angular runs change detection from the root down the component tree
- [ ] Each component checks itself only when its inputs change
- [ ] Change detection runs only on route change

### Explanation
**Zone.js** monkey-patches browser async APIs. When any patched task completes, `NgZone` notifies Angular, which calls `ApplicationRef.tick()` and checks **every component** top-down (Default strategy), comparing template bindings with previous values.

Costs: large trees are checked even if nothing changed. Mitigations: `OnPush`, signals, running non-UI work `runOutsideAngular`, and **zoneless** change detection (`provideZonelessChangeDetection()`, stable in Angular 20).

```mermaid
flowchart TD
    EV[Click / timer / HTTP response] --> Z[Zone.js intercepts]
    Z --> T[ApplicationRef.tick]
    T --> R[Root component checked]
    R --> A[Child A checked]
    R --> B[Child B OnPush: inputs changed?]
    B -- no --> S[skip subtree]
```

## Q: When does a component with `ChangeDetectionStrategy.OnPush` get checked?
id: angular-002
level: advanced
tags: change-detection, onpush
- [ ] On every change detection cycle
- [x] When an @Input reference changes, an event originates in it or its children, an async pipe emits, a signal it reads changes, or it is marked dirty manually
- [ ] Only when the route changes
- [ ] Never automatically

### Explanation
OnPush skips the component subtree unless:
1. An **`@Input()` reference** changes (mutating an object in place does NOT count).
2. A DOM **event** fires inside the component.
3. The **`async` pipe** receives a new value (it calls `markForCheck`).
4. A **signal** read in the template changes.
5. You call `ChangeDetectorRef.markForCheck()`.

```ts
// Bug with OnPush: same array reference, view does not update
this.items.push(newItem);

// Fix: immutable update
this.items = [...this.items, newItem];
```

OnPush + immutable data + async pipe/signals is the standard high-performance setup.

## Q: What are Angular Signals and how do `signal`, `computed` and `effect` differ?
id: angular-003
level: advanced
tags: signals, reactivity
- [ ] They are RxJS Subjects renamed
- [x] `signal` holds writable state, `computed` derives memoized read-only values, `effect` runs side effects when signals it reads change; Angular tracks dependencies automatically
- [ ] Signals replace HTTP calls
- [ ] Signals only work with NgRx

### Explanation
```ts
@Component({
  selector: 'app-cart',
  template: `<p>{{ count() }} items, total {{ total() | currency:'INR' }}</p>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CartComponent {
  items = signal<CartItem[]>([]);
  count = computed(() => this.items().length);
  total = computed(() => this.items().reduce((s, i) => s + i.price * i.qty, 0));

  constructor() {
    effect(() => localStorage.setItem('cart', JSON.stringify(this.items())));
  }

  add(item: CartItem) { this.items.update(list => [...list, item]); }
}
```

- Fine-grained: Angular knows exactly which views read which signals, enabling **zoneless** apps.
- `computed` is lazy and cached.
- Avoid writing signals inside `effect` (use `computed` or `linkedSignal`).

## Q: When should you use RxJS Observables vs Signals in modern Angular?
id: angular-004
level: expert
tags: signals, rxjs, interop
- [ ] Always signals, RxJS is deprecated
- [x] Signals for synchronous state shown in templates; RxJS for async event streams (debounce, cancellation, websockets, combining requests); bridge with `toSignal` / `toObservable`
- [ ] Always RxJS, signals are experimental
- [ ] They cannot be used together

### Explanation
| Need | Tool |
| --- | --- |
| Component/UI state, derived values | Signals |
| Time-based streams, debounce, retry, race | RxJS |
| HTTP | HttpClient (Observable) or `httpResource` |

```ts
query = signal('');
results = toSignal(
  toObservable(this.query).pipe(
    debounceTime(300),
    distinctUntilChanged(),
    switchMap(q => this.api.search(q))
  ),
  { initialValue: [] }
);
```

`toSignal` subscribes and unsubscribes automatically with the injection context.

## Q: What is the difference between `switchMap`, `mergeMap`, `concatMap` and `exhaustMap`?
id: angular-005
level: advanced
tags: rxjs, operators
- [ ] They are aliases
- [x] switchMap cancels the previous inner observable; mergeMap runs all concurrently; concatMap queues them in order; exhaustMap ignores new values while one is active
- [ ] Only mergeMap works with HTTP
- [ ] They differ only in error handling

### Explanation
| Operator | Behaviour | Use case |
| --- | --- | --- |
| `switchMap` | cancel previous | typeahead search, route param changes |
| `mergeMap` | parallel | independent uploads, fire many requests |
| `concatMap` | sequential queue | ordered saves, must not overlap |
| `exhaustMap` | ignore while busy | login/submit button double-click |

```ts
this.saveClicks$.pipe(
  exhaustMap(() => this.http.post('/api/claims', this.form.value))
).subscribe();
```

Choosing `mergeMap` for search causes out-of-order results; choosing `switchMap` for saves can cancel writes.

## Q: How do you prevent memory leaks from subscriptions in Angular components?
id: angular-006
level: advanced
tags: rxjs, memory-leaks
- [ ] Subscriptions are always cleaned up automatically
- [x] Prefer the async pipe or toSignal; otherwise use `takeUntilDestroyed()` (DestroyRef) or unsubscribe in ngOnDestroy
- [ ] Call `subscribe` twice
- [ ] Use `setTimeout` to unsubscribe

### Explanation
HTTP observables complete on their own, but long-lived streams (`interval`, store selects, `valueChanges`, router events, websockets) keep the component alive after destroy.

```ts
export class DashboardComponent {
  private destroyRef = inject(DestroyRef);

  constructor(private store: Store) {
    this.store.select(selectUser)
      .pipe(takeUntilDestroyed())          // in constructor / injection context
      .subscribe(u => this.user = u);
  }
}
```

Best: avoid manual subscribe: `user$ | async` in templates or `toSignal(...)`.

## Q: How does Angular's hierarchical dependency injection resolve a service?
id: angular-007
level: advanced
tags: di, injectors
- [ ] It always creates a new instance per component
- [x] It walks up the element injector tree (component providers) and then the environment injectors (route, root, platform) until a provider is found
- [ ] It only looks at the root module
- [ ] It uses a global static dictionary

### Explanation
Resolution order:
1. **Element injectors**: the component's own `providers`/`viewProviders`, then parent components.
2. **Environment injectors**: lazy route injector (`providers` on a route), then root (`providedIn: 'root'`), then platform.
3. `NullInjector` throws `NullInjectorError`.

Implications:
- `providedIn: 'root'` is a tree-shakable singleton.
- Providing a service in a component's `providers` gives **each component instance its own copy** (useful for per-widget state).
- Modifiers: `@Self()`, `@SkipSelf()`, `@Optional()`, `@Host()` (or `inject(X, { optional: true })`).

```mermaid
flowchart BT
    C[Child component injector] --> P[Parent component injector]
    P --> R[Route environment injector]
    R --> ROOT[Root injector: providedIn root]
    ROOT --> PL[Platform injector]
```

## Q: What are standalone components and why did Angular move to them?
id: angular-008
level: advanced
tags: standalone, modules
- [ ] They cannot use other components
- [x] Components that declare their own imports without NgModules, simplifying the mental model, enabling easier lazy loading and better tree-shaking; default since Angular 19
- [ ] They only work for server rendering
- [ ] They are deprecated

### Explanation
```ts
@Component({
  selector: 'app-claim-list',
  imports: [DatePipe, RouterLink, ClaimCardComponent],
  template: `...`,
})
export class ClaimListComponent {}

bootstrapApplication(AppComponent, {
  providers: [provideRouter(routes), provideHttpClient(withInterceptors([authInterceptor]))],
});
```

Lazy loading a single component:
```ts
{ path: 'claims', loadComponent: () => import('./claims/claim-list.component').then(m => m.ClaimListComponent) }
```

Migration: `ng generate @angular/core:standalone`. NgModules still work for legacy code.

## Q: What does the new built-in control flow (`@if`, `@for`, `@switch`) improve over `*ngIf`/`*ngFor`?
id: angular-009
level: advanced
tags: templates, control-flow
- [ ] Nothing, it is only syntax sugar
- [x] No CommonModule import, better type narrowing, required `track` in @for for performance, `@empty` blocks, and faster runtime
- [ ] It runs on the server only
- [ ] It removes the need for components

### Explanation
```html
@if (user(); as u) {
  <p>Welcome {{ u.name }}</p>
} @else {
  <app-login />
}

@for (claim of claims(); track claim.id) {
  <app-claim-card [claim]="claim" />
} @empty {
  <p>No claims yet</p>
}
```

`track` is mandatory: like React keys, it lets Angular reuse DOM for the same item. Up to ~90% faster list diffing in benchmarks compared with `*ngFor` without `trackBy`.

## Q: What are `@defer` blocks?
id: angular-010
level: advanced
tags: defer, lazy-loading, performance
- [ ] A way to delay HTTP requests
- [x] Template-level lazy loading: the block's components, directives and pipes are split into a separate chunk and loaded on a trigger (viewport, idle, interaction, timer)
- [ ] They defer change detection forever
- [ ] They replace route guards

### Explanation
```html
@defer (on viewport; prefetch on idle) {
  <app-claims-chart [data]="data()" />
} @placeholder (minimum 300ms) {
  <div class="chart-skeleton"></div>
} @loading (after 100ms) {
  <app-spinner />
} @error {
  <p>Could not load chart</p>
}
```

Triggers: `on idle` (default), `on viewport`, `on interaction`, `on hover`, `on timer(2s)`, `when condition`. Great for heavy below-the-fold widgets and improving LCP. With SSR, **incremental hydration** (`hydrate on viewport`) uses the same syntax.

## Q: How do functional HTTP interceptors work, and what are common uses?
id: angular-011
level: advanced
tags: http, interceptors
- [ ] They replace HttpClient
- [x] Functions in a chain that receive the request and `next`, can clone/modify it and transform the response stream; used for auth headers, error handling, retries, loading indicators, logging
- [ ] They only work in NgModule apps
- [ ] They run on the server

### Explanation
```ts
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(AuthService).accessToken();
  const authReq = token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req;
  return next(authReq).pipe(
    catchError((err: HttpErrorResponse) => {
      if (err.status === 401) inject(Router).navigate(['/login']);
      return throwError(() => err);
    })
  );
};

provideHttpClient(withInterceptors([authInterceptor, loggingInterceptor]));
```

Requests are **immutable**, so always `clone`. Order matters: requests flow in the given order, responses in reverse. Only attach tokens for your own API domains (don't leak them to third parties).

## Q: What are functional route guards and resolvers?
id: angular-012
level: advanced
tags: routing, guards
- [ ] Classes that must implement CanActivate only
- [x] Plain functions (`CanActivateFn`, `CanMatchFn`, `ResolveFn`) using `inject()` to decide navigation or pre-load data; `canMatch` can prevent lazy chunks from loading
- [ ] Guards only run on the server
- [ ] Resolvers replace services

### Explanation
```ts
export const adminGuard: CanMatchFn = () => {
  const auth = inject(AuthService);
  return auth.hasRole('admin') ? true : inject(Router).createUrlTree(['/forbidden']);
};

export const claimResolver: ResolveFn<Claim> = route =>
  inject(ClaimService).get(route.paramMap.get('id')!);

const routes: Routes = [
  { path: 'admin', canMatch: [adminGuard], loadChildren: () => import('./admin/routes') },
  { path: 'claims/:id', resolve: { claim: claimResolver }, component: ClaimDetailComponent },
];
```

Guards are UX only: the **API must still authorize** every request. `withComponentInputBinding()` binds route params and resolved data directly to component inputs.

## Q: How do you build a reusable form control that works with Reactive Forms?
id: angular-013
level: expert
tags: forms, controlvalueaccessor
- [ ] Use @Input for value and @Output for change only
- [x] Implement `ControlValueAccessor` (writeValue, registerOnChange, registerOnTouched, setDisabledState) and provide it with `NG_VALUE_ACCESSOR`
- [ ] Extend FormControl
- [ ] Use ngModel inside a FormGroup

### Explanation
```ts
@Component({
  selector: 'app-rating',
  template: `@for (s of [1,2,3,4,5]; track s) {
    <button type="button" (click)="set(s)" [disabled]="disabled">{{ s <= value ? '★' : '☆' }}</button>
  }`,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => RatingComponent), multi: true }],
})
export class RatingComponent implements ControlValueAccessor {
  value = 0; disabled = false;
  private onChange = (v: number) => {};
  private onTouched = () => {};
  writeValue(v: number) { this.value = v ?? 0; }
  registerOnChange(fn: (v: number) => void) { this.onChange = fn; }
  registerOnTouched(fn: () => void) { this.onTouched = fn; }
  setDisabledState(d: boolean) { this.disabled = d; }
  set(v: number) { this.value = v; this.onChange(v); this.onTouched(); }
}
```

Now `<app-rating formControlName="score" />` works with validators like any native input.

## Q: What are typed reactive forms and cross-field validators?
id: angular-014
level: advanced
tags: forms, validation
- [ ] Forms that use TypeScript decorators only
- [x] Since Angular 14 FormGroup/FormControl infer value types; cross-field validators run at FormGroup level to compare controls (e.g. password confirmation)
- [ ] Validators that only run on the server
- [ ] Template-driven forms with types

### Explanation
```ts
form = inject(NonNullableFormBuilder).group({
  email: ['', [Validators.required, Validators.email]],
  password: ['', Validators.minLength(8)],
  confirm: [''],
}, { validators: matchPasswords });

function matchPasswords(group: AbstractControl): ValidationErrors | null {
  const { password, confirm } = group.value;
  return password === confirm ? null : { passwordMismatch: true };
}

// this.form.value.email is typed string | undefined; getRawValue() gives full types
```

Async validators (e.g. "username taken") return an Observable and should debounce. Angular 21 introduces signal-based forms (experimental).

## Q: How does NgRx flow work and when is it justified?
id: angular-015
level: advanced
tags: ngrx, state-management
- [ ] Components modify the store directly
- [x] Components dispatch actions; reducers compute new state; effects handle side effects and dispatch result actions; selectors provide memoized slices. Justified for large apps with complex shared state
- [ ] NgRx is required for every Angular app
- [ ] Effects update the DOM

### Explanation
```mermaid
flowchart LR
    C[Component] -- dispatch --> A[Action]
    A --> R[Reducer: pure]
    R --> S[(Store state)]
    S -- selector --> C
    A --> E[Effect: HTTP call]
    E -- success/failure action --> R
```

```ts
loadClaims$ = createEffect(() =>
  this.actions$.pipe(
    ofType(ClaimsActions.load),
    switchMap(() => this.api.getClaims().pipe(
      map(claims => ClaimsActions.loadSuccess({ claims })),
      catchError(error => of(ClaimsActions.loadFailure({ error })))
    ))
  ));
```

Lighter alternatives: **NgRx SignalStore**, services with signals. Use full NgRx when many features share state, you need time-travel debugging, or strict patterns for big teams.

## Q: What is the difference between `ng-content`, `ng-template` and `ng-container`?
id: angular-016
level: advanced
tags: templates, content-projection
- [ ] They are the same element
- [x] ng-content projects parent-provided content; ng-template defines a template that is not rendered until instantiated; ng-container groups elements without adding a DOM node
- [ ] ng-container creates a div
- [ ] ng-template is rendered immediately

### Explanation
```html
<!-- card.component.html: multi-slot projection -->
<div class="card">
  <header><ng-content select="[card-title]" /></header>
  <ng-content />
</div>

<!-- usage -->
<app-card><h2 card-title>Claim 42</h2><p>Body</p></app-card>

<!-- template passed to a component and rendered with context -->
<app-table [rowTemplate]="row" />
<ng-template #row let-item><td>{{ item.name }}</td></ng-template>

<!-- inside table: -->
<ng-container *ngTemplateOutlet="rowTemplate; context: { $implicit: item }" />
```

`ng-content` is projected once (no conditional re-instantiation); for repeatable/lazy content pass an `ng-template`.

## Q: What is the purpose of `trackBy` (or `track`) in lists?
id: angular-017
level: advanced
tags: performance, lists
- [ ] It sorts the list
- [x] It gives Angular a stable identity per item so DOM nodes are reused instead of destroyed and recreated when the array reference changes
- [ ] It tracks analytics events
- [ ] It filters duplicate items

### Explanation
When data is refreshed from an API, every object is new. Without tracking, Angular compares by object identity, so it **destroys and recreates every row**: losing focus/scroll state and costing performance.

```html
@for (policy of policies(); track policy.id) { <app-policy-row [policy]="policy" /> }
```

Legacy syntax: `*ngFor="let p of policies; trackBy: trackById"` with `trackById = (_: number, p: Policy) => p.id;`.

## Q: How do you optimise an Angular application's bundle and runtime performance?
id: angular-018
level: advanced
tags: performance, bundle
- [ ] Disable AOT
- [x] Lazy-load routes and @defer heavy parts, use OnPush/signals, track in lists, avoid function calls in templates, use pure pipes, NgOptimizedImage, SSR/hydration, and analyse bundles with budgets
- [ ] Put everything in AppModule
- [ ] Use Default change detection everywhere

### Explanation
Checklist:
- **Bundle**: lazy routes (`loadComponent`/`loadChildren`), `@defer`, remove large libraries (moment to date-fns), `angular.json` **budgets**, `source-map-explorer`.
- **Runtime**: OnPush + signals, `track`, avoid method calls in templates (they run every CD cycle: use `computed` or pure pipes), `runOutsideAngular` for scroll/mousemove listeners, virtual scrolling (`cdk-virtual-scroll-viewport`).
- **Loading**: `NgOptimizedImage` (`ngSrc`, priority for LCP image), SSR with hydration, preloading strategy.
- The **esbuild/Vite** application builder (default since v17) gives much faster builds.

## Q: What is the difference between pure and impure pipes?
id: angular-019
level: advanced
tags: pipes, performance
- [ ] Pure pipes cannot take arguments
- [x] Pure pipes run only when input references/primitives change; impure pipes run on every change detection cycle
- [ ] Impure pipes are faster
- [ ] Pure pipes run on the server only

### Explanation
```ts
@Pipe({ name: 'fileSize' })              // pure by default
export class FileSizePipe implements PipeTransform {
  transform(bytes: number) { return bytes > 1e6 ? `${(bytes / 1e6).toFixed(1)} MB` : `${Math.round(bytes / 1e3)} KB`; }
}
```

A pure pipe is effectively **memoized** by input; ideal for formatting. Impure pipes (`pure: false`, like `async` and `json`) re-run constantly; avoid heavy logic in them. Pure pipe + mutated array = no update; use immutable updates.

## Q: How does Angular SSR with hydration work, and what breaks hydration?
id: angular-020
level: expert
tags: ssr, hydration
- [ ] Angular re-renders the whole DOM from scratch on the client
- [x] The server renders HTML; the client reuses existing DOM nodes (non-destructive hydration) and attaches listeners; direct DOM manipulation and browser-only APIs in render break it
- [ ] SSR only works with NgModules
- [ ] Hydration requires jQuery

### Explanation
`ng new --ssr` or `ng add @angular/ssr` enables server rendering with `provideClientHydration()`.

- Non-destructive hydration (v16+) avoids flicker by reusing DOM.
- **Event replay** captures clicks before hydration finishes.
- **Incremental hydration** (`@defer (hydrate on viewport)`) hydrates parts lazily.
- HTTP **transfer cache** avoids refetching data the server already loaded.

Pitfalls: accessing `window`/`document`/`localStorage` during render (use `afterNextRender` or `isPlatformBrowser`), manual DOM manipulation (use Renderer2), mismatched server/client output.

## Q: What lifecycle hook order does Angular follow and where should you access child views?
id: angular-021
level: advanced
tags: lifecycle
- [ ] ngAfterViewInit runs before ngOnInit
- [x] constructor, ngOnChanges, ngOnInit, ngDoCheck, ngAfterContentInit/Checked, ngAfterViewInit/Checked, ngOnDestroy; @ViewChild elements are available from ngAfterViewInit
- [ ] ngOnDestroy runs first
- [ ] Hooks run in random order

### Explanation
```mermaid
flowchart LR
    CT[constructor] --> OC[ngOnChanges] --> OI[ngOnInit] --> DC[ngDoCheck] --> ACI[ngAfterContentInit] --> ACC[ngAfterContentChecked] --> AVI[ngAfterViewInit] --> AVC[ngAfterViewChecked] --> OD[ngOnDestroy]
```

- `constructor`: DI only.
- `ngOnInit`: inputs are set, initial data loading.
- `@ContentChild` ready in `ngAfterContentInit`; `@ViewChild` in `ngAfterViewInit` (or `{ static: true }` in ngOnInit).
- Changing bound state in `ngAfterViewInit` causes `ExpressionChangedAfterItHasBeenCheckedError` in dev.

Modern alternatives: signal queries `viewChild()`, `afterNextRender`, `afterRender`, and `DestroyRef.onDestroy`.

## Q: What causes `ExpressionChangedAfterItHasBeenCheckedError`?
id: angular-022
level: advanced
tags: change-detection, debugging
- [ ] A syntax error in the template
- [x] A binding's value changed after Angular checked it in the same cycle (dev-mode verification pass), often from updating state in ngAfterViewInit or in a child that mutates parent state
- [ ] Too many HTTP requests
- [ ] Missing imports

### Explanation
In development Angular runs a second check after each cycle. If a bound value differs, it throws to signal **unidirectional data flow** was violated.

Common causes: setting a property in `ngAfterViewInit`, a child emitting an event during its init that changes parent bindings, getters returning new objects each time.

Fixes: compute in `ngOnInit`, use signals/`computed`, restructure data flow, or schedule with `afterNextRender` / `Promise.resolve().then(...)` as last resort. Don't just call `detectChanges()` blindly.

## Q: What is the `inject()` function and what is an injection context?
id: angular-023
level: advanced
tags: di, inject
- [ ] inject() can be called anywhere at any time
- [x] inject() retrieves dependencies without constructor parameters, but only in an injection context: field initializers, constructors, factory functions, guards/interceptors, or `runInInjectionContext`
- [ ] It injects HTML into the DOM
- [ ] It replaces services

### Explanation
```ts
export class ClaimDetailComponent {
  private api = inject(ClaimService);
  private route = inject(ActivatedRoute);
  claim = toSignal(this.route.paramMap.pipe(switchMap(p => this.api.get(p.get('id')!))));
}
```

Calling `inject()` inside `ngOnInit` or a click handler throws `NG0203`. Benefits: works with inheritance and composition, enables reusable "inject functions" like `injectQueryParam('page')`, and is required for functional guards/interceptors.

## Q: How do you share state between sibling components in Angular?
id: angular-024
level: advanced
tags: component-communication, services
- [ ] Use @Output from sibling to sibling directly
- [x] Lift state to a common parent or use a shared injectable service holding signals/BehaviorSubject (scoped appropriately); for app-wide complex state use a store
- [ ] Use global window variables
- [ ] It's impossible

### Explanation
Options from simplest:
1. **Parent mediation**: `@Input`/`input()` down, `@Output`/`output()` up.
2. **Shared service with signals**:

```ts
@Injectable({ providedIn: 'root' })
export class SelectionStore {
  private readonly _selected = signal<Claim | null>(null);
  readonly selected = this._selected.asReadonly();
  select(c: Claim) { this._selected.set(c); }
}
```

3. Provide the service at a feature/component level to scope it.
4. **NgRx / SignalStore** for large apps.

Expose read-only state and mutation methods to keep data flow predictable.

## Q: What are signal inputs, `model()` and `output()`?
id: angular-025
level: advanced
tags: signals, inputs
- [ ] Deprecated APIs
- [x] `input()` makes inputs read-only signals (with `input.required`), `model()` creates two-way bindable signals, `output()` is the function-based replacement for @Output EventEmitter
- [ ] They only work in templates
- [ ] They replace services

### Explanation
```ts
export class QuantityPicker {
  max = input(10);
  label = input.required<string>();
  value = model(1);                 // supports [(value)]
  limitReached = output<number>();
  remaining = computed(() => this.max() - this.value());

  inc() {
    if (this.value() < this.max()) this.value.update(v => v + 1);
    else this.limitReached.emit(this.max());
  }
}
```

Usage: `<app-quantity-picker label="Qty" [(value)]="qty" (limitReached)="warn($event)" />`.

Signal inputs work with `computed`, removing the need for `ngOnChanges` in most cases.

## Q: How do you handle errors globally in Angular?
id: angular-026
level: advanced
tags: errors, monitoring
- [ ] Wrap every method in try/catch
- [x] Provide a custom ErrorHandler for uncaught errors, handle HTTP errors in an interceptor, and send telemetry (e.g. Application Insights)
- [ ] Errors cannot be handled globally
- [ ] Use window.onerror only

### Explanation
```ts
@Injectable()
export class GlobalErrorHandler implements ErrorHandler {
  private insights = inject(AppInsightsService);
  handleError(error: unknown) {
    this.insights.trackException(error as Error);
    console.error(error);
  }
}

providers: [{ provide: ErrorHandler, useClass: GlobalErrorHandler }]
```

HTTP errors: interceptor maps status codes to user-friendly messages, retries transient failures (`retry({ count: 2, delay: 1000 })`), and redirects on 401. Show non-blocking toasts, never raw stack traces.

## Q: What is content security and sanitization in Angular?
id: angular-027
level: advanced
tags: security, xss
- [ ] Angular does not protect against XSS
- [x] Angular treats bound values as untrusted and sanitizes HTML, styles and URLs automatically; `bypassSecurityTrust*` disables this and must only be used with trusted content
- [ ] Sanitization happens on the server only
- [ ] It only applies to forms

### Explanation
- Interpolation `{{ }}` escapes text.
- `[innerHTML]` is **sanitized** (scripts removed).
- `DomSanitizer.bypassSecurityTrustHtml(...)` marks content as safe: an XSS hole if the content is user-controlled.
- Avoid direct DOM access (`ElementRef.nativeElement.innerHTML = ...`).
- Use **Trusted Types** and a strict CSP; AOT compilation prevents template injection.
- XSRF: `HttpClient` supports the cookie-to-header XSRF token pattern (`withXsrfConfiguration`).

## Q: How do you migrate a large AngularJS or old Angular app incrementally?
id: angular-028
level: expert
tags: migration, modernization
- [ ] Rewrite everything in one release
- [x] Upgrade version by version with `ng update`, adopt standalone/control flow via schematics, and for AngularJS use a hybrid (ngUpgrade) or route-by-route strangler approach
- [ ] Copy the code into React
- [ ] Migration is impossible

### Explanation
- **Angular to latest**: use the official update guide, one major at a time (`ng update @angular/core@N @angular/cli@N`), fix deprecations, run schematics: standalone, control flow (`@angular/core:control-flow`), `inject()` migration, signal inputs migration.
- **AngularJS to Angular**: `UpgradeModule` hybrid apps run both frameworks, downgrade/upgrade components; or a strangler-fig approach with a reverse proxy routing new routes to the new app.
- Keep test coverage (Jasmine/Karma to Jest/Vitest during upgrade), migrate shared services first, then leaf components.

## Q: What does `cdk-virtual-scroll-viewport` do?
id: angular-029
level: advanced
tags: performance, cdk
- [ ] Adds infinite HTTP pagination automatically
- [x] Renders only the visible items of a long list inside a fixed-height viewport, recycling DOM nodes while scrolling
- [ ] Creates a smooth scroll animation
- [ ] Disables scrolling for accessibility

### Explanation
```html
<cdk-virtual-scroll-viewport itemSize="48" class="viewport">
  <div *cdkVirtualFor="let row of rows; trackBy: trackById" class="row">{{ row.name }}</div>
</cdk-virtual-scroll-viewport>
```

The Angular CDK equivalent of React virtualization. Keeps DOM size constant regardless of list length. Combine with server-side paging and `OnPush`.

## Q: How do you unit test a component that uses HttpClient and signals?
id: angular-030
level: advanced
tags: testing
- [ ] Call the real API in tests
- [x] Use TestBed with `provideHttpClient()` + `provideHttpClientTesting()`, flush expected requests with HttpTestingController, and read signals/DOM after `fixture.detectChanges()` or `whenStable()`
- [ ] Components cannot be unit tested
- [ ] Only E2E tests are possible

### Explanation
```ts
beforeEach(() => {
  TestBed.configureTestingModule({
    imports: [ClaimListComponent],
    providers: [provideHttpClient(), provideHttpClientTesting()],
  });
});

it('renders claims', async () => {
  const fixture = TestBed.createComponent(ClaimListComponent);
  const http = TestBed.inject(HttpTestingController);
  fixture.detectChanges();
  http.expectOne('/api/claims').flush([{ id: 1, title: 'Hail damage' }]);
  await fixture.whenStable();
  fixture.detectChanges();
  expect(fixture.nativeElement.textContent).toContain('Hail damage');
  http.verify();
});
```

Angular CLI supports Vitest as the default runner in recent versions (Karma is deprecated). E2E: Playwright or Cypress.

## Q: What is `linkedSignal` and `resource` in Angular?
id: angular-031
level: expert
tags: signals, resource
- [ ] Old RxJS operators
- [x] linkedSignal is a writable signal that resets based on a source signal; resource/httpResource load async data reactively into signals with status, value and error
- [ ] Ways to link to external websites
- [ ] Testing utilities

### Explanation
```ts
selectedCountry = signal('IN');
// resets to first city whenever country changes, but user can still pick another
selectedCity = linkedSignal(() => this.citiesFor(this.selectedCountry())[0]);

userId = input.required<number>();
user = httpResource<User>(() => `/api/users/${this.userId()}`);
```

```html
@if (user.isLoading()) { <app-spinner /> }
@else if (user.error()) { <p>Failed</p> }
@else { <p>{{ user.value()?.name }}</p> }
```

`resource` re-fetches when signals it reads change and cancels outdated requests: the signal-world equivalent of `switchMap`.

## Q: What is zoneless change detection?
id: angular-032
level: expert
tags: zoneless, change-detection
- [ ] Disabling change detection entirely
- [x] Running Angular without Zone.js; change detection is scheduled by signals, async pipe, event bindings and markForCheck, giving smaller bundles and fewer unnecessary checks
- [ ] Running on a Web Worker
- [ ] A server-only mode

### Explanation
```ts
bootstrapApplication(AppComponent, {
  providers: [provideZonelessChangeDetection()],
});
```

Benefits: no Zone.js (~30 KB less), better stack traces, no patching of async APIs, compatible with native `async/await`.

Requirements: components should use signals/OnPush-friendly patterns; code that relied on Zone to "magically" update after `setTimeout` mutating plain fields will not refresh. Stable since Angular 20 and default for new apps in Angular 21.

## Q: How do you implement role-based UI with a structural directive?
id: angular-033
level: advanced
tags: directives, authorization
- [ ] Use CSS display none
- [x] Create a directive that injects TemplateRef and ViewContainerRef and creates or clears the embedded view based on the user's roles
- [ ] Use an attribute directive to remove elements from the DOM manually
- [ ] It is not possible

### Explanation
```ts
@Directive({ selector: '[appHasRole]' })
export class HasRoleDirective {
  private tpl = inject(TemplateRef<unknown>);
  private vcr = inject(ViewContainerRef);
  private auth = inject(AuthService);
  role = input.required<string>({ alias: 'appHasRole' });

  constructor() {
    effect(() => {
      this.vcr.clear();
      if (this.auth.roles().includes(this.role())) this.vcr.createEmbeddedView(this.tpl);
    });
  }
}
```

Usage: `<button *appHasRole="'approver'">Approve</button>`. Remember: hiding UI is not security; the API must enforce authorization.

## Q: What are host directives and directive composition?
id: angular-034
level: expert
tags: directives, composition
- [ ] Directives applied only to the <html> element
- [x] A component or directive can declare `hostDirectives` to apply other standalone directives to its host element, reusing behaviour without inheritance
- [ ] A way to host Angular on IIS
- [ ] Directives that run on the server

### Explanation
```ts
@Directive({ selector: '[appFocusRing]', host: { '[class.focus-ring]': 'true' } })
export class FocusRingDirective {}

@Directive({ selector: '[appTooltip]' })
export class TooltipDirective { text = input(''); }

@Component({
  selector: 'app-icon-button',
  hostDirectives: [FocusRingDirective, { directive: TooltipDirective, inputs: ['text: tooltip'] }],
  template: `<ng-content />`,
})
export class IconButtonComponent {}
```

Composition over inheritance: behaviours (focus, tooltip, analytics) are packaged as directives and combined.

## Q: How do Angular and React differ architecturally (a common full-stack interview question)?
id: angular-035
level: advanced
tags: comparison, architecture
- [ ] Angular is a library and React is a framework
- [x] Angular is a full framework (DI, router, forms, HttpClient, CLI, TypeScript-first, template compiler); React is a UI library composed with ecosystem choices (router, data fetching, state)
- [ ] React uses two-way binding by default
- [ ] Angular uses JSX

### Explanation
| Area | Angular | React |
| --- | --- | --- |
| Type | Opinionated framework | UI library |
| Templates | HTML templates, AOT compiled | JSX |
| Reactivity | Signals (+ Zone.js legacy) | State + re-render, React Compiler |
| DI | Built-in hierarchical | Context, props |
| Forms/HTTP/Router | Built-in | Libraries (React Hook Form, TanStack Query, React Router) |
| Data flow | One-way + two-way via `model`/ngModel | One-way |

Senior take: Angular suits large enterprise teams needing consistency; React offers flexibility and a larger ecosystem. Both now converge on signals/compilers, SSR + hydration and standalone/functional patterns.
