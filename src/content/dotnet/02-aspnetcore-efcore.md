# ASP.NET Core & EF Core

## Q: In what order should the core ASP.NET Core middleware be registered?
id: dotnet-018
level: advanced
tags: aspnetcore, middleware, pipeline
- [ ] Authorization, Routing, Authentication, Endpoints
- [x] Exception handling, HTTPS/static files, Routing, CORS, Authentication, Authorization, Endpoints
- [ ] Endpoints first, then everything else
- [ ] Order does not matter in ASP.NET Core

### Explanation
Middleware runs **in the order it is added** on the way in, and in reverse on the way out. Order matters:

- Exception handler first, so it catches errors from everything after it.
- `UseRouting` must come before CORS/auth so they know the selected endpoint and its metadata (`[Authorize]`, CORS policy).
- `UseAuthentication` (who are you) before `UseAuthorization` (are you allowed).

```csharp
app.UseExceptionHandler("/error");
app.UseHsts();
app.UseHttpsRedirection();
app.UseStaticFiles();
app.UseRouting();
app.UseCors("frontend");
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();
```

```mermaid
flowchart LR
    R[Request] --> E[Exception handler] --> H[HTTPS / static files] --> RT[Routing] --> C[CORS] --> AN[Authentication] --> AZ[Authorization] --> EP[Endpoint]
    EP -. response flows back .-> R
```

## Q: What goes wrong when a Singleton service depends on a Scoped service?
id: dotnet-019
level: advanced
tags: di, lifetimes, captive-dependency
- [ ] Nothing, DI handles it
- [x] The scoped service is captured for the app's lifetime (captive dependency), e.g. one DbContext shared by all requests
- [ ] The singleton is recreated per request
- [ ] The scoped service becomes transient

### Explanation
Lifetimes:
- **Transient**: new instance every resolve.
- **Scoped**: one per request (scope).
- **Singleton**: one for the app.

A singleton lives forever, so whatever it holds lives forever. If it holds a scoped `DbContext`, that context is shared across concurrent requests: thread-safety bugs, stale data and memory growth. This is a **captive dependency**.

ASP.NET Core detects this in Development (`ValidateScopes`) and throws. Fix: inject `IServiceScopeFactory` and create a scope when needed.

```csharp
public class Worker(IServiceScopeFactory factory) : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken ct)
    {
        using var scope = factory.CreateScope();
        var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
        await db.Orders.Where(o => o.Pending).ToListAsync(ct);
    }
}
```

## Q: What are keyed services in .NET 8 dependency injection?
id: dotnet-020
level: advanced
tags: dotnet8, di
- [ ] Services protected by an encryption key
- [x] Multiple implementations of one interface registered under different keys and resolved with `[FromKeyedServices]`
- [ ] Services that can only be resolved once
- [ ] A replacement for scoped lifetime

### Explanation
Before .NET 8 you needed factories or third-party containers to choose between implementations. Now:

```csharp
builder.Services.AddKeyedSingleton<IStorage, BlobStorage>("blob");
builder.Services.AddKeyedSingleton<IStorage, LocalStorage>("local");

public class ReportService([FromKeyedServices("blob")] IStorage storage) { }

app.MapGet("/files", ([FromKeyedServices("local")] IStorage s) => s.List());
```

Useful for strategy patterns, multi-tenant providers or different cache tiers.

## Q: Which is the correct way to handle exceptions globally in ASP.NET Core 8?
id: dotnet-021
level: advanced
tags: aspnetcore, errors, problemdetails
- [ ] Wrap every controller action in try/catch
- [x] Implement `IExceptionHandler`, register it with `AddExceptionHandler`, and return RFC 7807 ProblemDetails
- [ ] Use `Application_Error` in Global.asax
- [ ] Let exceptions return HTML stack traces in production

### Explanation
.NET 8 introduced **`IExceptionHandler`**, a clean DI-friendly global handler used by `UseExceptionHandler()`.

