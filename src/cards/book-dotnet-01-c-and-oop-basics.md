# Book · C# and OOP basics
track: dotnet
order: 40
tags: book
source: Shan's .NET Book (Books section)

What is C#? How is it different from .NET? :: C# is a typed, object oriented language. .NET is the platform: runtime, libraries and tools. Other languages (F#, VB) also run on .NET.
  > Simple: It is the difference between Tamil and the printing press. C# is what you write; .NET provides the compiler, the runtime and thousands of ready made classes. Versions move together: .NET 10 shipped with C# 14 and .NET 11 with C# 15.
  > 🎤 **Say it in the interview:** C# is a strongly typed, object oriented language. .NET is the platform with the runtime, libraries and tools on which C# programs run.
  > ❓ **Likely follow-up:** Is C# compiled or interpreted? Compiled to IL, then compiled to native code by the JIT or ahead of time.
What is OOP and what are its advantages and limitations? :: Programming with objects that hold data and behaviour. Advantages: reuse, maintainability, modelling real things, easier testing. Limitations: more design effort, more code for small tasks, and deep inheritance becomes hard to change.
  > Simple: In a banking app, an Account object holds a balance and offers Deposit and Withdraw. Nobody else edits the balance directly, so the rules live in one place. The limitation appears when you design large class trees early: a change at the top ripples through everything. That is why modern code favours small classes combined together.
  > 🎤 **Say it in the interview:** OOP models software as objects combining state and behaviour. It aids reuse and maintenance through encapsulation, abstraction, inheritance and polymorphism, but can add complexity if over designed.
  > ❓ **Likely follow-up:** What are the alternatives? Procedural and functional styles; C# supports a mix.
What are classes and objects? Must you always create an object? :: A class is the blueprint; an object is an instance. No object is needed for static members.
  > `class Employee { public string Name { get; set; } = ""; }`
  > `var e = new Employee { Name = "Shan" };`
  > Simple: new allocates an object and runs its constructor. Two objects of the same class have separate field values. Static members belong to the class itself, like a notice board shared by all, so you call Math.Max without creating anything.
  > 🎤 **Say it in the interview:** A class is a blueprint defining members; an object is a runtime instance. Static members are used through the class name without an instance.
  > ❓ **Likely follow-up:** What does a variable of class type hold? A reference to the object, not the object itself.
What are the types of classes? :: Compare them side by side:
  > _**Class**: Meaning_
  > **concrete**: normal, can be created
  > **abstract**: base only, cannot be created
  > **sealed**: cannot be inherited
  > **static**: only static members, no objects
  > **partial**: split across files
  > **record**: value based equality, good for data
  > Simple: Each keyword answers a question. May it be created? (abstract no). May it be extended? (sealed no). Does it need objects at all? (static no). Is it mainly data compared by value? (record).
  > 🧩 **Example:**
  > `public record Point(int X, int Y);`
  > `new Point(1, 2) == new Point(1, 2); // true`
  > 🎤 **Say it in the interview:** C# has concrete, abstract, sealed, static and partial classes, plus records for data with value equality.
  > ❓ **Likely follow-up:** Why seal a class? To protect its behaviour from being changed by inheritance, and to allow some optimisation.
How can you prevent object creation? :: Make the class abstract or static, or give it only private constructors.
  > Simple: Think of Math: creating a "maths object" makes no sense, so it is static. A private constructor is used when creation must go through your own method, as in a singleton or a factory.
  > 🧩 **Example:**
  > `class Settings {`
  > `private Settings() { }`
  > `public static Settings Load() => new Settings();`
  > `}`
  > 🎤 **Say it in the interview:** Declare the class abstract or static, or make its constructors private.
  > ❓ **Likely follow-up:** Can an abstract class still be used? Yes, through derived classes.
What is a property? How is it different from a method? :: A property exposes data with get and set accessors; a method performs an action.
  > `private int age;`
  > `public int Age { get => age; set => age = value >= 0 ? value : throw new ArgumentException(); }`
  > `public string Code { get; init; } = ""; // set only during creation`
  > Simple: A property looks like a field to the caller but runs code, so you can validate, calculate or make it read only without changing the caller. A method suggests work or action, may take parameters and may be slow.
  > 🧩 **Example:**
  > `public string FullName => $"{First} {Last}"; // computed property`
  > 🎤 **Say it in the interview:** A property provides controlled access to data through get and set accessors; a method represents behaviour.
  > ❓ **Likely follow-up:** What is the field keyword? In C# 14 it refers to the automatic backing field inside an accessor.
