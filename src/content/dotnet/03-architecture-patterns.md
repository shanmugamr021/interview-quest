# Architecture, SOLID & Patterns

## Q: In Clean Architecture, which way do dependencies point?
id: dotnet-036
level: advanced
tags: architecture, clean-architecture
- [ ] From Domain outwards to Infrastructure
- [x] Inwards: Infrastructure and UI depend on Application, which depends on Domain; Domain depends on nothing
- [ ] Every layer depends on every other layer
- [ ] From Domain to the database

### Explanation
The **Dependency Rule**: source code dependencies point only **inwards**.

- **Domain**: entities, value objects, domain events. No framework references.
- **Application**: use cases, interfaces like `IOrderRepository`, `IEmailSender`.
- **Infrastructure**: EF Core, Azure SDKs, implementing those interfaces.
- **Presentation**: API controllers / minimal APIs.

Dependency Inversion lets Infrastructure implement interfaces defined in Application, so business rules can be unit tested without a database.

```mermaid
flowchart TB
    UI[Presentation / API] --> APP[Application: use cases, interfaces]
    INF[Infrastructure: EF Core, Azure SDK] --> APP
    APP --> DOM[Domain: entities, rules]
```

## Q: Which SOLID principle is violated when a subclass throws `NotSupportedException` for a base-class method?
id: dotnet-037
level: advanced
tags: solid, lsp
- [ ] Single Responsibility
- [ ] Open/Closed
- [x] Liskov Substitution
- [ ] Dependency Inversion

### Explanation
**Liskov Substitution Principle**: objects of a derived type must be usable wherever the base type is expected **without breaking correctness**.

```csharp
class Bird { public virtual void Fly() { } }
class Penguin : Bird { public override void Fly() => throw new NotSupportedException(); }
```

Code that loops over `Bird`s and calls `Fly()` now breaks. Fix by modelling capabilities with smaller interfaces (also Interface Segregation):

```csharp
interface IBird { }
interface IFlyingBird : IBird { void Fly(); }
```

Classic .NET example: `ReadOnlyCollection<T>` implements `IList<T>` but throws on `Add`.

## Q: What does the Mediator pattern (e.g. MediatR) give you in an API, and what is its downside?
id: dotnet-038
level: advanced
tags: patterns, mediator, cqrs
- [ ] It replaces the database
- [x] Thin controllers, one handler per request and pipeline behaviors for cross-cutting concerns; downside is indirection and harder navigation
- [ ] Faster execution than direct calls
- [ ] It removes the need for dependency injection

### Explanation
A controller sends a request object; a single handler processes it:

```csharp
public record GetPolicy(int Id) : IRequest<PolicyDto>;

public class GetPolicyHandler(AppDbContext db) : IRequestHandler<GetPolicy, PolicyDto>
{
    public async Task<PolicyDto> Handle(GetPolicy r, CancellationToken ct) =>
        await db.Policies.Where(p => p.Id == r.Id).Select(p => new PolicyDto(p.Id, p.Name)).SingleAsync(ct);
}
```

**Pipeline behaviors** add validation, logging, transactions around every handler.

Downsides: indirection ("go to definition" lands on `Send`), runtime wiring errors, and it can be overkill for small services. Also note MediatR moved to a commercial licence for newer versions, so some teams write a tiny in-house dispatcher.

## Q: What is CQRS and when is it worth it?
id: dotnet-039
level: advanced
tags: cqrs, architecture
- [ ] Always use separate databases for reads and writes
- [x] Separating command (write) and query (read) models; worth it when read and write needs differ a lot in shape, scale or complexity
- [ ] A replacement for REST
- [ ] A SQL Server feature

### Explanation
**Command Query Responsibility Segregation** splits:
- **Commands**: change state, enforce invariants, use the rich domain model.
- **Queries**: return DTOs optimised for screens; can bypass the domain model (Dapper, views, read replicas).

