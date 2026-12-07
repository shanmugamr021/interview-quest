# Book · Angular basics
track: angular
order: 40
tags: book
source: Shan's Angular Book (Books section)

What is Angular? :: A framework for building single page applications (SPA): the browser loads one HTML page and Angular changes its content without full reloads. It brings components, routing, forms, HTTP and dependency injection in one package.
  > `browser loads`
  > `index.html`
  > `Angular starts`
  > `components`
  > `draw the page`
  > `user clicks,`
  > Simple: Think of building a house. Plain JavaScript gives you bricks and cement; you design everything yourself. Angular is a house kit: walls, doors, wiring and a manual, all made to fit together. That is what framework means: it decides the structure, and your code fills the slots. It is called a platform for SPAs because the address bar can change from /home to /orders while the browser never reloads. Angular swaps one component for another. A small example of the idea: you write <h1>Hello {{ name }}</h1> and a field name. When name changes (using a signal or an event), the heading changes. You never write code to find the heading and edit it.
  > 🎤 **Say it in the interview:** Angular is a TypeScript based framework from Google for building single page applications. The application is made of components, and Angular updates the screen when data changes. It also gives routing, forms, HTTP calls and dependency injection out of the box, so teams follow one consistent structure.
  > ❓ **Likely follow-up:** Is Angular a library or a framework? A framework. It controls the structure and calls your code (lifecycle hooks, guards). With a library such as React you call it and choose the other parts yourself.
What are the advantages of Angular? :: • Component based: small reusable pieces. • TypeScript: errors are caught while coding. • Complete toolset: router, forms, HttpClient, testing, CLI. • Dependency injection: easy sharing and testing of services. • Signals and lazy loading for good performance.
  > Simple: Interviewers want each advantage tied to a real benefit, not a list of words. • Components: a "product card" is written once and used on the home page, search • TypeScript: if you type user.nmae instead of user.name, the editor underlines it before • Complete toolset: routing, forms and HTTP come from the same team and upgrade • Dependency injection: a component asks for OrderService; in a test you hand it a fake • Performance tools: lazy loading downloads the admin screens only when an admin It also has a cost: there is more to learn at the start, and it can be heavy for a very small site. Mentioning this shows balance.
  > 🧩 **Example:**
  > `page and cart. Fix a bug once and all three are fixed.`
  > `the app runs.`
  > `together, so you spend less time choosing libraries.`
  > `one that returns fixed data without a server.`
  > `opens them.`
  > 🎤 **Say it in the interview:** The main advantages are reusable components, type safety through TypeScript, and a complete official toolset, so we do not have to assemble routing, forms and HTTP ourselves. Dependency injection makes services easy to share and test, and lazy loading and signals help performance. It suits large applications maintained by teams.
  > ❓ **Likely follow-up:** When would you not choose Angular? For a mostly static content site or a very small widget, where a framework adds more weight and setup than the job needs.
What is the difference between AngularJS and Angular? :: Compare them side by side:
  > _**Point**: AngularJS (1.x) · Angular (2+)_
  > **Language**: JavaScript · TypeScript
  > **Building block**: controllers and scope · components
  > **Mobile**: not designed for it · supported
  > **Rendering**: digest cycle · Ivy compiler, signals
  > **Status**: support ended (Jan 2022) · actively developed
  > Simple: These are two different frameworks that share a name. AngularJS (2010) used JavaScript, with controllers and an object called scope that held the data. To notice changes it repeatedly compared all watched values (the digest cycle), which became slow on busy screens. Angular (version 2 in 2016 onwards) was rewritten from the beginning. Everything is a component, the language is TypeScript, and data flows down a tree of components in one direction. Moving from AngularJS to Angular is therefore a migration, not a normal upgrade.
  > 🎤 **Say it in the interview:** AngularJS is the old 1.x framework based on JavaScript, controllers and scope. Angular, version 2 and later, is a complete rewrite based on TypeScript and components, with better performance and tooling. AngularJS support ended in January 2022, so new work is done in Angular.
  > ❓ **Likely follow-up:** How would you migrate an AngularJS app? Gradually: run both together with ngUpgrade, move one feature or screen at a time, add tests first, and remove AngularJS at the end.
