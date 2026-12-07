# Book · TypeScript for Angular
track: angular
order: 49
tags: book
source: Shan's Angular Book (Books section)

What is the difference between TypeScript and JavaScript? :: Compare them side by side:
  > _**Point**: JavaScript · TypeScript_
  > **Typing**: dynamic · static, checked at compile time
  > **Runs in browser**: directly · after compiling
  > **Interfaces, enums, access modifiers**: no · yes
  > **Errors**: mostly at run time · many found while coding
  > Simple: Static typing means types are checked before running; dynamic means they are known only while running. Every JavaScript program is also valid TypeScript syntax, which is why it is called a superset, so a team can adopt it gradually.
  > 🎤 **Say it in the interview:** TypeScript is a superset of JavaScript with static typing and extra features such as interfaces and access modifiers. It compiles to JavaScript, and it catches many errors during development.
  > ❓ **Likely follow-up:** Does TypeScript make code run faster? No. The output is ordinary JavaScript; the benefit is safety and tooling.
How do you install TypeScript and check the version? :: npm install -g typescript tsc -v
  > _**tsc app.ts**: # produces app.js_
  > Simple: -g installs for the whole machine. Inside a project it is better to install it as a development dependency, so everyone on the team uses the same version, and run it with npx tsc. Angular projects already include it.
  > 🎤 **Say it in the interview:** I install it with npm and check with tsc -v. In Angular projects it comes as a project dependency managed with the Angular version.
  > ❓ **Likely follow-up:** What is tsconfig.json? The compiler settings for the project: target version, strictness and which files to include.
What is the difference between let and var? :: const is like let but the name cannot be reassigned.
  > _**Point**: var · let_
  > **Scope**: function · block
  > **Redeclare**: allowed · not allowed
  > **Before declaration**: undefined (hoisted) · error
  > Simple: Scope means where a name can be used. A block is anything between braces. console.log(b); // error: b is not defined for (var i = 0; i < 3; i++) setTimeout(() => console.log(i)); for (let j = 0; j < 3; j++) setTimeout(() => console.log(j)); The loop example is asked often: var has one shared i, while let makes a new j for each pass.
  > 🎤 **Say it in the interview:** var is function scoped and hoisted, so it can be used before declaration as undefined. let is block scoped and cannot be used or redeclared early, so it is safer. I use const by default and let when the value changes.
  > ❓ **Likely follow-up:** What is hoisting? Declarations are processed before the code runs; var is initialised as undefined, let and const are not accessible until their line.
What is type annotation? :: Writing the type after a name: let age: number = 30;, function add(a: number, b: number): number.
  > Simple: It is a note to the compiler about what a name may hold. You often do not need it: let age = 30 is already known to be a number (type inference). Annotate function parameters and public contracts, where the compiler cannot guess.
  > 🎤 **Say it in the interview:** A type annotation explicitly declares the type of a variable, parameter or return value using a colon. TypeScript can infer many types, so I annotate mainly function signatures and models.
  > ❓ **Likely follow-up:** What is a union type? A value that may be one of several types, such as string | number.
What are primitive and non primitive types? :: Compare them side by side:
  > `TypeScript types`
  > _**Primitive**: string · / boolean · bigint_
  > **Special**: undefined · / symbol · Non primitive
  > **array**: / tuple · class · User defined
  > `interface`
  > `type                     / enum`
  > Simple: A primitive is a single value and is copied on assignment. An object or array is held by reference: two names can point to the same thing. const x = [1], y = x; y.push(2); // x is [1, 2] This is why Angular code creates a new array instead of pushing.
  > 🎤 **Say it in the interview:** Primitive types include number, string, boolean, bigint, symbol, null and undefined, copied by value. Non primitive types such as objects, arrays and classes are held by reference.
  > ❓ **Likely follow-up:** How do you copy an object safely? A spread copy for one level, or structuredClone for a deep copy.
What is the any type? :: It switches type checking off for a value. Prefer unknown, which forces you to check the type before use.
  > Simple: any tells the compiler "do not check this". The risk spreads: whatever you read from it is also unchecked. unknown also accepts anything but will not let you use it until you have checked what it is.
  > 🧩 **Example:**
  > `let v: unknown = getData();`
  > `if (typeof v === 'string') v.toUpperCase(); // allowed only after the check`
  > 🎤 **Say it in the interview:** any disables type checking for a value, so I avoid it. unknown is the safe alternative because it requires a type check before use.
  > ❓ **Likely follow-up:** Where does any appear without being written? Untyped parameters, when strict mode is off.
