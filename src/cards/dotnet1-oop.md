# C# and OOP basics
track: dotnet
order: 10
source: .NET Interview Questions Part I (reworded)

C# versus .NET? :: C# is a programming language. .NET is the platform (runtime, base libraries, tools) that runs C# and other languages.
What are the four pillars of OOP? :: Encapsulation, abstraction, inheritance and polymorphism.
  > Simple: Encapsulation hides data. Abstraction shows only what matters. Inheritance reuses a parent. Polymorphism lets one call behave differently per type.
  > Example: A car: you use the pedals (abstraction), the engine is sealed (encapsulation), a taxi is a kind of car (inheritance), and every car brakes in its own way (polymorphism).
  > Remember: A-P-I-E: Abstraction, Polymorphism, Inheritance, Encapsulation.
Advantages of OOP? :: Reuse through inheritance, easier maintenance, modular code, and models that match real-world things.
Limitations of OOP? :: More design effort up front, larger memory and CPU overhead, and a steeper learning curve for small problems.
Class versus object? :: A class is the blueprint. An object is one instance of it created at runtime with its own data.
  > Simple: A class is the plan. An object is one real thing built from that plan.
  > Example: A house blueprint versus the actual houses on the street.
  > Remember: Class = recipe, object = the cake.
Kinds of classes in C#? :: Concrete, abstract, sealed, static, partial, and nested classes (plus records for value-like data).
How do you stop a class from being instantiated? :: Make it abstract or static, or give it only private constructors.
What is a property? :: A member that exposes a field through get and set accessors, so you can validate or compute on access.
Property versus method? :: A property reads like a field and should be cheap with no side effects. A method is for actions, can take parameters and can be expensive.
What is a namespace? :: A named scope that groups related types and avoids naming clashes.
When should you use inheritance? :: For a true "is-a" relationship where the child can stand in for the parent. Prefer composition otherwise.
Types of inheritance? :: Single, multilevel and hierarchical via classes. Multiple inheritance only through interfaces in C#.
Does C# support multiple inheritance? :: Not for classes. A class can implement many interfaces instead.
How do you prevent a class being inherited? :: Mark it sealed.
Are private members inherited? :: They exist in the derived object but the derived class cannot access them.
What is abstraction? :: Exposing what something does while hiding how. Done with abstract classes and interfaces.
What is encapsulation? :: Bundling data with the code that works on it and hiding the state behind private fields and public members.
Abstraction versus encapsulation? :: Abstraction hides complexity at design level. Encapsulation hides data at implementation level using access modifiers.
What is polymorphism? :: One interface, many behaviours. Compile-time through overloading, runtime through overriding with virtual methods.
What is method overloading? :: Same method name with different parameter lists (count, type or order) in one type.
Can methods differing only by return type be overloaded? :: No. It is a compile error because the signature excludes the return type.
Overloading versus overriding? :: Overloading is several signatures in one class, resolved at compile time. Overriding replaces a virtual base method in a child, resolved at runtime.
Must you override a virtual method? :: No. Overriding is optional. An abstract method must be overridden.
Overriding versus hiding? :: Overriding (override) changes behaviour through the base reference. Hiding (new) only hides it, so the call depends on the reference type.
Abstract class versus interface? :: An abstract class can hold state and implementation and supports single inheritance. An interface defines a contract and a class can implement many.
When pick interface over abstract class? :: Interface for capabilities across unrelated types and for DI/mocking. Abstract class for a shared base with common code and state.
Can interfaces have method bodies? :: Yes since C# 8 through default interface methods, mainly for evolving an interface without breaking implementers.
Can you instantiate an abstract class or interface? :: No, only a concrete type that derives or implements.
Can an interface have a constructor? :: No, it has no state to initialise.
Can an abstract class have a constructor? :: Yes. It runs when a derived object is built to set up base state.
Abstraction versus abstract class? :: Abstraction is the concept. An abstract class is one language tool for it.
Can an abstract class be sealed or static? :: No. Both would make it impossible to derive from or instantiate it meaningfully.
Can an abstract method be private? :: No, it must be at least protected so a child can override it.
What are access modifiers? :: public, private, protected, internal, protected internal and private protected, which control visibility.
What does internal mean? :: Visible only inside the same assembly.
Default access of a class member? :: private. A top-level type defaults to internal.
What is boxing and unboxing? :: Boxing wraps a value type in an object on the heap. Unboxing extracts it back with a cast.
Which is explicit, boxing or unboxing? :: Unboxing needs an explicit cast. Boxing is implicit.
Are boxing and unboxing costly? :: Yes. They allocate and copy, adding GC pressure, so avoid them in hot paths (use generics).
String versus StringBuilder? :: Strings are immutable so every change creates a new one. StringBuilder edits a buffer in place.
When use StringBuilder? :: When concatenating many times in loops. For a few joins, plain strings or interpolation are fine.
What is string interpolation? :: The $"Hello {name}" syntax that embeds expressions in a string.
Which loops exist in C#? :: for, foreach, while and do-while. Use foreach for collections, for when you need the index, do-while to run at least once.
break versus continue? :: break exits the loop. continue skips to the next iteration.
Alternatives to if-else? :: switch statements and expressions, the ternary operator, pattern matching and lookup tables.
How is exception handling written in C#? :: try, catch, finally, and throw.
Can several catch blocks run? :: Several can be written but only the first matching one runs, so order from specific to general.
When use finally? :: To release resources (files, connections) whether or not an exception happened.
Can you have try without catch? :: Yes, with finally, or inside a using statement.
Finally versus Finalize? :: finally is a block that always runs after try. Finalize is the destructor method the GC calls.
throw versus throw ex? :: throw keeps the original stack trace. throw ex resets it, so prefer plain throw.
What are generics? :: Type parameters that give type safety and reuse without boxing or casting, like List<T>.
Types of collections? :: Non-generic (ArrayList, Hashtable), generic (List<T>, Dictionary<K,V>, HashSet<T>), concurrent and immutable collections.
Array versus ArrayList? :: Array is fixed size and typed. ArrayList grows but stores objects, which means boxing and casts.
ArrayList versus Hashtable? :: ArrayList is an indexed list. Hashtable stores key-value pairs for lookup by key. Both are non-generic.
List versus Dictionary? :: List is ordered by index. Dictionary maps unique keys to values with near O(1) lookup.
What is IEnumerable? :: An interface for forward-only iteration with foreach, exposing GetEnumerator.
IEnumerable versus IEnumerator? :: IEnumerable produces the enumerator. IEnumerator holds the current position and does MoveNext/Current.
IEnumerable versus IQueryable? :: IEnumerable filters in memory. IQueryable builds an expression tree that a provider (like EF) turns into SQL.
What is a constructor? :: A special method that runs when an object is created to initialise it.
Types of constructors? :: Default, parameterised, static, copy, and private.
What is a static constructor? :: Runs once, automatically, before first use of the type. It takes no parameters or access modifier.
What is a copy constructor? :: One that takes an object of the same type and copies its fields into the new one.
Use of a private constructor? :: Block outside instantiation, as in singletons, static-like helpers and factory methods.
What is constructor overloading? :: Several constructors with different parameters in one class.
What is a destructor? :: A finaliser (~Class) the GC runs before reclaiming an object. Use IDisposable for deterministic cleanup.
Constructor order in inheritance? :: Base class constructor runs first, then the derived class one.
How do you pass values to methods? :: By value (a copy), by reference with ref or out, or as an in read-only reference.
Pass by value versus by reference? :: By value copies the argument. By reference passes the variable itself so the method can change it.
How to return multiple values? :: Tuples, out parameters, or a small class or record.
out versus ref? :: ref needs the variable initialised first. out need not be, but the method must assign it.
What is params? :: Lets a method take a variable number of arguments as an array.
What are optional and named parameters? :: Optional ones have defaults so callers may skip them. Named ones let callers pass arguments by name in any order.
What are extension methods? :: Static methods in static classes that appear as instance methods of another type via the this parameter.
What is a delegate? :: A type-safe reference to a method. It enables callbacks and is the basis of events.
What is a multicast delegate? :: One delegate holding several methods that all run when it is invoked.
What are anonymous methods? :: Inline methods with no name, created with delegate{} or lambdas.
Events versus delegates? :: An event wraps a delegate so outside code can only subscribe and unsubscribe, not invoke it.
What does this mean? :: The current instance. Used to disambiguate names, pass itself or chain constructors.
What does using do? :: Ensures IDisposable objects are disposed at the end of the scope, and also imports namespaces.
Can using work with types other than connections? :: Yes, any type that implements IDisposable (streams, HttpClient scopes, locks).
is versus as? :: is checks type compatibility and returns bool. as casts and gives null on failure instead of throwing.
readonly versus const? :: const is fixed at compile time. readonly is assigned at runtime, in a declaration or constructor.
What is a static class? :: One that cannot be instantiated or derived and has only static members, good for helpers.
var versus dynamic? :: var is inferred at compile time and stays strongly typed. dynamic is resolved at runtime.
What is an enum? :: A set of named integer constants that makes code readable.
Can an enum be inherited? :: No, enums cannot be derived from.
What does yield do? :: Produces the next item of an iterator lazily without building the whole collection.
What is LINQ? :: Language-integrated query: one syntax to filter, sort and project data from collections, SQL, XML and more.
Pros and cons of LINQ? :: Concise, type-safe, readable. But it can hide performance cost and is harder to debug for complex queries.
What is a lambda expression? :: A short anonymous function written as x => x + 1.
First versus FirstOrDefault? :: First throws if nothing matches. FirstOrDefault returns the default (null or 0).
