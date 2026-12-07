# Book · Advanced: EF Core and SQL
track: dotnet
order: 49
tags: book
source: Shan's .NET Book (Books section)

What are the entity states and how does change tracking work? :: Compare them side by side:
  > _**State**: On SaveChanges_
  > **Added**: INSERT
  > **Modified**: UPDATE
  > **Deleted**: DELETE
  > **Unchanged**: nothing
  > **Detached**: not tracked
  > Simple: When EF loads an entity it keeps a snapshot of the original values. On save it compares and updates only what changed. Think of a teacher keeping a photocopy of your answer sheet to spot edits.
  > 🎤 **Say it in the interview:** The context tracks each entity's state and generates SQL for the changes at SaveChanges.
  > ❓ **Likely follow-up:** How do you see the states? Through ChangeTracker.
When do you use AsNoTracking? :: For read only queries.
  > `var list = await db.Products.AsNoTracking().Where(p => p.Active).ToListAsync();`
  > Simple: Tracking costs memory and time for snapshots you will never use. If you change a no tracking entity and call save, nothing happens.
  > 🎤 **Say it in the interview:** AsNoTracking skips change tracking to speed up reads.
  > ❓ **Likely follow-up:** Do projections to DTOs get tracked? Not the DTOs themselves.
Include, projection and split queries :: Compare them side by side:
  > `db.Orders.Include(o => o.Lines).Include(o => o.Payments).AsSplitQuery();`
  > `db.Orders.Select(o => new OrderRow(o.Id, o.Lines.Sum(l => l.Price)));`
  > Simple: Two collection includes in one SQL query multiply rows: 10 lines and 5 payments give 50 rows (a cartesian explosion). Split queries run separate statements, but data may change between them. Projection fetches only what you need and is often best.
  > 🎤 **Say it in the interview:** Include loads related graphs, split queries avoid row multiplication and projections minimise data.
  > ❓ **Likely follow-up:** How do you see the SQL? Logging or ToQueryString.
How do you handle optimistic concurrency in EF Core? :: Compare them side by side:
  > `public class Account { public int Id { get; set; } public decimal Balance { get; set; }`
  > `[Timestamp] public byte[] Version { get; set; } = []; }`
  > `try { await db.SaveChangesAsync(); }`
  > `catch (DbUpdateConcurrencyException) { /* reload, merge or tell the user */ }`
  > Simple: The update includes the old version in its WHERE clause. If someone else saved first, zero rows match and EF throws.
  > 🎤 **Say it in the interview:** A concurrency token makes stale updates fail so they can be resolved.
  > ❓ **Likely follow-up:** What is pessimistic locking? Locking rows while working so others wait.
How do transactions work in EF Core? :: SaveChanges is already atomic. For several saves use an explicit transaction.
  > `await using var tx = await db.Database.BeginTransactionAsync();`
  > `db.Orders.Add(order); await db.SaveChangesAsync();`
  > `await db.Stock.Where(s => s.Id == id).ExecuteUpdateAsync(s => s.SetProperty(x => x.Qty, x => x.Qty - 1));`
  > `await tx.CommitAsync();`
  > Simple: Keep transactions short: do not call external APIs while holding one. With connection retry enabled, wrap the whole transaction in the execution strategy.
  > 🎤 **Say it in the interview:** One SaveChanges is transactional; multiple operations use an explicit transaction.
  > ❓ **Likely follow-up:** What happens if you do not commit? It rolls back on dispose.
What are ExecuteUpdate and ExecuteDelete? :: Bulk change without loading entities.
  > `await db.Carts.Where(c => c.UpdatedAt < cutoff).ExecuteDeleteAsync();`
  > Simple: One SQL statement instead of loading thousands of rows. They bypass change tracking and SaveChanges interceptors, so audit logic there will not run.
  > 🎤 **Say it in the interview:** They issue set based SQL directly, efficiently, outside the change tracker.
  > ❓ **Likely follow-up:** Are tracked entities updated in memory? No.
