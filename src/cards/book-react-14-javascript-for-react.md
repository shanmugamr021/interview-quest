# Book · JavaScript for React
track: react
order: 53
tags: book
source: Shan's React Book (Books section)

What is the difference between var, let and const? :: const objects can still have their properties changed.
  > _**Point**: var · let · const_
  > **Scope**: function · block · block
  > **Reassign**: yes · yes · no
  > **Redeclare**: yes · no · no
  > Simple: const list = [1]; list.push(2); // allowed: same array
  > 🎤 **Say it in the interview:** var is function scoped and hoisted, let and const are block scoped; const cannot be reassigned though objects can be modified.
  > ❓ **Likely follow-up:** What is the temporal dead zone? The time before a let or const declaration where accessing it throws.
What are the conditional statements? :: if / else if / else, switch, ternary a ? b : c, and short circuit &&, ||, ??.
  > Simple: ?? uses the fallback only for null or undefined; || also for 0 and empty string. count || 10 gives 10 when count is 0, which is often a bug.
  > 🎤 **Say it in the interview:** if else, switch, the ternary operator and short circuit operators, including nullish coalescing.
  > ❓ **Likely follow-up:** Falsy values? false, 0, -0, 0n, empty string, null, undefined and NaN.
How is error handling done? :: Compare them side by side:
  > `try { risky(); }`
  > `catch (e) { console.error(e.message); }`
  > `finally { cleanup(); }`
  > `throw new Error('Bad input');`
  > Simple: finally runs in both cases, for example to hide a spinner. A try block does not catch errors thrown later inside a setTimeout.
  > 🎤 **Say it in the interview:** I use try, catch and finally, throw Error objects, and handle promise rejections with catch or try around await.
  > ❓ **Likely follow-up:** Unhandled promise rejection? A rejected promise with no handler; add one and log it.
What is the difference between spread and rest? :: Both use .... Spread expands: [...a, 4]. Rest collects: function sum(...nums).
  > Simple: Position tells you which is which: where values are used, it spreads; where they are received, it gathers.
  > 🎤 **Say it in the interview:** Spread expands an array or object into elements; rest collects remaining arguments or properties into one.
  > ❓ **Likely follow-up:** Is spread a deep copy? No, only one level.
How do you add and remove array items? :: slice, concat, map, filter return new arrays (safe for React state) Read by index: a[0], a.at(-1).
  > _**Method**: Effect_
  > **push / pop**: add / remove at end
  > **unshift / shift**: add / remove at start
  > **splice**: change in the middle (mutates)
  > Simple: For React state, memorise the safe set: [...a, x] to add, filter to remove, map to change.
  > 🎤 **Say it in the interview:** push, pop, shift, unshift and splice mutate; slice, concat, map and filter return new arrays, which I use for state.
  > ❓ **Likely follow-up:** splice and slice? splice changes the array; slice copies a part.
What is destructuring? :: Compare them side by side:
  > `const [first, second = 0] = scores;`
  > `const { name, address: { city } = {} } = user;`
  > Simple: const [count, setCount] = useState(0) and function Card({ title }) are both destructuring.
  > 🎤 **Say it in the interview:** Destructuring unpacks array items or object properties into variables, with defaults and renaming.
  > ❓ **Likely follow-up:** Rename syntax? const { name: userName } = user.
What are the types of functions? :: Named, anonymous, function expression, arrow, immediately invoked, higher order, async and generator.
  > Simple: (function () { console.log('runs now'); })(); // immediately invoked function* ids() { let i = 0; while (true) yield i++; } // generator
  > 🎤 **Say it in the interview:** Declarations, expressions, arrows, anonymous, immediately invoked, higher order, async and generator functions.
  > ❓ **Likely follow-up:** Difference in hoisting? Declarations are usable before their line; expressions are not.
Named and anonymous functions: when to use which? :: Named for reuse, recursion and clearer stack traces; anonymous for short one off callbacks.
  > Simple: A stack trace saying calculateTax is far more helpful than "anonymous".
  > 🎤 **Say it in the interview:** Named functions for reuse and debugging, anonymous ones for short inline callbacks.
  > ❓ **Likely follow-up:** Can an anonymous function be stored? Yes, in a variable, which then names it in traces.
What is a function expression? :: A function stored in a variable: const add = function (a, b) { return a + b; };. It is not usable before that line.
  > Simple: It is a value like any other, so it can be passed around.
  > 🎤 **Say it in the interview:** A function expression defines a function as part of an expression, usually assigned to a variable, and is available only after that line.
  > ❓ **Likely follow-up:** Contrast with a declaration. A declaration is hoisted entirely.
What are arrow functions? :: Short syntax with no own this, arguments or new: const double = n => n * 2;.
  > 🧩 **Example:**
  > `const f = () => ({ ok: true }); // parentheses needed to return an object`
  > 🎤 **Say it in the interview:** A concise syntax that takes this from the surrounding scope and has no arguments object, so it suits callbacks.
  > ❓ **Likely follow-up:** Why not as object methods? this would not refer to the object.
