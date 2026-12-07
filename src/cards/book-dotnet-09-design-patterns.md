# Book · Design patterns
track: dotnet
order: 48
tags: book
source: Shan's .NET Book (Books section)

What are design patterns and their types? :: Creational: Singleton, Factory Method, Abstract Factory, Builder, Prototype. Structural: Adapter, Bridge, Composite, Decorator, Facade, Flyweight, Proxy. Behavioral: Strategy, Observer, Command, Iterator, State, Template Method, Mediator, Chain of Responsibility.
  > Simple: Creational patterns deal with making objects, structural with fitting them together and behavioral with how they share work. In interviews, give one example you really used.
  > 🎤 **Say it in the interview:** Design patterns are reusable solutions, grouped as creational, structural and behavioral.
  > ❓ **Likely follow-up:** Which patterns does ASP.NET Core use? Dependency injection, builder, chain of responsibility in middleware and options.
What is the Singleton pattern and how is it made thread safe? :: One instance with a global access point. In ASP.NET Core prefer AddSingleton.
  > `public sealed class Config {`
  > `private static readonly Lazy<Config> instance = new(() => new Config()); // thread safe`
  > `private Config() { }`
  > `public static Config Instance => instance.Value;`
  > `}`
  > Simple: Without protection, two threads can both see "no instance yet" and create two. Lazy<T> guarantees creation happens once.
  > 🎤 **Say it in the interview:** A singleton ensures one instance; I use Lazy or static initialisation for thread safety, or the DI container's singleton lifetime.
  > ❓ **Likely follow-up:** Why is the classic singleton criticised? It is global state that makes testing and substitution harder.
What are Factory, Factory Method and Abstract Factory? :: Use a factory to keep creation logic out of callers.
  > `// factory: one place that creates`
  > `static IPay Create(string kind) => kind switch { "upi" => new Upi(), "card" => new Card(), _ => throw new ArgumentException() };`
  > `// factory method: subclasses decide`
  > `abstract class Checkout { protected abstract IPay CreatePay(); }`
  > `// abstract factory: families of related objects`
  > `interface IUiFactory { IButton Button(); ITextBox TextBox(); }`
  > Simple: A factory is the counter where you order by name and receive the right object. Factory Method lets each subclass choose. Abstract Factory produces a matching set, such as all dark theme controls.
  > 🎤 **Say it in the interview:** They encapsulate object creation: one creator method, subclass decided creation, or families of related objects.
  > ❓ **Likely follow-up:** How can DI replace a simple factory? Keyed services can resolve an implementation by name.
Builder and Prototype :: Builder makes a complex object step by step (WebApplicationBuilder). Prototype copies an existing object (record with).
  > Simple: A builder avoids a constructor with fifteen parameters.
  > 🧩 **Example:**
  > `var email = new EmailBuilder().To("a@x.com").Subject("Hi").Body("...").Build();`
  > 🎤 **Say it in the interview:** Builder constructs complex objects step by step; Prototype creates new objects by copying existing ones.
  > ❓ **Likely follow-up:** Give a .NET builder example. StringBuilder or WebApplicationBuilder.
