# Book · More Angular topics interviewers ask
track: angular
order: 59
tags: book
source: Shan's Angular Book (Books section)

What is the full order of lifecycle hooks? :: ngAfterContentChecked after each content check
  > _**Hook**: Runs_
  > **ngOnChanges**: before init and when an input changes
  > **ngOnInit**: once, after first inputs
  > **ngDoCheck**: every change detection
  > **ngAfterContentInit**: once, projected content ready
  > **ngAfterViewInit**: once, own view ready
  > **ngAfterViewChecked**: after each view check
  > **ngOnDestroy**: before removal
  > `constructor`
  > `OnChanges`
  > `OnInit`
  > `content`
  > `hooks`
  > `view`
  > Simple: Think of building a house: the plot (constructor), materials delivered (inputs), construction starts (init), furniture the owner brought is placed (content), rooms are ready (view), then demolition (destroy). Checked hooks run very often, so keep them cheap. Clean up timers and subscriptions at destroy.
  > 🎤 **Say it in the interview:** Constructor, OnChanges, OnInit, DoCheck, the content hooks, the view hooks and finally OnDestroy.
  > ❓ **Likely follow-up:** Where is a ViewChild first safe to use? In ngAfterViewInit, or read it as a signal query.
What are @if, @for, @switch and @let? :: Built in template syntax that replaces the old structural directives.
  > `@if (user(); as u) { <p>{{ u.name }}</p> } @else { <p>Sign in</p> }`
  > `@for (item of items(); track item.id) { <li>{{ item.name }}</li> }`
  > `@empty { <li>No items</li> }`
  > `@switch (status()) { @case ('done') { <span>Done</span> } @default { <span>Open</span> } }`
  > `@let total = price() * qty();`
  > Simple: No imports are needed, the syntax reads like code and track is required in @for, which prevents the common mistake of redrawing every row. @let names a value inside the template. Expect to be asked to convert *ngIf and *ngFor to this form.
  > 🎤 **Say it in the interview:** They are the built in control flow blocks, faster and clearer than the structural directives, with mandatory tracking in loops.
  > ❓ **Likely follow-up:** How do you migrate existing templates? ng generate @angular/core:control-flow.