What are callback and higher order functions? :: A callback is passed to another function to be called later. A higher order function takes or returns functions (map, filter, reduce).
  > Simple: filter and map are higher order; the arrows are callbacks.
  > 🧩 **Example:**
  > `[1, 2, 3].filter(n => n > 1).map(n => n * 10); // [20, 30]`
  > 🎤 **Say it in the interview:** A callback is a function passed as an argument; a higher order function accepts or returns functions.
  > ❓ **Likely follow-up:** What is callback hell? Deeply nested callbacks, solved with promises and async await.
What are pure and impure functions? :: Pure: same input gives the same output, with no side effects. Impure: changes outside things or depends on them. Components and reducers should be pure.
  > Simple: const total = (a, b) => a + b; // pure let sum = 0; const add = n => sum += n; // impure
  > 🎤 **Say it in the interview:** A pure function depends only on its inputs and has no side effects; impure functions read or change external state.
  > ❓ **Likely follow-up:** Is Math.random pure? No.
What are template literals? :: Strings in backticks with ${expression} and multiple lines.
  > Simple: Backticks make building messages and URLs readable: ` /users/${id}?tab=${tab} `.
  > 🎤 **Say it in the interview:** Template literals are backtick strings that support interpolation and multiple lines.
  > ❓ **Likely follow-up:** What is a tagged template? A function that processes the literal's parts.
What are objects? How do you add, change and delete :: const user = { name: 'Shan' }; user.age = 30; user.name = 'S'; delete user.age; const copy = { ...user, city: 'Trichy' }; // immutable change
  > 🧩 **Example:**
  > `const { password, ...safe } = user; // remove a property without mutating`
  > `const key = 'city'; const o = { [key]: 'Trichy' };`
  > 🎤 **Say it in the interview:** Objects are key value collections. I can add, change and delete properties directly, but in React I create copies with spread.
  > ❓ **Likely follow-up:** How to loop over one? Object.keys, values or entries.
Array and object: what is the difference? :: An array is an ordered list accessed by index; an object is a set of named values accessed by key.
  > Simple: A list of students: array. One student's details: object.
  > 🎤 **Say it in the interview:** Arrays are ordered, index based lists with list methods; objects are collections of named properties.
  > ❓ **Likely follow-up:** How to check for an array? Array.isArray.
What is asynchronous programming? How is it different from :: Synchronous code runs line by line and waits. Asynchronous code starts a task and continues, handling the result later.
  > `Event loop`
  > _**call stack**: microtasks · task queue · events_
  > Simple: console.log(1); setTimeout(() => console.log(2), 0); Promise.resolve().then(() => console.log(3)); Current code first, then promise callbacks (microtasks), then timers.
  > 🎤 **Say it in the interview:** Synchronous code blocks until each step finishes; asynchronous code lets slow work complete later, coordinated by the event loop.
  > ❓ **Likely follow-up:** Is JavaScript multithreaded? Your code runs on one thread; workers provide extra threads.
What are promises and how do you create one? :: An object for a future result: pending, fulfilled or rejected. Promise.all waits for all; allSettled never rejects; race takes the first.
  > `const wait = ms => new Promise((resolve, reject) => setTimeout(resolve, ms));`
  > `wait(500).then(() => 'done').catch(console.error).finally(stop);`
  > Simple: A promise is a token at a food counter: the order is not ready, but you hold a claim that will be settled once.
  > 🎤 **Say it in the interview:** A promise represents the eventual result of an asynchronous operation with pending, fulfilled and rejected states, handled with then, catch and finally.
  > ❓ **Likely follow-up:** all and allSettled? all rejects on the first failure; allSettled reports every outcome.
What is async/await? Compare with promises :: Syntax on top of promises that reads like normal code, with try/catch for errors. Sequential versus parallel matters:
  > `async function load() {`
  > `try { const r = await fetch('/api'); return await r.json(); }`
  > `catch (e) { console.error(e); }`
  > `}`
  > _**Understand it**: // one after another_
  > `// together`
  > `const a = await getA(); const b = await getB();`
  > 🎤 **Say it in the interview:** async functions return promises, and await pauses until one settles, making asynchronous code read sequentially with normal error handling.
  > ❓ **Likely follow-up:** Does await block the browser? No, only that function pauses.
What are classes, constructors and this? :: } this depends on how a function is called; arrow functions take it from the surrounding code.
  > _**class Person {**: // runs on new_
  > `constructor(name) { this.name = name; }  // this = the object`
  > `greet() { return 'Hi ' + this.name; }`
  > Simple: new creates an empty object, runs the constructor with this pointing to it, and returns it.
  > 🎤 **Say it in the interview:** A class defines a blueprint, the constructor initialises instances, and this refers to the object the method is called on.
  > ❓ **Likely follow-up:** bind, call and apply? They set this: bind returns a new function, call and apply invoke immediately. CHAPTER 15
