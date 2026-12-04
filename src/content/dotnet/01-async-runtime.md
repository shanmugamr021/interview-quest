# Async, Threading & Runtime

## Q: What happens when an `async` method hits an `await` on a Task that has not completed yet?
id: dotnet-001
level: advanced
tags: async, state-machine
- [ ] The current thread blocks until the Task completes
- [x] The method returns an incomplete Task to its caller and the rest of the method is scheduled as a continuation
- [ ] A new thread is created to run the remainder of the method
- [ ] The awaited Task is cancelled and restarted on the thread pool

### Explanation
The C# compiler rewrites every `async` method into a **state machine** (a struct implementing `IAsyncStateMachine`). When execution reaches `await` on an incomplete awaitable:

1. The current state (local variables, position) is stored in the state machine.
2. A continuation is registered on the awaiter (`OnCompleted`).
3. The method **returns immediately** to its caller with an incomplete `Task`.

When the awaited operation finishes, the continuation calls `MoveNext()` and execution resumes after the `await`, on the captured `SynchronizationContext` if one exists, otherwise on a thread-pool thread. No thread is blocked while waiting: this is why async I/O scales.

If the awaited Task is **already complete**, the method continues synchronously without any scheduling (the "fast path").

```mermaid
sequenceDiagram
    participant Caller
    participant AsyncMethod
    participant IO as I/O operation
    Caller->>AsyncMethod: call
    AsyncMethod->>IO: start read
    AsyncMethod-->>Caller: return incomplete Task
    IO-->>AsyncMethod: completed (continuation runs MoveNext)
    AsyncMethod-->>Caller: Task completes with result
```

## Q: What does `ConfigureAwait(false)` change?
id: dotnet-002
level: advanced
tags: async, synchronization-context
- [ ] It makes the awaited operation run on a background thread
- [ ] It disables exceptions from the awaited Task
- [x] The continuation does not try to resume on the captured SynchronizationContext / TaskScheduler
- [ ] It makes the await synchronous

### Explanation
By default `await` captures the current `SynchronizationContext` (UI thread in WPF/WinForms, request context in classic ASP.NET) and posts the continuation back to it.

`ConfigureAwait(false)` tells the awaiter **not** to marshal back, so the continuation runs wherever the Task completed (usually a thread-pool thread).

- **Library code** should use it: avoids needless context switches and prevents deadlocks when callers block with `.Result`.
- **ASP.NET Core** has no `SynchronizationContext`, so it has little effect there, but it is still good practice in reusable libraries.
- **UI code** must NOT use it before touching UI controls.

```csharp
public async Task<string> ReadAsync(string path)
{
    using var reader = File.OpenText(path);
    return await reader.ReadToEndAsync().ConfigureAwait(false);
}
```

## Q: Why does calling `.Result` on an async method deadlock in a classic ASP.NET or WinForms app?
id: dotnet-003
level: advanced
tags: async, deadlock
- [ ] Because `.Result` throws if the Task is not completed
- [x] The blocked thread owns the SynchronizationContext the continuation needs to resume on
- [ ] Because async methods cannot return values synchronously
- [ ] Because the thread pool is exhausted immediately

### Explanation
The classic "sync over async" deadlock:

1. The UI/request thread calls `GetDataAsync().Result` and **blocks**.
2. Inside `GetDataAsync`, an `await` captured the SynchronizationContext (which allows only one thread at a time).
3. When the I/O completes, the continuation is posted back to that context, but the only thread that can run it is blocked waiting on `.Result`.
4. Each waits for the other: deadlock.

**Fixes:** go "async all the way" (`await` instead of `.Result`), or use `ConfigureAwait(false)` in the library so the continuation does not need the context.

```mermaid
flowchart LR
    A[UI thread blocks on .Result] --> B[Task waits for continuation]
    B --> C[Continuation needs UI thread]
    C --> A
```

## Q: When should you use `ValueTask<T>` instead of `Task<T>`?
id: dotnet-004
level: expert
tags: async, performance, allocation
- [ ] Always, because it is faster in every case
- [ ] When the method is always truly asynchronous
- [x] On hot paths where the result is frequently available synchronously, to avoid allocating a Task
- [ ] When you need to await the result multiple times

### Explanation
`Task<T>` is a reference type, so every asynchronous call allocates. `ValueTask<T>` is a **struct** that can wrap either a result value directly or a `Task`/`IValueTaskSource`.

Use it when a method **often completes synchronously** (cached value, buffered data), e.g. `Stream.ReadAsync` when data is already buffered.

**Rules (important in interviews):**
- Await a `ValueTask` **only once**.
- Do not call `.Result` before it completes, and do not await it concurrently.
- If you need these, call `.AsTask()`.