What is npm? :: Node Package Manager. It downloads libraries into node_modules and records them in package.json. package-lock.json fixes the exact versions. npm install bootstrap # add one library
  > _**npm install**: # install everything in package.json_
  > Simple: Your application depends on code written by others, including Angular itself. npm is both the online store of these packages and the tool that downloads them. • package.json is the shopping list: package names and acceptable versions. • node_modules is the delivered goods. It is large and is never committed to Git. • package-lock.json is the exact receipt, so your laptop and the build server install A version such as ^22.1.0 means "22.1.0 or any newer 22.x". ~22.1.0 allows only newer 22.1.x patches.
  > 🧩 **Example:**
  > `identical versions.`
  > 🎤 **Say it in the interview:** npm is the package manager for Node.js. It installs the libraries listed in package.json into node_modules, and package-lock.json records the exact versions so that every machine builds the same application.
  > ❓ **Likely follow-up:** npm install and npm ci: what is the difference? npm install may update the lock file; npm ci installs exactly what the lock file says and deletes node_modules first, so it is used in build pipelines.
What is the Angular CLI? :: A command line tool that creates, runs, tests and builds projects. npm install -g @angular/cli # http://localhost:4200 ng serve ng generate component home ng test ng build
  > _**ng new my-app**: # short: ng g c home_
  > Simple: CLI means command line interface. Without it you would configure the compiler, the bundler, the test runner and the folder structure by hand. The CLI does this with one command and follows the recommended structure. What the main commands really do: ng serve builds in memory and refreshes the browser when you save; ng build produces optimised files in the dist folder for deployment; ng generate creates files with the right names and boilerplate; ng update upgrades Angular and rewrites old code through migrations.
  > 🎤 **Say it in the interview:** The Angular CLI is the official command line tool. I use it to create projects, generate components and services, run the development server, run tests, build for production and upgrade versions with ng update. It saves configuration work and keeps projects consistent.
  > ❓ **Likely follow-up:** What happens during ng build? TypeScript and templates are compiled ahead of time, unused code is removed, files are bundled and minified, lazy routes become separate chunks and the output goes to dist.
What is TypeScript and why use it with Angular? :: TypeScript is JavaScript plus types. It is compiled to plain JavaScript. It gives type checking, autocomplete, classes, interfaces, generics and decorators.
  > _**.ts file**: TypeScript · .js file · browser runs it_
  > `compiler checks types`
  > Simple: In JavaScript a mistake often appears only when a user clicks. For example total = price + qty gives "105" instead of 15 if price is the text "10". TypeScript lets you declare that price is a number, so the mistake is reported while you type. The browser does not understand TypeScript. A compiler checks the types, then removes them, leaving ordinary JavaScript. So types protect you during development; they do not check data that arrives from an API at run time. Angular depends on TypeScript features, especially decorators such as @Component and typed dependency injection.
  > 🎤 **Say it in the interview:** TypeScript is a superset of JavaScript that adds static types. It is compiled to JavaScript. In Angular it gives early error detection, better autocomplete and safe refactoring, and Angular uses its classes and decorators heavily.
  > ❓ **Likely follow-up:** Does TypeScript validate an API response at run time? No. Types disappear after compiling, so data from outside must be validated in code if correctness matters.
Where are static files stored? :: In the public/ folder (new projects). Older projects use src/assets/. The folders are listed under assets in angular.json.
  > Simple: A static file is sent to the browser unchanged: a logo, a font, a favicon, a JSON file. In new projects anything in public/ is copied to the root of the built site, so public/images/logo.png is used as <img src="images/logo.png">.
  > 🎤 **Say it in the interview:** In current projects static files go in the public folder; older projects use src/assets. angular.json lists these folders, and the build copies their contents as they are.
  > ❓ **Likely follow-up:** Should secrets be kept there? Never. Everything in the front end can be downloaded by any user.
