# Book · Scenario based questions
track: angular
order: 57
tags: book
source: Shan's Angular Book (Books section)

A page becomes slow after loading 5,000 rows. What do you do? :: Measure first. Add server paging or virtual scrolling, track by id, remove method calls in templates (use computed), and keep OnPush.
  > Simple: Five thousand rows with ten cells each is fifty thousand elements, and every change detection may evaluate the bindings. The two fixes attack both: fewer elements on screen, and less work per element.
  > 🎤 **Say it in the interview:** First I would profile to see whether rendering or the data call is slow. If it is rendering, I would page on the server or use virtual scrolling, track rows by id, replace template method calls with computed values and keep OnPush. Then I would measure again.
  > ❓ **Likely follow-up:** The business insists on seeing all rows. Use virtual scrolling and offer search, filtering and export.
The same API is called four times when a page opens. Why? :: Usually four async pipes or subscriptions on a cold Observable. Share the result (shareReplay with refCount, or toSignal / httpResource once).
  > Simple: Each | async is a separate subscriber, and http.get starts a new request per subscriber. Four places in the template give four calls. @if (user$ | async; as user) { // subscribe once, reuse the value }
  > 🧩 **Example:**
  > `<h2>{{ user.name }}</h2> <p>{{ user.city }}</p>`
  > 🎤 **Say it in the interview:** HttpClient observables are cold, so each subscription sends a request. I would subscribe once with an as variable, or convert to a signal, or share the observable.
  > ❓ **Likely follow-up:** How would you confirm it? The Network tab and the places that subscribe.
Search results sometimes show an older answer. Fix it. :: Requests finish out of order. Use debounceTime, distinctUntilChanged and switchMap, or httpResource keyed on the query.
  > Simple: Type "an" then "angular". The request for "an" is larger and slower, so it can arrive last and overwrite the better result. This is a race condition.
  > 🎤 **Say it in the interview:** Responses are returning out of order. I would use switchMap so the earlier request is cancelled, with debounce and distinctUntilChanged to reduce calls.
  > ❓ **Likely follow-up:** Without RxJS? Use httpResource keyed on the query, or an AbortController, and ignore stale responses.
Memory grows each time the user revisits a screen. :: Look for subscriptions, timers, DOM listeners and third party widgets that are not released. Use the async pipe or takeUntilDestroyed, and compare heap snapshots.
  > Simple: A destroyed component should be freed. If something long living still points to it (a global event listener, an interval, a subscription to a root service), it stays, and each visit adds another.
  > 🎤 **Say it in the interview:** I would take heap snapshots before and after navigating several times, find retained components, and fix the missing cleanup with takeUntilDestroyed, the async pipe, DestroyRef or the library's destroy method.
  > ❓ **Likely follow-up:** Another symptom? One click firing a handler several times.
The view does not update after a WebSocket message in a :: A plain field was assigned. Store it in a signal (messages.update(m => [...m, msg])).
  > Simple: The data did arrive, which a log would show. Angular simply was never told.
  > 🎤 **Say it in the interview:** In zoneless Angular a plain property change does not schedule rendering. I would hold the messages in a signal and update it immutably.
  > ❓ **Likely follow-up:** Would it work with zone.js? Probably, because zone.js triggered checks after socket events, which hid the issue.
An array item was pushed but the OnPush child did not refresh. :: The reference did not change. Pass a new array.
  > Simple: The child compares the old and new input. Both are the same array object, so for Angular nothing changed.
  > 🎤 **Say it in the interview:** OnPush compares references. I would create a new array with spread, or keep the list in a signal and update it immutably.
  > ❓ **Likely follow-up:** Why not switch the child back to eager checking? It hides the mutation and costs performance.
Users lose a half filled form when they click a menu. :: Add a canDeactivate guard that asks for confirmation, and optionally save a draft.
  > Simple: Also handle closing the browser tab with the beforeunload event, which the router cannot see.
  > 🧩 **Example:**
  > `export const unsavedGuard: CanDeactivateFn<{ form: FormGroup }> = cmp =>`
  > `!cmp.form.dirty || confirm('Discard your changes?');`
  > 🎤 **Say it in the interview:** I would add a canDeactivate guard that asks before leaving when the form is dirty, and consider auto saving a draft.
  > ❓ **Likely follow-up:** Should the guard apply after saving? No; mark the form pristine after a successful save.
Many requests fail at once with 401. What is your design? :: An interceptor that performs a single shared refresh, queues the others, retries once and signs out on failure.
  > Simple: The access token expired and several calls were in flight. The design must refresh once.
  > 🎤 **Say it in the interview:** An interceptor catches 401, starts one refresh that others wait on, retries the failed requests once with the new token, and redirects to login if the refresh fails.
  > ❓ **Likely follow-up:** Where is the refresh token kept? Preferably in a secure HttpOnly cookie, or handled by an identity library.
The first load takes 8 seconds. Plan the fix. :: Analyse bundles, lazy load routes, @defer heavy parts, replace large libraries, compress and cache, optimise images, consider SSR or prerendering, and set budgets.
  > Simple: Work out where the time goes: server response, download size, parsing or waiting for API data. A Lighthouse report and the Network waterfall answer this.
  > 🎤 **Say it in the interview:** I would measure first, then reduce the initial bundle with lazy routes and defer, remove heavy dependencies, enable compression and caching, optimise images, load data in parallel and consider SSR, and finally set budgets to keep it fast.
  > ❓ **Likely follow-up:** What would you do first? Whatever the measurement shows is the largest, often an eagerly loaded heavy library.
Two components must share data but are not related. :: A service holding signals, provided at the nearest level both can reach.
  > Simple: Neither can pass inputs to the other. Give them a meeting point: a service. Provide it at the root, or at the closest common parent if the state should disappear with that screen.
  > 🎤 **Say it in the interview:** I would use a shared service holding signals, with methods to change the state, provided at the appropriate level.
  > ❓ **Likely follow-up:** Why not events through the root component? It couples unrelated components and grows messy.
You must show different menus by role. :: Keep roles in an auth service, use a structural directive or @if for menus, canMatch for routes, and enforce on the server.
  > Simple: Separate three concerns: show (hide menu items), navigate (guard routes), protect (API checks).
  > 🎤 **Say it in the interview:** I would keep roles from the token or profile in an auth service, render menus conditionally, guard lazy routes with canMatch and make sure the API enforces the same rules.
  > ❓ **Likely follow-up:** Roles change while signed in? Refresh the token or profile and recompute; the server remains the authority.
A form has fields that appear based on earlier answers. :: Reactive or signal forms with conditional validators; add and remove controls or disable them, and test each path.
  > Simple: The trap is that a hidden but still required field keeps the form invalid and the user cannot see why. Disable or remove hidden controls.
  > 🎤 **Say it in the interview:** I would model the form in code, enable and disable or add and remove controls when the deciding value changes, apply conditional validators and test each branch.
  > ❓ **Likely follow-up:** What must you call after changing validators? updateValueAndValidity.
It works with ng serve but refresh gives 404 on the server. :: The server must return index.html for unknown routes.
  > Simple: The development server already returns index.html for any path. A production server looks for a real folder called orders unless told otherwise.
  > 🎤 **Say it in the interview:** The server needs a fallback rule that returns index.html for application routes. I would also check the base href if the app is hosted in a sub folder.
  > ❓ **Likely follow-up:** What should still return 404? Missing static files and unknown API paths.
A teammate wants to put all state in one global store. Your view? :: Keep state as local as possible; global store only for data shared across features. Explain the cost in code and coupling.
  > Simple: Disagree with respect and with reasons. Show where a store helps and where it adds only ceremony.
  > 🎤 **Say it in the interview:** I would keep state at the lowest level that needs it and use a store for shared, complex, cross feature data. I would suggest agreeing simple criteria as a team rather than a blanket rule.
  > ❓ **Likely follow-up:** What if the team still chooses it? Follow the decision, keep slices by feature and review after some time.
You inherit an Angular 14 app. How do you modernise it? :: Add tests around key flows, upgrade one major at a time, then migrate gradually to standalone, control flow, inject, signals and zoneless, using the CLI migrations.
  > Simple: Do not rewrite. Protect behaviour first, then move in small, releasable steps so the business keeps receiving features.
  > 🎤 **Say it in the interview:** I would add tests for critical flows, upgrade one major version at a time, then migrate gradually to standalone, control flow, inject, signals and zoneless using the CLI migrations, releasing in small increments.
  > ❓ **Likely follow-up:** What is the biggest risk? Unmaintained third party libraries blocking an upgrade.
A third party chart library redraws too often. :: Create it once in afterNextRender, update it in an effect, destroy it with DestroyRef.
  > Simple: Creating the chart in a hook that runs on every check rebuilds it constantly. Create once, update when data changes, destroy once.
  > 🧩 **Example:**
  > `private chart?: Chart;`
  > `constructor() {`
  > `afterNextRender(() => { this.chart = new Chart(this.el.nativeElement); this.chart.setData(this.data()); });`
  > `effect(() => this.chart?.setData(this.data()));`
  > `inject(DestroyRef).onDestroy(() => this.chart?.destroy());`
  > 🎤 **Say it in the interview:** I would initialise it once after render, push updates only when the data signal changes and dispose it on destroy.
  > ❓ **Likely follow-up:** And if data changes very rapidly? Throttle updates.
Production has an error you cannot reproduce. :: Add a global ErrorHandler and an interceptor that log context and correlation ids to monitoring, upload source maps privately, and release the fix behind a flag.
  > Simple: You need information from where it happens: the route, user action, browser, version and the request id that links to server logs. Never log passwords, tokens or personal data.
  > 🎤 **Say it in the interview:** I would add centralised error handling with context and correlation ids, review monitoring such as Application Insights, use private source maps to read stack traces, then reproduce with the same conditions and fix behind a flag.
  > ❓ **Likely follow-up:** How do you confirm the fix? Watch the error rate after release.
Interviewer: "Why was this screen built with two components :: Container loads data and handles actions; presentational part only takes inputs and emits outputs, so it is reusable and easy to test.
  > Simple: The container knows where data comes from; the presentational component knows how it looks. The second can be reused with other data and tested by simply setting inputs.
  > 🎤 **Say it in the interview:** To separate data handling from display. The container talks to services, the presentational component only uses inputs and outputs, which improves reuse and testing.
  > ❓ **Likely follow-up:** When is it overkill? For a tiny screen with no reuse.
A button is clicked twice and creates two orders. :: Disable while saving, use exhaustMap, and make the server idempotent with a request key.
  > Simple: The user cannot tell that the first click worked. Fix the experience and protect the server, because a network retry can also duplicate.
  > 🎤 **Say it in the interview:** I would disable the button and show progress while saving, ignore repeated submits with exhaustMap, and have the server use an idempotency key so duplicates are rejected.
  > ❓ **Likely follow-up:** Why is the front end fix not enough? Requests can be repeated by retries or other clients.
Translations and dates must follow the user's language. :: Use Angular i18n (build per language) or a runtime library, plus locale data for pipes; avoid joining sentences from pieces.
  > Simple: Sentences are not built the same way in every language, so joining pieces such as "You have " + n + " items" fails. Translate whole messages with placeholders.
  > 🎤 **Say it in the interview:** I would use Angular's i18n or a runtime translation library, register locale data for date and currency pipes, externalise all text with placeholders and test with longer languages for layout.
  > ❓ **Likely follow-up:** Built in i18n or runtime library? Built in gives one fast build per language; a runtime library allows switching without reloading. CHAPTER 19
