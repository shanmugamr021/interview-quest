# Modern C# and .NET 8/9
track: dotnet
order: 30
source: written for senior .NET interviews (C# 10 to 13, .NET 8 and 9)

What is a record in C#? :: A reference type (or `record struct`) with value-based equality, a generated ToString, deconstruction and `with` expressions for non-destructive copies. Good for DTOs and immutable data.
Record versus class? :: Records compare by value and are meant to be immutable. Classes compare by reference. Use records for data carriers, classes for objects with identity and behaviour.
What does the `with` expression do? :: Creates a shallow copy of a record (or struct, or anonymous type) with some properties changed: `var b = a with { Name = "x" };`.
What is an init-only setter? :: `init` lets a property be set only during object initialisation, then it is read-only. It gives immutability without a big constructor.
What is the `required` modifier (C# 11)? :: Marks a property that callers must set in the object initialiser. The compiler errors if it is missing.
What are primary constructors (C# 12)? :: Constructor parameters declared on the class itself: `class Service(ILogger<Service> log)`. The parameters are in scope for the whole class, which removes boilerplate field assignments in DI classes.
Primary constructor pitfall? :: Parameters are captured, not readonly fields, so they can be reassigned and are captured per use. Assign to a `readonly` field if you need guaranteed immutability.
What are collection expressions (C# 12)? :: A single syntax for collections: `int[] a = [1, 2, 3];`, `List<int> l = [..a, 4];`. The spread `..` copies another collection in.
What are file-scoped namespaces? :: `namespace App.Services;` applies to the whole file and removes one level of indentation.
What are global usings? :: `global using System.Text;` applies to every file in the project. Implicit usings add common ones automatically from the SDK.
What is pattern matching in C#? :: Testing a value against a shape with `is` and `switch`: type, property, relational (`> 5`), logical (`and`, `or`, `not`) and list patterns.
Give an example of a switch expression. :: `var fee = order switch { { Total: > 1000 } => 0m, { IsPrime: true } => 2m, _ => 5m };` It returns a value and the compiler warns about missing cases.
What are list patterns (C# 11)? :: Match arrays or lists by shape: `if (arr is [1, _, .. var rest])`. `..` is a slice pattern.
What are nullable reference types? :: A compile-time feature where `string` means non-null and `string?` means may be null. The compiler warns on possible null dereferences. It changes nothing at runtime.
What is the null-forgiving operator? :: `value!` tells the compiler "trust me, this is not null". It silences the warning only, so misuse still crashes at runtime.
What is `Span<T>`? :: A stack-only view over contiguous memory (array, stack or native) that slices without allocating. Used for high-performance parsing.
Span versus Memory? :: `Span<T>` is a ref struct and cannot live on the heap, be a field or cross an `await`. `Memory<T>` can, and gives you a Span when you need it.
What is `stackalloc`? :: Allocates a small buffer on the stack: `Span<byte> buf = stackalloc byte[256];`. No GC cost, but keep it small to avoid stack overflow.
What is `ArrayPool<T>`? :: A shared pool of rented arrays (`ArrayPool<byte>.Shared.Rent(n)`) that reduces GC pressure for temporary buffers. Always Return in a finally.
What is `ValueTask`? :: A struct alternative to Task that avoids an allocation when the result is often available synchronously. Do not await it twice or store it.
What is `IAsyncEnumerable<T>`? :: An async stream: produce items with `yield return` in an async method and consume with `await foreach`. Good for paging through APIs or reading large result sets.
What is a `CancellationToken` and why pass it everywhere? :: A cooperative cancel signal. Pass it down to I/O calls so a cancelled request (client disconnected, timeout) stops work and frees resources.
What does `ConfigureAwait(false)` do in modern ASP.NET Core? :: Skips resuming on a captured context. ASP.NET Core has no SynchronizationContext, so it matters mostly in libraries that may run in UI apps.
What are minimal APIs? :: Endpoints defined with lambdas: `app.MapGet("/orders/{id}", (int id, IOrderService s) => s.Get(id));`. Less ceremony than controllers, with filters, groups and OpenAPI support.
Minimal API versus controllers? :: Minimal APIs are lighter and faster to write for small services. Controllers suit large APIs that rely on conventions, filters and model binding features. Both run on the same pipeline.
What are route groups? :: `var g = app.MapGroup("/api/orders").RequireAuthorization();` shares a prefix, filters and metadata across endpoints.
What is `TypedResults`? :: Strongly typed results for minimal APIs (`TypedResults.Ok(dto)`), which improves OpenAPI metadata and unit testing.
What is Native AOT? :: Ahead-of-time compilation to a native executable with no JIT. Fast start-up and small memory, good for containers and functions. Limits: no runtime code generation, trimming-safe code and limited reflection.
What is trimming? :: Removing unused code from the published app to shrink it. Reflection-heavy code can break, so libraries mark themselves trim-safe.
What are source generators? :: Compile-time code generation (for example `System.Text.Json` serializers, logging, regex). They replace reflection at runtime, which is faster and AOT friendly.
What is `[LoggerMessage]`? :: A source-generated, high-performance logging method that avoids boxing and string formatting when the log level is off.
What is the `GeneratedRegex` attribute? :: Generates the regex engine at compile time: `[GeneratedRegex("^[a-z]+$")] private static partial Regex Lower();`. Faster start-up and AOT friendly.
What is `TimeProvider` (.NET 8)? :: An abstraction over the clock and timers, so code using time can be tested with a fake time provider instead of `DateTime.Now`.
What are keyed services (.NET 8)? :: Register several implementations under keys: `AddKeyedSingleton<ICache, RedisCache>("redis")`, inject with `[FromKeyedServices("redis")]`.
What is `IExceptionHandler` (.NET 8)? :: A DI-registered global exception handler for ASP.NET Core that returns a ProblemDetails response instead of custom middleware.
What is ProblemDetails? :: The RFC 7807/9457 standard JSON shape for API errors (type, title, status, detail). `AddProblemDetails()` makes ASP.NET Core use it.
What is the built-in rate limiter? :: `AddRateLimiter` with fixed window, sliding window, token bucket or concurrency policies, applied with `RequireRateLimiting("policy")`.
What is output caching (.NET 7+)? :: Server-side caching of whole responses with policies, tags and eviction, unlike response caching which relies on HTTP headers.
What is HybridCache (.NET 9)? :: A cache API that combines in-memory and distributed (for example Redis) caching with stampede protection, so many requests for a missing key load it once.
What is `IHttpClientFactory` and why use it? :: Creates HttpClient instances with pooled handlers, avoiding socket exhaustion and stale DNS. Supports named and typed clients and resilience handlers.
What is the .NET 8 resilience package? :: `Microsoft.Extensions.Http.Resilience` (built on Polly v8): `AddStandardResilienceHandler()` adds retry, circuit breaker, timeout and rate limiting to HttpClient.
What is the Options pattern? :: Bind configuration to classes: `IOptions<T>` (singleton snapshot), `IOptionsSnapshot<T>` (per request), `IOptionsMonitor<T>` (live changes). Add `ValidateOnStart` to fail fast.
Service lifetimes? :: Transient: new every time. Scoped: one per request. Singleton: one for the app. Never inject a scoped service into a singleton (captive dependency).
What is a captive dependency? :: A longer-lived service holding a shorter-lived one, for example a singleton holding a DbContext. It causes stale data and threading bugs. Use `IServiceScopeFactory` instead.
What is a BackgroundService? :: A base class for long-running hosted services with `ExecuteAsync`. Create a scope inside it to use scoped services such as DbContext.
What is .NET Aspire? :: An opinionated stack for building cloud-native distributed .NET apps: an AppHost that wires projects and resources, service defaults (telemetry, health, resilience) and a local dashboard.
What is OpenTelemetry in .NET? :: The vendor-neutral standard for traces, metrics and logs. ASP.NET Core, HttpClient and EF Core emit activities that exporters send to Azure Monitor, Jaeger or others.
What is `Activity` in .NET? :: The .NET type for a trace span. `ActivitySource.StartActivity("name")` creates custom spans that join the distributed trace.
What is gRPC? :: A high-performance RPC framework using HTTP/2 and Protocol Buffers. Strongly typed contracts in `.proto` files, with streaming. Good for service-to-service calls, not browsers without gRPC-Web.
gRPC versus REST? :: gRPC: binary, fast, contract-first, streaming, internal services. REST: JSON over HTTP, human readable, cache friendly, universal client support, public APIs.
What is SignalR? :: Real-time two-way messaging for ASP.NET Core over WebSockets (falling back to SSE or long polling). Hubs push to clients, groups and users. Scale out with Azure SignalR Service or Redis backplane.
What are Server-Sent Events? :: A one-way stream from server to browser over HTTP (`text/event-stream`). Simpler than WebSockets when only the server pushes. .NET 10 adds `TypedResults.ServerSentEvents`.
What is EF Core compiled query? :: `EF.CompileAsyncQuery(...)` caches the translated query to skip the translation cost for hot paths.
What are EF Core interceptors? :: Hooks into commands, connections and SaveChanges, used for auditing, soft delete or adding query hints.
What is `ExecuteUpdate` / `ExecuteDelete`? :: EF Core 7+ bulk operations that run one SQL UPDATE or DELETE without loading entities into memory.
What are EF Core split queries? :: `AsSplitQuery()` loads each Include in a separate SQL query to avoid the cartesian explosion of joining many collections.
What is `AsNoTracking`? :: Reads entities without the change tracker, which is faster and uses less memory for read-only queries.
What are owned types and complex types in EF Core? :: Value objects mapped into the owner's table (for example Address inside Customer). Complex types (EF 8) are the simpler, value-semantics version.
What is the difference between `IEnumerable` and `IQueryable` with EF? :: IQueryable builds an expression tree translated to SQL. Calling an IEnumerable method too early pulls rows into memory and filters in C#.
How do you handle concurrency in EF Core? :: Optimistic concurrency with a `rowversion` concurrency token. SaveChanges throws `DbUpdateConcurrencyException` when the row changed, and you reload, merge or tell the user.