What is angular.json? :: The workspace configuration: projects, build options, entry file (browser), styles, scripts, assets, budgets and environments (configurations) used by ng serve, ng build and ng test.
  > Simple: It is the instruction sheet the CLI reads before doing anything. When you run ng build, the CLI looks here to learn which file starts the app, which global styles to include, where to put the output and which optimisations to apply. Configurations let one project behave differently per environment. A production configuration turns on minification and size limits; a development configuration keeps source maps for debugging. You choose with ng build --configuration production.
  > 🎤 **Say it in the interview:** angular.json is the workspace configuration file for the CLI. It defines projects, build, serve and test settings, global styles and assets, file replacements for environments and bundle size budgets.
  > ❓ **Likely follow-up:** How do you use a different API address for production? With environment files and file replacements in the production configuration, or by loading a configuration file at start up so one build can be deployed to many environments.
What is the difference between JIT and AOT? :: AOT is the default for both ng serve and ng build.
  > _**Point**: JIT (Just In Time) · AOT (Ahead Of Time)_
  > **Compiles templates**: in the browser at run time · during the build
  > **Start up**: slower · faster
  > **Bundle**: includes the compiler · smaller
  > **Template errors**: found at run time · found at build time
  > **templates +**: ng build · small JS · browser renders
  > **TypeScript**: (AOT) · bundles · immediately
  > Simple: Your template, for example {{ name }}, is not something a browser understands. Someone has to compile it into JavaScript instructions. • With JIT, that happens in the user's browser every time the app starts. The compiler • With AOT, it happens once on your build machine. The user receives ready instructions. Comparison from daily life: JIT is cooking after the guest arrives; AOT is serving food prepared earlier. AOT also catches template mistakes during the build, such as calling a method that does not exist, before any user sees them.
  > 🧩 **Example:**
  > `must be downloaded too.`
  > 🎤 **Say it in the interview:** JIT compiles templates in the browser at run time, while AOT compiles them during the build. AOT gives faster start up, smaller bundles and catches template errors early, so it is the default for both development and production in current Angular.
  > ❓ **Likely follow-up:** Why was JIT used at all? It gave quicker rebuilds in older versions during development. The newer compiler made AOT fast enough to use everywhere.
