# Book · More Angular topics
track: angular
order: 51
tags: book
source: Shan's Angular Book (Books section)

How do you create components dynamically? :: In the template use NgComponentOutlet; in code use ViewContainerRef.createComponent. Typical uses: dashboards, dialogs, plug in widgets.
  > `<ng-container *ngComponentOutlet="widget(); inputs: { title: 'Sales' }" />`
  > `// in code`
  > `private host = viewChild.required('host', { read: ViewContainerRef });`
  > `open() {`
  > `const ref = this.host().createComponent(AlertComponent);`
  > `ref.setInput('message', 'Saved');`
  > Simple: Normally you write the tag in a template, so Angular knows in advance. In a dashboard where the user chooses which widgets to add, you do not know until run time. Dynamic creation solves this: you hand Angular a component class and it creates it.
  > 🎤 **Say it in the interview:** I use NgComponentOutlet in templates, or ViewContainerRef createComponent in code, and pass data with setInput. It is useful for dialogs, dashboards and plug in layouts.
  > ❓ **Likely follow-up:** Who destroys it? The view container when its host is destroyed, or you call destroy on the component reference.
How are animations done in current Angular? :: Use CSS with the animate.enter and animate.leave template attributes. The older @angular/animations package (trigger, state, transition) is deprecated but still found in projects.
  > `@if (open()) { <div animate.enter="slide-in" animate.leave="fade-out">Panel</div> }`
  > Simple: The browser already animates well with CSS. The only difficulty is leaving: when @if becomes false the element disappears immediately. animate.leave keeps it until the exit animation finishes.
  > 🎤 **Say it in the interview:** Current Angular uses CSS animations with animate.enter and animate.leave. The older animations package with triggers and states is deprecated, though many projects still use it.
  > ❓ **Likely follow-up:** Which properties animate cheaply? transform and opacity, because they avoid layout recalculation.
How do you make an app work offline? :: Add the service worker with ng add @angular/pwa. It caches the app shell and data according to ngsw-config.json.
  > `first visit:`
  > `files cached`
  > `worker`
  > `intercepts requests`
  > `offline: served`
  > `from cache`
  > Simple: A service worker is a script that sits between your app and the network. It can answer a request from its own cache when there is no connection. A progressive web app can also be installed like a phone app.
  > 🎤 **Say it in the interview:** I add Angular's service worker with ng add @angular/pwa and configure which assets and API data to cache. I use SwUpdate to tell users when a new version is ready.
  > ❓ **Likely follow-up:** What is the common problem? Users seeing an old cached version, so the update flow must be handled.
What are route preloading, nested routes and route data? :: Preloading downloads lazy chunks after start. With input binding, route params and data arrive as component inputs.
  > `provideRouter(routes, withPreloading(PreloadAllModules), withComponentInputBinding());`
  > `{ path: 'admin', component: AdminShell, data: { title: 'Admin' },`
  > `children: [ { path: 'users', component: Users } ] } // AdminShell has <router-outlet>`
  > Simple: Preloading is fetching the next chapter while the reader is on this one. Nested routes keep a shared layout, such as an admin sidebar, while only the inner part changes. Route data attaches fixed information to a route, such as a page title or a required role.
  > 🎤 **Say it in the interview:** Preloading downloads lazy routes in the background, child routes render inside a parent's router-outlet, and the data property passes static information to a route.
  > ❓ **Likely follow-up:** How does a guard read a required role? From the route's data object.
How do you write a custom async validator? :: Compare them side by side:
  > `function uniqueEmail(api: UserApi): AsyncValidatorFn {`
  > `return control => timer(300).pipe(`
  > `switchMap(() => api.exists(control.value)),`
  > `map(found => found ? { taken: true } : null),`
  > `catchError(() => of(null)));`
  > `}`
  > Simple: Some rules can only be checked by the server, such as "this email is already registered". The validator returns something that answers later. While waiting, the control's status is PENDING. The small delay avoids calling the server on every keystroke.
  > 🎤 **Say it in the interview:** An async validator returns an Observable or Promise that resolves to null or an error object. I debounce inside it and show a checking state while the control is pending.
  > ❓ **Likely follow-up:** How can you reduce calls further? Set updateOn to blur so validation runs when the user leaves the field. CHAPTER 13
