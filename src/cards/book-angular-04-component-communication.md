# Book · Component communication
track: angular
order: 43
tags: book
source: Shan's Angular Book (Books section)

What are parent and child components? :: A component used inside another's template is the child; the one using it is the parent.
  > `Dashboard (parent)`
  > `Header                       UserList                  Footer`
  > Simple: Parent and child are roles, not special types. UserList is a child of Dashboard and may be the parent of UserRow. The relationship is decided by whose template contains whom.
  > 🎤 **Say it in the interview:** When one component uses another's selector in its template, the outer one is the parent and the inner one is the child. They form a tree, and they communicate using inputs and outputs.
  > ❓ **Likely follow-up:** Can a child be reused by different parents? Yes, and that is the main reason to keep it dependent only on its inputs and outputs.
What is @Input? How do you pass data to a child? :: An input receives a value from the parent. export class Child { } <app-child [title]="pageTitle" [name]="userName" />
  > `@Input() title = '';  // classic`
  > `name = input.required<string>(); // signal input`
  > Simple: An input is like a function parameter for a component. The parent writes the value in square brackets; the child declares that it accepts it. The signal version, input(), is read by calling it (name()), can be used in computed, and input.required makes the compiler complain if a parent forgets it. With the classic decorator, you react to changes in ngOnChanges.
  > 🎤 **Say it in the interview:** Input lets a child receive data from its parent through property binding. In current Angular I use the input signal function, which can be marked required and works naturally with computed values.
  > ❓ **Likely follow-up:** Should a child modify its input? No. Signal inputs are read only. If the child needs to change it, emit an output or use model for two way binding.
