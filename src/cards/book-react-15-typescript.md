# Book · TypeScript
track: react
order: 54
tags: book
source: Shan's React Book (Books section)

What is TypeScript? How is it different from JavaScript? :: A typed superset of JavaScript that is compiled to JavaScript. Types are checked before running.
  > Simple: If a component needs price: number and someone passes "100", the editor underlines it.
  > 🎤 **Say it in the interview:** TypeScript is a typed superset of JavaScript that compiles to JavaScript and catches type errors during development.
  > ❓ **Likely follow-up:** Are types available at run time? No.
How do you install it and check the version? :: npm install -g typescript, then tsc -v.
  > Simple: For a new React app, choose the TypeScript template and everything is set up.
  > 🎤 **Say it in the interview:** I install it with npm and check with tsc -v; Vite offers a react-ts template.
  > ❓ **Likely follow-up:** File extension with JSX? .tsx.
What is the difference between let and var in TypeScript? :: Same as JavaScript: let is block scoped, var is function scoped.
  > Simple: TypeScript adds type checking but keeps JavaScript's scoping rules.
  > 🎤 **Say it in the interview:** let is block scoped and var function scoped, the same as in JavaScript.
  > ❓ **Likely follow-up:** Preferred? const, then let.
What is a type annotation? :: let n: number = 1; and for props:
  > `type Props = { title: string; count?: number; onSave: (id: number) => void };`
  > `function Card({ title, count = 0, onSave }: Props) { return <h2>{title}</h2>; }`
  > Simple: count?: number means the parent may leave it out; the default fills it.
  > 🎤 **Say it in the interview:** An annotation declares the type of a value; in React I mostly annotate component props and state that cannot be inferred.
  > ❓ **Likely follow-up:** Typing useState with null? useState<User | null>(null).
What are primitive and non primitive types? :: Primitive: number, string, boolean, null, undefined, bigint, symbol. Non primitive: object, array, tuple, class. User defined: interface, type alias, enum.
  > Simple: Primitives are copied; objects are shared by reference, which explains why state must be replaced, not edited.
  > 🎤 **Say it in the interview:** Primitive types are copied by value, while objects, arrays and functions are referenced.
  > ❓ **Likely follow-up:** What is a tuple? A fixed length array with a type per position.
What are any, enum, void and never? :: any turns checking off (prefer unknown); enum is a set of named constants; void returns nothing useful; never never returns.
  > Simple: Prefer unknown for data from outside, then check it.
  > 🎤 **Say it in the interview:** any disables checking, enum defines named constants, void means no useful return and never means no return at all.
  > ❓ **Likely follow-up:** unknown versus any? unknown forces a check before use.
What is type assertion? :: const el = document.getElementById('n') as HTMLInputElement; It informs the compiler only.
  > Simple: Assertions silence the compiler, so a wrong one fails later at run time.
  > 🎤 **Say it in the interview:** It tells the compiler to treat a value as a given type without any run time check.
  > ❓ **Likely follow-up:** What is the non null assertion? The exclamation mark, claiming a value is not null.
What are arrow functions in TypeScript? :: const add = (a: number, b: number): number => a + b;
  > Simple: Return types are usually inferred, so the second number can be omitted.
  > 🎤 **Say it in the interview:** They are arrow functions with typed parameters and return values.
  > ❓ **Likely follow-up:** Typing a function prop? onSave: (id: number) => void.
What is OOP in TypeScript? Classes and objects? :: Classes describe data and behaviour; objects are instances. The four ideas are encapsulation, inheritance, polymorphism and abstraction.
  > Simple: React code is mostly functional; OOP questions test the language.
  > 🎤 **Say it in the interview:** OOP models data and behaviour as classes and objects, using encapsulation, inheritance, polymorphism and abstraction.
  > ❓ **Likely follow-up:** Does React prefer inheritance? No, composition.
What is a constructor and what are access modifiers? :: The constructor initialises an object. public (everywhere), protected (class and subclasses), private (class only), plus readonly.
  > 🧩 **Example:**
  > `class Account { constructor(public readonly owner: string, private balance = 0) {} }`
  > 🎤 **Say it in the interview:** The constructor initialises an instance; public, protected and private control visibility and readonly prevents reassignment.
  > ❓ **Likely follow-up:** Default modifier? public.
What are encapsulation, inheritance and polymorphism? :: class Animal { private energy = 1; speak() { return '...'; } } // encapsulation
  > _**class Dog extends Animal { speak() { return 'Woof'; } }**: // inheritance_
  > **const a: Animal = new Dog(); a.speak();**: // polymorphism
  > Simple: energy is hidden; Dog reuses Animal; the call a.speak() runs the dog's version.
  > 🎤 **Say it in the interview:** Encapsulation hides internal data, inheritance reuses a base class and polymorphism lets the same call behave according to the object.
  > ❓ **Likely follow-up:** Abstract class? A base that cannot be instantiated and may require methods.
What is an interface? extends and implements? :: An interface describes a shape. extends inherits from a class or interface; implements makes a class fulfil an interface.
  > Simple: Interfaces are contracts used only while type checking.
  > 🎤 **Say it in the interview:** An interface describes a shape; extends inherits, implements promises to satisfy the contract.
  > ❓ **Likely follow-up:** interface or type for props? Either; be consistent.
Is multiple inheritance possible? :: Not with classes; a class can implement many interfaces.
  > Simple: One parent class, any number of contracts.
  > 🎤 **Say it in the interview:** Not for classes; multiple interfaces can be implemented.
  > ❓ **Likely follow-up:** How to combine behaviour? Composition or mixins. CHAPTER 16 Modern React (extra, often asked now) Current topics beyond the older question list. The topic from zero Newer React is about doing work at the right time and place: interrupting less urgent work, running some components on the server and optimising automatically.
