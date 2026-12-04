# Angular top 100
track: angular
order: 10
source: Angular Top 100 Interview Questions (reworded)

What is Angular? :: A TypeScript-based framework from Google for building single-page web apps with components, DI and a rich toolset.
Advantages of Angular? :: Component structure, TypeScript, built-in routing, forms, HTTP and DI, a strong CLI and good testing support.
AngularJS versus Angular? :: AngularJS (1.x) used JavaScript, controllers and scopes. Angular (2+) is a full rewrite with TypeScript, components and better performance.
What is NPM? :: Node Package Manager, used to install and manage JavaScript libraries.
What is the Angular CLI? :: A command-line tool to create, build, test and serve Angular projects (ng new, ng serve, ng generate).
What is TypeScript and its advantages? :: A typed superset of JavaScript. It catches errors at compile time and improves tooling and readability.
Where do static files go? :: In the assets folder (or public in newer versions).
Role of angular.json? :: Holds project, build, serve and test configuration for the workspace.
JIT versus AOT? :: JIT compiles in the browser at runtime. AOT compiles at build time, giving faster startup and smaller bundles.
  > Simple: JIT compiles Angular in the browser when the page loads. AOT compiles it during the build so the browser gets ready code.
  > Example: Cooking at the table versus serving food cooked in the kitchen beforehand.
  > Remember: AOT = faster start, smaller bundle. Default today.
What is a component? :: The basic building block: a class with a template and styles that controls a part of the UI.
  > Simple: A building block of an Angular screen: a TypeScript class, an HTML template and its styles together.
  > Example: A Lego brick: a button, a menu or a whole page, reused wherever needed.
  > Remember: Class + template + style = one piece of screen.
