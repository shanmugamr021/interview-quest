# Book · JavaScript core (asked in every front end interview)
track: angular
order: 60
tags: book
source: Shan's Angular Book (Books section)

What are scope and closure? :: Scope is where a name can be seen. A closure is a function that remembers the variables around it, even after the outer function has finished.
  > `function makeCounter() {`
  > `let count = 0;`
  > `return () => ++count;`
  > `}`
  > `const next = makeCounter();`
  > `next(); // 1`
  > Simple: Think of a function carrying a backpack. When makeCounter returns, you would expect count to disappear. It does not, because the returned arrow function still uses it, so JavaScript keeps it alive in the backpack. Each call to makeCounter creates a new backpack, so two counters never share a number. Closures are behind private data, event handlers, debounce functions and framework hooks.
  > 🎤 **Say it in the interview:** A closure is a function together with the variables from the scope where it was created. It lets the function use them later, which I use for private state and callbacks.
  > ❓ **Likely follow-up:** What is a risk of closures? They keep values alive, which can leak memory, or hold an old value that you expected to be updated.
What is hoisting? What is the temporal dead zone? :: Declarations are processed before the code runs. var becomes visible early as undefined; let and const cannot be touched until their line runs.
  > `console.log(a); // undefined`
  > `var a = 1;`
  > `console.log(b); // ReferenceError`
  > `let b = 2;`
  > Simple: JavaScript first reads the whole scope and notes every name, then executes line by line. Function declarations are hoisted complete, so you can call them above where they are written. For let and const, the stretch between the start of the block and the declaration is the temporal dead zone: the name exists but using it is an error. This catches mistakes that var silently hides.
  > 🎤 **Say it in the interview:** Hoisting means declarations are registered before execution. var is initialised with undefined, function declarations are fully available, and let and const stay in the temporal dead zone until declared.
  > ❓ **Likely follow-up:** Are arrow functions assigned to const hoisted? The name follows const rules, so calling it earlier throws.
What is the difference between == and ===? :: == converts types before comparing; === compares type and value. NaN === NaN
  > _**Expression**: Result_
  > `true`
  > **0 == ""**: false
  > **0 === ""**: true
  > **null == undefined**: false
  > Simple: The conversion rules of == are hard to remember and cause quiet bugs, so teams use ===. One accepted shortcut is value == null, which is true for both null and undefined. Objects are compared by reference: two objects with the same contents are not equal because they are different boxes. This is exactly why changing an object in place can go unnoticed by a framework.
  > 🧩 **Example:**
  > `({a:1}) === ({a:1}); // false`
  > 🎤 **Say it in the interview:** Triple equals compares without type conversion, double equals converts first. I use triple equals, and I remember that objects compare by reference.
  > ❓ **Likely follow-up:** How do you test for NaN? Number.isNaN(x).
How does the value of this get decided? :: It depends on how a function is called, not where it is written. Arrow functions are the exception: they use the this of the surrounding code. arrow function
  > _**Call style**: this is_
  > `obj`
  > **obj.fn()**: undefined in strict mode
  > **fn()**: the new object
  > **new Fn()**: x
  > **fn.call(x)**: from outside
  > Simple: A classic bug: you pass obj.save to a button or a timer, and inside it this is no longer obj, because the call is now a plain function call. Fix it with an arrow wrapper () => obj.save() or with bind. Class methods used as callbacks have the same problem.
  > 🎤 **Say it in the interview:** this is set by the call site: the object before the dot, the new instance with new, or whatever I pass with call, apply or bind. Arrow functions inherit it lexically.
  > ❓ **Likely follow-up:** Can you rebind an arrow function? No, call and bind do not change its this.
What do call, apply and bind do? :: All three set this. call runs now with separate arguments, apply runs now with an array, bind returns a new function to run later.
  > `function greet(mark) { return "Hi " + this.name + mark; }`
  > `const user = { name: "Shan" };`
  > `greet.call(user, "!");`
  > `greet.apply(user, ["?"]);`
  > `const later = greet.bind(user);`
  > `later(".");`
  > Simple: Use them to borrow a method from one object for another, or to fix this before handing a function away. A memory trick: call takes commas, apply takes an array, bind gives back a function.
  > 🎤 **Say it in the interview:** call and apply invoke immediately with a chosen this, differing in how arguments are passed; bind returns a bound function for later use.
  > ❓ **Likely follow-up:** What replaces apply today? Spread syntax, for example Math.max(...numbers).
