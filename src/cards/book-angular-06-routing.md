# Book · Routing
track: angular
order: 45
tags: book
source: Shan's Angular Book (Books section)

What is routing and how do you set it up? :: export const routes: Routes = [ ]; // app.config.ts providers: [provideRouter(routes)] // older: RouterModule.forRoot(routes)
  > `{ path: '', component: Home },`
  > `{ path: 'users/:id', component: UserPage },`
  > `{ path: 'admin', loadComponent: () => import('./admin').then(m => m.Admin) },`
  > `{ path: '**', component: NotFound }  // keep last`
  > Simple: The routes array is a table: address pattern on the left, component on the right. Angular reads it top to bottom and takes the first match, which is why the wildcard ** must be last. :id is a blank to be filled in: /users/7 gives id = 7.
  > 🎤 **Say it in the interview:** Routing maps URLs to components so the user can navigate without page reloads. I define a routes array, register it with provideRouter, place router-outlet in the template and navigate with routerLink or the Router service.
  > ❓ **Likely follow-up:** What is pathMatch full? It requires the whole remaining URL to match, mostly used on an empty path redirect so it does not match everything.
What is router-outlet? :: A placeholder in the template where the matched component is inserted. Child routes use a nested outlet.
  > _**Header**: stays on every page_
  > **router-outlet**: the component for the current URL
  > **Footer**: stays on every page
  > Simple: It marks where the routed component should appear. Header and menu stay outside it, so they are not recreated on navigation. A section with its own tabs has a second outlet inside it for child routes.
  > 🎤 **Say it in the interview:** router-outlet is the placeholder where the router renders the component that matches the current URL. Nested outlets are used for child routes.
  > ❓ **Likely follow-up:** Can there be two outlets side by side? Yes, using named outlets, though child routes are more common.
What are router links? :: Navigation without a page reload. Read parameters with ActivatedRoute (paramMap, queryParamMap) or bind them to inputs with withComponentInputBinding().
  > `<a routerLink="/users" routerLinkActive="active">Users</a>`
  > `<a [routerLink]="['/users', user.id]" [queryParams]="{ tab: 'info' }">Open</a>`
  > `private router = inject(Router);`
  > `this.router.navigate(['/users', 7]);`
  > Simple: A normal href asks the server for a page and restarts the app, losing all state. routerLink changes the address inside the browser and swaps the component. Two kinds of values travel in a URL: route parameters identify a thing (/users/7), query parameters adjust the view (?tab=info&page=2).
  > 🎤 **Say it in the interview:** routerLink navigates inside the application without reloading. From code I use Router.navigate. Parameters are read from ActivatedRoute or bound directly to inputs.
  > ❓ **Likely follow-up:** snapshot or observable for parameters? The snapshot reads once; subscribe (or use inputs) if the parameter can change while the component stays on screen.
What is lazy loading? :: Downloading a feature's code only when its route is visited, which makes the first load smaller. Use loadComponent or loadChildren. @defer blocks lazy load parts of a template.
  > `@defer (on viewport) { <heavy-chart /> }`
  > `@placeholder { <p>Chart will load here</p> }`
  > `first visit:      user opens  admin chunk  admin page`
  > _**main bundle only**: /admin · downloads_
  > Simple: Why should a normal user download the admin screens they will never open? Lazy loading splits the code into several files. The first visit downloads the essential one; others arrive when needed. The trade off: a short wait on first entry to that route. Preloading can fetch lazy chunks quietly after start up.
  > 🎤 **Say it in the interview:** Lazy loading loads feature code only when it is needed, using loadComponent or loadChildren in routes, and @defer in templates. It reduces the initial bundle and speeds up start up.
  > ❓ **Likely follow-up:** How do you verify it works? Check the build output for separate chunks and watch the browser Network tab when navigating.
What are route guards and resolvers? :: Guards decide whether navigation is allowed (canActivate, canActivateChild, canDeactivate, canMatch). A resolver loads data before the component is shown.
  > `export const authGuard: CanActivateFn = () => {`
  > `return inject(AuthService).isLoggedIn() || inject(Router).createUrlTree(['/login']);`
  > `};`
  > `{ path: 'admin', component: Admin, canActivate: [authGuard] }`
  > Simple: A guard is a doorkeeper: before the route opens it answers yes, no, or "go elsewhere". A resolver is a waiter who brings the data before you sit down, so the page does not appear empty. A canDeactivate guard protects against leaving, for example "You have unsaved changes. Leave anyway?"
  > 🎤 **Say it in the interview:** Guards control whether navigation is allowed, for example to protect pages for signed in users or warn about unsaved changes. Resolvers fetch data before the component is activated.
  > ❓ **Likely follow-up:** Do guards secure the data? No. Anyone can call the API directly, so the server must check permissions. CHAPTER 7
