# Book · Advanced: performance, SSR, testing and security
track: angular
order: 56
tags: book
source: Shan's Angular Book (Books section)

How do you find a performance problem? :: Reproduce it, record with Angular DevTools and the browser Performance panel, fix the biggest cost, and measure again.
  > Simple: Do not guess. First decide whether it is slow to load (network, bundle size) or slow to respond (rendering, calculations). Angular DevTools shows which components take time in each change detection.
  > 🎤 **Say it in the interview:** I reproduce it, measure with Angular DevTools, Lighthouse and the Performance panel, identify the largest cost, fix it and measure again.
  > ❓ **Likely follow-up:** Which user metrics do you watch? Largest Contentful Paint, Interaction to Next Paint and Cumulative Layout Shift.
Which defer triggers exist? :: on idle, on viewport, on interaction, on hover, on immediate, on timer(2s), when condition, plus prefetch triggers.
  > `@defer (on viewport) { <sales-chart /> }`
  > `@placeholder { <p>Chart</p> } @loading (minimum 300ms) { <spinner /> } @error { <p>Failed</p> }`
  > Simple: A defer block says "bring this part later, when it is worth it". A chart below the fold can wait until it scrolls into view. Give a placeholder of similar size so the layout does not jump.
  > 🎤 **Say it in the interview:** Triggers include idle, viewport, interaction, hover, immediate, timer and custom conditions with when, plus separate prefetch triggers and placeholder, loading and error blocks.
  > ❓ **Likely follow-up:** What must be true for the component to be split out? It must be standalone and not referenced elsewhere in the same file eagerly.
Why does track matter in @for? :: It identifies items so DOM nodes are reused instead of rebuilt.
  > Simple: Without identity Angular cannot tell that row 5 is the same customer after a refresh, so it may rebuild rows, losing typed text and focus.
  > 🎤 **Say it in the interview:** track tells Angular how to identify each item, so it moves, adds or removes only what changed.
  > ❓ **Likely follow-up:** What is a bad track value? Something that changes on each load, such as the object reference of freshly fetched data.
How do you show 100,000 rows? :: Page on the server, or use virtual scrolling (cdk-virtual-scroll-viewport) so only visible rows exist.
  > Simple: No person reads 100,000 rows, and the browser struggles with that many elements. Page or filter on the server, or render only the visible window and recycle it while scrolling.
  > 🎤 **Say it in the interview:** I prefer server side pagination and filtering; if a long list is required I use CDK virtual scrolling to render only visible items.
  > ❓ **Likely follow-up:** What does virtual scrolling break? Browser find and some accessibility and variable height cases.
What is NgOptimizedImage? :: The ngSrc directive adds lazy loading, priority hints, size checks and responsive sources.
  > Simple: Images are often the heaviest part of a page. The directive warns when sizes are wrong, delays offscreen images and prioritises the main one.
  > 🧩 **Example:**
  > `<img ngSrc="hero.jpg" width="800" height="400" priority>`
  > 🎤 **Say it in the interview:** NgOptimizedImage enforces good image loading practice: required dimensions, lazy loading, priority for the main image and responsive sources.
  > ❓ **Likely follow-up:** Why are width and height required? To reserve space and avoid layout shift.
What are SSR, prerendering and hydration? :: SSR renders HTML on the server per request, prerendering does it at build time, hydration attaches Angular to that HTML without rebuilding it. Incremental hydration wakes parts only when needed.
  > Simple: Choose by how often content changes. A help page that rarely changes: prerender once. A product page with live prices: render per request. Then hydrate so it becomes interactive.
  > 🎤 **Say it in the interview:** SSR renders per request, prerendering renders at build time and hydration attaches the client app to the server HTML. Incremental hydration activates parts on demand.
  > ❓ **Likely follow-up:** Can one app mix them? Yes, render modes can be set per route.
