# Book · Lifecycle hooks
track: angular
order: 44
tags: book
source: Shan's Angular Book (Books section)

What are lifecycle hooks? :: ngAfterContentChecked after each check of projected content Newer tools: DestroyRef, afterNextRender, effect().
  > _**Hook**: When it runs_
  > **ngOnChanges**: before init and whenever an input changes
  > **ngOnInit**: once, after the first inputs are set
  > **ngDoCheck**: on every change detection run
  > **ngAfterContentInit**: once, after projected content is ready
  > **ngAfterViewInit**: once, after own view and child views are ready
  > **ngAfterViewChecked**: after each view check
  > **ngOnDestroy**: just before the component is removed
  > Simple: Why do timings exist? Because not everything is ready at once. First the object is created, then the parent's values arrive, then the projected content, then the screen elements. Asking for something before its moment gives undefined. Init hooks run once. Checked and DoCheck hooks run very often, so keep heavy work out of them.
  > 🧩 **Example:**
  > `export class Clock implements OnInit, OnDestroy {`
  > `now = signal(new Date());`
  > `private id?: number;`
  > `ngOnInit() { this.id = window.setInterval(() => this.now.set(new Date()), 1000); }`
  > `ngOnDestroy() { clearInterval(this.id); } // without this the timer runs forever`
  > 🎤 **Say it in the interview:** Lifecycle hooks are methods Angular calls at specific stages of a component, from creation to destruction. The common ones are ngOnChanges when inputs change, ngOnInit for initialisation, ngAfterViewInit when the view is ready and ngOnDestroy for cleanup.
  > ❓ **Likely follow-up:** Give the order. constructor, ngOnChanges, ngOnInit, ngDoCheck, content init and checked, view init and checked, and finally ngOnDestroy.
What is the constructor used for? :: The TypeScript method that runs when the class is created. Use it only for dependency injection and simple setup; inputs are not available yet.
  > Simple: The constructor belongs to the language, not to Angular. It runs the instant the object is made, before Angular has set any input. Reading this.userId there gives the default value, not what the parent passed.
  > 🎤 **Say it in the interview:** The constructor is used mainly for dependency injection. I avoid logic and API calls there because inputs and the view are not available yet.
  > ❓ **Likely follow-up:** Why keep it light? A heavy constructor makes the component hard to test and runs before Angular is ready.
What is ngOnChanges? :: Runs when input values change, with the old and new values. With signal inputs, computed() or effect() often replace it.
  > `ngOnChanges(changes: SimpleChanges) {`
  > `if (changes['userId']) { this.load(changes['userId'].currentValue); }`
  > `}`
  > Simple: Think of a profile panel that receives userId. The panel is not recreated when the user picks another person; only the input changes. ngOnChanges is how the panel learns it must load the new profile. It is called only for changes coming from the parent, and for objects only when the reference changes. Mutating user.name inside the same object does not trigger it. The SimpleChanges entry also tells you previousValue and firstChange.
  > 🎤 **Say it in the interview:** ngOnChanges runs whenever a bound input value changes, including the first time before ngOnInit. It receives previous and current values, so I use it to react to input changes. With signal inputs I usually use computed or effect instead.
  > ❓ **Likely follow-up:** Why did it not fire after I pushed into an input array? The array reference stayed the same. Pass a new array.
What is ngOnInit? :: Runs once after inputs are first set. The usual place to load data and start subscriptions.
  > Simple: This is the "everything I was given is here, start working" moment. Loading data is typically done here because the inputs that decide what to load are now set.
  > 🎤 **Say it in the interview:** ngOnInit runs once after Angular has set the initial inputs. It is where I load data, set up subscriptions and initialise state.
  > ❓ **Likely follow-up:** Does it run again when I navigate between /users/1 and /users/2? Usually not, because the same component is reused. React to the parameter stream or an input instead.
What is the difference between constructor and ngOnInit? :: Compare them side by side:
  > _**Point**: constructor · ngOnInit_
  > **Belongs to**: TypeScript / JavaScript · Angular
  > **Inputs available**: no · yes
  > **Use for**: injection · initial logic, API calls
  > **Order**: first · after ngOnChanges
  > Simple: Comparison: the constructor is moving into an empty room; ngOnInit is when your things have been delivered and you can start work. }
  > 🧩 **Example:**
  > `@Input() userId!: number;                    // 7`
  > `private api = inject(UserApi);`
  > `constructor() { console.log(this.userId); }`
  > `ngOnInit() { console.log(this.userId); }`
  > 🎤 **Say it in the interview:** The constructor is a TypeScript feature that runs when the object is created and is used for injection. ngOnInit is an Angular hook that runs after inputs are bound, so initialisation logic goes there.
  > ❓ **Likely follow-up:** Which runs first? The constructor. CHAPTER 6
