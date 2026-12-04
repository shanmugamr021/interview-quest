# C# language, deeper
track: dotnet
order: 20
source: .NET Interview Questions Part II (reworded)

Class versus struct? :: A class is a reference type on the heap, supports inheritance and can be null. A struct is a value type, copied on assignment and suited to small data.
What is operator overloading? :: Giving your type its own meaning for an operator such as + or == by defining a static operator method.
Can you call a base method without creating an instance? :: Only if it is static, or you call it through an instance of a derived class.
Virtual versus pure virtual (abstract) functions? :: A virtual method has a default body that children may override. An abstract method has no body and children must implement it.
Which OOP concept exposes only what is needed? :: Encapsulation.
Must you always create objects from a class? :: No. Static members are used straight from the class.
Early versus late binding? :: Early binding resolves members at compile time. Late binding resolves them at runtime, for example through reflection or dynamic.
Which OOP concept is for reuse? :: Inheritance, though composition is often the better way to reuse.
Does finally run if try has a return? :: Yes, finally still executes before the method returns.
What is an inner exception? :: A property that holds the original exception that caused the current one.
Some common exceptions? :: NullReferenceException, ArgumentException, InvalidOperationException, IndexOutOfRangeException, DivideByZeroException and IOException.
Stack versus queue? :: Stack is last-in first-out (Push, Pop). Queue is first-in first-out (Enqueue, Dequeue).
What is a jagged array? :: An array whose elements are arrays of different lengths.
What is a multidimensional array? :: A rectangular array with fixed dimensions, such as int[3,4].
What are indexers? :: Properties named this[] that let an object be accessed like an array.
Value versus reference types? :: Value types hold data directly, usually on the stack, and are copied. Reference types hold a pointer to heap data.
Can a private virtual method be overridden? :: No. A child cannot see a private member, and the compiler disallows the combination.
What is a circular reference? :: Two objects that refer to each other. The GC handles it, but it breaks serialisation and ref-counting systems.
What is an object pool? :: A set of reusable ready-made objects to avoid costly creation, such as ObjectPool<T> or connection pooling.
Types of delegates? :: Single-cast, multicast, and the generic ones: Action, Func and Predicate.
The three generic delegates? :: Action (no return), Func (returns a value) and Predicate (returns bool).
What are delegates used for? :: Callbacks, events, LINQ, passing behaviour as a parameter and plug-in style designs.
Can delegates do async calls? :: Yes through BeginInvoke in old .NET Framework. Today use Task and async/await.
What are escape sequences? :: Backslash codes for special characters, like \n newline, \t tab, \\ backslash and \" quote.
What are regular expressions? :: A pattern language for matching and extracting text, used via the Regex class.
Why use lock? :: To let only one thread at a time run a critical section and avoid race conditions.
What is extern? :: Declares a method implemented outside C# (a native DLL) or an alias for an external assembly.
What is sizeof? :: An operator giving the size in bytes of a value type.
Can you use this in a static method? :: No, because a static method has no instance.
ctype versus directcast? :: VB.NET conversions. CType converts using any defined conversion. DirectCast needs the type to match exactly or inherit.
Which method concatenates strings? :: String.Concat, the + operator or String.Join for collections.
What is parsing? :: Converting text into another type, such as DateTime.Parse or TryParse, which avoids exceptions.
What is a partial class? :: A class split across several files that the compiler merges, handy for generated code.
What is an anonymous type? :: A read-only object created with new { Name = "A", Age = 1 } with no declared class.
What are get and set accessors? :: The property parts that read and write a value, with optional logic and different access levels.
var versus dynamic? :: var is fixed at compile time. dynamic skips compile-time checks and binds at runtime.
What is covariance? :: Letting a more derived type be used where a base type is expected, such as IEnumerable<Dog> as IEnumerable<Animal>.
