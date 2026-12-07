# Book · Advanced: signals and change detection
track: angular
order: 53
tags: book
source: Shan's Angular Book (Books section)

How does signal dependency tracking work? :: When a computed, effect or template runs, every signal read is recorded as a dependency. The list is rebuilt on each run, so conditional reads are tracked correctly.
  > Simple: Imagine a notebook that Angular keeps while your function runs. Each signal you call is written down. When the function ends, that list is exactly what the result depends on. Both branches read showTax and price; if a branch had read a third signal, it would be tracked only while that branch is taken.
  > 🧩 **Example:**
  > `total = computed(() => this.showTax() ? this.price() * 1.18 : this.price());`
  > 🎤 **Say it in the interview:** Angular tracks dependencies automatically: any signal read while a computed, effect or template executes is registered. The set is rebuilt on every run, so it follows the actual code path.
  > ❓ **Likely follow-up:** Are signals read after an await tracked? No. Only synchronous reads are tracked, so read them before awaiting.
Why is computed called lazy and memoised? :: It runs only when read, and returns the cached value until one of its dependencies changes.
  > Simple: Lazy: if nobody reads it, it never runs. Memoised: it keeps the last answer. Reading total() ten times calculates once. When price changes, total is only marked stale; the new value is calculated on the next read.
  > 🎤 **Say it in the interview:** A computed signal is evaluated only when read, and caches its result until a dependency changes, so expensive derivations are not repeated.
  > ❓ **Likely follow-up:** Can you set a computed value? No, it is read only.
computed, linkedSignal and effect: which when? :: Do not use effect to copy one signal into another.
  > _**Tool**: Use_
  > **computed**: read only derived value
  > **linkedSignal**: writable value that resets when a source changes
  > **effect**: side effects: logging, storage, third party DOM
  > Simple: Ask what you want out of it. A value that follows others: computed. A value that follows others but the user may override: linkedSignal. An action in the outside world: effect. options = signal(['Small', 'Large']); chosen = linkedSignal(() => this.options()[0]); // user may change; resets with new options label = computed(() => 'Size: ' + this.chosen()); constructor() { effect(() => localStorage.setItem('size', this.chosen())); }
  > 🎤 **Say it in the interview:** I use computed for derived read only values, linkedSignal for derived values that can also be written, and effect only for side effects such as storage, logging or calling a non Angular library.
  > ❓ **Likely follow-up:** Why avoid setting signals inside effects? It hides data flow, can cause extra render passes or loops, and computed usually expresses it better.
What is untracked? :: It reads a signal without making it a dependency: untracked(() => this.logger.user()).
  > Simple: Sometimes an effect should run when A changes and merely look at B. Reading B normally would also re-run the effect when B changes.
  > 🎤 **Say it in the interview:** untracked reads a signal without registering it as a dependency, so changes to it do not re-run the computation.
  > ❓ **Likely follow-up:** Example? Logging the current user whenever the cart changes, without logging again when the user object changes.
How do you cancel work inside an effect? :: Compare them side by side:
  > `effect(onCleanup => {`
  > `const id = setTimeout(() => save(this.draft()), 500);`
  > `onCleanup(() => clearTimeout(id));`
  > `});`
  > Simple: An effect may run again before the previous work finished. onCleanup is called just before the next run and on destroy, so old timers or listeners are removed. The sample is a hand made debounce for auto save.
  > 🎤 **Say it in the interview:** The effect callback receives onCleanup, where I release timers, listeners or requests created by the previous run.
  > ❓ **Likely follow-up:** When is an effect destroyed? With the component or service that created it.
What is signal equality and why does it matter? :: A signal notifies only if the new value differs (Object.is by default). Mutating an array and setting the same reference notifies nothing; create a new array or provide an equal function.
  > Simple: The signal compares the new and old value to decide whether to tell anyone. For objects it compares references, not contents. const a = this.items(); a.push(x); this.items.set(a); // same reference: nothing happens this.items.update(list => [...list, x]); // new reference: readers notified
  > 🎤 **Say it in the interview:** A signal notifies only when the value changes according to its equality function, which is Object.is by default. So I treat state as immutable.
  > ❓ **Likely follow-up:** When would you give a custom equal? When new objects with identical content arrive often, for example from polling.
