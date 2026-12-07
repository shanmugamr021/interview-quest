# Book · Methods, delegates and keywords
track: dotnet
order: 43
tags: book
source: Shan's .NET Book (Books section)

What is a method? Pass by value and by reference? :: A named block of code. By default arguments are copied (for objects, the reference is copied). ref, out and in pass the variable itself.
  > Simple: Passing a class object by value copies the reference. The method can change the object's contents, but assigning a new object to the parameter does not affect the caller. void A(User u) { u.Name = "x"; } // caller sees it void B(User u) { u = new User(); } // caller does not void C(ref User u) { u = new User(); }// caller sees new object
  > 🎤 **Say it in the interview:** By default parameters are passed by value; ref, out and in pass by reference.
  > ❓ **Likely follow-up:** What is in for? A read only reference, avoiding copies of large structs.
How do you return several values? :: Tuple (int Sum, int Count), out parameters, a record or class.
  > Simple: A tuple is good for a quick local answer; a record is better when the result has meaning and travels far.
  > 🧩 **Example:**
  > `(int Min, int Max) Range(int[] a) => (a.Min(), a.Max());`
  > `var (lo, hi) = Range(nums);`
  > 🎤 **Say it in the interview:** With tuples, out parameters or a custom type.
  > ❓ **Likely follow-up:** What is this syntax var (lo, hi) called? Deconstruction.
What are params, optional and named parameters? :: void Greet(string name, string hi = "Hi") {} // optional Greet(hi: "Vanakkam", name: "Shan"); // named
  > _**int Sum(params int[] n) => n.Sum();**: // Sum(1,2,3)_
  > Simple: Optional values are written into the caller at compile time, so changing a default in a library needs callers to rebuild. Since C# 13, params also works with spans and other collections.
  > 🎤 **Say it in the interview:** params accepts a variable number of arguments, optional parameters have defaults and named arguments improve clarity.
  > ❓ **Likely follow-up:** Where must params appear? As the last parameter.
What are extension methods? :: Static methods that look like members of an existing type.
  > `static class StringExt { public static bool IsEmpty(this string s) => s.Length == 0; }`
  > `"".IsEmpty();`
  > Simple: They let you "add" a method to a type you cannot edit. All of LINQ works this way: Where is a static method taking the sequence as this. C# 14 adds extension blocks that also allow extension properties.
  > 🎤 **Say it in the interview:** Extension methods are static methods with a this parameter, callable with instance syntax.
  > ❓ **Likely follow-up:** Which wins if the type has a method of the same signature? The type's own method.
What are delegates, their uses and types? :: Used for callbacks, events, LINQ and plug in behaviour. Kinds: single cast, multicast (several methods in one delegate) and anonymous. delegate void Log(string m); Log log = Console.WriteLine; log += File.CreateText("a.txt").WriteLine; // multicast Log anon = delegate (string m) { Debug.Print(m); }; // anonymous
  > Simple: A delegate is a phone number you can hand to someone: "call this when done". A multicast delegate holds a list and calls each in order; if it returns values, you receive only the last.
  > 🎤 **Say it in the interview:** A delegate is a type safe reference to methods, used for callbacks and events; it may point to one or several methods.
  > ❓ **Likely follow-up:** How do you remove a method? With -=.
What are the three generic delegates? :: Compare them side by side:
  > _**Delegate**: Signature_
  > **Func**: returns a value
  > **Action**: returns nothing
  > **Predicate**: one input, returns bool
  > Simple: They save declaring your own delegate types.
  > 🧩 **Example:**
  > `Func<int, int, int> add = (a, b) => a + b;`
  > `Action<string> print = Console.WriteLine;`
  > `Predicate<int> even = n => n % 2 == 0;`
  > 🎤 **Say it in the interview:** Func returns a value, Action returns void and Predicate returns a boolean for one argument.
  > ❓ **Likely follow-up:** In Func, which type parameter is the return? The last.
