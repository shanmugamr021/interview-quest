# Book · Latest versions: Angular 17 to 22
track: angular
order: 52
tags: book
source: Shan's Angular Book (Books section)

What changed in Angular 17? :: New control flow (@if, @for, @switch), @defer blocks, a new application builder based on esbuild and Vite, and new documentation.
  > Simple: This was the visible turning point: templates gained @if and @for blocks that need no imports, and @defer made partial lazy loading a few lines.
  > 🎤 **Say it in the interview:** Angular 17 introduced the built in control flow, defer blocks and a faster build system based on esbuild and Vite.
  > ❓ **Likely follow-up:** How do you convert old templates? With the CLI control flow migration schematic.
What changed in Angular 18 and 19? :: v18: control flow became stable, experimental zoneless change detection, fallback content for ng-content. v19: standalone became the default, linkedSignal and resource appeared, incremental hydration preview.
  > Simple: These releases prepared the ground: more signal APIs and the first zoneless trials, and standalone became what you get unless you say otherwise.
  > 🎤 **Say it in the interview:** Version 18 stabilised control flow and previewed zoneless change detection. Version 19 made standalone the default and added linkedSignal and resource.
  > ❓ **Likely follow-up:** What is linkedSignal for? A writable value that resets when its source changes, such as the selected option when the option list reloads.
What changed in Angular 20? :: effect, linkedSignal and toSignal became stable, incremental hydration became stable, the structural directives *ngIf, *ngFor and *ngSwitch were deprecated, and the style guide dropped the .component and .service suffixes for new code.
  > Simple: Many experimental signal features became safe to use in production, and old structural directives were marked deprecated, meaning they still work but you should move on.
  > 🎤 **Say it in the interview:** Angular 20 stabilised effect, linkedSignal, toSignal and incremental hydration, and deprecated ngIf, ngFor and ngSwitch in favour of control flow.
  > ❓ **Likely follow-up:** Does deprecated mean removed? No. It still works but will be removed in a future version.
What changed in Angular 21? :: New apps are zoneless by default, Vitest is the default test runner, Signal Forms arrived as experimental, Angular Aria entered preview and the CLI gained AI tooling (MCP server).
  > Simple: The big practical change: new projects no longer include zone.js. Testing moved to Vitest.
  > 🎤 **Say it in the interview:** Angular 21 made zoneless the default for new apps, adopted Vitest as the default test runner and introduced experimental Signal Forms and Angular Aria.
  > ❓ **Likely follow-up:** Are existing apps forced to go zoneless? No, they can migrate when ready.
What changed in Angular 22? :: Signal Forms, resource and httpResource, and Angular Aria are stable. OnPush is the default change detection (the old default is now called Eager), HttpClient uses Fetch by default, and there is a new @Service() decorator.
  > Simple: This release finished the signal story for forms and data loading, and changed a default that affects behaviour: components are OnPush unless you choose otherwise.
  > 🎤 **Say it in the interview:** Angular 22 made Signal Forms, resource and httpResource, and Angular Aria stable, made OnPush the default, switched HttpClient to Fetch by default and added the Service decorator.
  > ❓ **Likely follow-up:** What should you check when upgrading? Components that relied on the old change detection default, and upload progress or other XHR specific behaviour in HTTP calls.
What is the @Service decorator? :: A shorter way to declare an injectable service that is available application wide.
  > `@Service()`
  > `export class CartStore { readonly items = signal<Item[]>([]); }`
  > Simple: Most services were written with the same line, @Injectable({ providedIn: 'root' }). The new decorator expresses that common case more shortly.
  > 🎤 **Say it in the interview:** Service is a new decorator in Angular 22 for declaring an application wide service more concisely than Injectable with providedIn root.
  > ❓ **Likely follow-up:** Is Injectable removed? No, it remains and is still used.
Show a Signal Forms example :: Compare them side by side:
  > `import { form, FormField, required, email } from '@angular/forms/signals';`
  > `model = signal({ name: '', mail: '' });`
  > `f = form(this.model, p => { required(p.name); required(p.mail); email(p.mail); });`
  > `// template (import FormField)`
  > `<input [formField]="f.name">`
  > `@if (f.name().touched() && f.name().invalid()) { <small>Name is required</small> }`
  > Simple: Your data is an ordinary signal. form() wraps it so each field has a value, validity and touched state. The input and the model stay in step, and rules are written next to each other in one function.
  > 🎤 **Say it in the interview:** In Signal Forms I define a model signal, create a form from it with a validation schema, bind inputs with formField and read field state through signals.
  > ❓ **Likely follow-up:** What is the advantage over reactive forms? One source of truth, strong typing from the model and no manual subscriptions.
What is httpResource? :: A signal based way to load data. It reloads when a signal it reads changes. Use it for reading data; use HttpClient methods for create, update and delete.
  > `userId = signal(1);`
  > `` user = httpResource<User>(() => `/api/users/${this.userId()}`); ``
  > `// user.value(), user.isLoading(), user.error(), user.reload()`
  > Simple: Loading data usually needs three variables: data, loading and error, plus code to reload when an id changes. httpResource gives all of these as signals and reloads automatically.
  > 🎤 **Say it in the interview:** httpResource is a signal based API for fetching data that exposes value, loading and error state and refetches when its signal dependencies change. I use it for reads and HttpClient for writes.
  > ❓ **Likely follow-up:** What happens to an in progress request when the id changes? It is cancelled and a new one starts.
What is Angular Aria? :: Headless, accessible behaviour for patterns such as accordion, listbox, menu, tabs and tree; you supply the styling.
  > Simple: Making a dropdown or tab list usable with a keyboard and screen reader is difficult. Aria provides that behaviour without any styling, so you keep your own design.
  > 🎤 **Say it in the interview:** Angular Aria is a set of headless, accessible directives for common interaction patterns, where Angular handles keyboard and ARIA behaviour and I supply the styles.
  > ❓ **Likely follow-up:** How is it different from Angular Material? Material gives styled components; Aria gives behaviour only.
How do you upgrade an Angular project? :: Upgrade one major version at a time with ng update @angular/core @angular/cli, run the migrations, then tests. Check the official update guide and your third party libraries first.
  > Simple: Upgrading several majors at once mixes many problems together. One at a time, with tests passing between, tells you exactly which step broke something.
  > 🎤 **Say it in the interview:** I check the update guide, upgrade one major version at a time with ng update, run the migrations and tests, update third party libraries and release gradually.
  > ❓ **Likely follow-up:** What if a library does not support the new version? Look for an update or replacement before upgrading, or delay that step. CHAPTER 14 Advanced: signals and change detection Senior level questions with short, direct answers. The topic from zero Senior questions test whether you know why the screen updates, not only how to write the code. Hold this picture: a signal remembers who read it. When it changes it does not recalculate everything at once; it only marks its readers as out of date. The work happens when someone next asks for the value.