```csharp
public class GlobalExceptionHandler(ILogger<GlobalExceptionHandler> log) : IExceptionHandler
{
    public async ValueTask<bool> TryHandleAsync(HttpContext ctx, Exception ex, CancellationToken ct)
    {
        log.LogError(ex, "Unhandled error");
        ctx.Response.StatusCode = ex is KeyNotFoundException ? 404 : 500;
        await ctx.Response.WriteAsJsonAsync(new ProblemDetails
        {
            Status = ctx.Response.StatusCode,
            Title = "Something went wrong",
            Instance = ctx.Request.Path
        }, ct);
        return true;
    }
}

builder.Services.AddExceptionHandler<GlobalExceptionHandler>();
builder.Services.AddProblemDetails();
app.UseExceptionHandler();
```

Never leak stack traces or internal messages in production responses (security finding).

## Q: How does JWT bearer authentication validate a token in ASP.NET Core?
id: dotnet-022
level: advanced
tags: security, jwt, authentication
- [ ] It calls the identity provider on every request
- [x] It verifies the signature with the issuer's signing key and checks issuer, audience, expiry and not-before claims locally
- [ ] It decrypts the token with the user's password
- [ ] It only checks that the token is Base64

### Explanation
A JWT is `header.payload.signature`, Base64Url encoded and **signed** (not encrypted by default, so never put secrets in it).

The JWT bearer handler:
1. Reads the `Authorization: Bearer <token>` header.
2. Downloads and caches the issuer's signing keys (OpenID metadata / JWKS, e.g. from Entra ID).
3. Validates **signature**, `iss`, `aud`, `exp`, `nbf` (with clock skew).
4. Builds a `ClaimsPrincipal` for authorization.

```csharp
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(o =>
    {
        o.Authority = "https://login.microsoftonline.com/<tenant>/v2.0";
        o.Audience = "api://my-api";
    });
```

```mermaid
sequenceDiagram
    participant SPA as React SPA
    participant IdP as Entra ID
    participant API as ASP.NET Core API
    SPA->>IdP: sign in (auth code + PKCE)
    IdP-->>SPA: access token (JWT)
    SPA->>API: GET /orders (Bearer JWT)
    API->>API: validate signature, iss, aud, exp
    API-->>SPA: 200 OK
```

## Q: What is policy-based authorization and why prefer it over role checks?
id: dotnet-023
level: advanced
tags: security, authorization
- [ ] It is only for Razor Pages
- [x] Policies combine requirements (claims, roles, custom handlers) in one named rule, keeping logic out of controllers
- [ ] It replaces authentication
- [ ] It only works with cookies

### Explanation
Role checks (`[Authorize(Roles="Admin")]`) get scattered and rigid. **Policies** centralise rules:

```csharp
builder.Services.AddAuthorizationBuilder()
    .AddPolicy("CanApproveClaims", p => p
        .RequireAuthenticatedUser()
        .RequireClaim("department", "underwriting")
        .AddRequirements(new MinimumExperienceRequirement(2)));

[Authorize(Policy = "CanApproveClaims")]
public IActionResult Approve(int id) => Ok();
```

Custom requirements implement `IAuthorizationRequirement` plus an `AuthorizationHandler<T>`. **Resource-based** authorization (`IAuthorizationService.AuthorizeAsync(user, document, "EditPolicy")`) checks ownership of a specific object.

## Q: How do you enforce encryption in transit for an ASP.NET Core app (relevant to in-transit encryption projects)?
id: dotnet-024
level: expert
tags: security, tls, hsts
- [ ] Encrypt the JSON body manually with AES
- [x] Force HTTPS (redirection + HSTS), require TLS 1.2+ on Kestrel and downstream clients, and use encrypted connections to databases and services
- [ ] Use HTTP/1.0
- [ ] Only enable HTTPS in production for the login page

### Explanation
In-transit encryption means **every hop** is encrypted:

1. **Client to app**: `UseHttpsRedirection()` + `UseHsts()`; App Service "HTTPS only" + minimum TLS 1.2.
2. **Kestrel**: restrict `SslProtocols` to TLS 1.2/1.3.
3. **App to database**: `Encrypt=True;TrustServerCertificate=False` in SQL connection strings (default in Microsoft.Data.SqlClient 4+).
4. **App to other services**: only `https://` endpoints, validate certificates, never disable validation in production.
5. **Service-to-service**: mTLS or private endpoints for sensitive traffic.