Can delegates make async calls? :: BeginInvoke is not supported on modern .NET. Use Task.Run or async delegates (Func<Task>).
  > Simple: The old begin and end pattern belongs to .NET Framework. Today you treat the delegate as returning a task and await it. Avoid passing an async lambda where an Action is expected: it becomes async void.
  > 🎤 **Say it in the interview:** Use Func of Task with await; BeginInvoke is not supported on modern .NET.
  > ❓ **Likely follow-up:** Why is async void risky? The caller cannot await it or catch its exceptions.
Events and delegates: difference :: An event wraps a delegate so outsiders can only subscribe or unsubscribe; only the owner can raise it.
  > `public event EventHandler? Saved;`
  > `Saved?.Invoke(this, EventArgs.Empty);`
  > Simple: A newspaper subscription: readers may subscribe or cancel, but only the publisher sends the paper. A bare public delegate would let anyone clear the list or fire it. Unsubscribe long lived events to avoid memory leaks.
  > 🎤 **Say it in the interview:** An event is a restricted delegate exposing only subscribe and unsubscribe to outsiders.
  > ❓ **Likely follow-up:** Why use ?.Invoke? The delegate is null when nobody has subscribed.
What is this? Can a static method use it? :: this is the current instance. Static methods have none.
  > Simple: this means "me, this particular object". A static method belongs to the class, so there is no "me".
  > 🎤 **Say it in the interview:** this refers to the current instance and is unavailable in static members.
  > ❓ **Likely follow-up:** Other uses of this? Constructor chaining, indexers and extension method parameters.