How do migrations work and how do you deploy them safely? :: Compare them side by side:
  > `dotnet ef migrations add AddPhone`
  > `dotnet ef migrations script --idempotent -o migrate.sql`
  > _**change model**: add · review SQL · apply in_
  > `migration              pipeline`
  > Simple: Review generated SQL: a rename may appear as drop and add, losing data. For zero downtime use expand then contract: add the new column, deploy code that writes both, backfill, then remove the old one later.
  > 🎤 **Say it in the interview:** Migrations version the schema; in production I apply reviewed scripts or bundles as a separate step.
  > ❓ **Likely follow-up:** Where does EF record applied migrations? In the migrations history table.
How do you configure relationships and the model? :: Compare them side by side:
  > `b.Entity<Order>(e => {`
  > `e.HasKey(o => o.Id);`
  > `e.Property(o => o.Total).HasPrecision(18, 2);`
  > `e.HasMany(o => o.Lines).WithOne().HasForeignKey(l => l.OrderId).OnDelete(DeleteBehavior.Cascade);`
  > `e.HasIndex(o => new { o.CustomerId, o.CreatedAt });`
  > `});`
  > Simple: Conventions cover simple cases, attributes add hints and the Fluent API has full control. Large models use one configuration class per entity.
  > 🎤 **Say it in the interview:** Conventions, data annotations and Fluent API, with Fluent taking precedence.
  > ❓ **Likely follow-up:** Why set precision on decimal? To avoid silent truncation or warnings.
What are global query filters and soft delete? :: Compare them side by side:
  > `b.Entity<User>().HasQueryFilter(u => !u.IsDeleted);`
  > `db.Users.IgnoreQueryFilters();`
  > Simple: Soft delete marks rows instead of removing them. Remember unique indexes must then ignore deleted rows (a filtered index) and reports may need the filter off.
  > 🎤 **Say it in the interview:** Query filters apply conditions automatically, useful for soft delete and tenancy.
  > ❓ **Likely follow-up:** What did EF Core 10 add? Named filters that can be disabled individually.
What are owned and complex types? :: Value objects stored inside the owner's table or as JSON.
  > `public record Address(string Line, string City);`
  > `b.Entity<Customer>().ComplexProperty(c => c.Address);`
  > Simple: An address has no identity of its own, so it does not need its own table and key.
  > 🎤 **Say it in the interview:** They map value objects that belong to an entity.
  > ❓ **Likely follow-up:** Entity versus value object? An entity has identity; a value object is defined by its values.
How does EF Core store JSON? :: A property or owned graph can be mapped to a JSON column and queried with LINQ.
  > `b.Entity<Product>().OwnsOne(p => p.Specs, s => s.ToJson());`
  > `db.Products.Where(p => p.Specs.Color == "red");`
  > Simple: Good for flexible attributes. Data you filter heavily or join on is usually better as columns.
  > 🎤 **Say it in the interview:** EF maps objects to JSON columns with LINQ querying, suited to semi structured data.
  > ❓ **Likely follow-up:** Which database type is new for this? SQL Server's native JSON type, supported from EF Core 10.
What are compiled queries and context pooling? :: Compare them side by side:
  > `static readonly Func<AppDb, int, Task<User?>> ById =`
  > `EF.CompileAsyncQuery((AppDb db, int id) => db.Users.FirstOrDefault(u => u.Id == id));`
  > `services.AddDbContextPool<AppDb>(o => o.UseSqlServer(cs));`
  > Simple: Compiling skips repeated LINQ translation work; pooling reuses context instances. Both help only very busy paths. A pooled context must not keep your own per request state.
  > 🎤 **Say it in the interview:** Compiled queries and pooling reduce overhead on hot paths.
  > ❓ **Likely follow-up:** Measure first? Yes, query time usually dominates.
How do you run raw SQL safely? :: Compare them side by side:
  > `var users = db.Users.FromSql($"SELECT * FROM Users WHERE City = {city}").ToList();`
  > Simple: Although it looks like string interpolation, FromSql turns values into parameters. FromSqlRaw with your own concatenation is dangerous.
  > 🎤 **Say it in the interview:** Use FromSql with interpolated parameters; never concatenate user input into raw SQL.
  > ❓ **Likely follow-up:** Can parameters replace a table name? No, whitelist identifiers.
