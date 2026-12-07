# Book · Services and dependency injection
track: angular
order: 42
tags: book
source: Shan's Angular Book (Books section)

What is a service? Give an example :: A plain class for reusable work such as API calls, state or logging, keeping components thin.
  > `@Injectable({ providedIn: 'root' })`
  > `export class CartService {`
  > `items = signal<string[]>([]);`
  > `add(item: string) { this.items.update(list => [...list, item]); }`
  > `}`
  > Simple: A good component only deals with the screen. Everything else, such as calling the server, calculating tax or remembering who is signed in, belongs in services. This gives reuse, and you can test the logic without drawing anything. In the cart example, providedIn: 'root' means one CartService object exists for the whole app, so an item added on the product page appears on the cart page.
  > 🎤 **Say it in the interview:** A service is a class that holds reusable logic or shared data, such as API calls, state or logging. It is injected into components, which keeps components small and makes the logic easy to test.
  > ❓ **Likely follow-up:** Is a service a singleton? Only per injector. With providedIn root there is one for the app; if provided on a component, each component instance gets its own.
How do you create a service? :: ng generate service cart. Add @Injectable({ providedIn: 'root' }) so one instance is available to the whole app. Angular 22 also offers a shorter @Service() decorator.
  > Simple: The CLI writes the file and a test file. The important line is the registration: it tells Angular how to create the service and where it is available. Because it is written on the class itself, an unused service is dropped from the final bundle.
  > 🎤 **Say it in the interview:** I generate it with ng generate service, mark it Injectable with providedIn root, put the logic in it and inject it where needed.
  > ❓ **Likely follow-up:** Can a service use another service? Yes, it injects it the same way, for example a UserService injecting HttpClient.
How do you use dependency injection with services? :: Ask for the service in the constructor or with inject(); never create it with new. export class CartPage { }
  > `private cart = inject(CartService);  // current style`
  > `// constructor(private cart: CartService) {} // classic style`
  > Simple: Why not new CartService()? You would get a separate empty cart in every component, you would have to build its dependencies yourself, and a test could not substitute a fake. The component code is unchanged; only the supplier changed. That is the real benefit of DI.
  > 🧩 **Example:**
  > `// in a test`
  > `TestBed.configureTestingModule({`
  > `providers: [{ provide: CartService, useClass: FakeCartService }]`
  > `});`
  > 🎤 **Say it in the interview:** I declare the dependency with the inject function or in the constructor, and Angular's injector provides the instance. This decouples the component from how the service is created and lets me swap it in tests.
  > ❓ **Likely follow-up:** inject() or constructor injection? Both work. inject() is the current recommendation: it is simpler with inheritance, works in functions such as guards and gives better type inference.
What is hierarchical dependency injection? :: Injectors form a tree. Angular searches from the asking component upwards until it finds a provider. Providing a service in a component gives that component and its children their own instance. Environment injector route and app providers, providedIn root
  > _**Component injector**: providers: [] on a component, new instance per component_
  > **Parent components**: searched next
  > **Platform injector**: shared by apps on the page
  > **Null injector**: nothing found: error
  > Simple: Picture an office. You need a stapler. You look on your desk, then your team shelf, then the store room. You use the first one you find. Angular searches injectors in the same way, from the component upwards. Practical use: a FormStateService listed in providers of an OrderEditor component gives every open editor its own state, and that state is destroyed with the component.
  > 🎤 **Say it in the interview:** Angular has a tree of injectors. A dependency is looked up from the requesting component upwards to the root. Providing a service at a lower level creates a separate instance for that part of the tree.
  > ❓ **Likely follow-up:** What error appears if nothing provides it? NullInjectorError, No provider for the token.
What is a provider? :: The instruction that tells the injector how to create a value for a token. providers: [ ] Use an InjectionToken for values that are not classes.
  > `LoggerService,                       // short form`
  > `{ provide: LoggerService, useClass: FileLogger },`
  > `{ provide: API_URL, useValue: 'https://api.test' },`
  > `{ provide: Old, useExisting: New },`
  > `{ provide: Config, useFactory: () => loadConfig() }`
  > Simple: The injector keeps a table: "when someone asks for X, give them this". A provider is one row of that table. provide is the name asked for (the token); the other property says how to produce the value. useClass is handy for swapping implementations: ask for Logger, receive ConsoleLogger while developing and ServerLogger in production.
  > 🎤 **Say it in the interview:** A provider tells the injector how to create the dependency for a given token, using a class, an existing value, a factory function or an alias to another token.
  > ❓ **Likely follow-up:** Why use an InjectionToken? Interfaces and plain values do not exist as classes at run time, so a token object is needed to identify them.
What is the role of @Injectable? :: It marks a class as able to take part in dependency injection (it can have dependencies and, with providedIn, registers itself). It also allows unused services to be removed from the bundle.
  > Simple: It registers the class with the injection system. providedIn: 'root' also states where to register it, so you do not need to list it in any providers array. Angular 22's @Service() is a shorter way to express the common app wide case.
  > 🎤 **Say it in the interview:** Injectable marks a class as a service that Angular can create and inject, including resolving its own dependencies. With providedIn root it is registered application wide and can be tree shaken if unused.
  > ❓ **Likely follow-up:** Do components need @Injectable? No. Component decorators already make them part of injection. CHAPTER 4
