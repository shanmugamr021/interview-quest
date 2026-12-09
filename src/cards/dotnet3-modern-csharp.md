# Modern C# and .NET 8/9
track: dotnet
order: 54
source: written for senior .NET interviews (C# 10 to 13, .NET 8 and 9)

~~ duplicate, kept as: What are records and nullable reference types? (book-dotnet-09-design-patterns.md)
Record versus class? :: Records compare by value and are meant to be immutable. Classes compare by reference. Use records for data carriers, classes for objects with identity and behaviour.
What does the `with` expression do? :: Creates a shallow copy of a record (or struct, or anonymous type) with some properties changed: `var b = a with { Name = "x" };`.
What is an init-only setter? :: `init` lets a property be set only during object initialisation, then it is read-only. It gives immutability without a big constructor.
What is the `required` modifier (C# 11)? :: Marks a property that callers must set in the object initialiser. The compiler errors if it is missing.
~~ duplicate, kept as: What did C# 12 add? (book-dotnet-09-design-patterns.md)
Primary constructor pitfall? :: Parameters are captured, not readonly fields, so they can be reassigned and are captured per use. Assign to a `readonly` field if you need guaranteed immutability.
~~ duplicate, kept as: What are pattern matching and collection expressions? (book-dotnet-09-design-patterns.md)
What are file-scoped namespaces? :: `namespace App.Services;` applies to the whole file and removes one level of indentation.
What are global usings? :: `global using System.Text;` applies to every file in the project. Implicit usings add common ones automatically from the SDK.
~~ duplicate, kept as: What are pattern matching and collection expressions? (book-dotnet-09-design-patterns.md)
Give an example of a switch expression. :: `var fee = order switch { { Total: > 1000 } => 0m, { IsPrime: true } => 2m, _ => 5m };` It returns a value and the compiler warns about missing cases.
What are list patterns (C# 11)? :: Match arrays or lists by shape: `if (arr is [1, _, .. var rest])`. `..` is a slice pattern.
~~ duplicate, kept as: What are records and nullable reference types? (book-dotnet-09-design-patterns.md)
~~ duplicate, kept as: What are records and nullable reference types? (book-dotnet-09-design-patterns.md)
~~ duplicate, kept as: What are Span and Memory? (book-dotnet-09-design-patterns.md)
~~ duplicate, kept as: What are Span and Memory? (book-dotnet-09-design-patterns.md)
What is `stackalloc`? :: Allocates a small buffer on the stack: `Span<byte> buf = stackalloc byte[256];`. No GC cost, but keep it small to avoid stack overflow.
What is `ArrayPool<T>`? :: A shared pool of rented arrays (`ArrayPool<byte>.Shared.Rent(n)`) that reduces GC pressure for temporary buffers. Always Return in a finally.
~~ duplicate, kept as: Task and ValueTask: when use which? (book-dotnet-09-design-patterns.md)
~~ duplicate, kept as: What is IAsyncEnumerable? (book-dotnet-09-design-patterns.md)
What is a `CancellationToken` and why pass it everywhere? :: A cooperative cancel signal. Pass it down to I/O calls so a cancelled request (client disconnected, timeout) stops work and frees resources.
~~ duplicate, kept as: What is SynchronizationContext and ConfigureAwait(false)? (book-dotnet-09-design-patterns.md)
~~ duplicate, kept as: What are minimal APIs and Native AOT? (book-dotnet-09-design-patterns.md)
~~ duplicate, kept as: Minimal APIs or controllers: how do you choose? (book-dotnet-09-design-patterns.md)
What are route groups? :: `var g = app.MapGroup("/api/orders").RequireAuthorization();` shares a prefix, filters and metadata across endpoints.
What is `TypedResults`? :: Strongly typed results for minimal APIs (`TypedResults.Ok(dto)`), which improves OpenAPI metadata and unit testing.
~~ duplicate, kept as: What are minimal APIs and Native AOT? (book-dotnet-09-design-patterns.md)
~~ duplicate, kept as: What are interceptors, trimming and Native AOT limits? (book-dotnet-09-design-patterns.md)
~~ duplicate, kept as: What are source generators? (book-dotnet-09-design-patterns.md)
What is `[LoggerMessage]`? :: A source-generated, high-performance logging method that avoids boxing and string formatting when the log level is off.
What is the `GeneratedRegex` attribute? :: Generates the regex engine at compile time: `[GeneratedRegex("^[a-z]+$")] private static partial Regex Lower();`. Faster start-up and AOT friendly.
What is `TimeProvider` (.NET 8)? :: An abstraction over the clock and timers, so code using time can be tested with a fake time provider instead of `DateTime.Now`.
~~ duplicate, kept as: What are keyed services? (book-dotnet-09-design-patterns.md)
What is `IExceptionHandler` (.NET 8)? :: A DI-registered global exception handler for ASP.NET Core that returns a ProblemDetails response instead of custom middleware.
What is ProblemDetails? :: The RFC 7807/9457 standard JSON shape for API errors (type, title, status, detail). `AddProblemDetails()` makes ASP.NET Core use it.
~~ duplicate, kept as: How do you add rate limiting? (book-dotnet-09-design-patterns.md)
~~ duplicate, kept as: Output caching and ETags in practice (book-dotnet-09-design-patterns.md)
What is HybridCache (.NET 9)? :: A cache API that combines in-memory and distributed (for example Redis) caching with stampede protection, so many requests for a missing key load it once.
What is `IHttpClientFactory` and why use it? :: Creates HttpClient instances with pooled handlers, avoiding socket exhaustion and stale DNS. Supports named and typed clients and resilience handlers.
What is the .NET 8 resilience package? :: `Microsoft.Extensions.Http.Resilience` (built on Polly v8): `AddStandardResilienceHandler()` adds retry, circuit breaker, timeout and rate limiting to HttpClient.
~~ duplicate, kept as: How do you read settings? What is the options pattern? (book-dotnet-07-web-services-and-wcf.md)
~~ duplicate, kept as: What are the service lifetimes? (book-dotnet-07-web-services-and-wcf.md)
~~ duplicate, kept as: What is dependency injection's captive dependency problem? (book-dotnet-09-design-patterns.md)
~~ duplicate, kept as: What are hosted services and BackgroundService? (book-dotnet-09-design-patterns.md)
~~ duplicate, kept as: What is .NET Aspire? (book-dotnet-09-design-patterns.md)
~~ duplicate, kept as: What is observability in .NET? (book-dotnet-09-design-patterns.md)
What is `Activity` in .NET? :: The .NET type for a trace span. `ActivitySource.StartActivity("name")` creates custom spans that join the distributed trace.
~~ duplicate, kept as: REST, gRPC, SignalR and GraphQL: when each? (book-dotnet-09-design-patterns.md)
~~ duplicate, kept as: REST, gRPC, SignalR and GraphQL: when each? (book-dotnet-09-design-patterns.md)
What is SignalR? :: Real-time two-way messaging for ASP.NET Core over WebSockets (falling back to SSE or long polling). Hubs push to clients, groups and users. Scale out with Azure SignalR Service or Redis backplane.
~~ duplicate, kept as: How do you return server sent events? (book-dotnet-09-design-patterns.md)
~~ duplicate, kept as: What are compiled queries and context pooling? (book-dotnet-10-advanced-ef-core-and-sql.md)
~~ duplicate, kept as: What are interceptors and how do you add auditing? (book-dotnet-10-advanced-ef-core-and-sql.md)
~~ duplicate, kept as: What are ExecuteUpdate and ExecuteDelete? (book-dotnet-10-advanced-ef-core-and-sql.md)
~~ duplicate, kept as: Include, projection and split queries (book-dotnet-10-advanced-ef-core-and-sql.md)
~~ duplicate, kept as: When do you use AsNoTracking? (book-dotnet-10-advanced-ef-core-and-sql.md)
~~ duplicate, kept as: What are owned and complex types? (book-dotnet-10-advanced-ef-core-and-sql.md)
~~ duplicate, kept as: IEnumerable and IQueryable: difference (book-dotnet-03-collections-generics-and-linq.md)
~~ duplicate, kept as: How do you handle optimistic concurrency in EF Core? (book-dotnet-10-advanced-ef-core-and-sql.md)