How do you find and fix a slow EF query? :: Compare them side by side:
  > _**log SQL**: read plan · check N+1 · add index or · measure_
  > `and columns      rewrite`
  > Simple: Look for too many queries, loading whole entities, client side work, missing pagination and missing indexes. Turn on command logging with timings, or use the database's query store.
  > 🎤 **Say it in the interview:** Inspect generated SQL and its plan, then fix query shape and indexing.
  > ❓ **Likely follow-up:** What does EF do if it cannot translate a Where? Throws, rather than silently filtering in memory.
How do DbContext lifetime problems appear? :: "A second operation was started on this context" or growing memory.
  > `var users = db.Users.ToListAsync();`
  > `var orders = db.Orders.ToListAsync(); // error: same context in parallel`
  > Simple: Await one at a time, or use IDbContextFactory to create separate contexts for parallel work. A long lived context keeps tracking more and more entities.
  > 🎤 **Say it in the interview:** One context per unit of work and no concurrent use.
  > ❓ **Likely follow-up:** Which service creates contexts on demand? IDbContextFactory.
Should you add a repository over EF Core? :: DbSet already acts as a repository and DbContext as a unit of work.
  > Simple: A repository helps when queries are complex and reused, when you want to hide persistence from the domain, or must support another store. A generic repository that only forwards calls adds nothing. Give the trade off, not a slogan.
  > 🎤 **Say it in the interview:** Only when it adds real abstraction; otherwise I use the context directly in handlers or services.
  > ❓ **Likely follow-up:** How do you test without a repository? Integration tests with a real database in a container.
What are interceptors and how do you add auditing? :: Compare them side by side:
  > `public override int SaveChanges() {`
  > `foreach (var e in ChangeTracker.Entries<IAudited>().Where(e => e.State == EntityState.Modified))`
  > `e.Entity.UpdatedAt = DateTime.UtcNow;`
  > `return base.SaveChanges();`
  > `}`
  > Simple: Override the async version too. Interceptors do the same in a reusable class. Database features such as temporal tables keep history even for changes made outside the app.
  > 🎤 **Say it in the interview:** Audit fields in SaveChanges or an interceptor, or temporal tables for full history.
  > ❓ **Likely follow-up:** What is a temporal table? A SQL Server table that keeps previous row versions automatically.
How do you insert 100,000 rows efficiently? :: Batch, or use bulk copy.
  > `using var bulk = new SqlBulkCopy(connection) { DestinationTableName = "Items", BatchSize = 5000 };`
  > `await bulk.WriteToServerAsync(table);`
  > Simple: Adding all to one context makes tracking heavy. Insert in chunks with a fresh context, or use bulk copy for the largest loads. Consider indexes and log growth.
  > 🎤 **Say it in the interview:** Bulk copy for large volumes, batched saves with short lived contexts for moderate ones.
  > ❓ **Likely follow-up:** What does table valued parameter do? Passes many rows to a procedure in one call.
What is connection resiliency? :: Compare them side by side:
  > `o.UseSqlServer(cs, sql => sql.EnableRetryOnFailure());`
  > Simple: Cloud databases have brief, normal failures. Retrying them hides the blip. If a commit result is unknown, make the operation idempotent.
  > 🎤 **Say it in the interview:** Enable retry on transient failures and design writes to tolerate repetition.
  > ❓ **Likely follow-up:** What is a transient fault? A temporary error that succeeds on retry.
How are inheritance mappings done? :: Compare them side by side:
  > _**Strategy**: Storage_
  > **TPH**: one table with a discriminator (default)
  > **TPT**: a table per type, joined
  > **TPC**: a table per concrete type
  > Simple: TPH is usually fastest but has nullable columns. TPT is tidy but needs joins.
  > 🎤 **Say it in the interview:** EF Core supports TPH, TPT and TPC; I default to TPH.
  > ❓ **Likely follow-up:** What is the discriminator? A column that says which type a row is.