What are @Output and EventEmitter? :: They let a child notify its parent. } <app-child (saved)="onSaved($event)" />
  > _**export class Child {**: // classic_
  > `@Output() saved = new EventEmitter<number>();  // current`
  > `removed = output<number>();`
  > `save() { this.saved.emit(10); }`
  > Simple: Think of a doorbell. The child presses it; it does not know who is inside. emit(value) rings the bell and carries a message. The parent that listens with (saved) decides the response. Custom outputs do not bubble up through grandparents. Each level must pass it on, or use a shared service.
  > 🎤 **Say it in the interview:** Output with an event emitter, or the newer output function, lets a child send events and data to its parent. The child calls emit, and the parent handles it with event binding and receives the value in $event.
  > ❓ **Likely follow-up:** Is EventEmitter the same as a Subject? It extends Subject, but it is meant only for component outputs; use an RxJS Subject inside services.
What are the ways to communicate between components? :: unrelated components shared service with signals or BehaviorSubject
  > _**Situation**: Use_
  > **parent to child**: input
  > **child to parent**: output
  > **parent reads child**: viewChild / template reference
  > **across routes**: route params, query params, service, store (NgRx)
  > **wrapper and content**: ng-content, contentChild
  > Simple: Choose by distance. Direct neighbours use inputs and outputs. Distant relatives use a shared service. State that many features need goes to a store. Information that must survive a refresh or be shareable by link belongs in the URL.
  > 🧩 **Example:**
  > `@Injectable({ providedIn: 'root' })`
  > `export class Selection {`
  > `readonly selected = signal<User | null>(null);`
  > `}`
  > `// component A: this.selection.selected.set(user)`
  > 🎤 **Say it in the interview:** For parent and child I use inputs and outputs, and sometimes viewChild. For unrelated components I use a shared service holding signals or observables, and for large applications a store such as NgRx. Route parameters pass information between pages.
  > ❓ **Likely follow-up:** How do sibling components communicate? Through their common parent (output up, input down) or through a shared service.
What is content projection (ng-content)? :: The parent puts markup between a component's tags and the child shows it where <ng-content> is.
  > `<!-- card template -->`
  > `<div class="card">`
  > `<ng-content select="[title]" />`
  > `<ng-content />`
  > `</div>`
  > `<!-- parent -->`
  > _**markup inside tag**: slot · child layout_
  > Simple: Sometimes the child should decide the frame and the parent the content. A card, a dialog or a tab panel is a frame. Without projection you would need an input for every possible title, button and paragraph. With select, you create named slots; the unnamed <ng-content> catches everything else. The projected markup still belongs to the parent, so its bindings use the parent's data.
  > 🎤 **Say it in the interview:** Content projection lets a parent insert its own markup into a child component, displayed where the child places ng-content. It supports multiple slots with the select attribute and is used for reusable wrappers like cards and dialogs.
  > ❓ **Likely follow-up:** Can ng-content be repeated or conditionally rendered? Content is projected once and is created by the parent. For repeating or lazy content pass an ng-template and render it with NgTemplateOutlet.
What is a template reference variable? :: A name given with # to an element or component, usable in the same template.
  > `<input #box> <button (click)="show(box.value)">Show</button>`
  > Simple: It is a nickname for something in the template. On a normal element it refers to the DOM element; on a component it refers to the component object; with ="ngModel" or ="ngForm" it refers to that directive.
  > 🎤 **Say it in the interview:** A template reference variable, declared with a hash, gives a handle to an element, component or directive inside the template, for example to read an input's value or call a child's method.
  > ❓ **Likely follow-up:** Can the class see it? Only through viewChild or ViewChild with the same name.
What is ViewChild? :: It gives the class access to an element, directive or child component in its own template. Available from ngAfterViewInit.
  > `@ViewChild('box') box!: ElementRef<HTMLInputElement>;`
  > `box2 = viewChild<ElementRef>('box'); // signal version`
  > Simple: Templates can use #box directly, but the class cannot. ViewChild fetches it for the class, for things binding cannot do: focusing an input, calling a chart library, measuring size. Timing matters. In the constructor and ngOnInit the view does not exist yet, so the value is undefined. Use ngAfterViewInit, or the signal form viewChild(), which updates itself when the element appears.
  > 🎤 **Say it in the interview:** ViewChild gives the component class a reference to an element or child component in its own template. It is available after the view is initialised, and the viewChild signal is the current form.
  > ❓ **Likely follow-up:** Why is it undefined sometimes? The element is inside an @if that is false, or it is being read before the view is initialised.
How does a parent access a child with ViewChild? :: Compare them side by side:
  > `export class Parent {`
  > `@ViewChild(Child) child!: Child;`
  > `ngAfterViewInit() { this.child.reset(); }`
  > `}`
  > Simple: The parent obtains the actual child object, so it can call its public methods and read its fields. Use this for commands such as reset(), focus() or open(). For ordinary data, inputs and outputs are better because they keep the two loosely coupled.
  > 🎤 **Say it in the interview:** The parent declares ViewChild with the child's class and, after view initialisation, can call the child's public methods and properties. I use it for imperative actions only.
  > ❓ **Likely follow-up:** Can a parent call a private method? No, TypeScript access rules apply.
What is the difference between ViewChild and ViewChildren? What :: ViewChild returns the first match; ViewChildren returns all matches as a QueryList, a live list with forEach, map, length and a changes Observable.
  > `@ViewChildren(Item) items!: QueryList<Item>;`
  > Simple: One input box needs ViewChild; a list of rows produced by @for needs ViewChildren. "Live" means the QueryList updates when rows are added or removed, and its changes stream tells you. The signal form viewChildren() returns a signal of an array.
  > 🎤 **Say it in the interview:** ViewChild returns the first matching element or component, while ViewChildren returns all of them as a QueryList, which is a live collection that notifies when it changes.
  > ❓ **Likely follow-up:** Is a QueryList a real array? No; call toArray() if you need array methods.
What is ContentChild? :: It reads an element or component that the parent projected into <ng-content>. Available from ngAfterContentInit.
  > Simple: The difference between view and content is who wrote the markup. What a component writes in its own template is its view. What its parent places between its tags is its content. A tabs component uses ContentChild to find the tab panels the parent supplied.
  > 🎤 **Say it in the interview:** ContentChild gets a reference to an element or component that was projected into the component by its parent. It is available from ngAfterContentInit.
  > ❓ **Likely follow-up:** Why is ngAfterContentInit earlier than ngAfterViewInit? Projected content is set up before the component's own view finishes.
What is the difference between ContentChild and ContentChildren? :: ContentChild gives the first projected match; ContentChildren gives all of them as a QueryList.
  > Simple: It mirrors the view pair. ContentChild for one expected item (a card title); ContentChildren for many (all tabs). By default ContentChildren looks at direct children; descendants: true searches deeper.
  > 🎤 **Say it in the interview:** ContentChild returns the first projected match and ContentChildren returns all projected matches as a QueryList.
  > ❓ **Likely follow-up:** Give a real use. A tab group reading every tab component the parent projected, to build the header buttons.
Compare ng-content, ViewChild, ViewChildren, ContentChild and :: Compare them side by side:
  > _**Tool**: Looks at · Returns · Ready in_
  > **ng-content**: slot for parent markup · nothing (displays) · rendering
  > **ViewChild**: own template · one · ngAfterViewInit
  > **ViewChildren**: own template · list · ngAfterViewInit
  > **ContentChild**: projected content · one · ngAfterContentInit
  > **ContentChildren**: projected content · list · ngAfterContentInit
  > Simple: ng-content shows the parent's markup. The four queries let the class get hold of things: View queries look in your own template, Content queries look in what was projected; singular returns one, plural returns many.
  > 🎤 **Say it in the interview:** ng-content displays projected markup. ViewChild and ViewChildren query the component's own template, while ContentChild and ContentChildren query projected content. View results are ready in ngAfterViewInit and content results in ngAfterContentInit.
  > ❓ **Likely follow-up:** Can a parent's ViewChild find elements inside the child's template? No. Queries do not cross into another component's view. CHAPTER 5