What is an indexer? :: It lets an object be used like an array: public string this[int i] => items[i];
  > Simple: It lets your own collection be read with square brackets, the way dictionary["key"] works.
  > 🧩 **Example:**
  > `class Week {`
  > `private readonly string[] days = ["Mon", "Tue", "Wed"];`
  > `public string this[int i] => days[i];`
  > `}`
  > `var first = new Week()[0];`
  > 🎤 **Say it in the interview:** An indexer is a property with parameters that allows instances to be accessed like arrays.
  > ❓ **Likely follow-up:** Can indexers be overloaded? Yes, by parameter types.
What are namespaces? Namespace and assembly difference? :: A namespace groups type names logically. An assembly is the physical file (.dll or .exe). One namespace can span assemblies and one assembly can hold many namespaces.
  > Simple: A namespace is a surname that keeps names apart: System.IO.File versus your own Reports.File. It is only a naming idea; the assembly is the real file you deploy.
  > 🧩 **Example:**
  > `namespace Shop.Orders; // file scoped namespace`
  > 🎤 **Say it in the interview:** A namespace is a logical grouping of types; an assembly is the physical unit of deployment.
  > ❓ **Likely follow-up:** What are global usings? global using imports a namespace for the whole project.
What is inheritance and when to use it? :: A class takes members from a base class. Use it for a true "is a" relation; otherwise prefer composition. It is the main OOP reuse mechanism.
  > Simple: A SavingsAccount is an Account, so it can inherit deposit logic and add interest. A Car has an Engine, so that is composition: a field, not a parent. Inheritance ties the child tightly to the parent's details.
  > 🎤 **Say it in the interview:** Inheritance lets a class reuse and extend a base class. I use it for genuine is-a relationships and prefer composition otherwise.
  > ❓ **Likely follow-up:** What is the Liskov substitution principle? A child must work wherever the parent is expected.
What are the types of inheritance? Is multiple inheritance :: Single, multilevel, hierarchical, and through interfaces multiple. A class cannot inherit two classes, but can implement many interfaces.
  > `Animal`
  > `Dog   Cat`
  > `> Puppy`
  > Simple: If a class could inherit two classes that both define Print() with different bodies, which one would it use? This "diamond" problem is why C# allows one base class. Interfaces mostly carry only the promise, so many are fine.
  > 🧩 **Example:**
  > `class Duck : Bird, ISwim, IFly { }`
  > 🎤 **Say it in the interview:** C# supports single, multilevel and hierarchical class inheritance, and multiple inheritance only through interfaces.
  > ❓ **Likely follow-up:** What is every class's root? System.Object.