How do signals and RxJS work together? :: toSignal turns an Observable into a signal; toObservable does the reverse. Use RxJS for event streams and timing, signals for state.
  > Simple: They are two worlds with bridges. Keep timing logic in RxJS and expose the result as a signal for the template.
  > 🧩 **Example:**
  > `results = toSignal(`
  > `toObservable(this.query).pipe(debounceTime(300), switchMap(q => this.api.search(q))),`
  > `{ initialValue: [] });`
  > 🎤 **Say it in the interview:** toObservable converts a signal into a stream so I can use operators, and toSignal converts the result back for the view, handling subscription cleanup.
  > ❓ **Likely follow-up:** Why is initialValue needed? A signal must always have a value, and the stream may not have emitted yet.
How does zoneless change detection know when to update? :: Updated signals read in templates, template event listeners, markForCheck, the async pipe and setInput schedule a check. A plain field changed in a setTimeout does not.
  > Simple: Nothing is watching your timers now. Angular updates when it is told: a signal in a template changed, a template event fired, an input was set through Angular, or you marked the view.
  > 🎤 **Say it in the interview:** In zoneless mode, change detection is scheduled by signal updates, template events, async pipe emissions and explicit marking, not by patched browser APIs.
  > ❓ **Likely follow-up:** How do you fix a screen that does not refresh? Move the changing value into a signal.
What exactly triggers an OnPush component? :: A new input reference, an event from its template or children, a signal it reads changing, the async pipe emitting, or markForCheck().
  > Simple: Think of OnPush as "do not disturb unless". The reasons are: new input reference, an event inside, a consumed signal changing, async pipe, or an explicit mark. A parent merely being checked is not enough.
  > 🎤 **Say it in the interview:** OnPush components are checked on input reference changes, events originating in them or their children, changes of signals read in the template, async pipe emissions and markForCheck.
  > ❓ **Likely follow-up:** Does a service field change trigger it? Not unless it is a signal or you mark the component.
markForCheck and detectChanges: difference :: markForCheck marks the view and ancestors for the next cycle; detectChanges checks this view and children immediately.
  > Simple: markForCheck puts a sticky note on the path from this component to the root: "check us next time". detectChanges does the check now, only for this part of the tree.
  > 🎤 **Say it in the interview:** markForCheck schedules the component and its ancestors for the next change detection, while detectChanges runs detection immediately for the component and its children.
  > ❓ **Likely follow-up:** Which do you prefer? Neither if signals can express the state; otherwise markForCheck.
What is ExpressionChangedAfterItHasBeenChecked? :: In development Angular verifies that values did not change during a check. Fix it by deriving values with computed, or setting them before rendering, not by adding timeouts.
  > Simple: Angular drew the screen, then verified, and found a value already different. It means something changed data during rendering, for example a child setting a parent's value in ngAfterViewInit. The screen would be inconsistent.
  > 🎤 **Say it in the interview:** It is a development mode error showing that a bound value changed after it was checked in the same cycle. I fix the data flow, usually by computing the value earlier or using signals.
  > ❓ **Likely follow-up:** Why does it not appear in production? The second verification pass runs only in development, but the underlying bug is still there.
What are afterNextRender and afterEveryRender? :: Hooks for DOM work after rendering, run only in the browser: chart setup, measuring, focus.
  > Simple: Some work needs real elements on screen, such as measuring a width or starting a chart library. These run after Angular has painted, and do not run during server rendering, where there is no screen.
  > 🎤 **Say it in the interview:** They register callbacks that run after rendering in the browser; afterNextRender once and afterEveryRender after each render. I use them for DOM and third party library work.
  > ❓ **Likely follow-up:** Why not ngAfterViewInit? It also runs during server rendering, where DOM APIs may not exist. CHAPTER 15 Advanced: dependency injection and architecture How the injector tree resolves a token. environment injector injectors injectors The topic from zero Large applications succeed or fail on how pieces depend on each other. Injection decides which instance each part receives. Architecture decides which part may know about which. Aim to explain both with a small example from a business screen such as orders.