What is an enum? :: A set of named constants. enum Status { Pending, Done } // 0, 1 enum Role { Admin = 'ADMIN', User = 'USER' }
  > Simple: Without enums, code is full of "magic values" such as status === 2, which nobody remembers. Status.Done says what it means. Many teams prefer a union of strings, which leaves no extra code behind: type Status = 'pending' | 'done';
  > 🎤 **Say it in the interview:** An enum is a set of named constants, numeric or string, that makes code readable. A string literal union is a lighter alternative.
  > ❓ **Likely follow-up:** What value does the first numeric member have? Zero, unless you assign one.
What is the difference between void and never? :: void: the function returns nothing useful. never: it never returns (always throws or loops forever).
  > Simple: A logging function finishes and gives nothing back: void. A function that always throws never reaches its end: never. never is also useful to prove that a switch has handled every possible case.
  > 🎤 **Say it in the interview:** void means a function returns no meaningful value. never means it does not return at all, for example it always throws.
  > ❓ **Likely follow-up:** Give an exhaustive check example. Assign the remaining value to a never variable in default; adding a new case then causes a compile error.
What is type assertion? :: Telling the compiler the type you know: const box = el as HTMLInputElement;. It does not convert the value at run time.
  > Simple: getElementById only promises a general HTMLElement. You know it is an input, so you assert it. If you are wrong, TypeScript will not save you at run time. A conversion is different: Number('5') really creates a number.
  > 🎤 **Say it in the interview:** A type assertion tells the compiler to treat a value as a specific type using as. It performs no run time check or conversion, so I use it carefully.
  > ❓ **Likely follow-up:** What is the safer alternative? A type guard such as instanceof, which checks at run time.
What are arrow functions? :: A short function syntax that keeps the surrounding this.
  > `const square = (n: number) => n * n;`
  > Simple: Besides being short, they do not create their own this. That solves a common bug:
  > 🧩 **Example:**
  > `class Timer {`
  > `count = 0;`
  > `start() {`
  > `setInterval(() => this.count++, 1000); // this is the Timer`
  > `// setInterval(function () { this.count++ }, 1000); // wrong this`
  > 🎤 **Say it in the interview:** Arrow functions are a concise syntax that inherits this from the surrounding scope, which is why they are used in callbacks inside classes.
  > ❓ **Likely follow-up:** Can an arrow function be used with new? No.
What is object oriented programming in TypeScript? :: Organising code as objects with data and behaviour.
  > `OOP`
  > _**Encapsulation**: Inheritance · Polymorphism · Abstraction_
  > **hide details**: reuse · many forms · show essentials
  > Simple: Model the program as things that have data and abilities, such as an Order that can addItem and total. The four ideas: hide internals, reuse a base, let different types answer the same call differently, and show only what callers need.
  > 🎤 **Say it in the interview:** Object oriented programming organises code into objects that combine data and behaviour, based on encapsulation, abstraction, inheritance and polymorphism. TypeScript supports it with classes, interfaces and access modifiers.
  > ❓ **Likely follow-up:** Where does Angular use it? Components and services are classes, and interfaces describe models and lifecycle hooks.
What are classes and objects? :: A class is a blueprint; an object is made from it with new.
  > `class Car { constructor(public model: string) {} drive() { return this.model + ' moves'; } }`
  > `const c = new Car('Swift');`
  > Simple: The class is the design of a form; objects are the filled copies. In constructor(public model: string) the word public is a shortcut that declares the field and assigns it in one step.
  > 🎤 **Say it in the interview:** A class is a template defining properties and methods, and an object is an instance of it created with new, with its own values.
  > ❓ **Likely follow-up:** Are methods copied into every object? No, they are shared through the prototype.
What is a constructor? :: The method that runs when an object is created and sets its starting values. A class has one constructor implementation.
  > Simple: It guarantees that an object starts in a valid state, for example an account cannot exist without an owner.
  > 🎤 **Say it in the interview:** A constructor is a special method that runs when an object is created and initialises its properties. In a derived class it must call super first.
  > ❓ **Likely follow-up:** Can TypeScript have several constructors? Only one implementation; you can declare overload signatures or optional parameters.