What is a shadow property? :: A column EF knows about but your class does not declare.
  > `b.Entity<Order>().Property<DateTime>("CreatedAt");`
  > `db.Orders.OrderBy(o => EF.Property<DateTime>(o, "CreatedAt"));`
  > Simple: Foreign keys are often shadow properties when you only declare the navigation.
  > 🎤 **Say it in the interview:** Shadow properties exist in the EF model and database but not in the CLR class.
  > ❓ **Likely follow-up:** Where is their value kept? In the change tracker.
What are window functions? :: Calculations across related rows without grouping them away.
  > `SELECT Name, DeptId, Salary,`
  > `RANK() OVER (PARTITION BY DeptId ORDER BY Salary DESC) AS DeptRank,`
  > `SUM(Salary) OVER (PARTITION BY DeptId) AS DeptTotal`
  > `FROM Emp;`
  > Simple: GROUP BY collapses rows into one per group; a window keeps every row and adds the group figure beside it.
  > 🎤 **Say it in the interview:** Window functions compute rankings and aggregates over partitions while keeping rows.
  > ❓ **Likely follow-up:** How do you get a running total? SUM with OVER and ORDER BY.
How do LAG and LEAD help? :: Read the previous or next row.
  > `SELECT Day, Sales, Sales - LAG(Sales) OVER (ORDER BY Day) AS Change FROM Daily;`
  > Simple: Without them you would join the table to itself. They are common in "compare with yesterday" questions.
  > 🎤 **Say it in the interview:** LAG and LEAD access neighbouring rows in an ordered set.
  > ❓ **Likely follow-up:** What is returned for the first row with LAG? NULL, unless you give a default.
How do you read an execution plan? :: Read the operators, find the costly ones and compare estimated with actual rows.
  > _**Operator**: Meaning_
  > **Index Seek**: direct lookup, usually good
  > **Index or Table Scan**: reads everything
  > **Key Lookup**: extra trip for missing columns
  > **Hash or Nested Loop Join**: how rows are matched
  > Simple: A scan is not always bad on a small table. Large gaps between estimate and actual point to stale statistics or parameter sniffing.
  > 🎤 **Say it in the interview:** I look for scans, lookups, expensive sorts and bad row estimates.
  > ❓ **Likely follow-up:** What shows logical reads? SET STATISTICS IO ON.
What makes a query non sargable? :: The index cannot be used to seek. WHERE YEAR(CreatedAt) = 2026 -- bad WHERE CreatedAt >= '2026-01-01' AND CreatedAt < '2027-01-01' -- good
  > _**WHERE Name LIKE '%an'**: -- leading wildcard: scan_
  > Simple: An index is sorted by the stored value. Once you transform the column, that order no longer helps. Type mismatches that force conversion have the same effect.
  > 🎤 **Say it in the interview:** Functions on columns, leading wildcards and implicit conversions prevent index seeks.
  > ❓ **Likely follow-up:** Name a type mismatch example. Comparing a varchar column with an nvarchar parameter.
What are isolation levels and their problems? :: Compare them side by side:
  > _**Level**: Dirty read · Non repeatable · Phantom_
  > **Read uncommitted**: yes · yes · yes
  > **Read committed**: no · yes · yes
  > **Repeatable read**: no · no · yes
  > **Serializable**: no · no · no
  > **Snapshot**: no · no · no
  > Simple: Stricter means more correct and more waiting. Snapshot reads an earlier consistent version instead of blocking. NOLOCK allows dirty and even duplicated reads, so do not use it casually.
  > 🎤 **Say it in the interview:** Higher isolation prevents more anomalies at a cost in concurrency; row versioning reduces reader blocking.
  > ❓ **Likely follow-up:** What is the SQL Server default? Read committed.
How do deadlocks happen in a database and how do you handle :: Compare them side by side:
  > `T1 locks A`
  > `T2 locks B`
  > `T1 waits B`
  > `T2 waits A`
  > `one is chosen`
  > `as victim`
  > Simple: Access tables in the same order, keep transactions short, index so fewer rows are locked and retry the victim (error 1205). The deadlock graph shows who held what.
  > 🎤 **Say it in the interview:** I analyse the deadlock graph, make access order consistent, shorten transactions and retry.
  > ❓ **Likely follow-up:** Blocking or deadlock: difference? Blocking eventually ends; a deadlock never does without intervention.