```csharp
builder.WebHost.ConfigureKestrel(k =>
    k.ConfigureHttpsDefaults(h => h.SslProtocols = SslProtocols.Tls12 | SslProtocols.Tls13));
```

A classic vulnerability finding is `ServerCertificateCustomValidationCallback = (_, _, _, _) => true;`, which disables validation.

## Q: What is the difference between Minimal APIs and Controllers in ASP.NET Core 8?
id: dotnet-025
level: advanced
tags: aspnetcore, minimal-api
- [ ] Minimal APIs cannot use dependency injection
- [x] Minimal APIs map lambdas directly to routes with less ceremony and better AOT support; controllers offer conventions, filters and model binding features
- [ ] Controllers are deprecated in .NET 8
- [ ] Minimal APIs cannot return JSON

### Explanation
**Minimal APIs**: `app.MapGet("/orders/{id}", handler)`. Low ceremony, fast, Native AOT friendly, organised with **route groups** and **endpoint filters**.

**Controllers**: class-based, action filters, `[ApiController]` automatic 400 responses, conventions, good for large teams with established patterns.

```csharp
var orders = app.MapGroup("/api/orders").RequireAuthorization();

orders.MapGet("/{id:int}", async Task<Results<Ok<Order>, NotFound>> (int id, AppDbContext db) =>
    await db.Orders.FindAsync(id) is { } o ? TypedResults.Ok(o) : TypedResults.NotFound());
```

`TypedResults` give compile-time OpenAPI metadata.

## Q: What is the N+1 query problem in EF Core and how do you fix it?
id: dotnet-026
level: advanced
tags: efcore, performance
- [ ] Too many columns in a table
- [x] Loading a list and then lazy-loading a navigation for each item, causing 1 + N database round trips
- [ ] Using more than one DbContext
- [ ] Having N indexes on one table

### Explanation
```csharp
var orders = db.Orders.ToList();          // 1 query
foreach (var o in orders)
    Console.WriteLine(o.Customer.Name);   // N lazy queries
```

Fixes:
- **Eager loading**: `db.Orders.Include(o => o.Customer)`.
- **Projection** (usually best): select only what you need.
- `AsSplitQuery()` when multiple collection includes cause a "cartesian explosion".

```csharp
var rows = await db.Orders
    .Where(o => o.Year == 2026)
    .Select(o => new { o.Id, CustomerName = o.Customer.Name })
    .ToListAsync();
```

Detect it with logging (`LogTo`) or Application Insights dependency counts.

## Q: When should you use `AsNoTracking()` in EF Core?
id: dotnet-027
level: advanced
tags: efcore, change-tracking
- [ ] For every write operation
- [x] For read-only queries, to skip change-tracker snapshots and improve speed and memory
- [ ] Only for stored procedures
- [ ] It disables SQL generation

### Explanation
By default, entities returned by a query are **tracked**: EF keeps a snapshot to detect changes on `SaveChanges()`. That costs CPU and memory.

For read-only scenarios (API GET endpoints, reports) use `AsNoTracking()`. Projections into DTOs are untracked automatically.

`AsNoTrackingWithIdentityResolution()` keeps one instance per key in the result without full tracking.

You can make it the default: `optionsBuilder.UseQueryTrackingBehavior(QueryTrackingBehavior.NoTracking)`.

## Q: How does EF Core handle optimistic concurrency?
id: dotnet-028
level: advanced
tags: efcore, concurrency
- [ ] It locks rows on every read
- [x] A concurrency token (e.g. SQL Server `rowversion`) is included in the UPDATE WHERE clause; zero affected rows throws `DbUpdateConcurrencyException`
- [ ] It uses SERIALIZABLE isolation for every save
- [ ] It retries automatically forever

### Explanation
Optimistic concurrency assumes conflicts are rare and detects them at save time.