Levels:
1. Same DB, separate code paths (most common, low cost).
2. Separate read store updated by events (eventual consistency).
3. Combined with **Event Sourcing**.

Avoid it for simple CRUD: it adds complexity.

```mermaid
flowchart LR
    UI --> CMD[Command handlers] --> WDB[(Write model)]
    WDB -- events --> PROJ[Projector] --> RDB[(Read model)]
    UI --> QRY[Query handlers] --> RDB
```

## Q: What is the Outbox pattern?
id: dotnet-040
level: expert
tags: microservices, messaging, consistency
- [ ] A pattern for sending emails
- [x] Saving domain changes and outgoing messages in the same DB transaction, then a relay publishes the messages, avoiding lost or phantom events
- [ ] A cache invalidation strategy
- [ ] Logging all HTTP responses

### Explanation
Problem: you save an order to SQL and then publish `OrderCreated` to Service Bus. If the publish fails after commit, the event is lost; if you publish first and the DB fails, consumers see a phantom order. There is no distributed transaction across both.

**Outbox:**
1. In one local transaction, insert the order **and** a row in an `OutboxMessages` table.
2. A background relay reads unsent rows, publishes them, and marks them sent.
3. Consumers are **idempotent** because delivery is at-least-once.

```mermaid
sequenceDiagram
    participant API
    participant DB as SQL (Orders + Outbox)
    participant Relay
    participant SB as Service Bus
    API->>DB: one transaction: insert order + outbox row
    Relay->>DB: poll unsent outbox rows
    Relay->>SB: publish OrderCreated
    Relay->>DB: mark as sent
```

Libraries like MassTransit and NServiceBus implement it.

## Q: What is the Saga pattern used for?
id: dotnet-041
level: expert
tags: microservices, saga, transactions
- [ ] Logging long stories
- [x] Coordinating a business transaction across services with a sequence of local transactions and compensating actions
- [ ] Two-phase commit across databases
- [ ] Load balancing

### Explanation
Microservices cannot share one ACID transaction. A **saga** breaks the process into local steps, each publishing an event; if a later step fails, **compensating transactions** undo earlier steps.

- **Choreography**: services react to each other's events (simple, harder to follow).
- **Orchestration**: a central orchestrator (e.g. Durable Functions, MassTransit state machine) tells each service what to do.

Example: Book trip = reserve flight, reserve hotel, charge card. If charging fails: cancel hotel, cancel flight.

```mermaid
flowchart LR
    A[Reserve flight] --> B[Reserve hotel] --> C{Charge card}
    C -- ok --> D[Trip confirmed]
    C -- failed --> E[Cancel hotel] --> F[Cancel flight]
```

## Q: What is the difference between the Repository pattern and using DbContext directly?
id: dotnet-042
level: advanced
tags: repository, efcore, architecture
- [ ] DbContext cannot be used in production
- [x] DbContext already is a unit of work plus repositories; a custom repository adds an abstraction useful for domain-focused aggregates or swapping persistence, at the cost of extra code
- [ ] Repositories are required by EF Core
- [ ] Repositories make queries faster

### Explanation
`DbContext` = **Unit of Work**, `DbSet<T>` = **Repository**. Wrapping them in generic `IRepository<T>` with `GetAll()` often just hides EF features (Include, projections) and leaks `IQueryable` anyway.

Repositories make sense when:
- You follow DDD and expose **aggregate-specific** methods (`GetPolicyWithCoverages(id)`).
- You need to unit test application logic without EF.
- The persistence technology may vary.

Senior answer: "It depends; avoid generic repositories over EF, prefer specific ones per aggregate or use DbContext directly in small services with integration tests (Testcontainers)."

## Q: Which design pattern does ASP.NET Core middleware implement?
id: dotnet-043
level: advanced
tags: patterns, chain-of-responsibility
- [ ] Singleton
- [ ] Observer
- [x] Chain of Responsibility
- [ ] Abstract Factory

