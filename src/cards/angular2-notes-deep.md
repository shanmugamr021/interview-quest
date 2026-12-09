# More Angular topics
track: angular
order: 51
source: Angular Notes (reworded)

How do you create a new Angular project and run it? :: Install the CLI with npm, run ng new, then ng serve to start the dev server.
How do you add Bootstrap to a project? :: npm install bootstrap, then add its CSS file to the styles array in angular.json (or import it in styles.css).
How do you generate a component quickly? :: ng generate component name, shortened to ng g c name.
What selector types can a component use? :: Element selectors (app-xyz), attribute selectors ([app-xyz]) and class selectors (.app-xyz).
~~ duplicate, kept as: What is a template reference variable? (book-angular-04-component-communication.md)
What are the four kinds of binding? :: Interpolation, property binding, event binding and two-way binding.
What is a token in Angular DI? :: The key the injector uses to find a dependency. It can be a class, a string or an InjectionToken.
~~ duplicate, kept as: What is an InjectionToken? (book-angular-15-advanced-dependency-injection-and-archit.md)
What are the provider types? :: useClass, useValue, useExisting and useFactory.
What does useFactory allow? :: Building a dependency with a function that can use other injected services.
~~ duplicate, kept as: useClass, useValue, useFactory, useExisting (book-angular-15-advanced-dependency-injection-and-archit.md)
Where can services be provided? :: In root (providedIn: 'root'), in a component's providers, or in a route's providers.
How does Angular routing get configured? :: Define a Routes array and register it with provideRouter (or RouterModule.forRoot).
How do you navigate in code? :: Inject Router and call navigate or navigateByUrl.
How do you style the active router link? :: Use routerLinkActive with a CSS class name.
How do you pass route parameters? :: Define a path like users/:id and read it with ActivatedRoute or an input bound to the route.
Snapshot versus observable route params? :: The snapshot reads the value once. The paramMap observable updates when the same component is reused with a new id.
How do you read query parameters? :: ActivatedRoute.queryParamMap, and set them with queryParams in navigation.
~~ duplicate, kept as: What are route preloading, nested routes and route data? (book-angular-12-more-angular-topics.md)
~~ duplicate, kept as: What are route guards and resolvers? (book-angular-06-routing.md)
Main kinds of guards? :: CanActivate, CanActivateChild, CanDeactivate, CanMatch and Resolve.
~~ duplicate, kept as: CanActivate, CanMatch, CanDeactivate, resolvers (book-angular-16-advanced-rxjs-http-and-routing.md)
What does a Resolve do? :: Fetches data before the route activates so the component already has it.
~~ duplicate, kept as: CanActivate, CanMatch, CanDeactivate, resolvers (book-angular-16-advanced-rxjs-http-and-routing.md)
How is an Observable different from a plain function? :: It can emit many values over time and nothing runs until you subscribe.
How do you avoid memory leaks with subscriptions? :: Unsubscribe in ngOnDestroy, use the async pipe, or takeUntilDestroyed.
Template-driven approach in short? :: Build the form with directives like ngModel in the template and let Angular create the controls.
How do you submit a template-driven form? :: Bind (ngSubmit) on the form and read the NgForm value.
Reactive forms in short? :: Define FormGroup and FormControl in code and bind them to the template.
How do you build forms with less code? :: FormBuilder.
What is a custom pipe? :: A class with @Pipe and a transform method for display formatting.
~~ duplicate, kept as: Pure and impure pipes: difference (book-angular-20-more-angular-topics-interviewers-ask.md)
~~ duplicate, kept as: What does the async pipe do? (book-angular-20-more-angular-topics-interviewers-ask.md)
How do you call an API? :: Provide HttpClient, inject it in a service and use get, post, put and delete, then subscribe or use the async pipe.
What are interceptors for? :: Adding auth headers, logging, retries and global error handling on every request.
What are dynamic components? :: Components created at runtime with ViewContainerRef.createComponent instead of declared in a template.
What is a module in Angular? :: A class marked with @NgModule that groups declarations, imports, providers and exports.
~~ duplicate, kept as: What is lazy loading? (book-angular-06-routing.md)
~~ duplicate, kept as: What is lazy loading? (book-angular-06-routing.md)
~~ duplicate, kept as: What are standalone components? (book-angular-11-modern-angular-extra-often-asked-now.md)
What is Angular SSR (Universal)? :: Rendering the app on the server to send ready HTML for faster first paint and better SEO.
~~ duplicate, kept as: What are signals? (book-angular-11-modern-angular-extra-often-asked-now.md)
Writable versus computed signals? :: A writable signal is set or updated directly. A computed signal derives its value from others and caches it.
What does a signal effect do? :: Runs code whenever the signals it reads change, with an optional cleanup function.
What are signal inputs and outputs? :: input() and output() functions that replace @Input and @Output with signal-based versions.
What are signal queries? :: viewChild and contentChild functions that return signals for child elements or components.
~~ duplicate, kept as: How does change detection work? What is OnPush? (book-angular-11-modern-angular-extra-often-asked-now.md)
~~ duplicate, kept as: How does change detection work? What is OnPush? (book-angular-11-modern-angular-extra-often-asked-now.md)
What are deferrable views? :: @defer blocks that load part of a template lazily, with placeholder, loading and error states.
What is the new control flow syntax? :: Built-in @if, @for and @switch blocks that replace *ngIf, *ngFor and *ngSwitch.
CSR versus SSR versus SSG? :: Client-side rendering builds pages in the browser. SSR renders per request on the server. SSG renders pages once at build time.
What is client hydration? :: The browser reuses server-rendered HTML and attaches event handling instead of rebuilding it.
What are animations in Angular? :: A module that uses triggers, states and transitions to animate elements.
What do service workers add? :: Offline support and caching, making the app a progressive web app.
What tools does Angular testing use? :: Jasmine for tests, Karma or Jest as the runner, and TestBed to configure components and services.
What is TestBed? :: Angular's test utility that creates a test module to build and inject components and services.
How do you test a service? :: Configure TestBed or create it directly, call methods and assert, using spies for dependencies.
How do you test a component? :: Create it with TestBed, call detectChanges, query the DOM and assert on text and events.
~~ duplicate, kept as: What is NgRx (state management)? (book-angular-11-modern-angular-extra-often-asked-now.md)
What are NgRx selectors and effects? :: Selectors read slices of state. Effects handle side effects like API calls and dispatch new actions.
~~ duplicate, kept as: What is content projection (ng-content)? (book-angular-04-component-communication.md)
What is a host element? :: The element a component's selector creates, styled or bound with :host and host bindings.
What are common RxJS operators? :: map, filter, switchMap, mergeMap, concatMap, debounceTime, distinctUntilChanged, catchError and take.
~~ duplicate, kept as: switchMap, mergeMap, concatMap, exhaustMap (book-angular-16-advanced-rxjs-http-and-routing.md)