```csharp
public class Policy
{
    public int Id { get; set; }
    public decimal Premium { get; set; }
    [Timestamp] public byte[] RowVersion { get; set; } = default!;
}
```

EF generates `UPDATE Policies SET Premium=@p WHERE Id=@id AND RowVersion=@original`. If someone else changed the row, 0 rows are affected and EF throws `DbUpdateConcurrencyException`. You then reload, merge or tell the user.

## Q: What are compiled queries and `ExecuteUpdate`/`ExecuteDelete` used for in EF Core?
id: dotnet-029
level: expert
tags: efcore, performance, bulk
- [ ] They are used to generate migrations
- [x] Compiled queries skip repeated LINQ translation for hot queries; ExecuteUpdate/Delete run set-based SQL without loading entities
- [ ] They replace transactions
- [ ] They only work with SQLite

### Explanation
**`ExecuteUpdateAsync` / `ExecuteDeleteAsync`** (EF Core 7+) issue a single SQL statement:

```csharp
await db.Sessions
    .Where(s => s.ExpiresAt < DateTime.UtcNow)
    .ExecuteDeleteAsync();

await db.Products
    .Where(p => p.Category == "Books")
    .ExecuteUpdateAsync(s => s.SetProperty(p => p.Price, p => p.Price * 1.05m));
```

No entities loaded and no change tracking, so it is massively faster for bulk operations (note: bypasses tracked state and SaveChanges interceptors).

**Compiled queries** cache translation for very hot paths:

```csharp
static readonly Func<AppDbContext, int, Task<Order?>> GetOrder =
    EF.CompileAsyncQuery((AppDbContext db, int id) => db.Orders.FirstOrDefault(o => o.Id == id));
```

## Q: What is the difference between `IQueryable<T>` and `IEnumerable<T>` when working with EF Core?
id: dotnet-030
level: advanced
tags: linq, efcore
- [ ] No difference
- [x] IQueryable builds an expression tree translated to SQL on the server; IEnumerable filters in memory after data is loaded
- [ ] IEnumerable is always faster
- [ ] IQueryable can only be used with arrays

### Explanation
```csharp
IQueryable<Order> q = db.Orders;
var big = q.Where(o => o.Total > 1000);          // WHERE in SQL

IEnumerable<Order> e = db.Orders.AsEnumerable();
var big2 = e.Where(o => o.Total > 1000);         // loads ALL rows, filters in C#
```

Returning `IEnumerable` from a repository and then filtering is a classic performance bug. Keep composing on `IQueryable` until the final `ToListAsync()`, but avoid leaking `IQueryable` outside the data layer in clean architectures (it ties callers to EF translation rules).

## Q: How do you implement rate limiting in ASP.NET Core 8?
id: dotnet-031
level: advanced
tags: aspnetcore, rate-limiting, security
- [ ] It requires a third-party library only
- [x] Use the built-in `AddRateLimiter` with fixed window, sliding window, token bucket or concurrency limiters
- [ ] Use `Thread.Sleep` in controllers
- [ ] Rate limiting only works in IIS

### Explanation
.NET 7+ ships `Microsoft.AspNetCore.RateLimiting`:

```csharp
builder.Services.AddRateLimiter(o =>
{
    o.RejectionStatusCode = 429;
    o.AddFixedWindowLimiter("api", w =>
    {
        w.PermitLimit = 100;
        w.Window = TimeSpan.FromMinutes(1);
    });
});

app.UseRateLimiter();
app.MapGet("/search", Search).RequireRateLimiting("api");
```

Algorithms: **fixed window**, **sliding window**, **token bucket** (bursts), **concurrency**. Partition by user or IP with `PartitionedRateLimiter`. In multi-instance deployments use API Management or a distributed store, since the built-in limiter is per instance.

## Q: What is output caching vs response caching in ASP.NET Core?
id: dotnet-032
level: advanced
tags: caching, performance
- [ ] They are the same feature
- [x] Response caching follows HTTP cache headers (client/proxy); output caching stores responses on the server under app control, with tags for invalidation
- [ ] Output caching only works for static files
- [ ] Response caching stores data in SQL Server

