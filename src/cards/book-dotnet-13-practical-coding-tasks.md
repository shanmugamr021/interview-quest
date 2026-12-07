# Book · Practical coding tasks
track: dotnet
order: 52
tags: book
source: Shan's .NET Book (Books section)

Build a minimal CRUD API :: Compare them side by side:
  > `var builder = WebApplication.CreateBuilder(args);`
  > `builder.Services.AddDbContext<AppDb>(o => o.UseSqlServer(builder.Configuration.GetConnectionString("db")));`
  > `var app = builder.Build();`
  > `var todos = app.MapGroup("/todos");`
  > `todos.MapGet("/", async (AppDb db) => await db.Todos.AsNoTracking().ToListAsync());`
  > `todos.MapGet("/{id:int}", async (int id, AppDb db) =>`
  > Simple: Notice the status codes: 200, 201 with location, 204 and 404. Add validation, authentication and paging when asked "what is missing?".
  > 🎤 **Say it in the interview:** I map the five operations with correct verbs and status codes, using DTOs for input.
  > ❓ **Likely follow-up:** Why a DTO? So the client cannot set fields such as the id.
Write a request timing middleware :: Compare them side by side:
  > `public class Timing(RequestDelegate next, ILogger<Timing> log) {`
  > `public async Task InvokeAsync(HttpContext ctx) {`
  > `var sw = Stopwatch.StartNew();`
  > `try { await next(ctx); }`
  > `finally {`
  > `log.LogInformation("{Method} {Path} -> {Status} in {Ms} ms",`
  > Simple: finally records the time even when the request fails.
  > 🎤 **Say it in the interview:** Middleware wraps the next delegate and logs after it returns.
  > ❓ **Likely follow-up:** Can you add a header after next? Not once the response has started.
Implement a thread safe singleton cache :: Compare them side by side:
  > `public sealed class SimpleCache {`
  > `private readonly ConcurrentDictionary<string, (object Value, DateTimeOffset Expires)> items = new();`
  > `private readonly TimeProvider clock;`
  > `public SimpleCache(TimeProvider clock) => this.clock = clock;`
  > `public void Set(string key, object value, TimeSpan ttl) =>`
  > `items[key] = (value, clock.GetUtcNow() + ttl);`
  > Simple: Discuss limits: no size cap, and a remove might delete a value another thread just set. In real code use IMemoryCache.
  > 🎤 **Say it in the interview:** A concurrent dictionary with expiry timestamps, registered as a singleton.
  > ❓ **Likely follow-up:** How would you cap the size? Evict the least recently used items.
Producer and consumer with Channel :: Compare them side by side:
  > `var channel = Channel.CreateBounded<string>(10);`
  > `var consumer = Task.Run(async () => {`
  > `await foreach (var job in channel.Reader.ReadAllAsync()) Console.WriteLine($"Done {job}");`
  > `});`
  > `for (var i = 1; i <= 25; i++) await channel.Writer.WriteAsync($"job {i}");`
  > `channel.Writer.Complete();`
  > Simple: Complete tells the consumer no more is coming, so its loop ends.
  > 🎤 **Say it in the interview:** A bounded channel gives asynchronous handoff with backpressure.
  > ❓ **Likely follow-up:** How to add more consumers? Start several reading tasks and await them all.
LINQ: group, sum and take the top three :: Compare them side by side:
  > `var top = orders`
  > `.GroupBy(o => o.Customer)`
  > `.Select(g => new { Customer = g.Key, Total = g.Sum(o => o.Amount), Count = g.Count() })`
  > `.OrderByDescending(x => x.Total)`
  > `.Take(3)`
  > `.ToList();`
  > Simple: Group, project, order, take: the most common LINQ shape in interviews.
  > 🎤 **Say it in the interview:** I group by customer, aggregate, sort descending and take three.
  > ❓ **Likely follow-up:** What if orders is huge and in a database? Keep it as IQueryable so SQL does the work.
