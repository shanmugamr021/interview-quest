# Book · Advanced: dependency injection and architecture
track: angular
order: 54
tags: book
source: Shan's Angular Book (Books section)

How does Angular resolve a dependency? :: It looks up the element injectors first, then the environment injectors up to root and platform, and throws if nothing is found.
  > Simple: There are two chains. First the element chain: this component, then its parents in the template. Then the environment chain: route providers, root, platform. The first provider found wins, which is how a child can override a parent.
  > 🎤 **Say it in the interview:** Angular searches the element injector hierarchy first and then the environment injectors up to root and platform, using the first matching provider, otherwise it throws a NullInjectorError.
  > ❓ **Likely follow-up:** How would you debug a wrong instance? Check providers arrays on components and routes; Angular DevTools shows the injector tree.
What do optional, self, skipSelf and host do? :: optional returns null instead of failing; self looks only here; skipSelf starts at the parent; host stops at the host element.
  > `inject(Parent, { optional: true, skipSelf: true });`
  > Simple: They change where to search and what happens on failure. A common case: a menu item that works alone but cooperates with a parent menu if there is one: inject(Menu, { optional: true }).
  > 🎤 **Say it in the interview:** These are resolution modifiers: optional returns null if not found, self limits to the current injector, skipSelf starts from the parent and host limits the search to the host element.
  > ❓ **Likely follow-up:** Why use skipSelf in a module or service? To detect whether a parent instance already exists.
What is an InjectionToken? :: A key for values that are not classes, such as configuration.
  > `export const API_URL = new InjectionToken<string>('API_URL');`
  > `providers: [{ provide: API_URL, useValue: '/api' }]`
  > Simple: Classes can serve as their own key. A string URL or an interface cannot, because interfaces disappear at run time and strings would clash. A token object is a unique key.
  > 🧩 **Example:**
  > `class UserApi { private base = inject(API_URL); }`
  > 🎤 **Say it in the interview:** An InjectionToken is a unique key used to inject non class dependencies such as configuration values or interfaces, with type safety.
  > ❓ **Likely follow-up:** Can a token provide a default? Yes, with a factory in its options.
useClass, useValue, useFactory, useExisting :: Compare them side by side:
  > _**Provider**: Gives_
  > **useClass**: an instance of a class
  > **useValue**: a fixed value
  > **useFactory**: result of a function
  > **useExisting**: an alias to another token
  > Simple: useClass builds something, useValue hands over something ready, useFactory runs logic to decide, useExisting is another name for the same object.
  > 🧩 **Example:**
  > `{ provide: Logger, useFactory: () => inject(ENV).prod ? new ServerLogger() : new ConsoleLogger() }`
  > 🎤 **Say it in the interview:** These are the ways to configure a provider: a class, a value, a factory for run time decisions and an alias to an existing token.
  > ❓ **Likely follow-up:** useClass or useExisting for the same class? useClass makes another instance; useExisting reuses the one already created.
What is a multi provider? :: multi: true collects several values under one token, for example plug ins or legacy interceptors.
  > Simple: Normally a later provider replaces an earlier one. With multi: true they are collected into an array, so independent features can each add an entry.
  > 🎤 **Say it in the interview:** A multi provider lets several providers contribute to a single token, and injection returns an array of all of them.
  > ❓ **Likely follow-up:** Where have you seen it? Validators, app initialisers and class based HTTP interceptors.
What is an injection context? :: The time when inject() may be called: constructors, field initialisers, factories, guards and interceptors. Elsewhere use runInInjectionContext.
  > Simple: inject() works only while Angular is constructing something, because it needs to know which injector to ask. Calling it inside a click handler fails. The usual fix is to inject into a field first and use the field later.
  > 🎤 **Say it in the interview:** An injection context is the period during which inject can be called, such as constructors, field initialisers and provider factories. Outside it I use runInInjectionContext or inject earlier into a field.
  > ❓ **Likely follow-up:** What error appears? NG0203, inject must be called from an injection context.
What is DestroyRef and takeUntilDestroyed? :: Compare them side by side:
  > `this.stream$.pipe(takeUntilDestroyed()).subscribe(); // in an injection context`
  > `inject(DestroyRef).onDestroy(() => socket.close());`
  > Simple: Cleanup used to require a destroy$ Subject and ngOnDestroy in every component. These tools tie cleanup to the owner's life in one line.
  > 🎤 **Say it in the interview:** DestroyRef lets me register cleanup callbacks, and takeUntilDestroyed completes an observable when the component or service is destroyed, preventing leaks.
  > ❓ **Likely follow-up:** Using it inside ngOnInit? Pass the DestroyRef explicitly, because that method is not an injection context.