```csharp
public ValueTask<User> GetUserAsync(int id) =>
    _cache.TryGetValue(id, out var user)
        ? new ValueTask<User>(user)          // no allocation
        : new ValueTask<User>(LoadAsync(id)); // falls back to Task
```

## Q: What is the difference between `Task.Run` and `async/await` for I/O-bound work?
id: dotnet-005
level: advanced
tags: async, thread-pool
- [ ] There is no difference
- [x] `Task.Run` consumes a thread-pool thread; true async I/O uses no thread while waiting
- [ ] `Task.Run` is required to make any method asynchronous
- [ ] async/await always creates a new thread

### Explanation
`Task.Run` queues work onto the **thread pool**. It is for **CPU-bound** work you want off the current thread (e.g. keeping a UI responsive).

True asynchronous I/O (`HttpClient.GetAsync`, `ReadAsync`, EF Core `ToListAsync`) uses OS completion ports: **no thread is blocked** while the operation is in flight.

Wrapping synchronous I/O in `Task.Run` inside ASP.NET Core ("fake async") just moves blocking to another thread pool thread and hurts scalability.

| Work type | Use |
| --- | --- |
| CPU-bound in UI app | `await Task.Run(...)` |
| CPU-bound in ASP.NET Core | run synchronously |
| I/O-bound | native async APIs |

## Q: What does `SemaphoreSlim` give you that `lock` does not?
id: dotnet-006
level: advanced
tags: threading, synchronization
- [ ] It is faster for single-threaded code
- [x] It can be awaited asynchronously (`WaitAsync`) and allows N concurrent holders
- [ ] It works across processes
- [ ] It automatically detects deadlocks

### Explanation
`lock` (Monitor) is **thread-affine** and you cannot `await` inside a lock block (compiler error CS1996).

`SemaphoreSlim`:
- Allows a configurable **count** of concurrent entries (e.g. throttle to 5 parallel HTTP calls).
- Supports **`WaitAsync()`**, so it works with async code without blocking threads.
- Is not thread-affine: release can happen on another thread.

```csharp
private static readonly SemaphoreSlim _gate = new(5);

public async Task<string> FetchAsync(string url)
{
    await _gate.WaitAsync();
    try { return await _http.GetStringAsync(url); }
    finally { _gate.Release(); }
}
```

For cross-process locking use a named `Mutex` or `Semaphore`.

## Q: How does the .NET garbage collector decide which generation an object lives in?
id: dotnet-007
level: advanced
tags: gc, memory
- [ ] By the object's type
- [x] New objects start in Gen 0; survivors of a collection are promoted to Gen 1 and then Gen 2
- [ ] Objects are assigned randomly to balance the heap
- [ ] All objects live in Gen 2 until disposed

### Explanation
The .NET GC is **generational**, based on the observation that most objects die young.

- **Gen 0**: new small objects. Collected very often and cheaply.
- **Gen 1**: buffer between short and long lived objects.
- **Gen 2**: long-lived objects (caches, singletons). Collected rarely; a full collection is expensive.
- **LOH** (Large Object Heap): objects of 85,000 bytes or more, logically part of Gen 2 and not compacted by default.
- **POH** (Pinned Object Heap, .NET 5+): for objects that will be pinned.

Survivors get **promoted** one generation per collection.

```mermaid
flowchart LR
    N[new object] --> G0[Gen 0]
    G0 -- survives GC --> G1[Gen 1]
    G1 -- survives GC --> G2[Gen 2]
    L[object >= 85 KB] --> LOH[Large Object Heap]
```

## Q: Why can frequent allocation of large arrays (e.g. 100 KB buffers) hurt performance?
id: dotnet-008
level: expert
tags: gc, loh, arraypool
- [ ] Large arrays are stored on the stack
- [x] They go to the LOH, which is only collected with Gen 2 and is not compacted by default, causing fragmentation and costly full GCs
- [ ] Large arrays cannot be garbage collected
- [ ] They are copied on every method call

### Explanation
Objects of **85,000 bytes or more** are allocated on the **Large Object Heap**. The LOH is collected only during Gen 2 collections and is not compacted by default, so churn causes:

- More frequent **full (Gen 2) GCs**, which are slow.
- **Fragmentation**, growing memory usage.

**Fix:** rent buffers from `ArrayPool<T>.Shared` and return them, or use `Memory<T>` / `Span<T>` over pooled memory.

```csharp
byte[] buffer = ArrayPool<byte>.Shared.Rent(100_000);
try
{
    int read = await stream.ReadAsync(buffer.AsMemory(0, 100_000));
    Process(buffer.AsSpan(0, read));
}
finally
{
    ArrayPool<byte>.Shared.Return(buffer);
}
```