Reverse a string, check palindrome, count characters :: Compare them side by side:
  > `string Reverse(string s) { var a = s.ToCharArray(); Array.Reverse(a); return new string(a); }`
  > `bool IsPalindrome(string s) {`
  > `int i = 0, j = s.Length - 1;`
  > `while (i < j) {`
  > `if (!char.IsLetterOrDigit(s[i])) { i++; continue; }`
  > `if (!char.IsLetterOrDigit(s[j])) { j--; continue; }`
  > Simple: The two pointer palindrome uses no extra memory. Mention that simple reversal can break emoji and some scripts, including Tamil, because one visible letter may be several chars.
  > 🎤 **Say it in the interview:** Two pointers for palindrome and a dictionary for counts, both linear time.
  > ❓ **Likely follow-up:** How to handle Tamil text correctly? Iterate text elements with StringInfo.
Find the first non repeating character :: Compare them side by side:
  > `char? FirstUnique(string s) {`
  > `var count = new Dictionary<char, int>();`
  > `foreach (var c in s) count[c] = count.GetValueOrDefault(c) + 1;`
  > `foreach (var c in s) if (count[c] == 1) return c;`
  > `return null;`
  > `}`
  > Simple: Two passes, linear time. A nested loop would be quadratic.
  > 🎤 **Say it in the interview:** Count first, then return the first with count one.
  > ❓ **Likely follow-up:** Space cost? Proportional to the number of distinct characters.
Two sum :: Compare them side by side:
  > `(int, int)? TwoSum(int[] a, int target) {`
  > `var seen = new Dictionary<int, int>();`
  > `for (var i = 0; i < a.Length; i++) {`
  > `if (seen.TryGetValue(target - a[i], out var j)) return (j, i);`
  > `seen[a[i]] = i;`
  > `}`
  > Simple: For each number ask: have I already seen its partner?
  > 🎤 **Say it in the interview:** A single pass with a dictionary of value to index.
  > ❓ **Likely follow-up:** If the array is sorted? Use two pointers with no extra memory.
Call several APIs in parallel with a timeout :: Compare them side by side:
  > `using var cts = new CancellationTokenSource(TimeSpan.FromSeconds(5));`
  > `var userTask = http.GetFromJsonAsync<User>($"users/{id}", cts.Token);`
  > `var ordersTask = http.GetFromJsonAsync<List<Order>>($"users/{id}/orders", cts.Token);`
  > `await Task.WhenAll(userTask, ordersTask);`
  > `var page = new Page(await userTask, await ordersTask);`
  > Simple: Start both before awaiting, so the total time is the slower one, not the sum.
  > 🎤 **Say it in the interview:** Start the tasks, await them together and cancel on timeout.
  > ❓ **Likely follow-up:** How to show partial results if one fails? Catch per call.
Build a decorator for a repository :: Compare them side by side:
  > `public class CachedProducts(IProducts inner, IMemoryCache cache) : IProducts {`
  > `public Task<Product?> GetAsync(int id) =>`
  > `cache.GetOrCreateAsync($"p:{id}", e => {`
  > `e.AbsoluteExpirationRelativeToNow = TimeSpan.FromMinutes(5);`
  > `return inner.GetAsync(id);`
  > `});`
  > Simple: Caching is added without touching the database class: the open closed principle in practice.
  > 🎤 **Say it in the interview:** The decorator implements the same interface and wraps the real one.
  > ❓ **Likely follow-up:** What must happen on update? Remove the cached entry.
SQL: monthly sales with running total :: Compare them side by side:
  > `WITH m AS (`
  > `SELECT DATEFROMPARTS(YEAR(OrderDate), MONTH(OrderDate), 1) AS MonthStart, SUM(Total) AS Sales`
  > `FROM Orders`
  > `GROUP BY DATEFROMPARTS(YEAR(OrderDate), MONTH(OrderDate), 1)`
  > `)`
  > `SELECT MonthStart, Sales, SUM(Sales) OVER (ORDER BY MonthStart) AS Running`
  > Simple: Aggregate first, then apply the window over the monthly rows.
  > 🎤 **Say it in the interview:** A CTE for monthly totals and a windowed sum for the running figure.
  > ❓ **Likely follow-up:** Months with no sales? Join to a calendar table.
SQL: employees who earn more than their manager :: Compare them side by side:
  > `SELECT e.Name`
  > `FROM Emp e`
  > `JOIN Emp m ON m.Id = e.ManagerId`
  > `WHERE e.Salary > m.Salary;`
  > Simple: A self join: the same table plays two roles, so give each an alias.
  > 🎤 **Say it in the interview:** Join employees to their managers and compare salaries.
  > ❓ **Likely follow-up:** What about employees with no manager? The inner join excludes them. CHAPTER 24