What are access modifiers? :: Compare them side by side:
  > _**Modifier**: Visible in_
  > **public (default)**: everywhere
  > **protected**: the class and its subclasses
  > **private**: the class only
  > **readonly**: cannot be changed after construction
  > Simple: They state who may touch a member, which stops other code from depending on internals. In TypeScript private is checked at compile time only; JavaScript's #name is private even at run time. In an Angular component, protected is a good choice for members used only by the template.
  > 🎤 **Say it in the interview:** The access modifiers are public, protected and private, with readonly to prevent reassignment. public is the default.
  > ❓ **Likely follow-up:** Difference between private and protected? protected members are visible to subclasses, private ones are not.
What is encapsulation? :: Keeping data private and exposing controlled methods or getters and setters.
  > `class Account {`
  > `private balance = 0;`
  > `deposit(x: number) { if (x > 0) this.balance += x; }`
  > `get amount() { return this.balance; }`
  > `}`
  > Simple: In the account example nobody can set balance = -500 from outside, because the only way in is deposit, which checks the amount. The rule lives in one place.
  > 🎤 **Say it in the interview:** Encapsulation means keeping data private and exposing it through controlled methods or accessors, so the object protects its own rules.
  > ❓ **Likely follow-up:** Show it in Angular. A service keeps a private writable signal and exposes asReadonly() with methods to change it.
What is inheritance? :: A class takes members from another with extends. Call the parent constructor with super().
  > Simple: Use it when the child truly is a kind of the parent. A SavingsAccount is an Account. If you only want to reuse some behaviour, give the class a helper object instead (composition).
  > 🎤 **Say it in the interview:** Inheritance lets a class reuse and extend another using extends, calling super for the parent constructor. I prefer composition and services over deep component inheritance.
  > ❓ **Likely follow-up:** What does super.method() do? Calls the parent's version from the child.
What is polymorphism? :: One call, different behaviour depending on the object.
  > `class Shape { area() { return 0; } }`
  > `class Square extends Shape { constructor(private s: number) { super(); } area() { return this.s * this.s; } }`
  > `const shapes: Shape[] = [new Square(2)];`
  > `shapes.forEach(x => console.log(x.area()));`
  > Simple: The loop does not ask what each shape is. It calls area() and each object answers in its own way. Adding a Circle needs no change to the loop.
  > 🎤 **Say it in the interview:** Polymorphism means the same method call behaves differently depending on the actual object, usually through method overriding or interfaces.
  > ❓ **Likely follow-up:** What is the benefit? New types can be added without changing the code that uses them.
What is an interface? :: A contract describing the shape of an object. It disappears after compilation.
  > `interface User { id: number; name: string; email?: string; }`
  > Simple: It describes a shape without providing any code, like a socket standard that any plug must fit. It is useful for API data: get<User[]> gives autocomplete on each user. The ? marks an optional property.
  > 🎤 **Say it in the interview:** An interface defines the structure an object or class must follow. It exists only for type checking and is removed in the compiled JavaScript.
  > ❓ **Likely follow-up:** interface or type? Both describe objects; interfaces can be extended and merged, types can also express unions and other compositions.
What is the difference between extends and implements? :: extends inherits code from a class (or extends an interface). implements promises that a class provides everything an interface describes, with no code inherited.
  > Simple: extends gives you the parent's working code. implements gives you only a list of obligations that you must fulfil yourself.
  > 🎤 **Say it in the interview:** extends inherits implementation from a class, or members from an interface. implements makes a class conform to an interface, so it must write all the members.
  > ❓ **Likely follow-up:** Why do components say implements OnInit? It makes the compiler check that ngOnInit is spelled and typed correctly.
Is multiple inheritance possible? :: A class can extend only one class, but can implement many interfaces. Mixins can combine behaviour.
  > `class Duck`
  > `extends       implements  implements`
  > _**Bird (one only)**: Flyer · Swimmer_
  > Simple: If a class had two parents with the same method, which one should run? To avoid that confusion only one class can be extended. Interfaces carry no code, so implementing many is safe.
  > 🎤 **Say it in the interview:** A class can extend only one class but implement multiple interfaces. Mixins or composition are used to share behaviour from several sources.
  > ❓ **Likely follow-up:** Can an interface extend several interfaces? Yes. CHAPTER 11 Modern Angular (extra, often asked now) These topics are not in the older question list but are common in current interviews. The topic from zero Angular changed a lot between versions 16 and 22. The theme is simple: tell Angular exactly what changed so it does less work, and remove ceremony. Signals tell it what changed, standalone components remove modules, and zoneless removes guessing.