What is prototypal inheritance? :: Every object has a hidden link to another object, its prototype. If a property is not found, JavaScript looks up the chain.
  > _**my object**: its prototype · Object.prototype · null_
  > Simple: This is how all arrays share one map function instead of each carrying a copy. class syntax is a friendlier way of writing the same mechanism: methods are stored on the prototype, fields on each object.
  > 🧩 **Example:**
  > `const animal = { speak() { return "sound"; } };`
  > `const dog = Object.create(animal);`
  > `dog.speak(); // found on the prototype`
  > 🎤 **Say it in the interview:** JavaScript objects inherit through a prototype chain. Property lookup walks the chain, and ES classes are syntax over this model.
  > ❓ **Likely follow-up:** How do you check a property is the object's own? Object.hasOwn(obj, "name").
How does the event loop work? :: JavaScript runs one piece of code at a time. Finished async work waits in queues. When the current code ends, all microtasks (promise callbacks) run, then one task (timer, event).
  > `run the               empty the   browser may              take next`
  > _**current code**: microtask queue · repaint · task_
  > `and the cycle repeats from the first box`
  > Simple: Imagine one cashier. Customers in the shop line are tasks. Promise callbacks are quick follow ups from the customer being served, and the cashier finishes all of them before calling the next person. That is why a setTimeout of 0 still runs after a resolved promise. A long loop blocks the cashier: no clicks, no repaint, a frozen page.
  > 🎤 **Say it in the interview:** The event loop runs the call stack, then drains microtasks such as promise callbacks, may render, and then takes the next task such as a timer or event.
  > ❓ **Likely follow-up:** How do you keep a heavy calculation from freezing the page? Move it to a Web Worker, or split it into smaller chunks.
Predict the output: promises and timers :: Output: A, D, C, B.
  > `console.log("A");`
  > `setTimeout(() => console.log("B"), 0);`
  > `Promise.resolve().then(() => console.log("C"));`
  > `console.log("D");`
  > Simple: Work through it in three passes. First, synchronous lines run: A and D. Second, microtasks: the promise callback prints C. Third, tasks: the timer prints B. Now try the async version: code before the first await runs immediately, and the rest becomes a microtask.
  > 🧩 **Example:**
  > `async function f() { console.log(1); await null; console.log(3); }`
  > `f(); console.log(2); // 1 2 3`
  > 🎤 **Say it in the interview:** Synchronous code first, then microtasks, then timers. So the order is A, D, C, B.
  > ❓ **Likely follow-up:** Where does await put the rest of the function? In the microtask queue, once the awaited value is ready.
Predict the output: var in a loop :: Output: 3 3 3 then 0 1 2.
  > `for (var i = 0; i < 3; i++) setTimeout(() => console.log(i));`
  > `for (let j = 0; j < 3; j++) setTimeout(() => console.log(j));`
  > Simple: var makes one i for the whole loop, and all three callbacks look at that same box after the loop has finished, when it holds 3. let makes a fresh j for every turn, so each callback remembers its own value. This one question tests closures, scope and the event loop together.
  > 🎤 **Say it in the interview:** With var all callbacks share one variable; with let each iteration has its own binding.
  > ❓ **Likely follow-up:** How would you fix it without let? Wrap each turn in a function that receives i as a parameter.
Shallow copy and deep copy: difference :: A shallow copy copies the first level; nested objects are still shared. A deep copy duplicates every level. const a = { name: "x", tags: ["new"] }; const b = { ...a }; const c = structuredClone(a); c.tags.push("sale"); // a.tags untouched
  > _**b.tags.push("hot");**: // a.tags changed too_
  > Simple: Spread is like photocopying a folder's index page: the index is new, but it still points to the same documents. In state management you copy each level you change and reuse the rest. JSON.parse(JSON.stringify(x)) loses functions and undefined and turns dates into strings, so prefer structuredClone.
  > 🎤 **Say it in the interview:** A shallow copy duplicates only top level properties, while a deep copy duplicates nested structures. For immutable updates I copy just the path that changes.
  > ❓ **Likely follow-up:** Why do frameworks care? They detect changes by comparing references.
map, filter, reduce and forEach: when each? :: const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  > _**Method**: Returns · Use for_
  > **map**: new array, same length · transform
  > **filter**: new array, fewer or same · select
  > **reduce**: any single value · total, group
  > **find**: first match · lookup
  > **some, every**: boolean · test
  > **forEach**: nothing · side effects
  > Simple: reduce walks the list carrying a running result, like adding up a bill line by line. Give it a starting value, or an empty list throws. Note that sort and splice change the original; toSorted and toSpliced return copies.
  > 🎤 **Say it in the interview:** map transforms, filter selects, reduce combines into one value, and forEach is only for side effects.
  > ❓ **Likely follow-up:** How do you group items by a key? Use reduce, or Object.groupBy(items, i => i.type) in current environments.