What are selector and template? :: The selector is the HTML tag name of the component. The template is the HTML it renders.
What is a module and app.module.ts? :: An NgModule groups related components, directives and services. app.module.ts is the root module.
How does an Angular app start? :: index.html contains <app-root>. main.ts bootstraps the root module, which renders the root component into that tag.
Bootstrapped module and component? :: The root module started first by main.ts, and the root component it lists in bootstrap.
What is data binding? :: Keeping the component class and template in sync.
What is interpolation? :: {{ value }} shows a component value in the template.
What is property binding? :: [property]="expr" sets a DOM property from the component.
What is event binding? :: (event)="handler()" runs component code on a DOM event.
What is two-way binding? :: [(ngModel)]="value" combines property and event binding.
What are directives and their types? :: Instructions that change the DOM: components, structural (change layout) and attribute (change look or behaviour).
What is *ngIf? :: Adds or removes an element from the DOM based on a condition.
What is *ngFor? :: Repeats an element for each item in a collection.
What is *ngSwitch? :: Shows one block out of several depending on a value.
What is ngStyle? :: Sets inline styles dynamically from an object.
What is ngClass? :: Adds or removes CSS classes dynamically.
Component versus attribute versus structural directive? :: A component has a template. An attribute directive changes an element's look. A structural one adds or removes elements.
What is a decorator? :: A function with @ syntax that attaches metadata to a class, property or method.
Types of decorators? :: Class (@Component), property (@Input), method (@HostListener) and parameter decorators.
What are pipes? :: Template helpers that transform displayed values, such as date, currency and uppercase. Parameterised pipes take arguments.
What is pipe chaining? :: Using several pipes in sequence with |.
What is a service? :: A class for shared logic or data, used by many components through DI.
How to create a service? :: ng generate service name, then add @Injectable and methods.
How to use DI with services? :: Ask for the service in a constructor and Angular injects it.
What is hierarchical DI? :: Injectors form a tree, and a component gets the nearest provider found going up.
What is a provider? :: A recipe telling the injector how to create a dependency.
Role of @Injectable? :: Marks a class as available to the injector, and providedIn: 'root' registers it app-wide.
What are parent-child components? :: A parent uses the child's selector in its template and they communicate through inputs and outputs.
What is @Input? :: Lets a parent pass data into a child component.
What is @Output and EventEmitter? :: A child emits events upward and the parent listens with event binding.
What are lifecycle hooks? :: Methods Angular calls at stages of a component's life, like ngOnInit and ngOnDestroy.
What is a constructor in Angular? :: A TypeScript method used mainly to inject dependencies.
What is ngOnChanges? :: Runs when an input property changes and gives the old and new values.
What is ngOnInit? :: Runs once after inputs are set, the usual place for initial logic and data loading.
Constructor versus ngOnInit? :: The constructor builds the class and injects services. ngOnInit does setup after Angular has bound inputs.
What is routing? :: Navigating between views by URL, set up with a Routes array and the RouterModule.
What is a router outlet? :: The placeholder where the routed component renders.
What are router links? :: Directives for navigation that don't reload the page.
What are asynchronous operations? :: Tasks that finish later, such as HTTP calls or timers.
Promise versus Observable? :: A Promise yields one value and can't be cancelled. An Observable emits many values over time and can be cancelled and transformed.
What is RxJS? :: A library for reactive programming with observables and operators.
What is an Observable? :: A stream of values you subscribe to. Create one with new Observable, of or from, then subscribe.
Role of HttpClient? :: Makes HTTP requests that return observables.
Steps to fetch data with HttpClient? :: Import HttpClientModule, inject HttpClient into a service, call get() and subscribe in the component.
How to handle HTTP errors? :: Use the catchError operator or the subscribe error callback, and show a friendly message.
TypeScript versus JavaScript? :: TypeScript adds static types, interfaces and classes on top of JavaScript and compiles down to it.
How to install TypeScript and check its version? :: npm install -g typescript, then tsc --version.
let versus var? :: let is block-scoped. var is function-scoped and hoisted.
What is type annotation? :: Explicitly declaring a variable's type, like let n: number.
Primitive and user-defined types? :: Primitives: number, string, boolean and others. User-defined: arrays, tuples, enums, classes and interfaces.
What is the any type? :: Turns off type checking for a value. Use sparingly.
What is an enum? :: A named set of constants.
void versus never? :: void is a function returning nothing. never is a function that never returns, like one that always throws.
What is type assertion? :: Telling the compiler a value's type with "as", without changing it at runtime.
What are arrow functions? :: Short functions using => that keep the surrounding this.
OOP in TypeScript? :: Using classes, inheritance, interfaces and access modifiers.
Classes and objects? :: A class is a template. An object is an instance created with new.
What is a constructor in TypeScript? :: A special method run on instantiation, and parameter properties can declare fields in it.
Access modifiers? :: public, private and protected.
Encapsulation in TypeScript? :: Keeping fields private and exposing them through getters, setters and methods.
Inheritance in TypeScript? :: A class extends another to reuse and override its members.
Polymorphism in TypeScript? :: Different classes provide their own version of the same method, called through a shared base type.
What is an interface? :: A type that describes the shape of an object or the contract of a class.
extends versus implements? :: extends inherits from a class or interface. implements promises a class follows an interface.
Multiple inheritance in TypeScript? :: Not for classes, but a class can implement several interfaces.
What are Angular forms and their types? :: Ways to collect and validate user input: template-driven and reactive forms.
Template-driven versus reactive forms? :: Template-driven uses directives in HTML and is simple. Reactive defines the model in code, so it is more testable and scalable.
How to set up template-driven forms? :: Import FormsModule and use ngModel with name attributes inside a form.
Required validation in template-driven forms? :: Add the required attribute and check the control's errors.
FormGroup and FormControl? :: A FormControl tracks one field. A FormGroup groups controls into a form.
How to set up reactive forms? :: Import ReactiveFormsModule and build a FormGroup in the component, then bind it with formGroup and formControlName.
Validations in reactive forms? :: Pass Validators (required, minLength, pattern) when creating controls, or write custom validator functions.
Authentication versus authorization in Angular? :: Authentication confirms identity (login). Authorization decides which pages or actions are allowed.
What is JWT authentication in Angular? :: The server returns a signed token at login and Angular sends it with each API call.
How to mock an API for JWT auth? :: Use a fake backend interceptor, json-server or a mock library during development.
How to implement JWT authentication? :: Login service stores the token, an interceptor adds it to requests, and guards protect routes.
What is an auth guard? :: A route guard that decides if a user can open a route, for example CanActivate.
What is an HTTP interceptor? :: A class that sees every HTTP request and response, used to add tokens, log or handle errors.
How to retry failed API calls? :: Use the RxJS retry operator.
Parts of a JWT? :: Header, payload and signature.
What is Postman? :: A tool to build and test API requests.
Where is the token sent? :: In the Authorization header as a Bearer token.
Ways for components to communicate? :: Input and Output, services with observables or signals, ViewChild, and state libraries like NgRx.
What is content projection? :: Passing markup from a parent into a child's <ng-content> slot.
What is a template reference variable? :: A #name on an element that gives the template a handle to it.
What does ViewChild do? :: Gets a reference to a child element, directive or component in the view.
Access a child component from the parent? :: Use @ViewChild(ChildComponent) and call its members after the view initialises.
ViewChild versus ViewChildren and QueryList? :: ViewChild returns one match. ViewChildren returns a QueryList of all matches that updates when items change.
What is ContentChild? :: Queries content projected into the component through ng-content.
ContentChild versus ContentChildren? :: ContentChild gets the first projected match. ContentChildren gets all of them as a QueryList.
ng-content versus ViewChild and ContentChild? :: ng-content is a slot for projected markup. ViewChild queries what the component's own template contains. ContentChild queries projected content.