How do you design indexes well? :: Serve the common queries; avoid too many.
  > Simple: Consider filter columns, order of keys, included columns and filtered indexes for a common subset. Each index slows writes and takes space, so remove unused ones. Random GUIDs as a clustered key cause page splits; sequential values behave better.
  > 🎤 **Say it in the interview:** Index for real query patterns, cover hot queries and prune unused indexes.
  > ❓ **Likely follow-up:** What is a filtered index? An index on only rows matching a condition.
int, GUID or sequential GUID keys? :: sequential GUID (v7) ordered and unique 16 bytes var id = Guid.CreateVersion7();
  > _**Key**: Good · Watch_
  > **int, bigint**: small, ordered · guessable, needs database
  > **random GUID**: create anywhere · large, fragments index
  > Simple: Guessable ids are not a security problem if you authorise properly, but many teams avoid exposing counts through them.
  > 🎤 **Say it in the interview:** I choose by distribution needs and index behaviour; version 7 GUIDs give ordering with uniqueness.
  > ❓ **Likely follow-up:** Which .NET version added CreateVersion7? .NET 9.
What is partitioning and sharding? :: Partitioning splits one table within a database, often by date. Sharding spreads data across databases.
  > Simple: Partitioning eases maintenance and can skip irrelevant parts. Sharding scales writes but makes cross shard queries and transactions hard, so choose the shard key very carefully.
  > 🎤 **Say it in the interview:** Partitioning divides data inside one database; sharding distributes it across several.
  > ❓ **Likely follow-up:** What makes a bad shard key? One that sends most traffic to one shard.
When would you choose NoSQL? :: Compare them side by side:
  > _**Need**: Choice_
  > **strong relations, transactions**: relational
  > **flexible documents, huge scale**: document store (Cosmos DB)
  > **fast key lookup**: Redis
  > **relationships traversal**: graph
  > Simple: In Cosmos DB the partition key decides cost and scale; model around your queries, often embedding related data.
  > 🎤 **Say it in the interview:** I choose by access patterns and consistency needs rather than fashion.
  > ❓ **Likely follow-up:** What is eventual consistency? Copies agree after a short delay.
How do read replicas and consistency interact? :: Replicas serve reads but may lag behind.
  > Simple: A user saves a profile, the next page reads from a replica and shows the old name. Fix by reading from the primary right after writes, or tolerating delay where it does not matter.
  > 🎤 **Say it in the interview:** Replicas scale reads but introduce lag that the design must account for.
  > ❓ **Likely follow-up:** Do replicas scale writes? No.
How do you remove duplicates and keep the latest? :: Compare them side by side:
  > `WITH r AS (`
  > `SELECT *, ROW_NUMBER() OVER (PARTITION BY Email ORDER BY CreatedAt DESC) AS rn`
  > `FROM Users)`
  > `DELETE FROM r WHERE rn > 1;`
  > Simple: Test with a SELECT first, run inside a transaction and then add a unique constraint so it cannot happen again.
  > 🎤 **Say it in the interview:** Number rows per duplicate group ordered by recency and delete those beyond the first.
  > ❓ **Likely follow-up:** What if child rows reference them? Repoint them before deleting.
Find customers who ordered in every month of a year :: Compare them side by side:
  > `SELECT CustomerId`
  > `FROM Orders`
  > `WHERE OrderDate >= '2026-01-01' AND OrderDate < '2027-01-01'`
  > `GROUP BY CustomerId`
  > `HAVING COUNT(DISTINCT MONTH(OrderDate)) = 12;`
  > Simple: The trick in "every" questions is to count distinct values and compare with the total expected.
  > 🎤 **Say it in the interview:** Group by customer and require twelve distinct months.
  > ❓ **Likely follow-up:** Why a range filter instead of YEAR()? So an index can be used.
