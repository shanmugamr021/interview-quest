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
~~ duplicate, kept as: Overloading and overriding: what is the difference? (book-dotnet-01-c-and-oop-basics.md)
Must you override a virtual method? :: No. Overriding is optional. An abstract method must be overridden.
Overriding versus hiding? :: Overriding (override) changes behaviour through the base reference. Hiding (new) only hides it, so the call depends on the reference type.
~~ duplicate, kept as: Abstract class and interface: differences (book-dotnet-01-c-and-oop-basics.md)
When pick interface over abstract class? :: Interface for capabilities across unrelated types and for DI/mocking. Abstract class for a shared base with common code and state.
Can interfaces have method bodies? :: Yes since C# 8 through default interface methods, mainly for evolving an interface without breaking implementers.
Can you instantiate an abstract class or interface? :: No, only a concrete type that derives or implements.
Can an interface have a constructor? :: No, it has no state to initialise.
Can an abstract class have a constructor? :: Yes. It runs when a derived object is built to set up base state.
Abstraction versus abstract class? :: Abstraction is the concept. An abstract class is one language tool for it.
Can an abstract class be sealed or static? :: No. Both would make it impossible to derive from or instantiate it meaningfully.
Can an abstract method be private? :: No, it must be at least protected so a child can override it.
~~ duplicate, kept as: What are the access modifiers? (book-dotnet-01-c-and-oop-basics.md)
What does internal mean? :: Visible only inside the same assembly.
Default access of a class member? :: private. A top-level type defaults to internal.
What is boxing and unboxing? :: Boxing wraps a value type in an object on the heap. Unboxing extracts it back with a cast.
~~ duplicate, kept as: What is boxing and unboxing? Which is explicit? Is it good for (book-dotnet-02-types-strings-flow-and-exceptions.md)
Are boxing and unboxing costly? :: Yes. They allocate and copy, adding GC pressure, so avoid them in hot paths (use generics).
~~ duplicate, kept as: string and StringBuilder: difference and use (book-dotnet-02-types-strings-flow-and-exceptions.md)
When use StringBuilder? :: When concatenating many times in loops. For a few joins, plain strings or interpolation are fine.
What is string interpolation? :: The $"Hello {name}" syntax that embeds expressions in a string.
Which loops exist in C#? :: for, foreach, while and do-while. Use foreach for collections, for when you need the index, do-while to run at least once.
~~ duplicate, kept as: break and continue: difference (book-dotnet-02-types-strings-flow-and-exceptions.md)
~~ duplicate, kept as: What are the alternatives to if else? (book-dotnet-02-types-strings-flow-and-exceptions.md)
How is exception handling written in C#? :: try, catch, finally, and throw.
Can several catch blocks run? :: Several can be written but only the first matching one runs, so order from specific to general.
When use finally? :: To release resources (files, connections) whether or not an exception happened.
Can you have try without catch? :: Yes, with finally, or inside a using statement.
~~ duplicate, kept as: finally and finalize: difference (book-dotnet-02-types-strings-flow-and-exceptions.md)
~~ duplicate, kept as: throw and throw ex: difference (book-dotnet-02-types-strings-flow-and-exceptions.md)
What are generics? :: Type parameters that give type safety and reuse without boxing or casting, like List<T>.
Types of collections? :: Non-generic (ArrayList, Hashtable), generic (List<T>, Dictionary<K,V>, HashSet<T>), concurrent and immutable collections.
~~ duplicate, kept as: Array and ArrayList: difference (book-dotnet-03-collections-generics-and-linq.md)
ArrayList versus Hashtable? :: ArrayList is an indexed list. Hashtable stores key-value pairs for lookup by key. Both are non-generic.
List versus Dictionary? :: List is ordered by index. Dictionary maps unique keys to values with near O(1) lookup.
What is IEnumerable? :: An interface for forward-only iteration with foreach, exposing GetEnumerator.
~~ duplicate, kept as: IEnumerable and IEnumerator: difference (book-dotnet-03-collections-generics-and-linq.md)
~~ duplicate, kept as: IEnumerable and IQueryable: difference (book-dotnet-03-collections-generics-and-linq.md)
What is a constructor? :: A special method that runs when an object is created to initialise it.
Types of constructors? :: Default, parameterised, static, copy, and private.
What is a static constructor? :: Runs once, automatically, before first use of the type. It takes no parameters or access modifier.
What is a copy constructor? :: One that takes an object of the same type and copies its fields into the new one.
Use of a private constructor? :: Block outside instantiation, as in singletons, static-like helpers and factory methods.
What is constructor overloading? :: Several constructors with different parameters in one class.
~~ duplicate, kept as: What is a destructor? (book-dotnet-01-c-and-oop-basics.md)
Constructor order in inheritance? :: Base class constructor runs first, then the derived class one.
How do you pass values to methods? :: By value (a copy), by reference with ref or out, or as an in read-only reference.
~~ duplicate, kept as: What is a method? Pass by value and by reference? (book-dotnet-04-methods-delegates-and-keywords.md)
How to return multiple values? :: Tuples, out parameters, or a small class or record.
out versus ref? :: ref needs the variable initialised first. out need not be, but the method must assign it.
What is params? :: Lets a method take a variable number of arguments as an array.
~~ duplicate, kept as: What are params, optional and named parameters? (book-dotnet-04-methods-delegates-and-keywords.md)
~~ duplicate, kept as: What are extension methods? (book-dotnet-04-methods-delegates-and-keywords.md)
What is a delegate? :: A type-safe reference to a method. It enables callbacks and is the basis of events.
What is a multicast delegate? :: One delegate holding several methods that all run when it is invoked.
What are anonymous methods? :: Inline methods with no name, created with delegate{} or lambdas.
~~ duplicate, kept as: Events and delegates: difference (book-dotnet-04-methods-delegates-and-keywords.md)
What does this mean? :: The current instance. Used to disambiguate names, pass itself or chain constructors.
What does using do? :: Ensures IDisposable objects are disposed at the end of the scope, and also imports namespaces.
Can using work with types other than connections? :: Yes, any type that implements IDisposable (streams, HttpClient scopes, locks).
~~ duplicate, kept as: is and as: difference (book-dotnet-04-methods-delegates-and-keywords.md)
~~ duplicate, kept as: const and readonly: difference (book-dotnet-04-methods-delegates-and-keywords.md)
~~ duplicate, kept as: What is a static class? (book-dotnet-04-methods-delegates-and-keywords.md)
~~ duplicate, kept as: var and dynamic: difference (book-dotnet-04-methods-delegates-and-keywords.md)
What is an enum? :: A set of named integer constants that makes code readable.
~~ duplicate, kept as: What is an enum? Can it be inherited? (book-dotnet-04-methods-delegates-and-keywords.md)
~~ duplicate, kept as: What is yield? (book-dotnet-03-collections-generics-and-linq.md)
What is LINQ? :: Language-integrated query: one syntax to filter, sort and project data from collections, SQL, XML and more.
Pros and cons of LINQ? :: Concise, type-safe, readable. But it can hide performance cost and is harder to debug for complex queries.
~~ duplicate, kept as: What is a lambda expression? (book-dotnet-03-collections-generics-and-linq.md)
First versus FirstOrDefault? :: First throws if nothing matches. FirstOrDefault returns the default (null or 0).