Structural patterns :: }
  > _**Pattern**: Idea_
  > **Adapter**: make an incompatible interface fit
  > **Bridge**: separate abstraction from implementation
  > **Composite**: treat one item and a group the same
  > **Decorator**: add behaviour by wrapping
  > **Facade**: simple front for a complex system
  > **Flyweight**: share common data to save memory
  > **Proxy**: stand in that controls access
  > **class LoggingRepo(IRepo inner, ILogger log) : IRepo {**: // decorator
  > `public Order Get(int id) { log.LogInformation("Get {Id}", id); return inner.Get(id); }`
  > Simple: Examples help memory: a travel plug is an adapter; wrapping a gift in more layers is a decorator; a hotel reception is a facade; a security guard in front of an office is a proxy.
  > 🎤 **Say it in the interview:** Structural patterns compose objects: adapter, bridge, composite, decorator, facade, flyweight and proxy.
  > ❓ **Likely follow-up:** Decorator or proxy? A decorator adds behaviour; a proxy controls access.
Common behavioral patterns :: Strategy swaps algorithms; Observer notifies subscribers (events); Command wraps a request as an object; Mediator centralises communication. Repository and Unit of Work are common in data access (EF Core already provides both ideas).
  > Simple: Strategy is choosing a route: car, train or bus with the same goal. Observer is a subscription. Mediator is an air traffic controller, so planes do not talk to each other directly.
  > 🧩 **Example:**
  > `interface IShipping { decimal Cost(Order o); }`
  > `class Checkout(IShipping shipping) {`
  > `public decimal Total(Order o) => o.Amount + shipping.Cost(o);`
  > `}`
  > 🎤 **Say it in the interview:** Strategy, observer, command and mediator manage how objects interact; repository and unit of work are common in data access.
  > ❓ **Likely follow-up:** Do you need a repository over EF Core? Only if it adds value, such as hiding complex queries or easing tests. CHAPTER 16 Modern C# and .NET (extra) Frequently asked in current interviews. The topic from zero Microsoft releases a new .NET every November. Interviewers ask about recent features to learn whether you keep up. Know what the feature solves and be honest about what you have used.
What is the difference between LTS and STS? :: Long term support releases are supported for three years; standard term releases for two.
  > Simple: Even numbered releases are long term, odd numbered are standard term. Companies often stay on long term releases to upgrade less often.
  > 🎤 **Say it in the interview:** LTS releases are supported for three years and STS for two.
  > ❓ **Likely follow-up:** What happens after support ends? No more security patches, so upgrade before then.
What are records and nullable reference types? :: public record Person(string Name, int Age); // value equality
  > _**string? middle = null;**: // compiler warns about unsafe use_
  > Simple: A record saves writing equality and printing code. Nullable annotations turn many crashes into compile warnings; they do not add run time checks.
  > 🎤 **Say it in the interview:** Records are types with value based equality for data; nullable reference types express and check intent about nulls.
  > ❓ **Likely follow-up:** What does the ! operator do? It silences the warning; it does not check anything.
What are pattern matching and collection expressions? :: Compare them side by side:
  > `if (shape is Circle { Radius: > 10 } c) Use(c);`
  > `int[] all = [..first, ..second, 99];`
  > Simple: Patterns test shape and values in one readable line. [..a, ..b] spreads existing collections into a new one.
  > 🎤 **Say it in the interview:** Pattern matching checks type and structure; collection expressions give one syntax for creating collections.
  > ❓ **Likely follow-up:** What is a list pattern? Matching elements, for example [1, .., 9].
What is new in C# 15 and .NET 11? :: C# 15 adds union types (a value that is one of a fixed set of types, checked in switches) and closed hierarchies. .NET 11 also brings faster tooling, OpenAPI 3.2 by default and async validation in ASP.NET Core.
  > Simple: A union states that a result is exactly one of some types, and a switch must cover all of them, so adding a case later makes the compiler point out places to update.
  > 🎤 **Say it in the interview:** C# 15 introduces union types and closed hierarchies; .NET 11 adds improvements such as async validation and OpenAPI 3.2.
  > ❓ **Likely follow-up:** Is .NET 11 long term support? No, it is a standard term release.
What are minimal APIs and Native AOT? :: Minimal APIs map routes with little code. Native AOT compiles ahead of time for fast start and small memory, with limits on reflection.
  > Simple: Minimal APIs suit small services and microservices. AOT removes the JIT from run time, which helps serverless cold starts, but libraries that rely on reflection may not work.
  > 🎤 **Say it in the interview:** Minimal APIs define endpoints with little ceremony; Native AOT publishes a native executable with fast startup.
  > ❓ **Likely follow-up:** How do you serialize JSON under AOT? With the System.Text.Json source generator. CHAPTER 17 Latest versions: .NET 8 to 11 and C# 12 to 15 Interviewers ask what is new to see whether you keep learning. For each feature, know the problem it solves. Many companies still run .NET 8, so know how to move forward from it.
What did C# 12 add? :: Primary constructors for classes and structs, collection expressions, aliases for any type, default lambda parameters.
  > `public class OrderService(IRepo repo) { public Order Get(int id) => repo.Get(id); }`
  > `int[] a = [1, 2, 3];`
  > `using Point = (int X, int Y);`
  > Simple: A primary constructor removes the repeated field and assignment lines. Note that its parameters are not automatically properties in a class (they are in a record), and they are not readonly.
  > 🎤 **Say it in the interview:** C# 12 brought primary constructors, collection expressions and aliasing of any type, mainly to cut boilerplate.
  > ❓ **Likely follow-up:** Which .NET release shipped it? .NET 8.
What did C# 13 add? :: params with spans and other collections, the System.Threading.Lock type, partial properties and ref struct types implementing interfaces.
  > `private readonly Lock gate = new();`
  > `void Log(params ReadOnlySpan<string> parts) { }`
  > Simple: The new Lock type is clearer and cheaper than locking on a plain object. params span avoids allocating an array on every call.
  > 🎤 **Say it in the interview:** C# 13 focused on performance and flexibility: params collections, a dedicated Lock type and partial properties.
  > ❓ **Likely follow-up:** Can you await inside a lock block? No.
What did C# 14 add? :: Extension members (including properties), the field keyword and null conditional assignment.
  > `static class Ext {`
  > `extension(string s) { public bool IsBlank => string.IsNullOrWhiteSpace(s); }`
  > `}`
  > `public string Name { get; set => field = value.Trim(); }`
  > `customer?.LastSeen = DateTime.UtcNow;`
  > Simple: Before, you could add only extension methods; now properties and static members too. field lets you add a little logic to a property without declaring the backing field yourself.
  > 🎤 **Say it in the interview:** C# 14, with .NET 10, added extension blocks, the field keyword and assignment through the null conditional operator.
  > ❓ **Likely follow-up:** Is the right side evaluated if the object is null? No.
What are union types in C# 15? :: A union is a value that is exactly one of a listed set of types.
  > `public union Payment(Card, Upi, Cash);`
  > `string Describe(Payment p) => p switch {`
  > `Card c => "Card",`
  > `Upi u => "UPI",`
  > `Cash c => "Cash",`
  > `};`
  > Simple: Think of a form field that must be one of three choices. Before, you used a base class (anyone could add another child) or one class with many nullable fields (invalid combinations possible). With a union the compiler knows the complete list: forget a case and it warns, add a new type and every switch that misses it is flagged.
  > 🎤 **Say it in the interview:** A union declares a closed set of case types with implicit conversion from each and exhaustive pattern matching.
  > ❓ **Likely follow-up:** Does EF Core 11 map unions to columns automatically? No, not out of the box.
What are closed class hierarchies? :: A closed base type can be derived from only inside its own assembly, so switches over it can be exhaustive.
  > `public closed record class GateState;`
  > `public record class Open : GateState;`
  > `public record class Shut : GateState;`
  > Simple: Use a union for unrelated types and a closed hierarchy when the cases share a base with common members.
  > 🎤 **Say it in the interview:** Closed hierarchies restrict inheritance to the declaring assembly, letting the compiler check that all subtypes are handled.
  > ❓ **Likely follow-up:** How is closed different from sealed? sealed forbids all inheritance; closed allows it within the assembly.
What other changes are in C# 15? :: Collection expression arguments, extension indexers, labelled break and continue and a new memory safety model for unsafe code.
  > Simple: Collection expression arguments let you pass things like capacity or a comparer. Labelled break lets you leave an outer loop without a flag variable. You are unlikely to be quizzed deeply on these; name them and say which you would use.
  > 🎤 **Say it in the interview:** Beyond unions, C# 15 adds smaller conveniences such as labelled loop exits and arguments in collection expressions.
  > ❓ **Likely follow-up:** Which problem do labelled breaks solve? Exiting nested loops cleanly.
What did .NET 8 bring? :: LTS release: keyed DI services, TimeProvider, frozen collections, IExceptionHandler, wider Native AOT and Blazor render modes.
  > `services.AddKeyedScoped<IPay, UpiPay>("upi");`
  > `public class Checkout([FromKeyedServices("upi")] IPay pay) { }`
  > Simple: TimeProvider is worth mentioning: code asks it for the time, so tests can supply a fake clock instead of waiting. .NET 8 reached end of support on 10 November 2026, so expect upgrade questions.
  > 🎤 **Say it in the interview:** .NET 8 added keyed services, TimeProvider and better AOT; it is now out of support, so projects are moving to 10.
  > ❓ **Likely follow-up:** What are frozen collections for? Data built once and read very often.
What did .NET 9 bring? :: Built in OpenAPI document generation, HybridCache, LINQ CountBy, AggregateBy and Index, Task.WhenEach and MapStaticAssets.
  > `var perCity = users.CountBy(u => u.City);`
  > `await foreach (var done in Task.WhenEach(tasks)) Console.WriteLine(await done);`
  > Simple: WhenEach hands you tasks in the order they finish, so you can show results as they arrive. .NET 9 was a standard term release and its support also ended in November 2026.
  > 🎤 **Say it in the interview:** .NET 9 improved APIs and performance: OpenAPI generation, HybridCache and new LINQ operators.
  > ❓ **Likely follow-up:** What did Swagger related templates change? The Web API template stopped including Swashbuckle by default.
What did .NET 10 bring? :: LTS: C# 14, built in validation for minimal APIs, server sent events results, LeftJoin and RightJoin in LINQ, passkey support in Identity and running a single .cs file.
  > `builder.Services.AddValidation();`
  > `dotnet run app.cs`
  > `var q = customers.LeftJoin(orders, c => c.Id, o => o.CustomerId,`
  > `(c, o) => new { c.Name, OrderId = o?.Id });`
  > Simple: This is the release most teams target now, supported until November 2028. The file based run is handy for scripts and learning.
  > 🎤 **Say it in the interview:** .NET 10 is the current long term release with C# 14, minimal API validation and LINQ left join.
  > ❓ **Likely follow-up:** Which is the current standard term release? .NET 11.
What did .NET 11 bring? :: Released November 2026: C# 15, async validation and OpenAPI 3.2 by default in ASP.NET Core, CoreCLR as the default for .NET MAUI and tooling improvements. EF Core 11 adds FullJoin, more MaxBy and MinBy translation and more JSON and search support.
  > Simple: It is a standard term release supported to November 2028. Because it is very new, interviewers usually only expect awareness. Say "I have read about it" if you have not used it.
  > 🎤 **Say it in the interview:** .NET 11 is the latest standard term release, headlined by C# 15 unions and ASP.NET Core and EF Core improvements.
  > ❓ **Likely follow-up:** Would you move production from 10 to 11? Only if a feature is needed; 10 is the long term choice.
What did EF Core 8, 9 and 10 add? :: Version Highlights
  > _**8**: complex types, JSON columns improved, raw SQL for any type_
  > **9**: better LINQ translation, UseSeeding
  > **10**: vector search, native JSON type, named query filters, LeftJoin translation
  > Simple: Vector search matters for AI features: store embeddings and find the closest ones. Named query filters let you switch off one filter (soft delete) while keeping another (tenant).
  > 🎤 **Say it in the interview:** Recent EF Core versions improved JSON, translation and added vector search for AI workloads.
  > ❓ **Likely follow-up:** What is an embedding? A list of numbers representing meaning, used for similarity search.
How would you upgrade from .NET 8 to .NET 10? :: Compare them side by side:
  > `check`
  > `dependencies`
  > `change target`
  > `framework`
  > `update`
  > `packages`
  > Simple: Read the breaking changes for both 9 and 10, since you skip one. Update the SDK in global.json, container base images and pipeline agents, not only the project file. Watch third party packages, especially any that became commercial or unmaintained.
  > 🎤 **Say it in the interview:** I check compatibility, update target framework and packages, address breaking changes, run tests and performance checks and roll out gradually with a rollback plan.
  > ❓ **Likely follow-up:** What helps the migration? Microsoft's upgrade tooling and a good test suite. CHAPTER 18 Advanced: C# and .NET runtime These go beyond definitions. Interviewers want the reason behind behaviour and the trade off in your choice.
How does async and await work under the hood? :: The compiler rewrites the method into a state machine. At an incomplete await it saves its state, registers a continuation and returns.
  > _**run until**: task done? · if not, save state · completion_
  > `await                             and return   schedules rest`
  > Simple: Local variables become fields of the state machine, so they survive the pause. If the task is already complete, execution just continues with no switch. No new thread is created by await itself.
  > 🎤 **Say it in the interview:** The compiler generates a state machine; await registers a continuation and releases the thread until the operation completes.
  > ❓ **Likely follow-up:** Is a new thread started for an I/O await? No.
What is SynchronizationContext and ConfigureAwait(false)? :: A context decides where a continuation runs. UI apps return to the UI thread; ASP.NET Core has no such context.
  > `var data = await http.GetStringAsync(url).ConfigureAwait(false);`
  > Simple: In a library, ConfigureAwait(false) says "I do not need the original thread", avoiding extra hops and certain deadlocks. In ASP.NET Core application code it makes little difference. In UI code do not use it before touching controls.
  > 🎤 **Say it in the interview:** The synchronization context controls continuation scheduling; ConfigureAwait(false) opts out of capturing it, mainly useful in libraries.
  > ❓ **Likely follow-up:** Why did .Result deadlock in old ASP.NET? The continuation needed the context that the blocked thread was holding.
Task and ValueTask: when use which? :: Task is the default. ValueTask avoids an allocation when a result is often available immediately.
  > `public ValueTask<int> GetAsync(string k) =>`
  > `cache.TryGetValue(k, out var v) ? ValueTask.FromResult(v) : new(LoadAsync(k));`
  > Simple: A ValueTask must be awaited only once and not stored for later. That restriction is the price. Use it on measured hot paths.
  > 🎤 **Say it in the interview:** I return Task by default and ValueTask only for hot paths that usually complete synchronously, awaiting it once.
  > ❓ **Likely follow-up:** How do you get a Task from it if needed? AsTask().
How are exceptions handled with Task.WhenAll? :: Awaiting it throws the first failure, but all are kept on the task.
  > `var all = Task.WhenAll(a, b, c);`
  > `try { await all; }`
  > `catch { foreach (var ex in all.Exception!.InnerExceptions) log.LogError(ex, "failed"); }`
  > Simple: Beginners miss that two services may have failed while only one error is logged. WhenAll also waits for every task to finish before throwing.
  > 🎤 **Say it in the interview:** await surfaces one exception; the task's AggregateException holds them all.
  > ❓ **Likely follow-up:** What does WhenAny do on failure? Returns the first completed task; you must await it to see its error.
How do you limit concurrency? :: Do not start ten thousand calls at once.
  > `await Parallel.ForEachAsync(ids,`
  > `new ParallelOptions { MaxDegreeOfParallelism = 8 },`
  > `async (id, ct) => await ProcessAsync(id, ct));`
  > Simple: Unlimited parallelism exhausts connections and triggers throttling by the other service. SemaphoreSlim does the same by hand.
  > 🎤 **Say it in the interview:** I bound concurrency with Parallel.ForEachAsync or a SemaphoreSlim to protect resources and downstream services.
  > ❓ **Likely follow-up:** How would you choose the number? Measure, and respect the downstream limits.
What is thread pool starvation? :: All pool threads are blocked, so new work waits, and the app is slow while CPU stays low.
  > Simple: The usual cause is blocking on async code (.Result, .Wait(), Thread.Sleep) under load. The pool adds threads only slowly. Diagnose with dotnet-counters (queue length, thread count) and a dump showing many blocked stacks.
  > 🎤 **Say it in the interview:** Starvation happens when blocking calls occupy pool threads; the cure is async all the way and moving long blocking work off the pool.
  > ❓ **Likely follow-up:** Would raising minimum threads fix it? It hides the symptom for a while; fix the blocking.
Concurrent collections: when and how? :: ConcurrentDictionary, ConcurrentQueue and Channel are safe across threads.
  > `var count = new ConcurrentDictionary<string, int>();`
  > `count.AddOrUpdate(key, 1, (_, old) => old + 1);`
  > Simple: Each operation is safe, but two operations together are not: check then add is still a race, so use GetOrAdd or AddOrUpdate. The value factory may run more than once under contention; wrap in Lazy<T> if it must run once.
  > 🎤 **Say it in the interview:** They provide thread safe operations; I use their atomic methods instead of separate check and set steps.
  > ❓ **Likely follow-up:** Are they always faster than a lock? No, it depends on contention and the pattern of use.
What are Channels? :: A thread safe, async producer and consumer queue.
  > `var ch = Channel.CreateBounded<int>(100);`
  > `_ = Task.Run(async () => { await ch.Writer.WriteAsync(1); ch.Writer.Complete(); });`
  > `await foreach (var item in ch.Reader.ReadAllAsync()) Handle(item);`
  > `producers  bounded  consumers`
  > `channel`
  > Simple: A bounded channel gives backpressure: when full, producers wait instead of filling memory. Items live only in memory, so use a durable queue if they must survive a restart.
  > 🎤 **Say it in the interview:** Channels coordinate producers and consumers asynchronously with optional bounded capacity.
  > ❓ **Likely follow-up:** When use a message broker instead? When work must be durable or cross processes.
What is IAsyncEnumerable? :: A stream of items fetched asynchronously, one at a time.
  > `async IAsyncEnumerable<Order> Stream([EnumeratorCancellation] CancellationToken ct = default) {`
  > `await foreach (var o in db.Orders.AsAsyncEnumerable().WithCancellation(ct)) yield return o;`
  > `}`
  > Simple: Instead of loading a million rows into a list, you process each as it arrives. ASP.NET Core can stream it into a JSON array.
  > 🎤 **Say it in the interview:** It combines iterators with async so data can be consumed as it arrives with low memory.
  > ❓ **Likely follow-up:** What is the loop syntax? await foreach.
Interlocked and volatile: what are they for? :: Interlocked performs atomic operations without a lock. volatile affects ordering and visibility of a field.
  > `Interlocked.Increment(ref hits);`
  > Simple: volatile does not make x++ safe, a favourite trap. For counters use Interlocked; for anything involving several values, use a lock.
  > 🎤 **Say it in the interview:** Interlocked gives atomic single variable updates; volatile only addresses visibility and reordering.
  > ❓ **Likely follow-up:** What is CompareExchange for? Updating only if the value is still what you expect.
What are Span and Memory? :: Span<T> is a window onto existing memory, so you can slice without copying.
  > `ReadOnlySpan<char> text = "2026-12-07";`
  > `int year = int.Parse(text[..4]); // no substring allocation`
  > Simple: Substring creates a new string each time. A span is a ref struct: it lives on the stack and cannot be a field of a class or survive an await. Memory<T> is the version that can.
  > 🎤 **Say it in the interview:** Span gives allocation free, type safe access to contiguous memory; Memory is its heap friendly counterpart.
  > ❓ **Likely follow-up:** What does stackalloc do? Allocates a small buffer on the stack.
What causes memory leaks in .NET and how do you find them? :: Something still references objects you thought were finished.
  > Simple: Common causes: event handlers never removed, static caches without limits, timers, DbContext kept for long, and not disposing resources. Take two dumps over time with dotnet-gcdump, compare which types grew, then follow the reference path to the root.
  > 🎤 **Say it in the interview:** Leaks come from lingering references; I compare heap snapshots and trace the roots holding the growing objects.
  > ❓ **Likely follow-up:** What is a weak reference? One that does not prevent collection.
Workstation and Server GC :: Server GC uses several heaps and threads for throughput; Workstation GC favours responsiveness and smaller footprint.
  > `<ServerGarbageCollection>true</ServerGarbageCollection>`
  > Simple: ASP.NET Core apps use Server GC by default. In small containers it may use more memory, so measure. Background GC collects Gen 2 while the app keeps running.
  > 🎤 **Say it in the interview:** Server GC optimises throughput on multi core servers, Workstation GC suits client apps and constrained environments.
  > ❓ **Likely follow-up:** What is a GC pause? A short stop of managed threads while the collector works.
What is the Large Object Heap and fragmentation? :: Objects of about 85,000 bytes or more go there and are not compacted by default.
  > Simple: Allocating and dropping big arrays leaves holes, so memory use grows. Reuse buffers with ArrayPool, stream large files instead of reading them whole.
  > 🎤 **Say it in the interview:** Large objects are collected with Gen 2 and can fragment memory; pooling and streaming reduce the problem.
  > ❓ **Likely follow-up:** What happens with File.ReadAllBytes on a 500 MB file? One huge allocation; stream it instead.
struct performance: when does it help or hurt? :: Small, immutable, short lived values can avoid allocations. Large structs are costly to copy.
  > `public readonly record struct Money(decimal Amount, string Currency);`
  > Simple: A guide is a size around 16 bytes or less, single value meaning and immutability. A mutable struct surprises people because they modify a copy. Storing it as an interface or object boxes it.
  > 🎤 **Say it in the interview:** Structs help when small and immutable; large or boxed structs can perform worse than classes.
  > ❓ **Likely follow-up:** What does readonly struct prevent? Mutation and hidden defensive copies.
How do you write a good Equals and GetHashCode? :: Equal objects must give equal hash codes, and keys must not change while stored.
  > `public sealed record Sku(string Code, int Size); // generated correctly`
  > `public override int GetHashCode() => HashCode.Combine(Code, Size);`
  > Simple: A dictionary uses the hash to pick a bucket, then Equals to confirm. Change a key's hashed field after adding it and the item becomes unfindable.
  > 🎤 **Say it in the interview:** Override both together on immutable fields, or use a record.
  > ❓ **Likely follow-up:** May two unequal objects share a hash code? Yes, that is a collision.
What are expression trees? :: Code represented as data that can be inspected and translated.
  > `Expression<Func<User, bool>> f = u => u.Age > 18;`
  > Simple: A Func is compiled instructions you can only run. An expression tree is the sentence itself, which EF reads and turns into SQL. That is why calling your own C# method inside a query may fail to translate.
  > 🎤 **Say it in the interview:** Expression trees represent code as an object model that providers such as EF translate.
  > ❓ **Likely follow-up:** How do you run one? Compile it.
What are source generators? :: Code that runs during compilation and writes more C#.
  > `[JsonSerializable(typeof(Order))]`
  > `public partial class AppJson : JsonSerializerContext { }`
  > Simple: They replace run time reflection, giving faster startup and AOT friendliness. Regex, logging and JSON have built in generators.
  > 🎤 **Say it in the interview:** Source generators produce code at build time, improving performance and compatibility with trimming.
  > ❓ **Likely follow-up:** Can they modify your existing code? No, they only add.
What are interceptors, trimming and Native AOT limits? :: Trimming removes unused code; AOT compiles to native ahead of time. Dynamic features may break.
  > Simple: Because the compiler cannot see types used only by reflection, it may remove them. Warnings during publish point to risky code. Test the published output, not only the debug build.
  > 🎤 **Say it in the interview:** AOT improves startup and footprint but restricts dynamic code generation and unannotated reflection.
  > ❓ **Likely follow-up:** Which workloads benefit? Serverless functions and CLI tools.
How do you benchmark C# code correctly? :: Use BenchmarkDotNet in a Release build.
  > `[MemoryDiagnoser]`
  > `public class JoinBench {`
  > `[Benchmark] public string Builder() { var sb = new StringBuilder(); for (int i=0;i<100;i++) sb.Append(i); return sb.ToString(); }`
  > `}`
  > Simple: A stopwatch in Debug misleads because of JIT warm up and disabled optimisation. Look at allocations as well as time. Optimise only what profiling shows to matter.
  > 🎤 **Say it in the interview:** I profile first, then compare alternatives with BenchmarkDotNet including memory.
  > ❓ **Likely follow-up:** Why warm up? The first runs include JIT compilation.
What is the difference between deferred and immediate :: Enumerating a query twice runs it twice. var q = repo.Query().Where(Expensive); if (q.Any()) Use(q.ToList()); // runs twice var list = q.ToList(); // run once, then reuse
  > Simple: The same applies to yield methods: validation inside them does not run until enumeration. Materialise when you need the result more than once.
  > 🎤 **Say it in the interview:** Deferred queries execute on each enumeration, so I materialise results that are reused.
  > ❓ **Likely follow-up:** When does an argument check in an iterator run? On first MoveNext.
How do closures capture variables in loops? :: They capture the variable, not the value at that moment.
  > `var actions = new List<Action>();`
  > `for (int i = 0; i < 3; i++) actions.Add(() => Console.Write(i)); // 333`
  > `foreach (var x in new[] {0,1,2}) actions.Add(() => Console.Write(x)); // 012`
  > Simple: A for loop has one i; foreach has a fresh variable per turn (since C# 5). Copy to a local inside the for loop to fix it.
  > 🎤 **Say it in the interview:** Closures capture variables by reference, so for loop variables are shared across iterations.
  > ❓ **Likely follow-up:** How do you fix the first loop? int copy = i; inside the body.
What is the difference between throw performance and result :: Exceptions are costly and for exceptional cases. Expected outcomes can be returned as values.
  > `public record Result<T>(bool Ok, T? Value, string? Error);`
  > Simple: "Email already used" is a normal business outcome. Returning a result makes the caller deal with it visibly. C# 15 unions express this even better.
  > 🎤 **Say it in the interview:** I use exceptions for unexpected failures and explicit results for expected business outcomes.
  > ❓ **Likely follow-up:** Why not catch Exception everywhere? It hides bugs and loses meaning.
How do you implement the dispose pattern properly? :: For a sealed class owning managed resources, just dispose them.
  > `public sealed class Report : IAsyncDisposable {`
  > `private readonly FileStream file = File.Create("r.txt");`
  > `public ValueTask DisposeAsync() => file.DisposeAsync();`
  > `}`
  > Simple: The long pattern with a boolean and finalizer is needed only when you own raw unmanaged handles or expect subclasses. Prefer SafeHandle. Objects supplied by DI are disposed by the container, so do not dispose them yourself.
  > 🎤 **Say it in the interview:** Dispose owned resources, implement the async form for async clean up and avoid finalizers unless truly needed.
  > ❓ **Likely follow-up:** Who disposes a scoped service? The scope.
Generic variance, constraints and generic math :: Static abstract interface members allow arithmetic over any number type.
  > `T Sum<T>(IEnumerable<T> items) where T : INumber<T> {`
  > `var total = T.Zero;`
  > `foreach (var x in items) total += x;`
  > `return total;`
  > `}`
  > Simple: Before this you wrote one method per number type. The constraint tells the compiler that + and Zero exist.
  > 🎤 **Say it in the interview:** Generic math uses INumber and static abstract members to write one algorithm for all numeric types.
  > ❓ **Likely follow-up:** Which C# version enabled it? C# 11.
What is reflection's cost and how do you reduce it? :: Lookups and invocation are slow when repeated.
  > `private static readonly PropertyInfo[] Props = typeof(User).GetProperties();`
  > Simple: Cache metadata, compile delegates once, or move to source generators. Also consider that reflection can break after trimming.
  > 🎤 **Say it in the interview:** I cache reflection results or replace them with generated code on hot paths.
  > ❓ **Likely follow-up:** How can you read a private field? With binding flags, though it breaks encapsulation.
How do you handle time and time zones correctly? :: Store instants in UTC or DateTimeOffset; convert for display.
  > `var ist = TimeZoneInfo.FindSystemTimeZoneById("Asia/Kolkata");`
  > `var local = TimeZoneInfo.ConvertTime(DateTimeOffset.UtcNow, ist);`
  > Simple: A birthday is a DateOnly, not an instant. Inject TimeProvider so tests control "now". Mixing local and UTC values causes bugs that appear only in some places or seasons.
  > 🎤 **Say it in the interview:** Persist UTC or offsets, convert at the edges and abstract the clock for testing.
  > ❓ **Likely follow-up:** DateTime.Now or UtcNow for logs? UtcNow.
Why use decimal for money? :: double is binary floating point and cannot store 0.1 exactly. 0.1 + 0.2 == 0.3 // false 0.1m + 0.2m == 0.3m // true
  > Simple: Small errors add up across many transactions. decimal is base 10, slower but accurate for currency. Also decide the rounding rule explicitly.
  > 🎤 **Say it in the interview:** decimal avoids binary representation errors, so I use it for financial values.
  > ❓ **Likely follow-up:** What is the default Math.Round behaviour? Round half to even.
What is dependency injection's captive dependency problem? :: A longer lived service holds a shorter lived one.
  > _**singleton**: holds scoped · shared by all · errors and_
  > `DbContext                 requests         stale data`
  > Simple: The scoped object never dies and is used by many requests at once. The container can detect it with scope validation, which is on in development.
  > 🎤 **Say it in the interview:** A captive dependency extends a short lived service's life; I inject a scope factory or fix the lifetimes.
  > ❓ **Likely follow-up:** Can a scoped service depend on a singleton? Yes.
How do HttpClient and sockets cause problems? :: Creating a client per request exhausts ports; one static client forever may miss DNS changes.
  > `services.AddHttpClient<GithubClient>(c => c.BaseAddress = new Uri("https://api.github.com"));`
  > Simple: IHttpClientFactory pools and recycles the underlying handlers and gives one place for timeouts and retries.
  > 🎤 **Say it in the interview:** I use IHttpClientFactory or a long lived client with pooled connection lifetime.
  > ❓ **Likely follow-up:** Which setting handles DNS refresh on a static client? PooledConnectionLifetime.
How do you add retries and circuit breakers? :: Use resilience handlers (built on Polly).
  > `services.AddHttpClient<PayClient>().AddStandardResilienceHandler();`
  > _**call fails**: retry with · many failures: · fail fast,_
  > `backoff   circuit opens   try later`
  > Simple: Retry only operations that are safe to repeat, add delays with jitter and set timeouts. A circuit breaker is a fuse: it stops hammering a service that is down.
  > 🎤 **Say it in the interview:** Timeouts, limited retries with backoff for idempotent calls and a circuit breaker.
  > ❓ **Likely follow-up:** Why jitter? So clients do not all retry at the same moment.
What is the difference between concurrency and parallelism in :: background pipeline Channels, hosted service
  > _**Need**: Use_
  > **waiting on I/O**: async and await
  > **CPU heavy loop**: Parallel.For, PLINQ
  > Simple: Wrapping a database call in Task.Run in a web API wastes a second thread. Parallelising CPU work in a busy server can starve other requests.
  > 🎤 **Say it in the interview:** Async handles waiting; parallelism speeds computation across cores.
  > ❓ **Likely follow-up:** Does PLINQ keep order? Only if you ask with AsOrdered.
What are immutable and frozen collections? :: Immutable ones return a new collection on change; frozen ones are built once for fastest reads.
  > `var codes = list.ToFrozenDictionary(x => x.Code);`
  > `var next = ImmutableList<int>.Empty.Add(1);`
  > Simple: Use them to share data safely across threads without locks.
  > 🎤 **Say it in the interview:** Immutable collections support safe change by copying; frozen collections optimise read heavy fixed data.
  > ❓ **Likely follow-up:** Is IReadOnlyList immutable? No, the underlying list can still change.
How do you design a thread safe in memory cache with expiry? :: Use IMemoryCache or HybridCache rather than writing your own.
  > `var user = await cache.GetOrCreateAsync($"u:{id}", e => {`
  > `e.AbsoluteExpirationRelativeToNow = TimeSpan.FromMinutes(5);`
  > `return repo.GetAsync(id);`
  > `});`
  > Simple: Discuss size limits, expiry, invalidation on update and stampedes. IMemoryCache does not stop two callers running the factory together; HybridCache does.
  > 🎤 **Say it in the interview:** I rely on the framework caches, with expiry, size limits and an invalidation plan.
  > ❓ **Likely follow-up:** Sliding or absolute expiry? Often both, so hot items still refresh eventually.
What does yield do with try and finally? :: Defaults evolve contracts; static abstract members require type level operations.
  > `interface IParsableId<T> where T : IParsableId<T> { static abstract T Parse(string s); }`
  > Simple: Interfaces still cannot hold instance state, so an abstract class remains the choice for shared fields.
  > 🎤 **Say it in the interview:** Interfaces gained behaviour but not state; static abstract members enable generic algorithms over type operations.
  > ❓ **Likely follow-up:** How do you call a static abstract member? Through the generic type parameter.
What is boxing hidden in everyday code? :: It happens when a value type is used as object or interface.
  > `object o = 5;`
  > `IComparable c = 5;`
  > `var s = string.Format("{0}", 5);`
  > Simple: Interpolated strings and generics avoid much of it today. Look for allocations with a profiler before changing code.
  > 🎤 **Say it in the interview:** Any conversion of a value type to object or interface boxes it.
  > ❓ **Likely follow-up:** Does List of int box? No.
How do you secure secrets and sensitive data in .NET code? :: No secrets in source or logs; use user secrets locally and Key Vault with managed identity in Azure.
  > `builder.Configuration.AddAzureKeyVault(new Uri(vaultUrl), new DefaultAzureCredential());`
  > Simple: Hash passwords with a slow, salted algorithm (use ASP.NET Core Identity), encrypt data with the Data Protection APIs and never write your own cryptography.
  > 🎤 **Say it in the interview:** Externalise secrets, use managed identity, standard cryptography and careful logging.
  > ❓ **Likely follow-up:** Hashing or encryption for passwords? Hashing.
What is structured logging? :: Log named values, not glued strings.
  > `log.LogInformation("Order {OrderId} paid {Amount}", id, amount);`
  > Simple: Tools can then search "all events with OrderId 42". With string interpolation you lose the names and pay for formatting even when the level is off.
  > 🎤 **Say it in the interview:** Message templates keep properties searchable and efficient.
  > ❓ **Likely follow-up:** What are log levels? Trace, Debug, Information, Warning, Error and Critical.
How do you make a class testable? :: Pass dependencies in, avoid hidden statics and separate logic from I/O.
  > `public class Discount(TimeProvider clock) {`
  > `public bool IsWeekend => clock.GetLocalNow().DayOfWeek is DayOfWeek.Saturday or DayOfWeek.Sunday;`
  > `}`
  > Simple: If a test must wait for Saturday, the design is wrong. A fake time provider makes it instant.
  > 🎤 **Say it in the interview:** Inject dependencies including time and I/O, and keep logic pure where possible.
  > ❓ **Likely follow-up:** Mock or fake? A fake is a working simple version; a mock verifies interactions.
What is the difference between lock, SemaphoreSlim and :: ReaderWriterLockSlim many readers or one writer no
  > _**Tool**: Allows · Async_
  > **lock**: one thread · no
  > **SemaphoreSlim**: up to N · yes
  > Simple: Pick the simplest that fits. Reader writer locks pay off only when reads greatly outnumber writes and take real time.
  > 🎤 **Say it in the interview:** lock for short exclusive sections, SemaphoreSlim for async or limited access, reader writer for read heavy data.
  > ❓ **Likely follow-up:** How do you avoid deadlock across two locks? Always acquire them in the same order.
What happens in a background service when it throws? :: By default an unhandled exception in a BackgroundService stops the host.
  > `protected override async Task ExecuteAsync(CancellationToken ct) {`
  > `while (!ct.IsCancellationRequested) {`
  > `try { await WorkAsync(ct); }`
  > `catch (Exception ex) when (!ct.IsCancellationRequested) { log.LogError(ex, "loop failed"); }`
  > `await Task.Delay(TimeSpan.FromSeconds(30), ct);`
  > `}`
  > Simple: Catch inside the loop, log, wait and continue. Create a DI scope per iteration for scoped services.
  > 🎤 **Say it in the interview:** I handle errors per iteration, respect cancellation and create scopes for scoped dependencies.
  > ❓ **Likely follow-up:** Which timer type suits periodic async work? PeriodicTimer.
What is the nullable reference type strategy for a legacy :: Enable gradually.
  > `#nullable enable`
  > Simple: Turn it on file by file or project by project, fix the lowest layers first and treat warnings as errors once clean. Remember external input can still be null, so validate at the boundary.
  > 🎤 **Say it in the interview:** I adopt it incrementally from the core outwards and keep run time checks at boundaries.
  > ❓ **Likely follow-up:** What does required do on a property? Forces callers to set it when creating the object.
What is the difference between records, classes and structs for :: A record class is usually a good DTO: immutable, concise, value equality.
  > `public record OrderDto(int Id, decimal Total, IReadOnlyList<LineDto> Lines);`
  > Simple: Equality of a record containing a list compares the list reference, not its contents. Know this trap.
  > 🎤 **Say it in the interview:** Records suit data transfer; entities with identity are usually classes.
  > ❓ **Likely follow-up:** Why not records for EF entities? EF tracks identity, which clashes with value equality.
How would you review a piece of C# code? :: Check correctness, error handling, async use, disposal, security, tests and readability.
  > Simple: Say the order: first does it do the right thing and handle edges, then can it break under load or attack, then can the next person understand it. Give feedback about the code, with reasons and suggestions.
  > 🎤 **Say it in the interview:** Correctness and security first, then resource and async handling, tests and clarity.
  > ❓ **Likely follow-up:** What should be automated instead of reviewed by hand? Formatting and simple rules, through analyzers.
What is the difference between Task.Run, Task.Factory.StartNew :: Task.Run is the safe shortcut for pool work. StartNew has more options and surprising defaults. A Thread is a dedicated worker.
  > `var t = Task.Run(async () => await WorkAsync()); // Task, correctly unwrapped`
  > `var bad = Task.Factory.StartNew(async () => await WorkAsync()); // Task<Task>`
  > Simple: Awaiting bad once only waits for the work to start. Use StartNew only when you need an option such as LongRunning, and not with async lambdas.
  > 🎤 **Say it in the interview:** I use Task.Run for offloading CPU work, and rarely need StartNew or my own thread.
  > ❓ **Likely follow-up:** How do you fix a Task of Task? Call Unwrap, or use Task.Run.
What is TaskCompletionSource? :: It creates a task that you complete, useful to turn a callback into something awaitable.
  > `var tcs = new TaskCompletionSource<string>(TaskCreationOptions.RunContinuationsAsynchronously);`
  > `device.Received += msg => tcs.TrySetResult(msg);`
  > `var reply = await tcs.Task.WaitAsync(TimeSpan.FromSeconds(5));`
  > Simple: Think of a token you hand out now and stamp later. The creation option stops the caller's code from running inside your callback thread.
  > 🎤 **Say it in the interview:** TaskCompletionSource bridges event or callback APIs to async and await.
  > ❓ **Likely follow-up:** What does WaitAsync add? A timeout or cancellation to an existing task.
What is the difference between Equals, == and ReferenceEquals? :: ReferenceEquals asks "same object?". == and Equals can be defined by the type to compare values. object a = new string('x', 2), b = new string('x', 2); a.Equals(b); // true: string's value comparison
  > _**a == b;**: // false: reference comparison, static type is object_
  > Simple: == is chosen at compile time from the declared types; Equals is virtual and chosen at run time. That is why the same two strings give different answers above.
  > 🎤 **Say it in the interview:** == is resolved statically, Equals is virtual and ReferenceEquals always compares identity.
  > ❓ **Likely follow-up:** What does a record compare? The values of its members.
What are default interface methods versus extension methods? :: Both add behaviour without changing implementers. A default method can be overridden; an extension method cannot.
  > Simple: Use a default method when implementers may want a better version; use an extension method for a helper you do not want replaced, or when you do not own the interface.
  > 🎤 **Say it in the interview:** Defaults are virtual members of the contract; extensions are static helpers bound at compile time.
  > ❓ **Likely follow-up:** Which can you add to a library you do not own? Only extension methods.
What is a ref struct and what can it not do? :: A type that must stay on the stack, such as Span<T>.
  > Simple: It cannot be boxed, stored in a class field or kept across an await or yield in a way that would outlive the stack frame. These limits make it safe to point at temporary memory.
  > 🎤 **Say it in the interview:** ref structs are stack only types, enabling safe high performance access to memory.
  > ❓ **Likely follow-up:** Which type should you use as a field instead? Memory of T.
How does the GC handle objects with finalizers? :: They need at least two collections: first the object is queued for its finalizer, later its memory is freed.
  > _**unreachable**: moved to · finalizer · freed in a_
  > `finalization queue      runs    later GC`
  > Simple: So finalizers promote objects to older generations and delay clean up. Calling GC.SuppressFinalize after disposing skips that work.
  > 🎤 **Say it in the interview:** Finalizable objects survive an extra collection while their finalizer is pending.
  > ❓ **Likely follow-up:** Are finalizers run in a guaranteed order? No.
What is AsyncLocal? :: A value that flows with the logical async call chain, even across thread switches.
  > `static readonly AsyncLocal<string?> CorrelationId = new();`
  > Simple: A thread static value is lost or leaks after an await moves to another thread. AsyncLocal follows the operation. Changes made in a child method do not flow back to the caller.
  > 🎤 **Say it in the interview:** AsyncLocal carries ambient data through async flows, for example correlation ids.
  > ❓ **Likely follow-up:** Which familiar service relies on it? IHttpContextAccessor.
How do you cancel a task that does not accept a token? :: Stop waiting for it, and know that the work still continues.
  > `var result = await legacy.CallAsync().WaitAsync(TimeSpan.FromSeconds(3), ct);`
  > Simple: Cancellation is cooperative. If the library ignores it, you can only abandon the wait, so watch for resources the abandoned work still holds.
  > 🎤 **Say it in the interview:** WaitAsync lets me time out the wait, but only the operation itself can truly stop.
  > ❓ **Likely follow-up:** How do you combine two tokens? CancellationTokenSource.CreateLinkedTokenSource. CHAPTER 19 Advanced: ASP.NET Core and Web API These questions test whether you can build and run an API in production, not just create one.
What is the order of middleware and why does it matter? :: Compare them side by side:
  > `exception`
  > `handler`
  > `HTTPS,`
  > `HSTS`
  > `static`
  > `files`
  > Simple: Each step depends on earlier ones. The error handler must wrap everything. Routing must choose the endpoint before authorization can read its attributes. Authentication must know who you are before authorization decides. A wrong order often shows as mysterious 401s or missing CORS headers.
  > 🎤 **Say it in the interview:** Error handling first, then transport and static content, routing, CORS, authentication, authorization and endpoints.
  > ❓ **Likely follow-up:** Where does rate limiting usually go? After routing, so per endpoint policies apply.
What are the filter types in ASP.NET Core and their order? :: Compare them side by side:
  > `authorization`
  > `resource`
  > `model`
  > `binding`
  > `action`
  > `exception`
  > Simple: A resource filter can short circuit before binding, good for caching. Action filters see bound arguments. Exception filters catch only errors from MVC parts, not from middleware.
  > 🎤 **Say it in the interview:** Authorization, resource, action, exception and result filters, each wrapping a stage of MVC execution.
  > ❓ **Likely follow-up:** How do you use DI in a filter attribute? With ServiceFilter or TypeFilter.
What are endpoint filters in minimal APIs? :: The minimal API version of action filters.
  > `app.MapPost("/orders", Create).AddEndpointFilter(async (ctx, next) => {`
  > `var order = ctx.GetArgument<OrderDto>(0);`
  > `return order.Total <= 0 ? Results.BadRequest("Total must be positive") : await next(ctx);`
  > `});`
  > Simple: Use them for validation or logging for selected endpoints or a whole group.
  > 🎤 **Say it in the interview:** Endpoint filters run around a minimal API handler and can inspect arguments or short circuit.
  > ❓ **Likely follow-up:** How do you apply one to many endpoints? On a route group.
Minimal APIs or controllers: how do you choose? :: var orders = app.MapGroup("/api/orders").RequireAuthorization().WithTags("Orders"); orders.MapGet("/{id:int}", async (int id, AppDb db) =>
  > _**Point**: Minimal API · Controllers_
  > **Ceremony**: low · more
  > **Organisation**: by you (groups) · by class
  > **AOT**: friendly · limited
  > **Rich MVC features**: fewer · many
  > `await db.Orders.FindAsync(id) is { } o ? Results.Ok(o) : Results.NotFound());`
  > Simple: Both are first class. Choose by team habits and needs, and keep business logic out of either.
  > 🎤 **Say it in the interview:** Minimal APIs for small focused services, controllers for larger apps relying on MVC features; both can coexist.
  > ❓ **Likely follow-up:** What do TypedResults add? Compile time typed responses that help testing and documentation.
How does model binding work and what are the sources? :: Values are taken from route, query, header, body or form and converted to parameters.
  > `public IActionResult Get([FromRoute] int id, [FromQuery] string? sort,`
  > `[FromHeader(Name = "X-Tenant")] string tenant) => Ok();`
  > Simple: Only one parameter can be read from the body, because the stream is read once. [AsParameters] groups many into one type in minimal APIs.
  > 🎤 **Say it in the interview:** Binding maps request data to parameters, by attribute or convention.
  > ❓ **Likely follow-up:** What is over posting? Clients setting properties you did not intend; use DTOs.
How do you validate requests? :: Data annotations, IValidatableObject or FluentValidation; .NET 10 adds built in validation to minimal APIs.
  > `public record NewUser([Required, EmailAddress] string Email, [Range(18, 99)] int Age);`
  > `builder.Services.AddValidation();`
  > Simple: Validate shape at the edge and business rules in the domain: "is this email already registered" needs the database. Return errors in one consistent format.
  > 🎤 **Say it in the interview:** Declarative validation at the boundary, business rules in services, errors as problem details.
  > ❓ **Likely follow-up:** What status for invalid input? 400, or 422 if your API chooses that convention.
How do you design a global error handling strategy? :: Compare them side by side:
  > `public class ErrorHandler(ILogger<ErrorHandler> log) : IExceptionHandler {`
  > `public async ValueTask<bool> TryHandleAsync(HttpContext ctx, Exception ex, CancellationToken ct) {`
  > `log.LogError(ex, "Unhandled");`
  > `ctx.Response.StatusCode = ex is KeyNotFoundException ? 404 : 500;`
  > `await ctx.Response.WriteAsJsonAsync(new ProblemDetails { Status = ctx.Response.StatusCode, Title = "Request failed" }, ct);`
  > `return true;`
  > Simple: Clients get a safe, predictable body with a trace id. Full details go to logs only.
  > 🎤 **Say it in the interview:** A central exception handler mapping known errors to status codes, returning ProblemDetails and logging.
  > ❓ **Likely follow-up:** Should the exception message be sent to clients? Not for unexpected errors.
How do you version an API? :: By URL (/v2/orders), header or query string.
  > `builder.Services.AddApiVersioning(o => { o.DefaultApiVersion = new ApiVersion(1); o.ReportApiVersions = true; });`
  > Simple: Adding an optional field is usually safe; renaming or removing is breaking. Announce deprecation, measure who still calls the old version and set a date.
  > 🎤 **Say it in the interview:** I version only for breaking changes, commonly in the URL, with a deprecation plan.
  > ❓ **Likely follow-up:** Which package is common? The Asp.Versioning libraries.
How do you paginate, filter and sort? :: Compare them side by side:
  > `app.MapGet("/items", async (AppDb db, long? after, int size = 20) => {`
  > `size = Math.Clamp(size, 1, 100);`
  > `return await db.Items.Where(i => after == null || i.Id > after)`
  > `.OrderBy(i => i.Id).Take(size).ToListAsync();`
  > `});`
  > Simple: Always cap page size. Keyset pagination (after the last id) stays fast on deep pages, while skip and take slows down as the offset grows.
  > 🎤 **Say it in the interview:** Bounded page size, keyset pagination for large data and a whitelist of sortable fields.
  > ❓ **Likely follow-up:** Why whitelist sort fields? To avoid unsafe or unindexed queries.
What is idempotency and how do you implement it for payments? :: Compare them side by side:
  > `client sends`
  > `Idempotency-Key`
  > `server checks`
  > `stored keys`
  > `new: process`
  > `and store result`
  > Simple: A timeout does not tell the client whether payment happened. With a key, retrying is safe. Enforce uniqueness with a database constraint, so two simultaneous requests cannot both pass the check.
  > 🎤 **Say it in the interview:** Store the key with its outcome under a unique constraint and return the same response on repeats.
  > ❓ **Likely follow-up:** How long are keys kept? Long enough to cover client retries, by a stated policy.
How do you secure an API with JWT and policies? :: Compare them side by side:
  > `builder.Services.AddAuthorization(o =>`
  > `o.AddPolicy("CanRefund", p => p.RequireClaim("scope", "payments.refund")));`
  > `app.MapPost("/refunds", Refund).RequireAuthorization("CanRefund");`
  > Simple: Validate issuer, audience, lifetime and signature. Roles are broad labels; policies express requirements, and resource based authorization checks whether this user may touch this record.
  > 🎤 **Say it in the interview:** Token validation plus policy and resource based authorization on the server.
  > ❓ **Likely follow-up:** What bug is it when a user reads another's order by changing the id? Broken object level authorization.
OAuth 2.0 and OpenID Connect: which flow for what? :: service to service client credentials
  > _**Caller**: Flow_
  > **web or SPA user**: authorization code with PKCE
  > **Azure resource**: managed identity
  > `app redirects`
  > `to sign in`
  > `user signs in`
  > `code returned`
  > `exchange code`
  > `with PKCE`
  > Simple: OpenID Connect adds identity (an ID token) on top of OAuth's access. Implicit and password flows are discouraged.
  > 🎤 **Say it in the interview:** Authorization code with PKCE for users and client credentials or managed identity for services.
  > ❓ **Likely follow-up:** Which token goes to the API? The access token, not the ID token.
What is the Backend for Frontend pattern? :: A server component made for one front end, which keeps tokens on the server and gives the browser only a secure cookie.
  > `browser  BFF       APIs`
  > `cookie        with token`
  > Simple: Scripts in the browser cannot steal what they never receive. The BFF can also combine several calls into one. You then need CSRF protection because cookies are used.
  > 🎤 **Say it in the interview:** A BFF holds tokens server side and shapes APIs for a specific client.
  > ❓ **Likely follow-up:** What new risk appears with cookies? CSRF.
How do you add rate limiting? :: Compare them side by side:
  > `builder.Services.AddRateLimiter(o => o.AddFixedWindowLimiter("api", w => {`
  > `w.PermitLimit = 100; w.Window = TimeSpan.FromMinutes(1);`
  > `}));`
  > `app.UseRateLimiter();`
  > `app.MapGet("/search", Search).RequireRateLimiting("api");`
  > Simple: Limiters: fixed window, sliding window, token bucket and concurrency. Return 429. In memory limits apply per instance, so a gateway is better for global limits.
  > 🎤 **Say it in the interview:** Built in rate limiting middleware per policy, with gateway limits for distributed enforcement.
  > ❓ **Likely follow-up:** How do you limit per user? Partition the limiter by user or key.
Output caching and ETags in practice :: Compare them side by side:
  > `builder.Services.AddOutputCache();`
  > `app.UseOutputCache();`
  > `app.MapGet("/catalog", Catalog).CacheOutput(p => p.Expire(TimeSpan.FromMinutes(5)).Tag("catalog"));`
  > `await store.EvictByTagAsync("catalog", ct);`
  > Simple: Tags let you invalidate when data changes. An ETag saves bandwidth: the client sends it back and receives 304 if nothing changed. Never cache personalised responses without varying by user.
  > 🎤 **Say it in the interview:** Output caching with tag based eviction, plus ETags for conditional requests.
  > ❓ **Likely follow-up:** Which header makes a client revalidate? Cache-Control with no-cache.
How do you handle concurrency conflicts in an API? :: Use a version or ETag; reject stale updates with 412 or 409.
  > _**and version**: If-Match · return 412_
  > Simple: Two people open the same record; without a check the last save silently erases the first.
  > 🎤 **Say it in the interview:** Optimistic concurrency with a row version exposed as an ETag.
  > ❓ **Likely follow-up:** Which SQL Server type serves as a version? rowversion.
How do you upload large files? :: Stream rather than buffer, or let the client upload directly to Blob Storage with a short lived SAS.
  > `var blob = container.GetBlobClient($"{Guid.NewGuid()}.bin");`
  > `await blob.UploadAsync(Request.Body, ct);`
  > Simple: Set size limits, check content type and scan if needed, and never trust the file name sent by the client.
  > 🎤 **Say it in the interview:** Stream or direct to storage, with limits and validation.
  > ❓ **Likely follow-up:** Why generate your own file name? To prevent path attacks and collisions.
How do you run long tasks from an API? :: Accept the request, queue the work and return 202 with a status URL.
  > _**POST**: queue · 202 and · worker · client polls_
  > `message  status URL  processes  or gets push`
  > Simple: Holding an HTTP request for minutes leads to timeouts. Do not start a fire and forget task: it is lost on restart and may use disposed services.
  > 🎤 **Say it in the interview:** Asynchronous request reply with a durable queue and a worker.
  > ❓ **Likely follow-up:** Which Azure services fit? Service Bus with Functions or a container worker.
What are hosted services and BackgroundService? :: Code that runs with the application's life.
  > `builder.Services.AddHostedService<Cleanup>();`
  > `public class Cleanup(IServiceScopeFactory scopes) : BackgroundService {`
  > `protected override async Task ExecuteAsync(CancellationToken ct) {`
  > `using var timer = new PeriodicTimer(TimeSpan.FromHours(1));`
  > `while (await timer.WaitForNextTickAsync(ct)) {`
  > `using var scope = scopes.CreateScope();`
  > Simple: With three instances of the app, the job runs three times. Plan a lock or move scheduling to one place.
  > 🎤 **Say it in the interview:** Hosted services run background work in the app's lifetime, with scopes and cancellation.
  > ❓ **Likely follow-up:** Name a scheduling library. Hangfire or Quartz.NET.
How do health checks work? :: Compare them side by side:
  > `builder.Services.AddHealthChecks().AddDbContextCheck<AppDb>(tags: ["ready"]);`
  > `app.MapHealthChecks("/health/live", new() { Predicate = _ => false });`
  > `app.MapHealthChecks("/health/ready", new() { Predicate = c => c.Tags.Contains("ready") });`
  > Simple: Liveness asks "is the process alive?" (restart if not). Readiness asks "can it serve now?" (stop sending traffic if not). Putting a database check in liveness can cause endless restarts during a database outage.
  > 🎤 **Say it in the interview:** Separate liveness and readiness endpoints, with dependency checks in readiness.
  > ❓ **Likely follow-up:** Who calls them? Load balancers and orchestrators.
What is observability in .NET? :: Logs, metrics and traces, commonly through OpenTelemetry.
  > _**app**: OpenTelemetry · collector or · dashboards_
  > `Azure Monitor             and alerts`
  > Simple: Logs say what happened, metrics show how much and how fast, traces follow one request across services. A shared trace id ties them together.
  > 🎤 **Say it in the interview:** I instrument logs, metrics and distributed traces with OpenTelemetry and alert on user facing signals.
  > ❓ **Likely follow-up:** Which .NET type creates spans? ActivitySource.
What is .NET Aspire? :: A toolset for composing and running distributed apps locally, with service discovery, telemetry and a dashboard.
  > `var builder = DistributedApplication.CreateBuilder(args);`
  > `var db = builder.AddPostgres("pg").AddDatabase("shop");`
  > `builder.AddProject<Projects.Api>("api").WithReference(db);`
  > `builder.Build().Run();`
  > Simple: Instead of starting five things by hand and copying connection strings, one project describes them. It is an optional developer aid; it does not change how your API code works.
  > 🎤 **Say it in the interview:** Aspire orchestrates services and resources for development with built in observability and configuration wiring.
  > ❓ **Likely follow-up:** Do you need it for a single API? Usually not.
How do you call other services resiliently? :: Compare them side by side:
  > `builder.Services.AddHttpClient<StockClient>(c => c.BaseAddress = new("https://stock"))`
  > `.AddStandardResilienceHandler();`
  > Simple: Set a timeout for every remote call, retry carefully, break the circuit and have a fallback such as cached data. Pass the cancellation token.
  > 🎤 **Say it in the interview:** Typed clients through the factory with timeouts, retries, circuit breaker and fallbacks.
  > ❓ **Likely follow-up:** Should you retry a POST? Only with idempotency protection.
REST, gRPC, SignalR and GraphQL: when each? :: Compare them side by side:
  > _**Option**: Fits_
  > **REST**: public and general APIs
  > **gRPC**: fast internal service calls, streaming
  > **SignalR**: real time push to clients
  > **GraphQL**: clients choosing exact data shapes
  > Simple: gRPC uses a .proto contract and binary messages over HTTP/2; browsers need gRPC-Web. Choose by who calls and what they need.
  > 🎤 **Say it in the interview:** REST for broad compatibility, gRPC internally, SignalR for real time and GraphQL for flexible queries.
  > ❓ **Likely follow-up:** What do you need to scale SignalR out? A backplane or Azure SignalR Service.
How do you return server sent events? :: .NET 10 adds a typed result.
  > `app.MapGet("/progress", (CancellationToken ct) => TypedResults.ServerSentEvents(Steps(ct), "step"));`
  > `async IAsyncEnumerable<int> Steps([EnumeratorCancellation] CancellationToken ct) {`
  > `for (var i = 1; i <= 5; i++) { await Task.Delay(500, ct); yield return i * 20; }`
  > `}`
  > Simple: This is how many AI chat screens stream text. It is one way, from server to client, over ordinary HTTP.
  > 🎤 **Say it in the interview:** SSE streams events from server to client; in .NET 10 I return it with TypedResults from an async stream.
  > ❓ **Likely follow-up:** When choose WebSockets instead? When the client must also send continuously.
How do you document an API? :: Built in OpenAPI generation, with a UI such as Swagger UI or Scalar.
  > `builder.Services.AddOpenApi();`
  > `app.MapOpenApi();`
  > Simple: Describe responses and errors, not only success. The document can generate client code.
  > 🎤 **Say it in the interview:** Generate an OpenAPI document from the code and publish it with a UI.
  > ❓ **Likely follow-up:** Should it be public in production? Only if intended; otherwise protect or disable it.
What are common API security mistakes? :: Missing object level checks, over posting, injection, secrets in code, verbose errors, open CORS and no rate limits.
  > Simple: Quote the OWASP API Security Top 10 as your checklist. The first item, broken object level authorization, is the one most often missed: checking that the user is signed in is not checking that the record is theirs.
  > 🎤 **Say it in the interview:** I check authorization per object, validate input, limit rates, protect secrets and avoid leaking details.
  > ❓ **Likely follow-up:** How do you stop SQL injection? Parameterised queries, which EF uses for LINQ.
What are HTTPS, HSTS and security headers? :: HTTPS encrypts; HSTS tells browsers to use only HTTPS.
  > `if (!app.Environment.IsDevelopment()) app.UseHsts();`
  > `app.UseHttpsRedirection();`
  > Simple: Other headers include Content-Security-Policy and X-Content-Type-Options. For APIs, many teams prefer rejecting plain HTTP over redirecting, since the first request already exposed data.
  > 🎤 **Say it in the interview:** Enforce TLS, enable HSTS and set appropriate security headers.
  > ❓ **Likely follow-up:** Where is TLS often terminated? At a gateway or load balancer.
What are forwarded headers? :: Behind a proxy, the app sees the proxy's address and scheme unless told otherwise.
  > `app.UseForwardedHeaders(new() { ForwardedHeaders = ForwardedHeaders.XForwardedFor | ForwardedHeaders.XForwardedProto });`
  > Simple: Symptoms are wrong redirect URLs or all users sharing one IP. Trust these headers only from known proxies.
  > 🎤 **Say it in the interview:** Forwarded headers middleware restores the original client address and scheme from a trusted proxy.
  > ❓ **Likely follow-up:** Which two headers are common? X-Forwarded-For and X-Forwarded-Proto.
How do you handle graceful shutdown? :: On stop, finish in flight work within a time limit.
  > `app.Lifetime.ApplicationStopping.Register(() => app.Logger.LogInformation("Stopping"));`
  > `builder.Services.Configure<HostOptions>(o => o.ShutdownTimeout = TimeSpan.FromSeconds(30));`
  > Simple: During a deployment, the old instance should stop receiving traffic, complete current requests and then exit.
  > 🎤 **Say it in the interview:** Respect cancellation tokens, drain requests and set a sensible shutdown timeout.
  > ❓ **Likely follow-up:** What signal do containers send? SIGTERM.
What are keyed services? :: Several implementations of one interface, chosen by key.
  > `builder.Services.AddKeyedScoped<INotifier, SmsNotifier>("sms");`
  > `builder.Services.AddKeyedScoped<INotifier, MailNotifier>("mail");`
  > `app.MapPost("/alert", ([FromKeyedServices("sms")] INotifier n) => n.Send("hi"));`
  > Simple: If you register the same interface twice without keys, the last one wins, and IEnumerable<T> gives all.
  > 🎤 **Say it in the interview:** Keyed services select an implementation by name through DI.
  > ❓ **Likely follow-up:** What if the key is chosen at run time? Resolve it with GetRequiredKeyedService.
IOptions, IOptionsSnapshot and IOptionsMonitor :: Compare them side by side:
  > _**Type**: Lifetime · Sees changes_
  > **IOptions**: singleton · no
  > **IOptionsSnapshot**: scoped · per request
  > **IOptionsMonitor**: singleton · yes, with notification
  > Simple: A singleton cannot depend on the snapshot, since it is scoped; use the monitor.
  > 🎤 **Say it in the interview:** IOptions is fixed, snapshot refreshes per request and monitor notifies singletons of changes.
  > ❓ **Likely follow-up:** Which one for a background service? IOptionsMonitor.
How do you test an API properly? :: Compare them side by side:
  > `many unit  some integration  few end to`
  > `tests             tests   end tests`
  > `var factory = new WebApplicationFactory<Program>().WithWebHostBuilder(b =>`
  > `b.ConfigureTestServices(s => s.AddScoped<IPayGateway, FakeGateway>()));`
  > Simple: Test against a real database engine in a container (Testcontainers) rather than the EF in memory provider, which behaves differently.
  > 🎤 **Say it in the interview:** Unit tests for logic, integration tests through the real pipeline with a real database and a few end to end checks.
  > ❓ **Likely follow-up:** How do you test authorised endpoints? Add a test authentication scheme.
What is CQRS and MediatR style handling? :: Separate the model that changes data from the one that reads it.
  > `command    handler             write`
  > `database`
  > Simple: In its light form, it is just separate command and query classes. Full CQRS with separate stores adds delay between writing and reading. A mediator library is optional and some changed their licensing, so check before adding one.
  > 🎤 **Say it in the interview:** CQRS separates reads from writes; I apply it when their needs differ significantly.
  > ❓ **Likely follow-up:** Is a separate database required? No.
What is Clean Architecture? :: Dependencies point inward: the business core does not know about databases or web.
  > _**Web / API**: controllers, UI_
  > **Infrastructure**: EF, email, files
  > **Application**: use cases
  > **Domain**: business rules
  > Simple: The core defines interfaces and the outer layers implement them. This helps testing and change, but for a small CRUD app it is more ceremony than value. Say that.
  > 🎤 **Say it in the interview:** Layers with inward dependencies keep business rules independent of frameworks.
  > ❓ **Likely follow-up:** What is vertical slice architecture? Organising code by feature instead of by layer.
Monolith or microservices? :: easy transactions distributed consistency
  > _**Monolith**: Microservices_
  > **simple deploy**: independent deploys
  > **one database**: data per service
  > **scale as a whole**: scale parts
  > Simple: Microservices solve organisational and scaling problems and bring network failure, monitoring and data consistency problems. A modular monolith is a good starting point.
  > 🎤 **Say it in the interview:** I start with a well structured monolith and split out services when there is a clear need.
  > ❓ **Likely follow-up:** What is the worst result? A distributed monolith: services that must be deployed together.
What is the outbox pattern? :: Save the data change and the message to publish in one database transaction; a relay sends it later.
  > `save order and`
  > `outbox row`
  > `commit`
  > `relay reads`
  > `outbox`
  > `publish to`
  > Simple: Without it, the app may save the order and crash before publishing, so other services never hear of it. The relay may send twice, so consumers must be idempotent.
  > 🎤 **Say it in the interview:** The outbox gives reliable publishing by storing messages atomically with the state change.
  > ❓ **Likely follow-up:** What delivery guarantee does it give? At least once.
How do services communicate and handle failures? :: Synchronous calls (HTTP, gRPC) or asynchronous messages (queues, topics).
  > Simple: A chain of synchronous calls fails if any link fails. Messaging decouples in time. Use retries, a dead letter queue for poison messages and idempotent consumers. A saga coordinates steps with compensating actions.
  > 🎤 **Say it in the interview:** Prefer messaging for decoupling, with retries, dead lettering, idempotency and sagas for multi step processes.
  > ❓ **Likely follow-up:** Queue or topic? A queue has one consumer per message; a topic copies to many subscriptions.
What is an API gateway? :: One entry point in front of services.
  > `clients       gateway   services`
  > `auth, limits,`
  > `routing`
  > Simple: It centralises cross cutting concerns. In .NET, YARP is a reverse proxy library; in Azure, API Management is the managed choice. Keep business logic out of it.
  > 🎤 **Say it in the interview:** A gateway routes and secures traffic to backend services.
  > ❓ **Likely follow-up:** What is the risk? It becomes a single point of failure or a dumping ground for logic.
How do you improve API performance? :: Measure, then: async I/O, efficient queries, caching, pagination, compression and less allocation.
  > _**measure**: find the · change one · measure_
  > `slowest part      thing    again`
  > Simple: In most APIs the database or a remote call dominates, not C# code. Look at percentiles (p95, p99), not only averages.
  > 🎤 **Say it in the interview:** I find the bottleneck with traces, fix data access first, add caching and verify with load tests.
  > ❓ **Likely follow-up:** What does p95 mean? 95 percent of requests are faster than this value.
How do you deploy an ASP.NET Core app to Azure? :: Compare them side by side:
  > _**commit**: build and · publish or · deploy to · check, then_
  > `test       image   staging slot        swap`
  > Simple: Options include App Service, Container Apps, AKS and Functions. Use managed identity and Key Vault, run database migrations as a separate controlled step and keep a rollback path.
  > 🎤 **Say it in the interview:** A pipeline builds, tests and deploys to a staging slot, then swaps after checks.
  > ❓ **Likely follow-up:** Why not migrate the database at app startup in production? Several instances may race and failures block startup.
How do you handle multiple tenants? :: Identify the tenant, then isolate data by row, schema or database.
  > `modelBuilder.Entity<Order>().HasQueryFilter(o => o.TenantId == tenant.Id);`
  > Simple: Take the tenant from the validated token, never from a value the client can freely change. Include tenant in cache keys and logs. Test that one tenant cannot reach another's data.
  > 🎤 **Say it in the interview:** Trusted tenant resolution plus enforced data isolation at the query and storage level.
  > ❓ **Likely follow-up:** Which isolation is strongest? A separate database per tenant.
What is the difference between authentication schemes, and can :: Yes: for example cookies for browser pages and bearer tokens for APIs.
  > `builder.Services.AddAuthentication().AddCookie("web").AddJwtBearer("api");`
  > `[Authorize(AuthenticationSchemes = "api")]`
  > Simple: Say which scheme challenges unauthenticated users; an API should return 401, not redirect to a login page.
  > 🎤 **Say it in the interview:** Multiple schemes can be registered and selected per endpoint or by policy.
  > ❓ **Likely follow-up:** Why does an API sometimes return a 302 to login? The cookie scheme is the default challenge.
How do you use AI models from a .NET API? :: Call the model through a client library behind your own service, never from the browser with a key.
  > `UI     your API    model   stream`
  > `auth, limits  service   back`
  > Simple: Microsoft.Extensions.AI offers common abstractions such as IChatClient. Plan timeouts, streaming, cost limits, logging without sensitive data and protection against prompt injection: treat model output as untrusted.
  > 🎤 **Say it in the interview:** Wrap model calls in a server side service with authentication, quotas, streaming and output validation.
  > ❓ **Likely follow-up:** What is RAG? Retrieving relevant documents and giving them to the model as context.
What is the difference between 401 handling, 403 and challenge :: A challenge (401) asks the caller to authenticate; a forbid (403) says the known caller is not allowed.
  > Simple: In code, return Challenge() or Forbid() and let the scheme decide the details. Some APIs return 404 for another user's record so that its existence is not revealed.
  > 🎤 **Say it in the interview:** Unauthenticated requests get 401, authenticated but unauthorised ones get 403.
  > ❓ **Likely follow-up:** Why might you return 404 instead? To avoid confirming that a resource exists.
How do you write resource based authorization? :: Check the user against the loaded record.
  > `public class OwnerHandler : AuthorizationHandler<OwnerRequirement, Order> {`
  > `protected override Task HandleRequirementAsync(AuthorizationHandlerContext c, OwnerRequirement r, Order o) {`
  > `if (o.UserId == c.User.FindFirstValue(ClaimTypes.NameIdentifier)) c.Succeed(r);`
  > `return Task.CompletedTask;`
  > `}`
  > `}`
  > Simple: An attribute on the action runs before the record is loaded, so it cannot know the owner. This check happens after loading.
  > 🎤 **Say it in the interview:** Resource based authorization evaluates a policy against the specific object.
  > ❓ **Likely follow-up:** Where is the handler registered? In DI as an IAuthorizationHandler.
What is data protection and why does it matter with many :: ASP.NET Core encrypts cookies and tokens with a key ring.
  > `builder.Services.AddDataProtection().PersistKeysToAzureBlobStorage(blobUri, new DefaultAzureCredential())`
  > `.SetApplicationName("shop");`
  > Simple: If each server has its own keys, a cookie made by one cannot be read by another, so users are signed out at random. Share and protect the keys.
  > 🎤 **Say it in the interview:** Data protection secures framework payloads, and the key ring must be shared across instances.
  > ❓ **Likely follow-up:** What symptom shows keys are not shared? Random sign outs and antiforgery errors.
How do you reduce cold start time? :: Trim what loads at startup, use ready to run or Native AOT, and keep an instance warm where the platform allows.
  > `<PublishAot>true</PublishAot>`
  > Simple: Cold start is the delay of a new instance doing its first work: loading, JIT and opening connections. Measure before changing; AOT limits some libraries.
  > 🎤 **Say it in the interview:** Reduce startup work, precompile and keep warm instances.
  > ❓ **Likely follow-up:** Which hosting feels it most? Scale to zero serverless.
What is response compression and when is it risky? :: It shrinks responses with gzip or Brotli.
  > `builder.Services.AddResponseCompression(o => o.EnableForHttps = true);`
  > `app.UseResponseCompression();`
  > Simple: It trades CPU for bandwidth. Compressing secrets together with attacker controlled text over HTTPS can leak information, which is why it is off by default for HTTPS. A gateway often does compression instead.
  > 🎤 **Say it in the interview:** Compression saves bandwidth but needs care with sensitive dynamic content.
  > ❓ **Likely follow-up:** Should images be compressed again? No, they are already compressed.
How do you use route groups and extension methods to organise :: Compare them side by side:
  > _**Service**: Fits_
  > **App Service**: always on web apps and APIs
  > **Functions**: event driven, short pieces of work
  > **Container Apps**: containers and microservices with scaling
  > Simple: Choose by how work arrives and how much you want to manage. AKS gives the most control and the most responsibility.
  > 🎤 **Say it in the interview:** App Service for web apps, Functions for events and Container Apps for containerised services.
  > ❓ **Likely follow-up:** Which Functions model is current for .NET? The isolated worker model.
How do you manage configuration changes and feature flags? :: A flag turns behaviour on or off without a deployment.
  > `builder.Services.AddFeatureManagement();`
  > `if (await features.IsEnabledAsync("NewCheckout")) { /* new path */ }`
  > Simple: Use flags for gradual rollout and a quick off switch. Remove old flags, or the code becomes a maze. Azure App Configuration can manage them centrally.
  > 🎤 **Say it in the interview:** Feature flags separate deployment from release and need clean up.
  > ❓ **Likely follow-up:** How do you roll out to 10 percent? With a percentage or targeting filter.
What happens to in memory state when you scale out? :: Each instance has its own memory, so sessions, caches and counters differ.
  > Simple: Make the API stateless: keep state in the database or a distributed cache, share data protection keys and move scheduled jobs to one owner.
  > 🎤 **Say it in the interview:** Scaling out requires externalising state and avoiding assumptions about which instance serves a request.
  > ❓ **Likely follow-up:** What are sticky sessions? Routing a user to the same instance, which limits balancing. CHAPTER 20
