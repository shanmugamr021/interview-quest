# JavaScript fundamentals for React and Angular
track: react
order: 13
source: React Top 200 Interview Questions (reworded)

var, let and const? :: var is function-scoped and hoisted. let is block-scoped and reassignable. const is block-scoped and cannot be reassigned.
Conditional statements in JS? :: if/else, switch, the ternary operator and logical short circuits.
Error handling in JS? :: try, catch and finally, throw custom errors, and .catch on promises.
Spread versus rest? :: Spread expands items (...arr). Rest collects remaining items into an array (...args).
How to work with arrays? :: Use index access, push and pop, shift and unshift, splice and slice.
What is array destructuring? :: Pulling values into variables: const [a, b] = arr.
What are functions and their types? :: Reusable code blocks: declarations, expressions, arrow, anonymous, named and generator functions.
Named versus anonymous functions? :: Named ones help with stack traces and recursion. Anonymous ones suit short callbacks.
What is a function expression? :: A function assigned to a variable, not hoisted like a declaration.
What are arrow functions? :: Shorter syntax with lexical this and no own arguments object.
What is a callback? :: A function passed to another function to be called later.
What is a higher-order function? :: One that takes or returns functions, like map and filter.
Pure versus impure functions? :: Pure ones give the same output for the same input and have no side effects. Impure ones don't.
What are template literals? :: Backtick strings with ${expression} interpolation and multi-line support.
What are objects? :: Collections of key-value pairs.
Array versus object? :: Arrays are ordered lists by index. Objects are keyed collections.
How to add, change or delete object properties? :: obj.key = value to add or change, delete obj.key to remove.
What is asynchronous programming? :: Running tasks without blocking the main thread, so the page stays responsive.
Synchronous versus asynchronous? :: Synchronous runs line by line. Asynchronous starts a task and continues, handling the result later.
What are promises? :: Objects for a value that will arrive later, in states pending, fulfilled or rejected.
How to implement a promise? :: new Promise((resolve, reject) => ...) then use .then and .catch.
async/await versus promises? :: async/await is syntax over promises that reads like synchronous code and simplifies error handling with try/catch.
What are classes in JS? :: Syntax for constructor functions and prototypes, with constructor, methods and extends.
What is a constructor? :: The method that sets up a new instance.
What does this mean? :: The object a function is called on. It depends on how it is called, except in arrow functions.