How do you stop inheritance? Are private members inherited? :: Use sealed. Private members are part of the derived object but are not accessible from the derived class.
  > Simple: sealed on a class stops further children; sealed override stops further overriding of one method. Private fields still exist inside a child object (it needs them for the parent's methods to work), but child code cannot name them.
  > 🎤 **Say it in the interview:** Use sealed. Private members are present in derived objects but not accessible from derived code.
  > ❓ **Likely follow-up:** How do you expose a member only to children? Mark it protected.
What are abstraction and encapsulation, and how do they differ? :: Abstraction is the idea; an abstract class is one tool to achieve it.
  > _**Point**: Abstraction · Encapsulation_
  > **Idea**: show only what is needed · protect internal data
  > **Level**: design · implementation
  > **Done with**: interfaces, abstract classes · access modifiers, properties
  > Simple: Driving a car: you see a steering wheel and pedals, not the engine timing (abstraction). The engine is sealed under the bonnet so you cannot disturb it (encapsulation). class Account { }
  > 🧩 **Example:**
  > `private decimal balance;                     // hidden`
  > `public void Deposit(decimal amt) {           // controlled access`
  > `if (amt <= 0) throw new ArgumentException();`
  > `balance += amt;`
  > `}`
  > 🎤 **Say it in the interview:** Abstraction exposes essential behaviour and hides complexity; encapsulation bundles data with methods and restricts direct access.
  > ❓ **Likely follow-up:** Which keyword mainly gives encapsulation? private.
What is polymorphism and its types? :: One name, many behaviours.
  > _**Type**: Also called · How_
  > **compile time**: early binding · overloading, operator overloading
  > **run time**: late binding · virtual and override
  > Simple: Say "draw" to a circle and a square: each draws itself. Your loop does not need to check which is which.
  > 🧩 **Example:**
  > `Shape[] shapes = [new Circle(), new Square()];`
  > `foreach (var s in shapes) s.Draw(); // each class's own version`
  > 🎤 **Say it in the interview:** Polymorphism lets one interface have many implementations: compile time through overloading and run time through overriding.
  > ❓ **Likely follow-up:** Why is it useful? New types can be added without changing the calling code.
What is method overloading? In how many ways, and when? :: Same name with a different number, type or order of parameters. Use it for the same action on different inputs. Changing only the return type is a compile error.
  > Simple: The compiler chooses by the arguments you pass, the way Console.WriteLine accepts text, numbers and more.
  > 🧩 **Example:**
  > `int Area(int side) => side * side;`
  > `int Area(int w, int h) => w * h;`
  > 🎤 **Say it in the interview:** Overloading defines several methods with the same name differing in parameter number, type or order. Return type alone is not enough.
  > ❓ **Likely follow-up:** Can constructors be overloaded? Yes.
What is operator overloading? :: Compare them side by side:
  > `public static Money operator +(Money a, Money b) => new(a.Value + b.Value);`
  > Simple: It gives +, - or == a meaning for your type, useful for values such as money, vectors or complex numbers. Keep meanings natural; surprising operators confuse readers.
  > 🎤 **Say it in the interview:** Operator overloading defines how operators work on user types using static operator methods.
  > ❓ **Likely follow-up:** Which should be overloaded together? == and !=, along with Equals and GetHashCode.
Overloading and overriding: what is the difference? :: Compare them side by side:
  > _**Point**: Overloading · Overriding_
  > **Where**: same class (or derived) · base and derived
  > **Signature**: different · same
  > **Keywords**: none · virtual, override
  > **Resolved**: compile time · run time
  > Simple: Overloading is several doors into one room, chosen by what you carry. Overriding is a child replacing a family recipe with their own version under the same name.
  > 🎤 **Say it in the interview:** Overloading is same name with different signatures, resolved at compile time. Overriding replaces a virtual base method with the same signature, resolved at run time.
  > ❓ **Likely follow-up:** Which needs inheritance? Overriding.
Must a virtual method be overridden? Can a private one be virtual? :: Overriding is optional. A virtual method cannot be private, so it cannot be overridden.
  > Simple: virtual is permission, not an order. A child may use the parent's body as it is. Since a child cannot even see a private method, making it virtual would be meaningless, and the compiler rejects it.
  > 🎤 **Say it in the interview:** No, overriding a virtual method is optional, and a private method cannot be virtual.
  > ❓ **Likely follow-up:** Which keyword forces overriding? abstract.
What are virtual and pure virtual functions? :: A virtual method has a body that children may replace. C# calls a "pure virtual" method abstract: no body, children must implement it.
  > Simple: "Pure virtual" is a C++ term. In C#, abstract means "every concrete child must say how this works". }
  > 🧩 **Example:**
  > `public abstract double Area();            // optional to override`
  > `public virtual string Name() => "Shape";`
  > 🎤 **Say it in the interview:** A virtual method has a default implementation that can be overridden; an abstract method has none and must be implemented.
  > ❓ **Likely follow-up:** Can a non abstract class contain an abstract method? No.
Method overriding and method hiding: what is the difference? :: Compare them side by side:
  > `class B { public virtual string A() => "B"; public string H() => "B"; }`
  > `class D : B { public override string A() => "D"; public new string H() => "D"; }`
  > `B x = new D();`
  > `x.A(); // "D" overriding follows the object`
  > `x.H(); // "B" hiding follows the variable type`
  > Simple: With overriding, the object decides which code runs. With hiding (new), the type of the variable decides, so the same object behaves differently depending on how you look at it. That surprise is why hiding is rarely wanted.
  > 🎤 **Say it in the interview:** override participates in run time polymorphism; new hides the base member and is resolved by the compile time type.
  > ❓ **Likely follow-up:** What if you omit both keywords? The member hides the base one and the compiler warns.
How do you call a base class method? :: base.Method() from the derived class. A static method is called with the class name, without any instance.
  > Simple: Often a child wants to add to the parent's behaviour, not replace it. public override void Save() { }
  > 🧩 **Example:**
  > `Validate();`
  > `base.Save();   // then the original work`
  > 🎤 **Say it in the interview:** With the base keyword inside the derived class.
  > ❓ **Likely follow-up:** How do you call a base constructor? : base(args) after the child constructor's signature.
Abstract class and interface: differences :: Compare them side by side:
  > _**Point**: Abstract class · Interface_
  > **Fields and state**: yes · no instance fields
  > **Constructors**: yes · no
  > **Inherit**: one · many
  > **Members**: abstract and concrete · contracts, optional default bodies
  > **Access modifiers**: any · public by default
  > Simple: An abstract class is a half built house: some rooms ready, others for you to finish. An interface is a job description: it lists duties without saying who you are. A class can have one parent but accept many job descriptions.
  > 🎤 **Say it in the interview:** An abstract class can hold state, constructors and implemented members and allows single inheritance. An interface defines a contract and a class can implement many.
  > ❓ **Likely follow-up:** Can an interface have static members? Yes, and since C# 11 static abstract members.
When do you use each, and why create interfaces? :: Abstract class: related types sharing code. Interface: a capability for unrelated types, loose coupling, dependency injection and mocking.
  > Simple: With IEmailSender, your order service does not care whether mail goes through SendGrid or a fake used in tests. Swapping needs one registration line.
  > 🧩 **Example:**
  > `class OrderService(IEmailSender mail) { }`
  > `services.AddScoped<IEmailSender, SmtpSender>();`
  > 🎤 **Say it in the interview:** I use an abstract class to share code among closely related types, and an interface to define capability and decouple code for DI and testing.
  > ❓ **Likely follow-up:** Should every class have an interface? No, only where substitution or testing needs it.
Can interface methods have a body? :: Yes, since C# 8 (default interface methods), mainly to add members without breaking implementers.
  > Simple: Suppose a library interface has a thousand implementers and you must add a method. Without a default body all of them break. The default fills the gap. It is reached through the interface type.
  > 🧩 **Example:**
  > `interface ILog { void Write(string m); void Error(string m) => Write("ERR " + m); }`
  > 🎤 **Say it in the interview:** Yes, default interface methods allow a body, mainly for safe evolution of interfaces.
  > ❓ **Likely follow-up:** Can interfaces have instance fields? No.
Questions about abstract classes :: • Instance of abstract class or interface: no. • Abstract class constructor: yes, called by children. • Abstract class sealed or static: no. • Private abstract method: no. • Multiple inheritance of abstract classes: no.
  > Simple: These are quick true or false traps. Remember the purpose: an abstract class is an incomplete base meant to be inherited. So it cannot be created, cannot be sealed (that forbids inheriting) and its abstract members cannot be private (children must see them).
  > 🎤 **Say it in the interview:** Abstract classes cannot be instantiated, can have constructors, cannot be sealed or static, and abstract members cannot be private.
  > ❓ **Likely follow-up:** Must a child implement all abstract members? Yes, unless the child is also abstract.
Class and structure: what is the difference? :: Compare them side by side:
  > _**Point**: class · struct_
  > **Kind**: reference type · value type
  > **Assignment copies**: the reference · the whole value
  > **Inheritance**: yes · no (interfaces only)
  > **null**: can be · only as Nullable
  > **Use**: most objects · small immutable values
  > Simple: Copying a struct is photocopying a note: changes to the copy do not touch the original. Copying a class variable is sharing a link to one online document. Use a struct for small, immutable values such as coordinates or money.
  > 🧩 **Example:**
  > `var p2 = p1; // struct: independent copy; class: same object`
  > 🎤 **Say it in the interview:** A class is a reference type supporting inheritance; a struct is a value type copied on assignment, suited to small immutable data.
  > ❓ **Likely follow-up:** What is a record struct? A value type with record style equality.
What are value types and reference types? :: A value type variable holds the data; a reference type variable holds a reference to an object on the heap. Value types are not always on the stack: a field inside a class lives on the heap with it.
  > `int a = 5          Person p               object on`
  > `holds 5   holds a reference              the heap`
  > Simple: int, bool, DateTime, enums and structs are value types. Classes, arrays, strings, delegates and interfaces are reference types. Where something is stored depends on where it is declared, so describe the copy behaviour, which is what really differs.
  > 🎤 **Say it in the interview:** Value types contain their data directly and copy it; reference types hold a reference to an object on the managed heap.
  > ❓ **Likely follow-up:** Is string a value type? No, it is an immutable reference type with value equality.
What are the access modifiers? :: Compare them side by side:
  > _**Modifier**: Visible to_
  > **public**: everyone
  > **private**: same class
  > **protected**: class and children
  > **internal**: same assembly
  > **protected internal**: same assembly OR children
  > **private protected**: children in the same assembly
  > **file**: same source file
  > Simple: They are door locks of different strengths. Start with the strictest that works, because it is easy to open later and hard to close once others depend on it. Note the pair: protected internal is the wider "or", private protected is the narrower "and".
  > 🎤 **Say it in the interview:** public, private, protected, internal, protected internal, private protected and file.
  > ❓ **Likely follow-up:** How can a test project see internals? With the InternalsVisibleTo attribute.
What is internal? What are the default modifiers? :: internal limits access to the assembly. A top level class is internal by default; class members are private.
  > Simple: internal is "staff only" within your DLL. Libraries use it so that helper classes do not become part of the public promise.
  > 🎤 **Say it in the interview:** internal means accessible within the same assembly. Top level types default to internal and class members to private.
  > ❓ **Likely follow-up:** Default for interface members? public.
What is a constructor and what are its types? :: Runs when an object is created, to put it in a valid state. Having several is constructor overloading. C# 12 adds primary constructors: class User(string name).
  > _**Type**: Note_
  > **default**: no parameters; provided only if you write none
  > **parameterized**: takes values
  > **copy**: takes another object of the same type
  > **static**: runs once for the type; no parameters, no access modifier
  > **private**: blocks outside creation (singleton)
  > Simple: It guarantees an object starts valid: an Order without a customer should not exist. }
  > 🧩 **Example:**
  > `public string Name { get; } = name;`
  > `static User() { /* once for the type */ }`
  > 🎤 **Say it in the interview:** A constructor initialises an object. Types include default, parameterized, copy, static and private, and they can be overloaded.
  > ❓ **Likely follow-up:** When does the static constructor run? Automatically before the type is first used.
