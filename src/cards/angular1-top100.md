# Angular top 100
track: angular
order: 10
source: Angular Top 100 Interview Questions (reworded)

~~ duplicate, kept as: What is Angular? (book-angular-01-angular-basics.md)
~~ duplicate, kept as: What are the advantages of Angular? (book-angular-01-angular-basics.md)
~~ duplicate, kept as: What is the difference between AngularJS and Angular? (book-angular-01-angular-basics.md)
~~ duplicate, kept as: What is npm? (book-angular-01-angular-basics.md)
~~ duplicate, kept as: What is the Angular CLI? (book-angular-01-angular-basics.md)
What is TypeScript and its advantages? :: A typed superset of JavaScript. It catches errors at compile time and improves tooling and readability.
Where do static files go? :: In the assets folder (or public in newer versions).
Role of angular.json? :: Holds project, build, serve and test configuration for the workspace.
~~ duplicate, kept as: What is the difference between JIT and AOT? (book-angular-01-angular-basics.md)
~~ duplicate, kept as: What is a component? (book-angular-01-angular-basics.md)
~~ duplicate, kept as: What are the selector and template? (book-angular-01-angular-basics.md)
What is a module and app.module.ts? :: An NgModule groups related components, directives and services. app.module.ts is the root module.
How does an Angular app start? :: index.html contains <app-root>. main.ts bootstraps the root module, which renders the root component into that tag.
~~ duplicate, kept as: What is a bootstrapped module and component? (book-angular-01-angular-basics.md)
~~ duplicate, kept as: What is data binding? (book-angular-02-data-binding-and-templates.md)
What is interpolation? :: {{ value }} shows a component value in the template.
~~ duplicate, kept as: What is property binding? (book-angular-02-data-binding-and-templates.md)
~~ duplicate, kept as: What is event binding? (book-angular-02-data-binding-and-templates.md)
~~ duplicate, kept as: What is two way binding? (book-angular-02-data-binding-and-templates.md)
~~ duplicate, kept as: What are directives and their types? (book-angular-02-data-binding-and-templates.md)
~~ duplicate, kept as: What is *ngIf? (book-angular-02-data-binding-and-templates.md)
~~ duplicate, kept as: What is *ngFor? (book-angular-02-data-binding-and-templates.md)
~~ duplicate, kept as: What is *ngSwitch? (book-angular-02-data-binding-and-templates.md)
~~ duplicate, kept as: What is ngStyle? (book-angular-02-data-binding-and-templates.md)
~~ duplicate, kept as: What is ngClass? (book-angular-02-data-binding-and-templates.md)
Component versus attribute versus structural directive? :: A component has a template. An attribute directive changes an element's look. A structural one adds or removes elements.
~~ duplicate, kept as: What is a decorator? (book-angular-02-data-binding-and-templates.md)
~~ duplicate, kept as: What are the types of decorators? (book-angular-02-data-binding-and-templates.md)
What are pipes? :: Template helpers that transform displayed values, such as date, currency and uppercase. Parameterised pipes take arguments.
~~ duplicate, kept as: What is pipe chaining? (book-angular-02-data-binding-and-templates.md)
What is a service? :: A class for shared logic or data, used by many components through DI.
~~ duplicate, kept as: How do you create a service? (book-angular-03-services-and-dependency-injection.md)
How to use DI with services? :: Ask for the service in a constructor and Angular injects it.
What is hierarchical DI? :: Injectors form a tree, and a component gets the nearest provider found going up.
~~ duplicate, kept as: What is a provider? (book-angular-03-services-and-dependency-injection.md)
~~ duplicate, kept as: What is the role of @Injectable? (book-angular-03-services-and-dependency-injection.md)
~~ duplicate, kept as: What are parent and child components? (book-angular-04-component-communication.md)
What is @Input? :: Lets a parent pass data into a child component.
~~ duplicate, kept as: What are @Output and EventEmitter? (book-angular-04-component-communication.md)
~~ duplicate, kept as: What are lifecycle hooks? (book-angular-05-lifecycle-hooks.md)
What is a constructor in Angular? :: A TypeScript method used mainly to inject dependencies.
~~ duplicate, kept as: What is ngOnChanges? (book-angular-05-lifecycle-hooks.md)
~~ duplicate, kept as: What is ngOnInit? (book-angular-05-lifecycle-hooks.md)
~~ duplicate, kept as: What is the difference between constructor and ngOnInit? (book-angular-05-lifecycle-hooks.md)
What is routing? :: Navigating between views by URL, set up with a Routes array and the RouterModule.
~~ duplicate, kept as: What is router-outlet? (book-angular-06-routing.md)
~~ duplicate, kept as: What are router links? (book-angular-06-routing.md)
~~ duplicate, kept as: What are asynchronous operations? (book-angular-07-asynchronous-work-rxjs-and-http.md)
~~ duplicate, kept as: What is the difference between a Promise and an Observable? (book-angular-07-asynchronous-work-rxjs-and-http.md)
~~ duplicate, kept as: What is RxJS? (book-angular-07-asynchronous-work-rxjs-and-http.md)
What is an Observable? :: A stream of values you subscribe to. Create one with new Observable, of or from, then subscribe.
~~ duplicate, kept as: What is the role of HttpClient? (book-angular-07-asynchronous-work-rxjs-and-http.md)
~~ duplicate, kept as: What are the steps to fetch data with HttpClient? (book-angular-07-asynchronous-work-rxjs-and-http.md)
~~ duplicate, kept as: How do you handle HTTP errors? (book-angular-07-asynchronous-work-rxjs-and-http.md)
~~ duplicate, kept as: What is the difference between TypeScript and JavaScript? (book-angular-10-typescript-for-angular.md)
~~ duplicate, kept as: How do you install TypeScript and check the version? (book-angular-10-typescript-for-angular.md)
~~ duplicate, kept as: What is the difference between let and var? (book-angular-10-typescript-for-angular.md)
~~ duplicate, kept as: What is type annotation? (book-angular-10-typescript-for-angular.md)
Primitive and user-defined types? :: Primitives: number, string, boolean and others. User-defined: arrays, tuples, enums, classes and interfaces.
~~ duplicate, kept as: What is the any type? (book-angular-10-typescript-for-angular.md)
~~ duplicate, kept as: What is an enum? (book-angular-10-typescript-for-angular.md)
~~ duplicate, kept as: What is the difference between void and never? (book-angular-10-typescript-for-angular.md)
~~ duplicate, kept as: What is type assertion? (book-angular-10-typescript-for-angular.md)
~~ duplicate, kept as: What are arrow functions? (book-angular-10-typescript-for-angular.md)
OOP in TypeScript? :: Using classes, inheritance, interfaces and access modifiers.
~~ duplicate, kept as: What are classes and objects? (book-angular-10-typescript-for-angular.md)
What is a constructor in TypeScript? :: A special method run on instantiation, and parameter properties can declare fields in it.
~~ duplicate, kept as: What are access modifiers? (book-angular-10-typescript-for-angular.md)
Encapsulation in TypeScript? :: Keeping fields private and exposing them through getters, setters and methods.
Inheritance in TypeScript? :: A class extends another to reuse and override its members.
Polymorphism in TypeScript? :: Different classes provide their own version of the same method, called through a shared base type.
~~ duplicate, kept as: What is an interface? (book-angular-10-typescript-for-angular.md)
~~ duplicate, kept as: What is the difference between extends and implements? (book-angular-10-typescript-for-angular.md)
Multiple inheritance in TypeScript? :: Not for classes, but a class can implement several interfaces.
~~ duplicate, kept as: What are Angular forms and their types? (book-angular-08-forms.md)
~~ duplicate, kept as: Compare template driven and reactive forms (book-angular-08-forms.md)
How to set up template-driven forms? :: Import FormsModule and use ngModel with name attributes inside a form.
~~ duplicate, kept as: How do you apply required validation in template driven form (book-angular-08-forms.md)
~~ duplicate, kept as: What are FormGroup and FormControl? (book-angular-08-forms.md)
How to set up reactive forms? :: Import ReactiveFormsModule and build a FormGroup in the component, then bind it with formGroup and formControlName.
Validations in reactive forms? :: Pass Validators (required, minLength, pattern) when creating controls, or write custom validator functions.
Authentication versus authorization in Angular? :: Authentication confirms identity (login). Authorization decides which pages or actions are allowed.
What is JWT authentication in Angular? :: The server returns a signed token at login and Angular sends it with each API call.
How to mock an API for JWT auth? :: Use a fake backend interceptor, json-server or a mock library during development.
~~ duplicate, kept as: How do you implement JWT authentication? (book-angular-09-security-and-authentication.md)
~~ duplicate, kept as: What is an auth guard? (book-angular-09-security-and-authentication.md)
~~ duplicate, kept as: What is an HTTP interceptor? (book-angular-09-security-and-authentication.md)
How to retry failed API calls? :: Use the RxJS retry operator.
~~ duplicate, kept as: What are the parts of a JWT? (book-angular-09-security-and-authentication.md)
~~ duplicate, kept as: What is Postman? (book-angular-09-security-and-authentication.md)
Where is the token sent? :: In the Authorization header as a Bearer token.
~~ duplicate, kept as: What are the ways to communicate between components? (book-angular-04-component-communication.md)
~~ duplicate, kept as: What is content projection? (angular2-notes-deep.md)
~~ duplicate, kept as: What is a template reference variable? (book-angular-04-component-communication.md)
~~ duplicate, kept as: What is ViewChild? (book-angular-04-component-communication.md)
Access a child component from the parent? :: Use @ViewChild(ChildComponent) and call its members after the view initialises.
ViewChild versus ViewChildren and QueryList? :: ViewChild returns one match. ViewChildren returns a QueryList of all matches that updates when items change.
~~ duplicate, kept as: What is ContentChild? (book-angular-04-component-communication.md)
~~ duplicate, kept as: What is the difference between ContentChild and ContentChild (book-angular-04-component-communication.md)
ng-content versus ViewChild and ContentChild? :: ng-content is a slot for projected markup. ViewChild queries what the component's own template contains. ContentChild queries projected content.