## Q: What is `Span<T>` and why can't it be used as a field in a class or across `await`?
id: dotnet-009
level: expert
tags: span, memory, ref-struct
- [ ] It is a heap object that is too large for fields
- [x] It is a `ref struct` that can point to stack memory, so it must never escape to the heap
- [ ] It is immutable and fields must be mutable
- [ ] It is only available in unsafe code

### Explanation
`Span<T>` is a **`ref struct`**: a pointer plus length over contiguous memory that may be an array, native memory or **stack memory** (`stackalloc`).

Because it can point to the stack, the compiler forbids anything that would let it outlive that stack frame:
- No fields in classes or normal structs.
- No boxing, no use in lambdas that capture it.
- Not across `await` or `yield` (the state machine lives on the heap).

Use **`Memory<T>`** when you need to store or pass the buffer across async boundaries, then call `.Span` inside synchronous code.

```csharp
Span<byte> small = stackalloc byte[256];   // zero heap allocation
int sum = 0;
foreach (var b in small) sum += b;

ReadOnlySpan<char> name = "Shan Ramasamy".AsSpan(0, 4); // slicing without allocating a substring
```

## Q: What is the purpose of `IAsyncEnumerable<T>`?
id: dotnet-010
level: advanced
tags: async, streaming
- [ ] To run a LINQ query in parallel
- [x] To stream items asynchronously one by one with `await foreach`, without buffering the whole collection
- [ ] To cache an enumerable in memory
- [ ] To replace `Task.WhenAll`