### Explanation
Each middleware receives the request and a `next` delegate; it can handle it, modify it, short-circuit, or pass it on. That is **Chain of Responsibility** (also similar to the Decorator/pipeline pattern).

```csharp
app.Use(async (ctx, next) =>
{
    var sw = Stopwatch.StartNew();
    await next(ctx);                       // pass to the next link
    ctx.Response.Headers["X-Elapsed"] = sw.ElapsedMilliseconds.ToString();
});
```

Other patterns in ASP.NET Core: **DI container** (Inversion of Control), **Options** (strategy for config), **Factory** (`IHttpClientFactory`), **Decorator** (`DelegatingHandler`).

## Q: How do you implement the Decorator pattern with DI to add caching to a repository?
id: dotnet-044
level: advanced
tags: patterns, decorator, caching
- [ ] Inherit from the repository and override every method
- [x] Create a class implementing the same interface that wraps the real implementation, and register it so consumers receive the decorator
- [ ] Add caching code inside the controller
- [ ] Use a static cache dictionary

### Explanation
```csharp
public class CachedProductRepository(IProductRepository inner, IMemoryCache cache) : IProductRepository
{
    public Task<Product?> GetAsync(int id) =>
        cache.GetOrCreateAsync($"product:{id}", e =>
        {
            e.AbsoluteExpirationRelativeToNow = TimeSpan.FromMinutes(10);
            return inner.GetAsync(id);
        });
}

builder.Services.AddScoped<ProductRepository>();
builder.Services.AddScoped<IProductRepository>(sp =>
    new CachedProductRepository(sp.GetRequiredService<ProductRepository>(), sp.GetRequiredService<IMemoryCache>()));
```

Open/Closed principle: behaviour is added without modifying the original class. Scrutor's `Decorate<>()` simplifies registration.

## Q: What is the Circuit Breaker pattern and how is it used in .NET?
id: dotnet-045
level: advanced
tags: resilience, polly
- [ ] It turns off servers at night
- [x] After repeated failures it "opens" and fails fast for a period instead of hammering a failing dependency, then tests recovery in a half-open state
- [ ] It retries forever
- [ ] It encrypts traffic

### Explanation
States: **Closed** (normal) to **Open** (fail fast) after a failure threshold, then **Half-open** (allow a trial call) to Closed again if it succeeds.

Prevents cascading failures and thread/connection exhaustion. In .NET 8 use **Microsoft.Extensions.Http.Resilience** (Polly v8):

```csharp
builder.Services.AddHttpClient<PaymentClient>()
    .AddStandardResilienceHandler(); // retry + circuit breaker + timeouts
```

```mermaid
stateDiagram-v2
    [*] --> Closed
    Closed --> Open: failures over threshold
    Open --> HalfOpen: break duration elapsed
    HalfOpen --> Closed: trial call succeeds
    HalfOpen --> Open: trial call fails
```

Combine with **retry with exponential backoff + jitter**, and only retry idempotent operations.

## Q: What is idempotency and how do you make a POST payment API idempotent?
id: dotnet-046
level: expert
tags: api-design, idempotency
- [ ] Make it return 200 always
- [x] Require an Idempotency-Key header, store the key with the result, and return the stored result on repeats instead of charging again
- [ ] Use GET instead of POST
- [ ] Disable retries on the client

### Explanation
An operation is **idempotent** if repeating it gives the same effect as doing it once. GET, PUT, DELETE should be; POST usually is not.

Retries (from Polly, gateways, users double-clicking, at-least-once queues) can duplicate side effects. Pattern:

1. Client sends `Idempotency-Key: <uuid>`.
2. Server checks a store (SQL table with unique key / Redis).
3. First time: process, save key + response in the same transaction.
4. Repeat: return the saved response.

Message consumers use the same idea: store processed message ids.

## Q: What is the Strangler Fig pattern?
id: dotnet-047
level: advanced
tags: modernization, migration
- [ ] Rewriting the whole legacy system at once
- [x] Incrementally replacing a legacy system by routing features one by one to new services behind a facade, until the old one can be retired
- [ ] Deleting unused code
- [ ] A load-balancing algorithm