Second highest salary per department :: Compare them side by side:
  > `SELECT DeptId, Name, Salary FROM (`
  > `SELECT *, DENSE_RANK() OVER (PARTITION BY DeptId ORDER BY Salary DESC) AS r FROM Emp`
  > `) x WHERE r = 2;`
  > Simple: Ask whether ties count. DENSE_RANK treats equal top salaries as one rank, so the second means the next distinct amount.
  > 🎤 **Say it in the interview:** Partition by department, dense rank by salary and take rank two.
  > ❓ **Likely follow-up:** What if a department has one salary only? It returns no row for it.
Pivot rows into columns :: Compare them side by side:
  > `SELECT CustomerId,`
  > `SUM(CASE WHEN Status = 'Paid' THEN Total ELSE 0 END) AS Paid,`
  > `SUM(CASE WHEN Status = 'Open' THEN Total ELSE 0 END) AS Pending`
  > `FROM Orders GROUP BY CustomerId;`
  > Simple: Conditional aggregation works in every database. SQL Server also has a PIVOT operator, but this form is easier to read and extend.
  > 🎤 **Say it in the interview:** I use SUM with CASE inside a GROUP BY.
  > ❓ **Likely follow-up:** How do you count instead? SUM of 1 or 0, or COUNT with CASE returning NULL otherwise.
How does NULL behave in SQL? :: NULL means unknown, so comparisons with it are neither true nor false. SELECT COALESCE(Phone, 'none') FROM Users;
  > _**WHERE x = NULL**: -- never matches_
  > **WHERE x IS NULL**: -- correct
  > Simple: NOT IN with a list containing NULL returns nothing, a famous trap. COUNT(column) ignores NULLs; COUNT(*) counts rows.
  > 🎤 **Say it in the interview:** SQL uses three valued logic, so I use IS NULL, COALESCE and NOT EXISTS.
  > ❓ **Likely follow-up:** Does AVG include NULLs? No.
What is a temp table, table variable and CTE? :: Compare them side by side:
  > _**Item**: Stored · Index and statistics_
  > **temp table**: tempdb · yes
  > **table variable**: tempdb · limited statistics
  > **CTE**: not stored · uses base tables
  > Simple: For large intermediate results used more than once, a temp table usually performs better.
  > 🎤 **Say it in the interview:** Temp tables for larger reused results, table variables for small sets and CTEs for readability.
  > ❓ **Likely follow-up:** Is a CTE evaluated once if referenced twice? Not necessarily.
How do you protect sensitive data in a database? :: Least privilege accounts, encryption at rest and in transit, column encryption or masking and auditing.
  > Simple: The application account should not be able to drop tables. Masking hides data from casual viewing but is not strong protection by itself.
  > 🎤 **Say it in the interview:** Layered controls: access rights, encryption, masking where useful and audit.
  > ❓ **Likely follow-up:** What is TDE? Transparent encryption of the database files.
What is the difference between OLTP schema and reporting :: Transactional schemas are normalised; reporting ones are often star schemas with a fact table and dimension tables.
  > `Sales fact`
  > _**Date**: Product · Store · Customer_
  > Simple: Running heavy reports on the live database slows users. Copy data to a replica or warehouse instead.
  > 🎤 **Say it in the interview:** OLTP favours normalised writes; analytics favours denormalised star schemas.
  > ❓ **Likely follow-up:** What is in a fact table? Measures and keys to dimensions.
How do you implement full text or vector search from .NET? :: Full text search finds words; vector search finds similar meaning using embeddings.
  > _**text**: embedding · store vector · query vector · nearest_
  > `model                               matches`
  > Simple: LIKE '%word%' scans and has no ranking. EF Core 10 supports vector types on supporting databases, and EF Core 11 improves hybrid search that combines both.
  > 🎤 **Say it in the interview:** Full text indexes for keyword search, vectors for semantic similarity, often combined.
  > ❓ **Likely follow-up:** Which PostgreSQL extension stores vectors? pgvector.
