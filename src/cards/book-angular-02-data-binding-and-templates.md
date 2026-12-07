# Book · Data binding and templates
track: angular
order: 41
tags: book
source: Shan's Angular Book (Books section)

What is data binding? :: Keeping the template and the component data in step. There are four kinds: interpolation, property binding, event binding and two way binding.
  > `Component class      interpolation and       Template               event binding`
  > `property binding                               back to class`
  > Simple: Imagine a form that shows the total price of a cart. The number lives in the class. The text lives on the screen. Data binding promises that when the number changes, the text follows, and when the user types, the class hears about it. @Component({ selector: 'app-bill', template: ` `, imports: [FormsModule] }) export class Bill { }
  > 🧩 **Example:**
  > `<h3>{{ item }}</h3>                      <!-- 1 interpolation -->`
  > `<button [disabled]="qty() === 0"         <!-- 2 property -->`
  > `(click)="less()">-</button>              <!-- 3 event -->`
  > `<input [(ngModel)]="note">               <!-- 4 two way -->`
  > `item = 'Pen'; qty = signal(2); note = '';`
  > 🎤 **Say it in the interview:** Data binding is the connection between the component class and its template. Interpolation and property binding send data to the view, event binding sends user actions back to the class, and two way binding does both.
  > ❓ **Likely follow-up:** Which direction does Angular's data flow between components? One way, from parent to child through inputs. Two way binding is just an input and an output used together.
What is string interpolation? :: {{ expression }} prints a value as text: <p>Total: {{ price * qty }}</p>.
  > Simple: The braces mean "work this out and print the result as text". You can read fields, call signals, do simple arithmetic and use ?. for missing values: {{ user?.name }}. You cannot write statements such as if, new or assignments. Keep expressions light, because they are evaluated again whenever the view is checked. A method that loops over thousands of items inside braces would run repeatedly; use a computed signal for that. Interpolation is also safe: if a user's name contains <script>, it is shown as text and not executed.
  > 🎤 **Say it in the interview:** String interpolation uses double curly braces to display a component value as text in the template. It accepts simple expressions, not statements, and Angular escapes the result, which protects against script injection.
  > ❓ **Likely follow-up:** Interpolation or property binding for an image source? Both work for strings, but property binding is clearer and required for non string values such as booleans and objects.
What is property binding? :: [property]="expression" sets a DOM or component property: <img [src]="photoUrl">, <button [disabled]="isSaving">.
  > Simple: An HTML attribute is the text written in the file; a DOM property is the live value on the object the browser creates. [value]="x" sets the live property. The square brackets mean "the right side is code, not plain text". Without brackets, disabled="false" still disables the button, because the attribute is merely present. [disabled]="false" really enables it. That example impresses interviewers. For attributes that have no property, such as ARIA, use [attr.aria-label]="label".
  > 🎤 **Say it in the interview:** Property binding uses square brackets to set a property of a DOM element, component or directive from the class. It is one way, from class to view, and it is needed whenever the value is not plain text, for example a boolean or an object.
  > ❓ **Likely follow-up:** What is the difference between an attribute and a property? Attributes are the initial values in HTML; properties are the current values of the DOM object and can change.
What is event binding? :: (event)="handler($event)" runs a method on an event.
  > `<button (click)="save()">Save</button>`
  > `<input (input)="onType($event)">`
  > Simple: Parentheses mean "when this happens, run this". The event may be a browser event (click, input, submit, keyup) or a custom output of a child component. $event is what the event carries. For a browser event it is the event object; for a child output it is whatever the child emitted. onType(e: Event) { } <input (keyup.enter)="search()"> <!-- only on Enter -->
  > 🧩 **Example:**
  > `const text = (e.target as HTMLInputElement).value;`
  > `this.query.set(text);`
  > 🎤 **Say it in the interview:** Event binding uses parentheses to listen to an event from an element or child component and call a method in the class. The $event variable gives the event data.
  > ❓ **Likely follow-up:** How do you stop a form from reloading the page? In Angular forms, use (ngSubmit); for a plain form call event.preventDefault() in the handler.
What is two way binding? :: The view updates the class and the class updates the view. Written [( )] ("banana in a box"). ngModel needs FormsModule. <input [(ngModel)]="name"> <p>{{ name }}</p> It is short for [ngModel]="name" (ngModelChange)="name = $event". For your own components use model().
  > Simple: It is two bindings written together: [ ] pushes the value into the input, ( ) listens for changes and writes them back. The name "banana in a box" helps remember the order: the round brackets sit inside the square ones. To offer two way binding on your own component: export class Stepper { } <app-stepper [(value)]="quantity" />
  > 🧩 **Example:**
  > `value = model(0);                  // creates input value and output valueChange`
  > `inc() { this.value.update(v => v + 1); }`
  > 🎤 **Say it in the interview:** Two way binding keeps the view and the class synchronised in both directions, using the banana in a box syntax. With ngModel it needs FormsModule. It is really property binding plus event binding, and for custom components I use the model signal.
  > ❓ **Likely follow-up:** Why not use two way binding everywhere? With many two way links it becomes hard to tell who changed a value. One way flow with explicit events is easier to debug in large screens.