What breaks under SSR? :: Direct use of window, document or localStorage, differences between server and client output, and manual DOM changes.
  > Simple: On the server there is no window, screen or local storage. Random values or the current time can also produce HTML that differs from the client's, causing hydration mismatches.
  > 🎤 **Say it in the interview:** Direct browser API access and non deterministic output cause problems. I guard browser code with afterNextRender or platform checks.
  > ❓ **Likely follow-up:** How do you avoid fetching data twice? Use HTTP transfer cache so the client reuses server responses.
What are build budgets? :: Size limits in angular.json that warn or fail the build.
  > Simple: They are an alarm on weight. If someone adds a large library and the bundle exceeds the limit, the build warns or fails, so the problem is caught at the pull request.
  > 🎤 **Say it in the interview:** Budgets define maximum sizes for bundles and styles in angular.json and fail or warn the build when exceeded.
  > ❓ **Likely follow-up:** How do you find what is heavy? A bundle analyser on the build statistics.
How does Angular prevent XSS? :: Values bound into templates are sanitised. bypassSecurityTrust... turns that off, so use it only for content you control.
  > Simple: Cross site scripting means an attacker gets their script to run in your page, for example through a comment field. Angular escapes interpolated text and sanitises HTML bound with [innerHTML].
  > 🎤 **Say it in the interview:** Angular treats bound values as untrusted and escapes or sanitises them. I avoid direct DOM insertion and use bypassSecurityTrust only for trusted content.
  > ❓ **Likely follow-up:** What else helps? A Content Security Policy and server side validation.
How is CSRF handled by HttpClient? :: withXsrfConfiguration copies a token cookie into a header for same origin changing requests; the server must verify it.
  > Simple: With cookie login, a malicious site can make your browser send a request that carries your cookie. A secret token that only your own pages can read, sent in a header, proves the request is yours.
  > 🎤 **Say it in the interview:** HttpClient can read an anti forgery token cookie and send it as a header on modifying requests; the server validates it, along with SameSite cookies.
  > ❓ **Likely follow-up:** Is CSRF a risk with Bearer tokens in headers? Much less, because the browser does not attach them automatically.
How do you test a component with HTTP and signals? :: Compare them side by side:
  > `TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });`
  > `const f = TestBed.createComponent(Users);`
  > `f.detectChanges();`
  > `const http = TestBed.inject(HttpTestingController);`
  > `http.expectOne('/api/users').flush([{ id: 1, name: 'Shan' }]);`
  > `await f.whenStable();`
  > Simple: The test replaces the real network with a controller. You state which request you expect, answer it with fake data, wait for the view and check what the user would see.
  > 🎤 **Say it in the interview:** I configure TestBed with the HTTP testing providers, create the component, expect and flush the request, wait until stable and assert on the rendered output.
  > ❓ **Likely follow-up:** Why call verify()? To ensure no unexpected requests were made.
What are component test harnesses? :: Classes that drive a component the way a user does, so tests do not depend on its internal DOM.
  > Simple: If tests search for CSS classes inside a component library, a library upgrade breaks them. A harness offers methods like click() and getText() that stay stable.
  > 🎤 **Say it in the interview:** Harnesses are test APIs for components that hide internal DOM structure, making tests readable and resilient; Angular Material ships them.
  > ❓ **Likely follow-up:** Can you write your own? Yes, by extending ComponentHarness.
How do you manage state in a large app? :: Local signals first, then service stores built with signals; NgRx (Store or SignalStore) when you need strict patterns and tooling.
  > Simple: Grow in steps. State used by one component stays there. Shared within a feature goes in a feature service. Only data needed across features, with complex updates, justifies a store library.
  > 🎤 **Say it in the interview:** I keep state local where possible, use signal based services for shared feature state and adopt NgRx or SignalStore when complexity requires strict patterns and tooling.
  > ❓ **Likely follow-up:** Server data and UI state: same store? They behave differently; server data needs caching and refreshing, so treat it separately. CHAPTER 18