What is a component? :: The basic building block of the UI: a TypeScript class (data and behaviour), a template (HTML) and styles.
  > `@Component({`
  > `selector: 'app-hello',`
  > `` template: `<h2>Hello {{ name() }}</h2>`, ``
  > `` styles: `h2 { color: navy; }` ``
  > `})`
  > `export class Hello {`
  > Simple: Look at a shopping page: header, search box, a list of products, a cart. Each can be a component. A component has three parts that belong together: the class (data and actions), the template (what it shows) and the styles, which apply only to that component. @Component({ }) export class Product { Walk through it: Angular finds <app-product> in a page, creates a Product object, draws the template, and when the button is clicked runs buy(), which changes the signal, so only that text is redrawn.
  > 🧩 **Example:**
  > `selector: 'app-product',            // the HTML tag to use it`
  > `` template: `<h3>{{ name }}</h3> ``
  > `` <button (click)="buy()">Buy ({{ count() }})</button>`, ``
  > `` styles: `h3 { color: navy; }` ``
  > `name = 'Keyboard';`
  > 🎤 **Say it in the interview:** A component is the basic building block of an Angular application. It has a TypeScript class for data and behaviour, a template for the view and its own styles, and is described by the @Component decorator. Applications are a tree of components that pass data to each other.
  > ❓ **Likely follow-up:** How are a component's styles kept from affecting others? By view encapsulation: Angular adds unique attributes to the elements and CSS by default. The options are Emulated (default), ShadowDom and None.
What are the selector and template? :: The selector is the HTML tag used to place the component (<app-hello />). The template is the HTML it shows, written inline (template) or in a file (templateUrl).
  > Simple: The selector answers "where should this component appear?" The usual form is an element name such as app-product. The prefix app- avoids clashing with real HTML tags. The template answers "what should appear there?" It can be written inline with template or in a separate file with templateUrl; use a file when it is longer than a few lines.
  > 🎤 **Say it in the interview:** The selector is the custom tag by which a component is used in HTML, and the template is the HTML that the component displays, including bindings and control flow.
  > ❓ **Likely follow-up:** Can a selector be an attribute? Yes, for example selector 'button[appPrimary]', which attaches the component to an existing button so you keep its native behaviour.
What is a module (NgModule) and app.module.ts? :: An NgModule groups related components, directives, pipes and services. Older apps start from AppModule in app.module.ts. Since Angular 17 new projects are standalone: each component imports what it needs, so no module is required. }) export class AppModule {} // current style @Component({ selector: 'app-root', imports: [RouterOutlet], template: '<router-outlet />' }) export class App {}
  > _**// older style**: // components of this module_
  > **@NgModule({**: // other modules
  > `declarations: [AppComponent],`
  > `imports: [BrowserModule],`
  > `providers: [],             // services`
  > `bootstrap: [AppComponent]  // first component`
  > Simple: Older Angular grouped related components into modules. A module was like a box with a label listing what is inside (declarations), what it borrows from other boxes (imports), what it shares (exports) and which services it supplies (providers). This caused friction: to use one component you often had to understand a whole module. Standalone components, now the default, import what they need directly: You will still meet modules in existing projects, so know both styles.
  > 🧩 **Example:**
  > `@Component({ selector: 'app-orders', imports: [DatePipe, OrderRow], templateUrl: './orders.html' })`
  > `export class Orders { }`
  > 🎤 **Say it in the interview:** An NgModule groups components, directives, pipes and providers, and app.module.ts was the root module that started the application. Current Angular uses standalone components by default, where each component imports its own dependencies, so a root module is no longer needed.
  > ❓ **Likely follow-up:** How do you migrate to standalone? Run the CLI migration (ng generate @angular/core:standalone) in steps: convert declarations, remove unnecessary modules, then switch to standalone bootstrapping, testing after each step.
How does an Angular app load and start? :: • index.html contains <app-root></app-root>. • main.ts is the entry file. Current apps call bootstrapApplication; older ones bootstrap • app.config.ts holds app wide providers such as the router and HttpClient.
  > `index.html`
  > `has app-root`
  > `main.ts runs`
  > `bootstrapApplication(App,`
  > `appConfig)`
  > `App component`
  > Simple: Follow the chain once and it is easy to remember. 1. The browser requests the site and receives index.html. It contains an almost empty 2. The page loads the JavaScript bundles. 3. main.ts runs and calls bootstrapApplication(App, appConfig). 4. Angular reads appConfig to set up the router, HttpClient and other providers. 5. It creates the root component and draws it inside <app-root>. 6. The router looks at the address and shows the matching component inside
  > 🧩 **Example:**
  > `body with <app-root></app-root>.`
  > `<router-outlet>.`
  > `// main.ts`
  > `bootstrapApplication(App, { providers: [provideRouter(routes), provideHttpClient()] });`
  > 🎤 **Say it in the interview:** The browser loads index.html and the bundles. main.ts bootstraps the root standalone component with its providers, Angular renders it in the app-root element, and the router then displays the component that matches the URL.
  > ❓ **Likely follow-up:** What if you need data before the app starts? Register an app initializer (provideAppInitializer) that returns a Promise or Observable; Angular waits for it before rendering.
What is a bootstrapped module and component? :: The bootstrapped component is the first one Angular creates (the root). The bootstrapped module is the NgModule that lists it, used only in module based apps.
  > Simple: Bootstrapping simply means starting. Something has to be the first piece that Angular creates; everything else is its child. In module based apps main.ts started AppModule, and the module's bootstrap array named the first component. In standalone apps you name the component directly.
  > 🎤 **Say it in the interview:** Bootstrapping is the process of starting the application. The bootstrapped component is the root component, usually App, and in older projects it was declared in the bootstrap array of AppModule. All other components are rendered inside it.
  > ❓ **Likely follow-up:** Can there be more than one root component? Yes, it is possible to bootstrap more than one, but it is rare; normally there is one root and the router handles the rest. CHAPTER 2