What are directives and their types? :: Classes that add behaviour to elements. @Directive({ selector: '[appHighlight]' }) export class Highlight { }
  > `Directives`
  > `Component                        Structural      Attribute`
  > `(has a template)                   (adds, removes)  (changes look`
  > `or behaviour)`
  > `constructor() { inject(ElementRef).nativeElement.style.background = 'yellow'; }`
  > Simple: HTML elements have fixed abilities. A directive teaches them new ones. If many screens need "highlight on hover" or "hide for non admins", write it once as a directive and add it as an attribute. • A component is a directive that also has a template. • An attribute directive changes how an existing element looks or behaves. • A structural directive adds or removes parts of the page.
  > 🎤 **Say it in the interview:** Directives are classes that add behaviour to elements in a template. There are components, which have their own view, structural directives that change the DOM layout, and attribute directives that change the appearance or behaviour of an element.
  > ❓ **Likely follow-up:** When would you write a directive instead of a component? When I want to add behaviour to an existing element without adding new markup, such as autofocus, permission checks or tooltips.
What is *ngIf? :: Adds or removes an element based on a condition. Current templates use the built in @if block. <p *ngIf="loggedIn; else guest">Welcome</p> <!-- older --> <ng-template #guest><p>Please sign in</p></ng-template> @else { <p>Please sign in</p> }
  > _**@if (loggedIn) { <p>Welcome</p> }**: <!-- current -->_
  > Simple: It is important to know that the element is removed from the DOM, not merely hidden. The child component inside is destroyed, its timers and subscriptions should end, and when the condition becomes true it is created fresh. Compare with [hidden]="!show", which keeps the element and its state but makes it invisible. Choose @if when the content is costly or should not exist; choose hidden when you toggle often and want to keep what the user typed. The * is a short form: Angular rewrites it into an <ng-template> around the element.
  > 🎤 **Say it in the interview:** ngIf is a structural directive that adds or removes an element depending on a condition, and it can show an else template. In current Angular we use the built in @if block, which is cleaner and needs no import.
  > ❓ **Likely follow-up:** Can you use two structural directives on one element? No. Wrap with ng-container for the second one, or use the new block syntax, which nests naturally.
What is *ngFor? :: Repeats an element for each item. The current form is @for, where track is required so Angular can reuse DOM nodes.
  > `<li *ngFor="let u of users; let i = index">{{ i }} {{ u.name }}</li>`
  > `@for (u of users; track u.id) { <li>{{ $index }} {{ u.name }}</li> }`
  > `@empty { <li>No users</li> }`
  > Simple: For every item in a list Angular creates one copy of the element. When the list changes, Angular must work out which on screen row belongs to which item. track u.id gives each row an identity. Without a stable identity, reloading 500 users from the server would destroy and rebuild all 500 rows, losing focus and scroll position. With track u.id, only changed rows are touched. Inside the loop you get $index, $first, $last, $even, $odd and $count.
  > 🎤 **Say it in the interview:** ngFor repeats a template for each item in a collection. The modern equivalent is @for, where a track expression is mandatory. Tracking by a unique id lets Angular reuse DOM elements and improves performance.
  > ❓ **Likely follow-up:** When is track $index acceptable? For a static list that is never reordered, inserted into or deleted from.
What is *ngSwitch? :: Chooses one of several views. @switch (role) { } <!-- older: [ngSwitch]="role" with *ngSwitchCase and *ngSwitchDefault -->
  > `@case ('admin') { <admin-panel /> }`
  > `@case ('user') { <user-panel /> }`
  > `@default          { <p>Guest</p> }`
  > Simple: It is the template version of a switch statement: one value is compared with several cases and only the matching block is created. It reads better than a chain of @else if when you compare one value against many fixed options, such as an order status.
  > 🎤 **Say it in the interview:** ngSwitch displays one of several templates based on the value of an expression. The current @switch block does the same with simpler syntax, and a default case covers unmatched values.
  > ❓ **Likely follow-up:** Does @switch need a break? No. There is no fall through; only the matching case is rendered.
What is ngStyle? :: Sets several inline styles from an object: <div [ngStyle]="{ color: c, 'font-size.px': size }">. For one style prefer [style.color]="c".
  > Simple: Use it when styles are calculated, for example a progress bar width taken from data: [style.width.%]="progress". For fixed appearance, put CSS in the stylesheet and switch classes instead; it keeps the design in one place.
  > 🎤 **Say it in the interview:** ngStyle is an attribute directive that sets multiple inline styles dynamically from an object. For a single style I prefer the style binding.
  > ❓ **Likely follow-up:** Why prefer classes over inline styles? Classes are reusable, easier to override and theme, and work with strict content security rules.
