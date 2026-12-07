# Book · Modern Angular (extra, often asked now)
track: angular
order: 50
tags: book
source: Shan's Angular Book (Books section)

What are signals? :: A signal holds a value and notifies whoever reads it.
  > `count = signal(0);`
  > `double = computed(() => this.count() * 2);`
  > `constructor() { effect(() => console.log(this.count())); }`
  > `inc() { this.count.update(c => c + 1); } // or this.count.set(5)`
  > _**signal changes**: computed values · only affected_
  > `are recalculated  views update`
  > Simple: A signal is like a cell in a spreadsheet. If C1 is A1 + B1, changing A1 updates C1 without being asked. signal is an input cell, computed is a formula cell, and effect is "do something whenever this changes". You read a signal by calling it, count(). That call is how Angular learns who depends on it.
  > 🎤 **Say it in the interview:** Signals are reactive values that notify their consumers when they change. I use signal for state, computed for derived values and effect for side effects. They let Angular update only what is affected.
  > ❓ **Likely follow-up:** set or update? set replaces the value; update computes the new value from the old one.
Signals or RxJS: which one? :: Use signals for state shown in the UI. Use RxJS for streams over time (typing, sockets, combining requests). toSignal() and toObservable() connect them.
  > Simple: Ask whether you are holding a value or handling events over time. "The selected user" is a value: signal. "Keystrokes, wait 300 ms, cancel old requests" is a flow over time: RxJS.
  > 🎤 **Say it in the interview:** Signals are best for synchronous state shown in the view; RxJS is best for asynchronous streams and complex timing. They interoperate through toSignal and toObservable, so I use both.
  > ❓ **Likely follow-up:** Will signals replace RxJS? Not entirely; they solve different problems.
What are standalone components? :: Components, directives and pipes that declare their own imports and need no NgModule. They are the default today.
  > Simple: Each component carries its own shopping list of dependencies. Opening the file tells you everything it uses, and lazy loading one component becomes easy.
  > 🎤 **Say it in the interview:** Standalone components do not need an NgModule; they import their dependencies directly. They are the default, reduce boilerplate and simplify lazy loading.
  > ❓ **Likely follow-up:** Can they work with old modules? Yes, a module can import a standalone component and vice versa.
How does change detection work? What is OnPush? :: Change detection compares template values and updates the DOM. With OnPush a component is checked when an input reference changes, an event happens inside it, a signal it reads changes, or the async pipe emits. From Angular 22 OnPush is the default and the old behaviour is called Eager. Mutating an array in place will not update the view: create a new one.
  > `Re-check an OnPush component when`
  > _**new input**: event in · signal · async pipe_
  > **reference**: template · changes · or markForCheck
  > Simple: After something happens, Angular must decide which parts of the screen to re-check. Checking every component every time is safe but wasteful. OnPush means "check me only when there is a reason", and the four reasons are listed above. this.items = [...this.items, x]; // new reference: view updates
  > 🎤 **Say it in the interview:** Change detection keeps the DOM in step with component data. With OnPush, Angular checks a component only when its inputs change by reference, an event occurs in it, a signal it uses changes or it is marked for check. It is the default from Angular 22.
  > ❓ **Likely follow-up:** How do you force a check? ChangeDetectorRef.markForCheck, though using signals usually removes the need.
What is zone.js and zoneless Angular? :: zone.js patched browser events so Angular knew when to check for changes. New applications are zoneless: updates are driven by signals, events and the async pipe, which means smaller bundles and clearer stack traces.
  > Simple: zone.js worked like a security camera on every timer, click and request: after any of them, Angular checked the app "just in case". Zoneless works like a doorbell: something must announce a change, and signals do exactly that.
  > 🎤 **Say it in the interview:** zone.js intercepted asynchronous browser APIs to trigger change detection. Zoneless Angular removes it and relies on signals, events and explicit notifications, giving smaller bundles and better performance. New apps are zoneless.
  > ❓ **Likely follow-up:** What breaks when migrating? Code that changes plain fields in timers or callbacks and expects the view to refresh.