How do you use PostgreSQL with EF Core? :: Compare them side by side:
  > `services.AddDbContext<AppDb>(o => o.UseNpgsql(cs));`
  > Simple: Differences to remember: identifiers fold to lower case unless quoted, text comparison is case sensitive by default and timestamptz expects UTC values.
  > 🎤 **Say it in the interview:** Use the Npgsql provider, keeping in mind its type and case behaviour.
  > ❓ **Likely follow-up:** What is the SQL Server TOP equivalent? LIMIT.
What is parameter sniffing and how do you deal with it? :: A plan built for one parameter value is reused for very different ones.
  > Simple: One customer has 10 orders, another 10 million; one plan cannot suit both. Options: better indexes, OPTION (RECOMPILE) for that query, or plan features in the database's query store.
  > 🎤 **Say it in the interview:** It is plan reuse that fits badly; I confirm with actual plans and apply targeted fixes.
  > ❓ **Likely follow-up:** Why not recompile everything? Compilation costs CPU.
How do you design a many to many relationship with extra data? :: Make the join an entity.
  > `public class Enrolment { public int StudentId; public int CourseId; public DateOnly JoinedOn; }`
  > `b.Entity<Enrolment>().HasKey(e => new { e.StudentId, e.CourseId });`
  > Simple: EF can create a hidden join table automatically, but once the link has its own facts (date, grade) you need the class.
  > 🎤 **Say it in the interview:** Model the join table as an entity with a composite key.
  > ❓ **Likely follow-up:** What stops duplicate enrolment? The composite primary key.
How do you handle money and stock updates under concurrency? :: Make the check and change one statement.
  > `UPDATE Stock SET Qty = Qty - 1 WHERE ProductId = @id AND Qty >= 1;`
  > `-- affected rows 0 means sold out`
  > Simple: Reading the quantity, checking in C# and then writing lets two buyers both pass the check for the last item.
  > 🎤 **Say it in the interview:** Use an atomic conditional update, or optimistic concurrency, so overselling cannot happen.
  > ❓ **Likely follow-up:** How in EF Core? Where with ExecuteUpdateAsync, then check the count.
How do you test data access code? :: Against the real database engine, in a container.
  > `var pg = new PostgreSqlBuilder().Build();`
  > `await pg.StartAsync();`
  > Simple: The EF in memory provider ignores constraints and translation limits, so tests pass while production fails.
  > 🎤 **Say it in the interview:** Integration tests with Testcontainers and a clean database per run.
  > ❓ **Likely follow-up:** How do you keep tests independent? Reset data or use a transaction rollback.
What is a covering index and included columns? :: An index that holds every column the query needs.
  > `CREATE INDEX IX ON Orders(CustomerId) INCLUDE (Total, CreatedAt);`
  > Simple: Key columns are used to search and sort; included columns just ride along, avoiding a lookup into the table.
  > 🎤 **Say it in the interview:** A covering index answers a query alone; INCLUDE adds non key columns.
  > ❓ **Likely follow-up:** What is the trade off? A larger index and slower writes.
How do you archive or delete very large amounts of data? :: In small batches.
  > `WHILE 1 = 1 BEGIN`
  > `DELETE TOP (5000) FROM Logs WHERE CreatedAt < '2025-01-01';`
  > `IF @@ROWCOUNT = 0 BREAK;`
  > `END`
  > Simple: One huge delete holds locks and grows the log. Batches let other work continue. Partition switching is faster still for date based data.
  > 🎤 **Say it in the interview:** Batched deletes or partition management to limit locking and log growth.
  > ❓ **Likely follow-up:** Why index the filter column? So each batch does not scan the table.
What do you check when "the database is slow"? :: Compare them side by side:
  > _**confirm which**: waits and · plans and · resource · recent_
  > `queries      blocking    indexes    limits      changes`
  > Simple: Start with evidence: query store, top consumers, wait statistics and blocking. Ask what changed: a release, data volume or statistics. Scaling up is the last step, not the first.
  > 🎤 **Say it in the interview:** Identify the offending queries and waits, check blocking, plans and resources, then fix and verify.
  > ❓ **Likely follow-up:** What does high PAGEIOLATCH suggest? Reading much data from disk, often missing indexes. CHAPTER 21