What is ngClass? :: Adds or removes CSS classes: <div [ngClass]="{ active: isOn, error: hasError }">. For one class prefer [class.active]="isOn".
  > Simple: Each key of the object is a CSS class name and its value says whether to apply it. A validation example:
  > 🧩 **Example:**
  > `<input [class.invalid]="email.touched && email.invalid">`
  > `<div [ngClass]="{ success: status === 'ok', danger: status === 'error' }"></div>`
  > 🎤 **Say it in the interview:** ngClass adds or removes CSS classes based on conditions. For one class the class binding is simpler and is the style recommended for new code.
  > ❓ **Likely follow-up:** Does ngClass remove the classes written in the class attribute? No. Static classes stay; the directive only manages the ones it is given.
Compare component, attribute and structural directives :: Compare them side by side:
  > _**Type**: What it does · Example_
  > **Component**: a directive with its own view · app-header
  > **Attribute**: changes an existing element · ngClass, ngStyle
  > **Structural**: changes the DOM structure (prefix *) · *ngIf, *ngFor
  > Simple: Remember it with one question each. Does it have its own HTML? Component. Does it change an element that is already there? Attribute. Does it decide whether elements exist or how many? Structural.
  > 🎤 **Say it in the interview:** A component is a directive with a template. An attribute directive changes the behaviour or look of an existing element. A structural directive changes the DOM by adding or removing elements, and is written with an asterisk.
  > ❓ **Likely follow-up:** Which one is most common? Components; every screen is built from them.
What is a decorator? :: A function written with @ that attaches metadata to a class, property, method or parameter, telling Angular how to use it.
  > Simple: A class by itself is just a class. The decorator is a label stuck on it that tells Angular "treat this as a component, use this selector and this template". The label's information is called metadata. The Angular compiler reads it to generate code.
  > 🎤 **Say it in the interview:** A decorator is a TypeScript feature written with the at sign that adds metadata to a class or its members. Angular uses it to know whether a class is a component, directive, pipe or injectable service, and how to configure it.
  > ❓ **Likely follow-up:** What happens without @Component? Angular treats it as an ordinary class and cannot render it as a component.
What are the types of decorators? :: Newer code often uses functions in place of property decorators: input(), output(), viewChild().
  > _**Level**: Examples_
  > **Class**: @Component, @Directive, @Pipe, @Injectable, @NgModule
  > **Property**: @Input, @Output, @ViewChild, @HostBinding
  > **Method**: @HostListener
  > **Parameter**: @Inject, @Optional
  > Simple: Group them by what they are placed on. Class decorators declare what the class is. Property and method decorators connect a member with the outside: parent data, the template or host element events. Parameter decorators influence injection.
  > 🎤 **Say it in the interview:** There are class, property, method and parameter decorators. Examples are Component and Injectable on classes, Input, Output and ViewChild on properties, HostListener on methods and Inject on parameters. Newer code replaces several of them with signal functions.
  > ❓ **Likely follow-up:** What is HostListener used for? To react to events on the element that hosts the directive or component; the newer recommendation is the host property in the decorator.
What are pipes, their types and parameters? :: Pipes transform a value for display without changing the data. Parameters follow a colon. • Pure (default): runs only when the input reference changes. • Impure (pure: false): runs on every check; use with care. • The async pipe subscribes to an Observable or Promise and unsubscribes by itself.
  > `{{ today | date:'dd-MM-yyyy' }}`
  > `{{ price | currency:'INR' }}`
  > `{{ name | uppercase }}`
  > `{{ user | json }}`
  > `@Pipe({ name: 'initials' })`
  > `export class InitialsPipe implements PipeTransform {`
  > Simple: The data and its display are different things. A date is stored as a value, but India shows 07-12-2026 and the US shows 12/07/2026. A pipe formats at display time and leaves the stored value untouched. Why pure pipes are fast: Angular re-runs them only if the input reference changes. So if you push into an array, a pure filter pipe will not re-run; give it a new array, or compute the filtered list in the class.
  > 🎤 **Say it in the interview:** Pipes transform data in the template for display. There are built in pipes such as date, currency, uppercase, json and async, and we can write custom ones. Pure pipes run only when the input changes, while impure pipes run on every change detection and can hurt performance.
  > ❓ **Likely follow-up:** Why is the async pipe preferred over manual subscribe? It subscribes, updates the view and unsubscribes automatically, which avoids memory leaks.
What is pipe chaining? :: Using several pipes in a row; each takes the previous output: {{ today | date:'MMMM' | uppercase }}.
  > `today  date pipe   uppercase pipe`
  > `"December"     "DECEMBER"`
  > Simple: Think of a factory line: each station works on what the previous station produced. Order matters. date | uppercase works because the date pipe returns text; uppercase | date would fail because uppercase cannot handle a date object.
  > 🎤 **Say it in the interview:** Pipe chaining means applying multiple pipes one after another with the pipe symbol, where the output of one becomes the input of the next.
  > ❓ **Likely follow-up:** Can a chained pipe take parameters? Yes, each pipe takes its own, for example date:'MMM' followed by uppercase. CHAPTER 3