### Explanation
`IAsyncEnumerable<T>` (C# 8) combines `async` with iterators. The producer can `await` between items and `yield return` them; the consumer uses `await foreach`.

Benefits: lower memory (no full list), faster time-to-first-item, natural back-pressure. ASP.NET Core can stream it as JSON and EF Core supports `AsAsyncEnumerable()`.

```csharp
public async IAsyncEnumerable<Order> GetOrdersAsync(
    [EnumeratorCancellation] CancellationToken ct = default)
{
    await foreach (var row in _db.Orders.AsAsyncEnumerable().WithCancellation(ct))
        yield return row;
}

await foreach (var order in repo.GetOrdersAsync(ct))
    Console.WriteLine(order.Id);
```

## Q: How should cancellation be implemented correctly in an async API?
id: dotnet-011
level: advanced
tags: async, cancellation
- [ ] Call `Thread.Abort()` on the worker thread
- [x] Accept a `CancellationToken`, pass it down to every async call, and check it in long CPU loops
- [ ] Throw `TaskCanceledException` from the caller
- [ ] Use a static boolean flag

### Explanation
.NET uses **cooperative cancellation**:

1. The caller owns a `CancellationTokenSource` and passes its `Token`.
2. The method passes the token to every downstream call (`HttpClient`, EF Core, `Task.Delay`).
3. CPU loops call `ct.ThrowIfCancellationRequested()`.
4. Cancellation surfaces as `OperationCanceledException`.

In ASP.NET Core, `HttpContext.RequestAborted` is injected automatically when an action has a `CancellationToken` parameter, so abandoned requests stop work early.

```csharp
[HttpGet]
public async Task<IActionResult> Report(CancellationToken ct)
{
    var data = await _db.Sales.Where(s => s.Year == 2026).ToListAsync(ct);
    return Ok(data);
}

using var cts = new CancellationTokenSource(TimeSpan.FromSeconds(5)); // timeout
```

## Q: What is the difference between `Task.WhenAll` and awaiting tasks one by one?
id: dotnet-012
level: advanced
tags: async, concurrency
- [ ] WhenAll runs tasks sequentially
- [x] Tasks started before WhenAll run concurrently, so total time is roughly the longest task, not the sum
- [ ] WhenAll swallows all exceptions
- [ ] There is no difference in timing

### Explanation
```csharp
// Sequential: ~ 3 s total
var a = await GetAAsync(); // 1 s
var b = await GetBAsync(); // 2 s

// Concurrent: ~ 2 s total
var ta = GetAAsync();
var tb = GetBAsync();
await Task.WhenAll(ta, tb);
var (a2, b2) = (ta.Result, tb.Result); // safe: already completed
```

Exception behaviour: `await Task.WhenAll(...)` rethrows the **first** exception, but the returned Task's `.Exception` (an `AggregateException`) holds **all** of them.

Caution: do not run concurrent queries on the **same EF Core DbContext**: it is not thread-safe.

## Q: What problem does `IHttpClientFactory` solve?
id: dotnet-013
level: advanced
tags: httpclient, sockets, di
- [ ] It makes HttpClient thread-safe
- [x] It pools and rotates `HttpMessageHandler`s, avoiding socket exhaustion and stale DNS
- [ ] It caches all HTTP responses
- [ ] It replaces the need for `async`

### Explanation
Two classic HttpClient mistakes:

1. `new HttpClient()` per request then dispose: sockets stay in **TIME_WAIT**, leading to **socket exhaustion** under load.
2. One static HttpClient forever: it never sees **DNS changes**.

`IHttpClientFactory` manages a pool of `HttpMessageHandler`s with a lifetime (default 2 minutes), solving both. It also supports named/typed clients and **Polly** resilience via `AddStandardResilienceHandler()` in .NET 8.

```csharp
builder.Services.AddHttpClient<GitHubClient>(c =>
{
    c.BaseAddress = new Uri("https://api.github.com/");
}).AddStandardResilienceHandler(); // retry, circuit breaker, timeout

public class GitHubClient(HttpClient http)
{
    public Task<string> GetAsync(string path) => http.GetStringAsync(path);
}
```

Alternative: a long-lived `SocketsHttpHandler` with `PooledConnectionLifetime` set.

## Q: What is the difference between `IDisposable` and `IAsyncDisposable`, and when do you need a finalizer?
id: dotnet-014
level: advanced
tags: dispose, resources
- [ ] Finalizers are needed for every class that implements IDisposable
- [x] IAsyncDisposable allows async cleanup via `await using`; finalizers are only needed when you directly own unmanaged handles
- [ ] IAsyncDisposable runs on the finalizer thread
- [ ] Dispose is called automatically by the GC

### Explanation
- **`IDisposable.Dispose()`** releases resources deterministically (`using`).
- **`IAsyncDisposable.DisposeAsync()`** lets cleanup itself be asynchronous, e.g. flushing a stream or closing a DB connection: `await using var conn = ...`.
- **Finalizers** (`~MyClass()`) run on the GC finalizer thread, are non-deterministic and make the object survive an extra GC. Only add one if you hold a **raw unmanaged handle**; better, wrap it in a `SafeHandle`.

The full "Dispose pattern" calls `GC.SuppressFinalize(this)` in `Dispose()` so the finalizer is skipped when the object was disposed properly.

```csharp
await using var connection = new SqlConnection(cs);
await connection.OpenAsync();
```

## Q: What is the risk of `async void` methods?
id: dotnet-015
level: advanced
tags: async, exceptions
- [ ] They run synchronously
- [x] Callers cannot await them and unhandled exceptions are raised on the SynchronizationContext, often crashing the process
- [ ] They always deadlock
- [ ] They cannot contain await

### Explanation
`async void` exists only for **event handlers**. Problems:

- The caller gets no `Task`, so it cannot await completion or know when it finished.
- Exceptions cannot be caught by the caller's `try/catch`; they are rethrown on the SynchronizationContext or thread pool, which can **terminate the process**.
- Hard to unit test.

Use `async Task` everywhere else. In event handlers, wrap the body in `try/catch`.

## Q: In .NET 8 what is the main benefit of Native AOT for an ASP.NET Core API?
id: dotnet-016
level: expert
tags: dotnet8, aot, performance
- [ ] It enables runtime reflection everywhere
- [x] Faster startup and smaller memory footprint, because code is compiled ahead of time with no JIT
- [ ] It makes the app cross-platform
- [ ] It automatically adds caching

### Explanation
**Native AOT** compiles the app to a self-contained native executable at publish time.

Benefits: very fast startup (great for containers, Azure Functions, scale-to-zero), lower memory, smaller image, no JIT.

Trade-offs:
- **No unrestricted reflection** or runtime code generation; code is trimmed.
- Use source generators: `System.Text.Json` source generation, `CreateSlimBuilder`, minimal APIs with Request Delegate Generator.
- MVC controllers and some libraries (classic EF Core features) are not fully supported.

```xml
<PropertyGroup>
  <PublishAot>true</PublishAot>
</PropertyGroup>
```

## Q: What is the difference between `record`, `record struct` and `class` in C#?
id: dotnet-017
level: advanced
tags: csharp, records, immutability
- [ ] Records are always value types
- [x] `record` is a reference type with value-based equality and `with` expressions; `record struct` is the value-type version
- [ ] Records cannot have methods
- [ ] class and record are identical at runtime and in equality

### Explanation
- **class**: reference equality by default.
- **record (record class)**: reference type, but compiler generates **value-based equality** (`Equals`, `GetHashCode`, `==`), a readable `ToString()`, deconstruction and **non-destructive mutation** with `with`.
- **record struct**: value type with the same conveniences; mutable by default unless `readonly record struct`.

Great for DTOs, events and value objects in DDD.

```csharp
public record Money(decimal Amount, string Currency);

var a = new Money(10, "INR");
var b = a with { Amount = 20 };
Console.WriteLine(a == new Money(10, "INR")); // True
```