Which constructor runs first, base or derived? :: Base first, then derived.
  > `new Child()        base        child`
  > `constructor  constructor`
  > Simple: The foundation is built before the first floor: the child may depend on things the parent sets up. Avoid calling virtual methods from a constructor, because the child's override runs before the child is ready.
  > 🎤 **Say it in the interview:** The base constructor executes first, then the derived one.
  > ❓ **Likely follow-up:** What if the base has only a parameterized constructor? The child must call it with : base(...).
Can you create an object of a class with a private constructor? :: Only from inside that class (or nested types), for example through a static factory method.
  > Simple: Yes, from inside. This is how a singleton hands out its only instance.
  > 🧩 **Example:**
  > `public sealed class Clock {`
  > `private Clock() { }`
  > `public static Clock Instance { get; } = new();`
  > `}`
  > 🎤 **Say it in the interview:** Only code within the class or its nested types can, typically exposed through a static member.
  > ❓ **Likely follow-up:** Can such a class be inherited by an outside class? No, the child cannot call the constructor.
What is a destructor? :: ~ClassName() is a finalizer, called by the garbage collector at an unknown time. Rarely needed.
  > Simple: The name comes from C++, but behaviour differs: you do not know when it runs, and objects with finalizers take longer to be freed. Use IDisposable, and for native handles use SafeHandle.
  > 🎤 **Say it in the interview:** A destructor in C# is a finalizer invoked by the garbage collector; it is non deterministic and rarely needed.
  > ❓ **Likely follow-up:** Can you call it yourself? No.
What are partial classes, anonymous types and circular :: var p = new { Name = "pen", Price = 10 }; // anonymous, read only A circular reference is two types or objects referring to each other; between projects it is not allowed.
  > _**partial class Order { }**: // split definition_
  > Simple: partial lets a tool generate one half of a class while you write the other, so regeneration does not erase your code. Anonymous types are quick shapes, mostly in LINQ projections. Circular references are a design smell; break them with an interface or a third module.
  > 🎤 **Say it in the interview:** Partial classes split a type across files, anonymous types are compiler generated read only types and circular references are mutual dependencies.
  > ❓ **Likely follow-up:** Why can serialization fail on circular objects? It loops forever unless reference handling is configured. CHAPTER 2