### Explanation
- **Response caching** (`UseResponseCaching`): honours HTTP `Cache-Control`; clients and proxies can bypass it.
- **Output caching** (.NET 7+, `AddOutputCache`): server decides; supports **tag-based eviction**, locking to prevent cache stampede, and Redis store.

```csharp
builder.Services.AddOutputCache();
app.UseOutputCache();

app.MapGet("/products", GetProducts).CacheOutput(p => p.Expire(TimeSpan.FromMinutes(5)).Tag("products"));

app.MapPost("/products", async (IOutputCacheStore cache, CancellationToken ct) =>
{
    await cache.EvictByTagAsync("products", ct);
});
```

For data caching use `IMemoryCache`, `IDistributedCache`, or `HybridCache` (.NET 9).

## Q: What is the Options pattern and the difference between `IOptions`, `IOptionsSnapshot` and `IOptionsMonitor`?
id: dotnet-033
level: advanced
tags: configuration, options
- [ ] They all reload configuration on every access
- [x] IOptions is a singleton read once; IOptionsSnapshot is scoped and re-read per request; IOptionsMonitor is singleton with change notifications
- [ ] IOptionsMonitor only works with environment variables
- [ ] They are only for logging settings

### Explanation
```csharp
builder.Services.AddOptions<StorageOptions>()
    .BindConfiguration("Storage")
    .ValidateDataAnnotations()
    .ValidateOnStart();
```

| Interface | Lifetime | Reloads |
| --- | --- | --- |
| `IOptions<T>` | Singleton | No |
| `IOptionsSnapshot<T>` | Scoped | Per request |
| `IOptionsMonitor<T>` | Singleton | Yes, `OnChange` callback |

Use `IOptionsMonitor` inside singletons that need live config (e.g. Azure App Configuration refresh). `ValidateOnStart()` fails fast on bad config instead of at first use.

## Q: How do you run background work reliably in ASP.NET Core?
id: dotnet-034
level: advanced
tags: hosted-services, background
- [ ] Fire `Task.Run` from a controller and forget it
- [x] Use a `BackgroundService`/`IHostedService`, often with a `Channel<T>` queue, and move long or critical work to a durable queue + worker (e.g. Azure Functions, Service Bus)
- [ ] Use `Thread.Sleep` loops inside middleware
- [ ] Background work is not possible in ASP.NET Core

### Explanation
Fire-and-forget `Task.Run` from a request is unsafe: exceptions are lost, DI scope is disposed, and work dies on app recycle.

In-process option: `BackgroundService` + `Channel<T>`:

```csharp
public class EmailQueue { public Channel<Email> Channel { get; } = System.Threading.Channels.Channel.CreateBounded<Email>(100); }

public class EmailWorker(EmailQueue q, IServiceScopeFactory sf) : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken ct)
    {
        await foreach (var email in q.Channel.Reader.ReadAllAsync(ct))
        {
            using var scope = sf.CreateScope();
            await scope.ServiceProvider.GetRequiredService<IEmailSender>().SendAsync(email, ct);
        }
    }
}
```

For **durable** work that must survive restarts, publish to **Azure Service Bus / Storage Queue** and process with an Azure Function or worker service.

## Q: How do health checks support zero-downtime deployments?
id: dotnet-035
level: advanced
tags: health-checks, devops
- [ ] They restart the app every hour
- [x] Liveness/readiness endpoints tell load balancers, App Service and Kubernetes when an instance can receive traffic
- [ ] They replace logging
- [ ] They only check CPU usage

### Explanation
```csharp
builder.Services.AddHealthChecks()
    .AddDbContextCheck<AppDbContext>("db", tags: ["ready"]);

app.MapHealthChecks("/health/live", new() { Predicate = _ => false });
app.MapHealthChecks("/health/ready", new() { Predicate = c => c.Tags.Contains("ready") });
```

- **Liveness**: is the process alive? If not, restart it.
- **Readiness**: are dependencies (DB, cache) reachable? If not, stop routing traffic.

Azure App Service **Health check** removes unhealthy instances; deployment **slots** warm up and swap only when healthy.