What are the uses of using? :: 1. Import namespaces. 2. Alias a type. 3. Dispose any IDisposable automatically (files,
  > `streams, connections).`
  > `using var stream = File.OpenRead(path);`
  > Simple: The clean up form is the one interviewers care about: it is a short try and finally that calls Dispose.
  > 🎤 **Say it in the interview:** using imports namespaces, creates aliases and guarantees disposal of IDisposable objects.
  > ❓ **Likely follow-up:** What does it compile to? A try block with Dispose in finally.
is and as: difference :: is tests the type (and can declare a variable); as converts or returns null.
  > Simple: as works only with reference and nullable types.
  > 🧩 **Example:**
  > `if (shape is Circle { Radius: > 0 } c) Draw(c);`
  > `var s = obj as string; // null if not a string`
  > 🎤 **Say it in the interview:** is checks type or pattern and returns a boolean; as casts safely returning null on failure.
  > ❓ **Likely follow-up:** What does a direct cast do on failure? Throws InvalidCastException.
const and readonly: difference :: value fixed at compile time set at declaration or constructor
  > _**const**: readonly_
  > **implicitly static**: per object or static
  > Simple: A const is copied into other assemblies that use it, like a number printed on paper. Change it and they keep the old value until rebuilt. static readonly is looked up at run time.
  > 🎤 **Say it in the interview:** const is a compile time constant; readonly is assigned at run time in the declaration or constructor.
  > ❓ **Likely follow-up:** Which would you use for a value read from configuration? readonly.
What is a static class? :: Holds only static members; one copy, no instances. Good for stateless helpers.
  > Simple: Use it for pure helpers such as Math. Static mutable state is shared by every request in a web app, which causes thread safety bugs and makes testing hard.
  > 🎤 **Say it in the interview:** A static class cannot be instantiated or inherited and contains only static members.
  > ❓ **Likely follow-up:** Static class or singleton? A singleton is an object, so it can implement interfaces and be injected.
var and dynamic: difference :: var is typed at compile time; dynamic is checked at run time.
  > Simple: var is only shorthand: the compiler fills in the type and it never changes. dynamic switches checking off until run time, so a misspelt member fails only when executed. dynamic d = 5;
  > 🎤 **Say it in the interview:** var is statically typed by inference at compile time; dynamic is resolved at run time.
  > ❓ **Likely follow-up:** Can var be used for a field? No, only for local variables.
What is an enum? Can it be inherited? :: Named constants: enum Status { New, Paid }. Enums cannot be inherited.
  > Simple: Names instead of magic numbers: Status.Paid explains itself better than 2. The underlying type is int by default. [Flags] allows combining values as bits. Check outside input with Enum.IsDefined.
  > 🎤 **Say it in the interview:** An enum is a value type of named constants; it cannot be inherited or derived from.
  > ❓ **Likely follow-up:** Can an enum hold an undefined number? Yes, a cast permits it, so validate.
What are extern, sizeof, CType and DirectCast? :: extern declares a method implemented outside C# (native DLL). sizeof(int) gives bytes. CType and DirectCast are VB.NET: CType converts, DirectCast only casts to a compatible runtime type.
  > Simple: These are rare questions from older lists. extern appears with [DllImport] when calling operating system functions. sizeof works freely for built in value types.
  > 🎤 **Say it in the interview:** extern marks externally implemented methods, sizeof gives a type's size and CType and DirectCast are Visual Basic conversion operators.
  > ❓ **Likely follow-up:** What is the modern attribute for native calls? LibraryImport, which generates the marshalling code at build time.
What is covariance? :: Using a more derived type where a base is expected: IEnumerable<object> o = new List<string>();. Contravariance is the reverse for inputs.
  > Simple: A list of strings can be read as a sequence of objects, because every string is an object. It is safe only for output. If you could also add to it, someone might add a number into a string list. out T marks covariance and in T contravariance.
  > 🎤 **Say it in the interview:** Covariance allows a generic of a derived type to be used as one of a base type for output positions; contravariance is the reverse for inputs.
  > ❓ **Likely follow-up:** Why is List of string not a List of object? Adding an object to it would break type safety.
What is an immutable object? :: One that cannot change after creation: record Point(int X, int Y); and p with { X = 5 }.
  > Simple: Instead of editing, you create a changed copy, like issuing a new receipt rather than overwriting one. Immutable objects are safe to share between threads and easy to reason about.
  > 🧩 **Example:**
  > `var p2 = p with { X = 5 }; // p is unchanged`
  > 🎤 **Say it in the interview:** An immutable object's state cannot change after construction; records and init only properties help create them.
  > ❓ **Likely follow-up:** Is a record with a List property fully immutable? No, the list's contents can still change. CHAPTER 5 .NET runtime and memory How C# code becomes running code. The topic from zero A computer's processor understands only machine code, not C#. .NET sits in between. The compiler turns your C# into a halfway language called IL, and a program called the runtime (CLR) turns IL into machine code while the app runs. The runtime also looks after memory: you create objects, and it removes the ones you no longer use. This chapter explains that machinery. • Assembly: the file (.dll or .exe) the compiler produces. • CLR: the engine that runs it. • Garbage collector (GC): the part that frees memory.
What are the main components of .NET Framework? :: CLR (runtime), base class library, CTS and CLS (shared type rules), and application models (ASP.NET, WinForms, WPF). Operating system Windows (modern .NET also Linux, macOS)
  > _**Applications**: web, desktop, services_
  > **Libraries**: BCL, ADO.NET, LINQ
  > **CLR**: JIT, garbage collector, type safety
  > Simple: Picture layers of a building. Your application is the top floor. It uses ready made libraries (files, collections, networking) so you do not write them yourself. Below them the CLR runs the code. CTS (Common Type System) makes int in C# and Integer in VB the same type, and CLS is the set of rules a library follows so every .NET language can use it. Today new work uses modern .NET (cross platform); .NET Framework is the older Windows only line, still maintained.
  > 🎤 **Say it in the interview:** The main parts are the CLR, which runs and manages code, the base class library, the shared type rules CTS and CLS, and application models such as ASP.NET, WPF and WinForms.
  > ❓ **Likely follow-up:** How is modern .NET different? It is cross platform, open source and released yearly; .NET Framework runs only on Windows and gets maintenance updates.
What are MSIL, JIT and managed code? How is it executed? :: The compiler produces IL (MSIL). The CLR's JIT compiles it to machine code when needed. Code run under the CLR is managed; native code outside it is unmanaged.
  > Simple: Why two steps? IL is the same on every machine, and the JIT can produce the best machine code for the processor it is actually running on. A method is compiled the first time it is called, then the native version is reused. Modern .NET also uses tiered compilation: compile quickly first, then recompile busy methods with more optimisation. Managed means the runtime watches the code: it checks types and collects memory.
  > 🎤 **Say it in the interview:** C# compiles to IL stored in an assembly. At run time the CLR's JIT compiles IL to native code. Because the CLR manages memory and type safety, this is called managed code.
  > ❓ **Likely follow-up:** What is AOT? Ahead of time compilation: native code is produced at publish time, giving faster startup but with limits on reflection.
What is an assembly and its types? What is the manifest? :: A deployable .dll or .exe. Private (used by one app) or shared (strong named, placed in the GAC). The manifest holds name, version, culture and references; version information is stored there.
  > Simple: An assembly is the box you ship. Inside are the IL code, metadata (a description of every type) and the manifest, which is the label on the box: its name, version and what other boxes it needs. When you add a NuGet package you are adding assemblies. The runtime reads the manifest to load the right dependencies.
  > 🎤 **Say it in the interview:** An assembly is the compiled unit of deployment and versioning, a DLL or EXE. It can be private to an application or shared. The manifest is the metadata describing its identity, version and references.
  > ❓ **Likely follow-up:** DLL and EXE difference? An EXE has an entry point and starts an application; a DLL is a library loaded by another program.
What is the GAC? Does versioning apply to private assemblies? :: The Global Assembly Cache stores shared assemblies on .NET Framework (modern .NET has no GAC). Private assemblies have version numbers, but binding does not enforce them as for strong named ones.
  > Simple: In .NET Framework several applications on one server might need the same library, so a machine wide store held strong named copies, even several versions side by side. This caused deployment surprises, so modern .NET dropped it: each app carries its own dependencies, usually restored from NuGet.
  > 🎤 **Say it in the interview:** The GAC is the machine wide cache of shared, strong named assemblies in .NET Framework. Private assemblies live in the app folder; they have versions, but strict version binding applies to strong named assemblies. Modern .NET has no GAC.
  > ❓ **Likely follow-up:** What is a strong name? An identity made of name, version, culture and a public key signature.
What is reflection? :: Reading types and members at run time, and creating or invoking them.
  > `foreach (var p in typeof(User).GetProperties()) Console.WriteLine(p.Name);`
  > Simple: Normally you write user.Name because you know the type when coding. Reflection is for when you do not: code looks at an object at run time and asks "what properties do you have?". Serializers, dependency injection containers, ORMs and test runners are built on this idea. The cost is slower execution and no compile time checking, so cache results or use source generators, which produce the code during the build.
  > 🎤 **Say it in the interview:** Reflection lets code inspect metadata at run time and create objects or call members dynamically. It powers frameworks such as DI and serialization, but it is slower, so I use it carefully.
  > ❓ **Likely follow-up:** What are attributes? Labels attached to code, such as [Required], which are read through reflection or by source generators.
What are serialization and deserialization? :: Object to a storable form (JSON, XML, binary) and back. Use System.Text.Json. BinaryFormatter is removed because it was unsafe.
  > `var json = JsonSerializer.Serialize(user);`
  > `var back = JsonSerializer.Deserialize<User>(json);`
  > Simple: An object lives in memory and disappears with the program. To send it over a network or save it, you flatten it into text or bytes, like dismantling furniture to ship it. Deserialization rebuilds it. In a Web API this happens on every request: JSON in becomes a C# object, and your returned object becomes JSON.
  > 🎤 **Say it in the interview:** Serialization converts an object into a format that can be stored or sent, such as JSON; deserialization recreates the object. In current .NET I use System.Text.Json.
  > ❓ **Likely follow-up:** How do you skip a property? Mark it with [JsonIgnore].
What are globalization and localization? :: Globalization designs the app for many cultures; localization adds the resources for one. Namespaces: System.Globalization, System.Resources.
  > Simple: The date 05/06 means May in one country and June in another, and 1,000.50 is written differently across places. Globalization makes the code respect the user's culture (formatting, parsing). Localization supplies translated text in resource files (.resx) for each language, for example Tamil and English.
  > 🎤 **Say it in the interview:** Globalization is designing the application to support different cultures; localization is adapting it to a specific one by providing translations and formats through resource files.
  > ❓ **Likely follow-up:** What is InvariantCulture? A fixed culture used for data that machines read, so formats never change with the user's settings.
What are Windows services? :: Long running background programs without a UI, started by Windows. In modern .NET use the Worker Service template.
  > Simple: Some work has no screen: sending queued emails, watching a folder, processing messages every minute. A service starts with the machine and runs without anyone logging in. A Worker Service is the modern form: a class that inherits BackgroundService and loops until asked to stop. The same code can run as a Windows service, a Linux daemon or in a container.
  > 🎤 **Say it in the interview:** A Windows service is a long running background process with no user interface, managed by the Service Control Manager. In modern .NET I build it with the Worker Service template.
  > ❓ **Likely follow-up:** How does a worker know to stop? ExecuteAsync receives a cancellation token that is cancelled on shutdown.
What is an application domain? What is CAS? :: An isolation boundary inside a .NET Framework process, which can run many threads. Code Access Security limited what code could do by origin. Modern .NET has one app domain and no CAS.
  > Simple: In .NET Framework one process could hold several application domains, like separate rooms in one house, so a crash or unload in one did not affect others. IIS used this for web apps. Modern .NET replaced the idea with separate processes and containers, and uses AssemblyLoadContext to load and unload plugins.
  > 🎤 **Say it in the interview:** An application domain is a lightweight isolation boundary inside a .NET Framework process. CAS restricted code by its origin. Both are legacy: modern .NET has a single app domain and no CAS.
  > ❓ **Likely follow-up:** How do you isolate code today? With separate processes or containers and operating system permissions.
What is garbage collection and what are generations? :: The runtime frees objects that are no longer reachable. Large objects go to the Large Object Heap.
  > `Gen 0          Gen 1       Gen 2`
  > `new objects  survived once  long lived`
  > Simple: You never delete objects in C#. The GC starts from "roots" (local variables, static fields), follows every reference, and treats anything it cannot reach as rubbish. Most objects die young, so it checks the youngest group (Gen 0) often and cheaply, and promotes survivors to Gen 1 and then Gen 2, which are checked rarely. Large objects (about 85,000 bytes or more) go to a separate heap.
  > 🎤 **Say it in the interview:** The garbage collector automatically reclaims memory of unreachable objects. It is generational: Gen 0 for new objects, Gen 1 as a buffer and Gen 2 for long lived objects, plus the Large Object Heap.
  > ❓ **Likely follow-up:** Can a .NET app leak memory? Yes, if references are kept, for example in static collections or event subscriptions never removed.
Can you force garbage collection? :: GC.Collect() exists but is rarely a good idea.
  > Simple: The collector tunes itself using what it observes. Forcing a collection pauses work and promotes objects that were about to die into older generations, which can make things worse. It is occasionally used in tests or diagnostics.
  > 🎤 **Say it in the interview:** Yes, with GC.Collect, but I avoid it in production because the runtime schedules collections better than my code can. If memory is high I find what is holding references.
  > ❓ **Likely follow-up:** Which tools find memory problems? dotnet-counters, dotnet-dump, dotnet-gcdump and the Visual Studio profiler.
What is object pooling? :: Reusing expensive objects instead of creating new ones (ObjectPool, ArrayPool).
  > Simple: Creating some objects is expensive (large buffers, connections). A pool is a shelf of ready ones: take, use, return. This lowers allocations and GC work. The risks are forgetting to return an item, or returning one that still holds old data.
  > 🧩 **Example:**
  > `var buf = ArrayPool<byte>.Shared.Rent(4096);`
  > `try { /* use buf */ } finally { ArrayPool<byte>.Shared.Return(buf); }`
  > 🎤 **Say it in the interview:** Object pooling reuses expensive objects instead of allocating each time, which improves performance on hot paths. Database connection pooling is a common example.
  > ❓ **Likely follow-up:** Is the rented array exactly 4096 long? Not necessarily; it can be larger, so track the length you use. CHAPTER 6
