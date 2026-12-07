# C# language, deeper
track: dotnet
order: 20
source: .NET Interview Questions Part II (reworded)

Class versus struct? :: A class is a reference type on the heap, supports inheritance and can be null. A struct is a value type, copied on assignment and suited to small data.
~~ duplicate, kept as: What is operator overloading? (book-dotnet-01-c-and-oop-basics.md)
Can you call a base method without creating an instance? :: Only if it is static, or you call it through an instance of a derived class.
Virtual versus pure virtual (abstract) functions? :: A virtual method has a default body that children may override. An abstract method has no body and children must implement it.
Which OOP concept exposes only what is needed? :: Encapsulation.
Must you always create objects from a class? :: No. Static members are used straight from the class.
Early versus late binding? :: Early binding resolves members at compile time. Late binding resolves them at runtime, for example through reflection or dynamic.
Which OOP concept is for reuse? :: Inheritance, though composition is often the better way to reuse.
Does finally run if try has a return? :: Yes, finally still executes before the method returns.
What is an inner exception? :: A property that holds the original exception that caused the current one.
Some common exceptions? :: NullReferenceException, ArgumentException, InvalidOperationException, IndexOutOfRangeException, DivideByZeroException and IOException.
~~ duplicate, kept as: Stack and Queue: difference (book-dotnet-03-collections-generics-and-linq.md)
What is a jagged array? :: An array whose elements are arrays of different lengths.
What is a multidimensional array? :: A rectangular array with fixed dimensions, such as int[3,4].
What are indexers? :: Properties named this[] that let an object be accessed like an array.
~~ duplicate, kept as: What are value types and reference types? (book-dotnet-01-c-and-oop-basics.md)
Can a private virtual method be overridden? :: No. A child cannot see a private member, and the compiler disallows the combination.
What is a circular reference? :: Two objects that refer to each other. The GC handles it, but it breaks serialisation and ref-counting systems.
What is an object pool? :: A set of reusable ready-made objects to avoid costly creation, such as ObjectPool<T> or connection pooling.
Types of delegates? :: Single-cast, multicast, and the generic ones: Action, Func and Predicate.
~~ duplicate, kept as: What are the three generic delegates? (book-dotnet-04-methods-delegates-and-keywords.md)
What are delegates used for? :: Callbacks, events, LINQ, passing behaviour as a parameter and plug-in style designs.
~~ duplicate, kept as: Can delegates make async calls? (book-dotnet-04-methods-delegates-and-keywords.md)
What are escape sequences? :: Backslash codes for special characters, like \n newline, \t tab, \\ backslash and \" quote.
~~ duplicate, kept as: What are regular expressions? (book-dotnet-02-types-strings-flow-and-exceptions.md)
Why use lock? :: To let only one thread at a time run a critical section and avoid race conditions.
What is extern? :: Declares a method implemented outside C# (a native DLL) or an alias for an external assembly.
What is sizeof? :: An operator giving the size in bytes of a value type.
~~ duplicate, kept as: What is this? Can a static method use it? (book-dotnet-04-methods-delegates-and-keywords.md)
ctype versus directcast? :: VB.NET conversions. CType converts using any defined conversion. DirectCast needs the type to match exactly or inherit.
Which method concatenates strings? :: String.Concat, the + operator or String.Join for collections.
What is parsing? :: Converting text into another type, such as DateTime.Parse or TryParse, which avoids exceptions.
What is a partial class? :: A class split across several files that the compiler merges, handy for generated code.
What is an anonymous type? :: A read-only object created with new { Name = "A", Age = 1 } with no declared class.
What are get and set accessors? :: The property parts that read and write a value, with optional logic and different access levels.
~~ duplicate, kept as: var and dynamic: difference (book-dotnet-04-methods-delegates-and-keywords.md)
~~ duplicate, kept as: What is covariance? (book-dotnet-04-methods-delegates-and-keywords.md)