What are input(), output() and model()? :: Signal based component communication. }
  > _**export class Rating {**: // read: value()_
  > `value = input(0);`
  > `name = input.required<string>();  // this.rated.emit(5)`
  > `rated = output<number>();         // two way: [(open)]="show"`
  > `open = model(false);`
  > Simple: input() gives a read only signal, so computed can react to it without ngOnChanges. output() replaces @Output with EventEmitter. model() is an input the child can also write, which powers two way binding. Older code uses decorators, so know both.
  > 🎤 **Say it in the interview:** input provides signal inputs, output declares events and model creates a two way bindable signal.
  > ❓ **Likely follow-up:** How do you transform an input? input(false, { transform: booleanAttribute }).
What does the async pipe do? :: It subscribes to an Observable or Promise in the template, returns the latest value and unsubscribes when the view is destroyed.
  > `@if (users$ | async; as users) { {{ users.length }} users }`
  > Simple: Without it you subscribe in the class, store the value and remember to unsubscribe. The pipe does all three and marks the view for update. Using it several times on a cold request Observable sends several requests, so capture it once with as or share it.
  > 🎤 **Say it in the interview:** The async pipe handles subscription, latest value, change marking and cleanup.
  > ❓ **Likely follow-up:** What is the signal alternative? toSignal in the class.
Which RxJS operators should you know? :: distinctUntilChanged ignores repeats this.term.valueChanges.pipe(
  > _**Operator**: Does_
  > **map**: transforms each value
  > **filter**: drops values
  > **tap**: side effect, no change
  > **debounceTime**: waits for a pause
  > **switchMap**: cancels previous inner request
  > **catchError**: handles failure
  > **finalize**: runs at the end
  > **takeUntilDestroyed**: ends with the component
  > `debounceTime(300), distinctUntilChanged(),`
  > `switchMap(q => this.api.search(q).pipe(catchError(() => of([])))),`
  > `takeUntilDestroyed(this.destroyRef))`
  > `.subscribe(r => this.results.set(r));`
  > Simple: An Observable is a conveyor belt and operators are stations along it. Nothing moves until someone subscribes. Note where catchError sits: inside switchMap, so one failed search does not end the whole stream.
  > 🎤 **Say it in the interview:** I commonly use map, filter, tap, debounceTime, distinctUntilChanged, switchMap, catchError and takeUntilDestroyed.
  > ❓ **Likely follow-up:** What does of do? Creates an Observable from given values.
Pure and impure pipes: difference :: A pure pipe (default) runs only when its input reference changes. An impure one runs on every check.
  > `@Pipe({ name: 'activeOnly', pure: false })`
  > Simple: If you push into an array, a pure pipe does not rerun because the array is the same object. Making it impure "fixes" this but may run hundreds of times. The better fix is a new array, or a computed signal.
  > 🎤 **Say it in the interview:** Pure pipes are memoised on input changes; impure pipes run each change detection and can hurt performance.
  > ❓ **Likely follow-up:** Is async pure? No, it is impure by design.
What is view encapsulation? :: It controls whether component styles leak out.
  > _**Mode**: Behaviour_
  > **Emulated (default)**: scoped by added attributes
  > **ShadowDom**: uses browser shadow DOM
  > **None**: styles are global
  > Simple: By default two components can both style .title without clashing. Use :host to style the component's own element. ::ng-deep pierces the boundary and is best avoided; prefer CSS variables that children read.
  > 🎤 **Say it in the interview:** Emulated scopes styles by attributes, ShadowDom uses native isolation and None applies them globally.
  > ❓ **Likely follow-up:** What does :host select? The element of the current component.
How do you react to host events and set host bindings? :: Compare them side by side:
  > `@Component({`
  > `selector: 'app-drop',`
  > `template: '<ng-content />',`
  > `host: { '(dragover)': 'over($event)', '[class.active]': 'active()' }`
  > `})`
  > Simple: The host object is the recommended way. @HostListener and @HostBinding are the older decorator forms that you will see in existing code. They let a component or directive affect the element it sits on.
  > 🎤 **Say it in the interview:** I declare host listeners and bindings in the host metadata, formerly HostListener and HostBinding.
  > ❓ **Likely follow-up:** Where is this most used? In attribute directives.
ElementRef and Renderer2: why not touch the DOM directly? :: ElementRef gives the element; Renderer2 changes it through Angular's abstraction.
  > Simple: Direct DOM code can break server rendering, where there is no browser document, and setting innerHTML yourself bypasses Angular's protection. Prefer template bindings first. If you must measure or call a library, do it in afterNextRender, which runs only in the browser.
  > 🎤 **Say it in the interview:** I prefer bindings; when DOM access is necessary I use it carefully, in render callbacks, to stay safe with SSR and XSS.
  > ❓ **Likely follow-up:** Which API runs only in the browser after rendering? afterNextRender.
What is the difference between standalone and NgModule :: Compare them side by side:
  > `// standalone`
  > `bootstrapApplication(App, { providers: [provideRouter(routes), provideHttpClient()] });`
  > `// module based`
  > `platformBrowser().bootstrapModule(AppModule);`
  > Simple: Standalone components list their own imports, so you can see what each needs, and lazy loading works per component. Application wide services are configured with provide... functions. Many existing projects still use modules, and both can live together during migration.
  > 🎤 **Say it in the interview:** Standalone apps bootstrap a component with provider functions, removing the need for NgModules.
  > ❓ **Likely follow-up:** How do you lazy load a standalone component? loadComponent: () => import('./x').then(m => m.X).
How do you handle environment settings and secrets? :: Use build configurations with file replacements, or load a configuration file at startup. Never put secrets in the front end.
  > Simple: Everything shipped to the browser can be read by the user. An API URL is fine; a private key is not. Loading settings at run time lets one build move from test to production unchanged; do it with an app initializer.
  > 🎤 **Say it in the interview:** Public settings go in environment files or runtime config; secrets stay on the server.
  > ❓ **Likely follow-up:** Which function runs work before startup? provideAppInitializer.
How do you handle global errors and logging? :: Provide a custom ErrorHandler for unexpected errors and an interceptor for HTTP errors.
  > `@Injectable()`
  > `export class AppErrors implements ErrorHandler {`
  > `handleError(e: unknown) { console.error(e); /* send to monitoring */ }`
  > `}`
  > `// providers: [{ provide: ErrorHandler, useClass: AppErrors }]`
  > Simple: Think in two nets: expected failures (a 404, validation) are handled near the feature with a helpful message; unexpected ones fall to the global handler, which records them. Do not log tokens or personal data.
  > 🎤 **Say it in the interview:** A global ErrorHandler plus an HTTP interceptor, with local handling for expected cases.
  > ❓ **Likely follow-up:** Which Azure service can collect these? Application Insights.
Predict the output: Observable timing :: Output: A, 1, B, P.
  > `console.log('A');`
  > `of(1).subscribe(v => console.log(v));`
  > `Promise.resolve().then(() => console.log('P'));`
  > `console.log('B');`
  > Simple: An Observable is not automatically asynchronous: of delivers immediately during subscribe. A promise callback always waits for the current code to finish. Whether an Observable is synchronous depends on its source.
  > 🎤 **Say it in the interview:** of emits synchronously, so 1 appears before B, and the promise runs last.
  > ❓ **Likely follow-up:** Does a BehaviorSubject emit immediately to a new subscriber? Yes, its current value. CHAPTER 21 JavaScript core (asked in every front end interview) Angular and React are both JavaScript underneath. Many interviews start here, and weak answers here end the round early. Learn these before the framework questions.