What are the Promise combinators? :: const [user, orders] = await Promise.all([getUser(), getOrders()]);
  > _**Method**: Settles when · Result_
  > **all**: all succeed or one fails · array of values
  > **allSettled**: all finish · status of each
  > **race**: first finishes · that result
  > **any**: first success · that value
  > Simple: Awaiting two independent calls one after another doubles the waiting time. Start both and await them together. Use allSettled on a dashboard where one failed widget should not hide the others, and race for timeouts.
  > 🎤 **Say it in the interview:** all fails fast, allSettled reports every outcome, race takes the first to finish and any takes the first success.
  > ❓ **Likely follow-up:** Does all cancel the other requests on failure? No, they continue; use an AbortController to cancel them.
Implement debounce and throttle :: Debounce runs after the calls stop. Throttle runs at most once per interval.
  > `function debounce(fn, ms) {`
  > `let timer;`
  > `return (...args) => {`
  > `clearTimeout(timer);`
  > `timer = setTimeout(() => fn(...args), ms);`
  > `};`
  > Simple: Debounce is a lift door: every new person restarts the wait before it closes. Throttle is a bus timetable: however many people arrive, one bus leaves every few minutes. Use debounce for search boxes and throttle for scroll or resize handlers. Interviewers often ask you to write these from memory, so practise both.
  > 🎤 **Say it in the interview:** Debounce delays execution until there is a pause; throttle limits execution to a steady rate.
  > ❓ **Likely follow-up:** Which pieces of JavaScript make this work? Closures keep the timer or last time between calls.
What are event bubbling, capturing and delegation? :: An event travels down to the target (capture), then back up (bubble). Delegation puts one listener on a parent to handle all children.
  > `list.addEventListener("click", e => {`
  > `const item = e.target.closest("li");`
  > `if (item) select(item.dataset.id);`
  > `});`
  > Simple: Click a button inside a card and the card also hears about it, because the event bubbles up. Delegation uses this: one listener serves a thousand rows, including rows added later. stopPropagation stops the travel; preventDefault stops the browser's own action, such as a form reloading the page. These two are often confused.
  > 🎤 **Say it in the interview:** Events capture down and bubble up. Delegation attaches one handler to an ancestor and inspects the target.
  > ❓ **Likely follow-up:** Difference between target and currentTarget? target is where the event started; currentTarget is the element whose listener is running.
What are ES modules? Named and default exports :: Each file is a module with its own scope. Share with export, use with import. import Cart, { add } from "./cart.js";
  > _**export const add = (a, b) => a + b;**: // named_
  > **export default class Cart {}**: // default
  > Simple: Modules stop names colliding and let build tools remove unused exports, called tree shaking. Named exports must be imported with their exact name (or renamed with as); a default export can be given any name. A dynamic import() loads a file only when needed, which is how code splitting works.
  > 🎤 **Say it in the interview:** ES modules give file level scope with explicit imports and exports, which enables tree shaking and lazy loading.
  > ❓ **Likely follow-up:** What is a circular import? Two files importing each other, which can leave values unset at load time.
What are optional chaining and nullish coalescing? :: ?. stops safely at null or undefined. ?? supplies a default only for null or undefined.
  > `const city = user?.address?.city ?? "Unknown";`
  > Simple: Compare ?? with ||. The older || replaces every falsy value, so a quantity of 0 or an empty string would be thrown away. ?? keeps them.
  > 🧩 **Example:**
  > `0 || 10 // 10`
  > `0 ?? 10 // 0`
  > 🎤 **Say it in the interview:** Optional chaining avoids errors on missing objects, and nullish coalescing defaults only null or undefined, unlike logical OR.
  > ❓ **Likely follow-up:** Which values are falsy? false, 0, -0, 0n, empty string, null, undefined and NaN.
Common JavaScript coding questions :: Compare them side by side:
  > `const reverse = s => [...s].reverse().join("");`
  > `const isPalindrome = s => { const t = s.toLowerCase().replace(/[^a-z0-9]/g, ""); return t === reverse(t); };`
  > `const unique = arr => [...new Set(arr)];`
  > `const flatten = arr => arr.reduce((out, x) => out.concat(Array.isArray(x) ? flatten(x) : x), []);`
  > `function charCount(s) {`
  > `const m = {};`
  > Simple: The usual list is: reverse a string, check a palindrome, remove duplicates, flatten a nested array, count characters, find the second largest number, check anagrams and group objects. Say your approach before typing, mention edge cases (empty input, mixed case) and give the time cost. Set and Map often turn a nested loop into a single pass.
  > 🎤 **Say it in the interview:** I first confirm inputs and edge cases, write the simple version, then improve it with a Set or Map and state the complexity.
  > ❓ **Likely follow-up:** How do you check two words are anagrams? Sort the letters of both and compare, or compare character counts. CHAPTER 22