### Explanation
Used for migrating legacy apps (e.g. ASP.NET MVC / Web Forms to .NET 8 + React):

1. Put a **facade/proxy** in front (YARP reverse proxy, Azure API Management, Front Door).
2. Build one feature in the new system and route its paths there.
3. Repeat until the legacy system has no traffic.

Low risk, continuous delivery of value. Microsoft's **System.Web adapters** + **YARP** support incremental ASP.NET to ASP.NET Core migration.

```mermaid
flowchart LR
    U[Users] --> P[Proxy / APIM]
    P -- /claims --> N[New .NET 8 service]
    P -- everything else --> L[Legacy ASP.NET MVC]
```

## Q: What are generic constraints and covariance (`out T`) used for?
id: dotnet-048
level: advanced
tags: generics, variance
- [ ] Constraints make generics slower
- [x] Constraints restrict T so you can use members safely; `out T` allows `IEnumerable<Derived>` to be used as `IEnumerable<Base>`
- [ ] Covariance works on classes and arrays only
- [ ] They are only for collections

### Explanation
**Constraints:**
```csharp
public T Create<T>() where T : class, IEntity, new() => new T();
public T Max<T>(T a, T b) where T : IComparable<T> => a.CompareTo(b) > 0 ? a : b;
```

**Variance** (interfaces and delegates only):
- **Covariance `out T`**: T only returned. `IEnumerable<string>` can be assigned to `IEnumerable<object>`.
- **Contravariance `in T`**: T only accepted. `Action<object>` can be used as `Action<string>`; `IComparer<in T>`.

```csharp
IEnumerable<object> items = new List<string> { "a" };  // ok, covariant
Action<object> log = o => Console.WriteLine(o);
Action<string> logString = log;                        // ok, contravariant
```

## Q: What is the difference between `Func<T>` passed to LINQ-to-Objects and `Expression<Func<T>>` passed to EF Core?
id: dotnet-049
level: expert
tags: linq, expression-trees
- [ ] They compile to identical IL
- [x] Func is compiled code that runs in memory; Expression is a data structure describing the code, which providers translate to SQL
- [ ] Expressions are faster to execute
- [ ] Func can be translated to SQL by EF Core

### Explanation
```csharp
Func<Order, bool> f = o => o.Total > 100;              // delegate: executable IL
Expression<Func<Order, bool>> e = o => o.Total > 100;  // tree: Parameter, Member, Constant, GreaterThan
```

`IQueryable.Where` takes an **Expression**, so EF Core can walk the tree and emit SQL. If you pass a `Func`, the `Enumerable.Where` overload is chosen, everything is loaded and filtered in memory.

Custom C# methods inside expressions cannot be translated, so EF throws "could not be translated". Use expression trees to build dynamic filters (or `LinqKit` `PredicateBuilder`).

## Q: How do you design a versioned, backward-compatible REST API?
id: dotnet-050
level: advanced
tags: api-design, versioning
- [ ] Change response fields freely, clients will adapt
- [x] Make additive changes only within a version, introduce breaking changes in a new version (URL, header or query), and deprecate old versions with notice
- [ ] Never version APIs
- [ ] Create a new database per version

### Explanation
Non-breaking: adding optional fields, new endpoints. Breaking: renaming/removing fields, changing types or status codes, new required inputs.

Strategies: URL (`/api/v2/orders`, most visible), header (`api-version: 2`), query string. Use **Asp.Versioning.Http**:

```csharp
builder.Services.AddApiVersioning(o =>
{
    o.DefaultApiVersion = new ApiVersion(1);
    o.ReportApiVersions = true;
});
```

Also: consistent **ProblemDetails** errors, pagination (`?page=&pageSize=` or cursor), proper status codes (201 + Location, 204, 409, 422), and an OpenAPI contract. Announce deprecation with `Sunset`/`Deprecation` headers.