How do you improve performance in Angular? :: • Lazy load routes and use @defer. • Use track in @for. • OnPush with signals; avoid heavy method calls in templates. • Use pure pipes, virtual scrolling for long lists, NgOptimizedImage. • Server side rendering with hydration for faster first paint.
  > Simple: Give your answer in two groups: load faster (smaller first download) and run faster (less work per update). Always add that you measure first, with Angular DevTools and the browser's Performance tab.
  > 🎤 **Say it in the interview:** For load time I use lazy loading, defer blocks, image optimisation, bundle budgets and SSR. For runtime I use signals with OnPush, track in loops, computed values instead of template method calls and virtual scrolling. I measure before and after.
  > ❓ **Likely follow-up:** Give one example you did or would do. Replacing a method called in a loop template with a computed signal, so the calculation runs only when data changes.
What is server side rendering (SSR) and hydration? :: The server sends ready HTML; the browser then attaches Angular to it (hydration). Better first paint and search indexing. Create with ng new app --ssr.
  > _**request**: server renders · user sees · Angular_
  > `HTML    content   hydrates it`
  > Simple: Normally the browser receives an empty page and waits for JavaScript before anything shows. With SSR the server sends the filled page, so the user sees content at once. Hydration then wakes it up by attaching event listeners to the existing HTML instead of rebuilding it.
  > 🎤 **Say it in the interview:** SSR renders the application on the server so users and search engines receive ready HTML. Hydration reuses that HTML on the client and makes it interactive, avoiding flicker.
  > ❓ **Likely follow-up:** When is SSR unnecessary? For internal tools behind a login where search ranking and first paint matter little.
What is NgRx (state management)? :: A Redux style store for large shared state. Effects handle side effects such as API calls. For smaller apps a service with signals is enough; NgRx also offers SignalStore.
  > `component     reducer makes  store    selectors give`
  > _**dispatches action**: new state · data to component_
  > `and the cycle repeats from the first box`
  > Simple: When many screens read and change the same data, it becomes hard to know who changed what. A store gives one place for the data and one way to change it: send an action describing what happened.
  > 🎤 **Say it in the interview:** NgRx is a Redux inspired state management library. Components dispatch actions, reducers produce new state, selectors read it and effects handle side effects. I use it only when shared state is large and complex.
  > ❓ **Likely follow-up:** Why must reducers be pure? So changes are predictable, testable and replayable in dev tools.
How do you test an Angular app? :: Unit tests use TestBed with Vitest (current default) or Jasmine and Karma (older). HttpTestingController fakes API calls. End to end tests use Playwright or Cypress.
  > `it('adds an item', () => {`
  > `const cart = TestBed.inject(CartService);`
  > `cart.add('pen');`
  > `expect(cart.items().length).toBe(1);`
  > `});`
  > Simple: Three levels: unit tests check one class or component quickly; integration tests check components working together; end to end tests drive a real browser like a user. Write many of the first, few of the last.
  > 🎤 **Say it in the interview:** I write unit and component tests with TestBed and Vitest, mock HTTP with HttpTestingController, and cover key user journeys with Playwright or Cypress.
  > ❓ **Likely follow-up:** What do you test in a component? What the user sees and does, and the outputs it emits, rather than private methods.
How do you build and deploy? :: ng build creates files in dist/. Host them on any static web server (Azure Static Web Apps, Nginx). Configure the server to return index.html for unknown paths, so deep links work.
  > Simple: The build produces plain files, so any static host works. The one trap is deep links: opening /orders/5 directly asks the server for a file that does not exist. The server must return index.html and let the router handle the path.
  > 🎤 **Say it in the interview:** I run ng build, deploy the dist output to static hosting such as Azure Static Web Apps or Nginx, configure fallback to index.html, and automate it in a CI/CD pipeline.
  > ❓ **Likely follow-up:** How do you avoid users getting old files after a release? Output hashing in file names, with index.html not cached for long. CHAPTER 12