When would you provide a service at component or route level? :: When each instance or feature needs its own state that dies with it.
  > Simple: Suppose two order editors are open side by side. A root service would give both the same draft, so typing in one changes the other. Providing the service on the component gives each its own, destroyed together with it.
  > 🎤 **Say it in the interview:** When state must be isolated per component or feature and should be released when it is destroyed, I provide the service at component or route level instead of root.
  > ❓ **Likely follow-up:** Are route level services destroyed on leaving? Not automatically by default; route injectors can be kept, so check the behaviour in your version.
How do you structure a large application? :: By feature, with core, shared and lazy features folders, smart and presentational components, a data access layer per feature, and rules that stop features importing each other.
  > `app`
  > _**core**: http · shared · features_
  > **auth**: ui parts · orders
  > `features`
  > `admin`
  > Simple: Group by business feature, not by file type. Everything about orders lives together, so a team can change it without touching admin. shared holds dumb, reusable pieces; core holds app wide singletons.
  > 🎤 **Say it in the interview:** I organise by feature with lazy loaded routes, keep core services and shared UI separate, split container and presentational components, give each feature a data access layer and enforce dependency boundaries.
  > ❓ **Likely follow-up:** How are boundaries enforced? Lint rules, for example in an Nx workspace, or path rules checked in the pipeline.
What are content projection and ng-template used for? :: ng-content places the parent's markup inside a component; ng-template with NgTemplateOutlet lets the parent supply a template that the child renders with data.
  > Simple: ng-content shows what the parent wrote, once. A template is a blueprint that the child can stamp many times with its own data, which is how a reusable table lets the parent decide how each cell looks.
  > 🧩 **Example:**
  > `<app-table [rows]="users">`
  > `<ng-template #cell let-user><b>{{ user.name }}</b></ng-template>`
  > `</app-table>`
  > `// inside table: <ng-container *ngTemplateOutlet="cell(); context: { $implicit: row }" />`
  > 🎤 **Say it in the interview:** ng-content projects parent markup into a slot, while ng-template with NgTemplateOutlet lets the child render a parent supplied template with context, which is ideal for customisable lists and tables.
  > ❓ **Likely follow-up:** What is ng-container? A grouping element that adds nothing to the DOM.
What is a host directive? :: A way to attach existing directives to a component: hostDirectives: [TooltipDirective], giving composition without inheritance.
  > Simple: Instead of inheriting from a base class to gain tooltip or disable behaviour, a component can attach existing directives to itself. This is composition built into the framework.
  > 🎤 **Say it in the interview:** Host directives apply standalone directives to a component or directive automatically, with selected inputs and outputs exposed, promoting reuse without inheritance.
  > ❓ **Likely follow-up:** Must they be standalone? Yes.
What is ControlValueAccessor? :: The bridge that lets a custom component work with Angular forms: writeValue, registerOnChange, registerOnTouched, setDisabledState.
  > Simple: Angular forms know how to talk to native inputs. A custom star rating is unknown to them. This interface is the translator: the form gives the value (writeValue), and your component reports changes and "touched".
  > 🎤 **Say it in the interview:** ControlValueAccessor is the interface that integrates a custom form control with Angular forms, so it can be used with formControlName or ngModel.
  > ❓ **Likely follow-up:** How is it registered? By providing NG_VALUE_ACCESSOR with multi true.
What are micro frontends in Angular? :: Independently built and deployed parts loaded into one shell, usually with Native Federation or Module Federation. They add cost; use them when teams must release separately.
  > Simple: Picture a shopping site where the payments team releases daily and the catalogue team weekly. Micro frontends let each build and deploy separately while the user sees one site. The cost: version conflicts, larger downloads and harder testing.
  > 🎤 **Say it in the interview:** Micro frontends split an application into independently deployable parts composed in a shell, commonly using federation. They help organisational independence but add complexity.
  > ❓ **Likely follow-up:** When would you avoid them? With one small team, where a well structured monorepo is simpler. CHAPTER 16
