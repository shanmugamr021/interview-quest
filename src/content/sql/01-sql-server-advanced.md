# SQL Server Performance & Design

## Q: What is the difference between a clustered and a nonclustered index?
id: sql-001
level: advanced
tags: indexes
- [ ] A table can have many clustered indexes
- [x] The clustered index defines the physical order of the table's data pages (one per table); nonclustered indexes are separate structures with keys plus a pointer (clustered key or RID) back to the row
- [ ] Nonclustered indexes store the full row always
- [ ] Clustered indexes cannot be unique

### Explanation
- **Clustered**: the B-tree leaf level **is** the data. One per table. Choose a narrow, unique, static, ever-increasing key (e.g. `INT IDENTITY`) to avoid page splits and fat nonclustered indexes.
- **Nonclustered**: B-tree with index keys; leaf holds the clustered key as a row locator. If a query needs columns not in the index, SQL does a **key lookup** per row.

```mermaid
flowchart TB
    NC[Nonclustered index on Email] -- key lookup via ClaimId --> CI[Clustered index on ClaimId: full rows]
```

Random GUID clustered keys cause fragmentation; use `NEWSEQUENTIALID()` or keep GUID as a nonclustered unique key.

## Q: What is a covering index and how does `INCLUDE` help?
id: sql-002
level: advanced
tags: indexes, performance
- [ ] An index that covers all tables in the database
- [x] An index containing all columns a query needs so SQL Server avoids key lookups; INCLUDE adds non-key columns at the leaf level without widening the key
- [ ] An index that is encrypted
- [ ] A clustered index on every column

### Explanation
```sql
-- Query
SELECT ClaimId, Status, Amount FROM Claims WHERE CustomerId = @c AND Status = 'Open';

-- Covering index
CREATE NONCLUSTERED INDEX IX_Claims_Customer_Status
ON Claims (CustomerId, Status)
INCLUDE (Amount);
```

Key columns are used for seeking/sorting (order matters: equality columns first, then range). INCLUDE columns are only stored at the leaf, keeping the B-tree small. Trade-off: every index slows INSERT/UPDATE/DELETE and uses storage, so index for the most important queries only.

## Q: What is a SARGable predicate?
id: sql-003
level: advanced
tags: query-optimization
- [ ] A predicate that uses a stored procedure
- [x] A predicate that lets the optimizer use an index seek, which means no functions or calculations wrapped around the indexed column
- [ ] Any WHERE clause with OR
- [ ] A predicate on a temporary table

### Explanation
```sql
-- Non-SARGable: function on column forces a scan
WHERE YEAR(CreatedAt) = 2026
WHERE LEFT(Email, 4) = 'shan'
WHERE Amount * 1.18 > 1000

-- SARGable rewrites
WHERE CreatedAt >= '2026-01-01' AND CreatedAt < '2027-01-01'
WHERE Email LIKE 'shan%'
WHERE Amount > 1000 / 1.18
```

Also non-SARGable: implicit conversions (comparing `VARCHAR` column to `NVARCHAR` parameter), leading wildcards (`LIKE '%abc'`). Check the execution plan for **Index Scan** vs **Index Seek** and implicit-conversion warnings.

## Q: What is parameter sniffing and how do you deal with it?
id: sql-004
level: expert
tags: execution-plans, parameter-sniffing
- [ ] Hackers reading query parameters
- [x] SQL Server compiles a plan using the first parameter values; that cached plan may be bad for other values with very different data distribution
- [ ] Parameters being logged in plain text
- [ ] An error with NULL parameters

### Explanation
Example: `GetClaims @CustomerId` first called for a customer with 5 rows (index seek + lookups plan). Later a customer with 2 million rows reuses that plan and is very slow.

Options:
- `OPTION (RECOMPILE)` for infrequent queries with skewed data.
- `OPTION (OPTIMIZE FOR (@CustomerId UNKNOWN))` or a specific value.
- Split procedures for different cases; better indexes/statistics.
- **Query Store** to identify regressed plans and **force** a good plan.
- SQL Server 2022 **Parameter Sensitive Plan optimization** keeps multiple plans per parameter range automatically (compat level 160).

## Q: How do you read an execution plan to find a performance problem?
id: sql-005
level: advanced
tags: execution-plans
- [ ] Only look at the total cost percentage
- [x] Look for expensive operators (scans on large tables, key lookups, sorts, hash spills), big differences between estimated and actual rows, warnings (implicit conversion, spills, missing index) and high reads
- [ ] Execution plans are only for DBAs
- [ ] Plans show only the final row count

### Explanation
Use **actual execution plan** + `SET STATISTICS IO, TIME ON`.

Red flags:
- **Table/Clustered index scan** on large tables where a seek was expected.
- **Key Lookup** with many executions: make the index covering.
- **Estimated vs actual rows** far apart: stale statistics, table variables, parameter sniffing, functions.
- **Sort / Hash Match spills** to tempdb (memory grant warnings).
- **Implicit conversion** warnings.
- Parallelism skew, `Nested Loops` over large inputs.

Then fix the query (SARGable, fewer columns), indexes, or statistics (`UPDATE STATISTICS`).

## Q: What are SQL Server transaction isolation levels and what does READ COMMITTED SNAPSHOT change?
id: sql-006
level: expert
tags: transactions, isolation, concurrency
- [ ] All levels behave identically
- [x] Levels range from READ UNCOMMITTED (dirty reads) to SERIALIZABLE (no phantoms); RCSI makes READ COMMITTED use row versions in tempdb so readers don't block writers and writers don't block readers
- [ ] RCSI disables transactions
- [ ] NOLOCK is the recommended production setting

### Explanation
| Level | Dirty read | Non-repeatable read | Phantom |
| --- | --- | --- | --- |
| READ UNCOMMITTED / NOLOCK | yes | yes | yes |
| READ COMMITTED (default) | no | yes | yes |
| REPEATABLE READ | no | no | yes |
| SERIALIZABLE | no | no | no |
| SNAPSHOT | no | no | no (update conflicts raise error) |

**RCSI** (`ALTER DATABASE x SET READ_COMMITTED_SNAPSHOT ON`, default in Azure SQL) gives each statement a consistent snapshot via **row versioning**. Massive reduction in blocking. `NOLOCK` can return dirty, duplicated or missing rows: avoid it in business logic.

## Q: How do you diagnose and prevent deadlocks?
id: sql-007
level: expert
tags: deadlocks, locking
- [ ] Deadlocks cannot be diagnosed
- [x] Capture the deadlock graph (system_health Extended Events), then fix by accessing objects in a consistent order, keeping transactions short, adding proper indexes, using RCSI, and retrying the victim transaction
- [ ] Increase the server's RAM only
- [ ] Always use NOLOCK

### Explanation
A deadlock: transaction A holds lock 1 and wants lock 2; B holds lock 2 and wants lock 1. SQL Server picks a **victim** (error 1205).

```mermaid
flowchart LR
    A[Tx A: holds Orders row] -- waits for --> B2[Customers row held by Tx B]
    B[Tx B: holds Customers row] -- waits for --> A2[Orders row held by Tx A]
```

Prevention:
- Access tables in the **same order** in every code path.
- **Short transactions**; no user interaction or HTTP calls inside them.
- **Indexes** so updates touch fewer rows (scans lock more).
- RCSI to remove reader/writer blocking.
- Application **retry** on 1205 (EF Core `EnableRetryOnFailure` handles transient errors).

## Q: When do you use window functions, and what does this query return?
id: sql-008
level: advanced
tags: window-functions, t-sql
- [ ] Window functions only work with GROUP BY
- [x] They calculate across related rows without collapsing them: e.g. ROW_NUMBER() OVER (PARTITION BY CustomerId ORDER BY CreatedAt DESC) = 1 gives each customer's latest order
- [ ] They are only for Windows Server
- [ ] They return one row per partition always

### Explanation
```sql
WITH ranked AS (
  SELECT o.*,
         ROW_NUMBER() OVER (PARTITION BY CustomerId ORDER BY CreatedAt DESC) AS rn,
         SUM(Amount)  OVER (PARTITION BY CustomerId) AS CustomerTotal,
         LAG(Amount)  OVER (PARTITION BY CustomerId ORDER BY CreatedAt) AS PrevAmount
  FROM Orders o
)
SELECT * FROM ranked WHERE rn = 1;
```

- `ROW_NUMBER`, `RANK`, `DENSE_RANK` for top-N per group (RANK leaves gaps on ties, DENSE_RANK does not).
- `LAG`/`LEAD` for comparisons with previous/next rows.
- Running totals: `SUM(Amount) OVER (ORDER BY Day ROWS UNBOUNDED PRECEDING)`.

Common interview task: "second highest salary per department".

## Q: What is the difference between a temp table and a table variable?
id: sql-009
level: advanced
tags: tempdb, t-sql
- [ ] Table variables are stored only in RAM and temp tables only on disk
- [x] Temp tables (#t) have statistics, can be indexed freely and cause recompiles; table variables (@t) have limited statistics (better since SQL 2019 deferred compilation), are scoped to the batch and not affected by rollback
- [ ] They are identical
- [ ] Table variables can be used across stored procedures

### Explanation
| | #temp table | @table variable |
| --- | --- | --- |
| Statistics | yes | limited (deferred compilation in 2019+) |
| Indexes | any | inline definitions only |
| Scope | session / proc and nested procs | batch / function |
| Transaction rollback | rolled back | not rolled back |
| Good for | larger intermediate sets | small sets, TVPs |

Both live in **tempdb**. For large row counts, poor estimates with table variables can produce bad plans.

## Q: How do you implement efficient pagination in SQL Server?
id: sql-010
level: advanced
tags: pagination, performance
- [ ] SELECT all rows and page in C#
- [x] OFFSET/FETCH is simple but slows on deep pages; keyset (seek) pagination using WHERE Id > @lastId ORDER BY Id scales to any depth
- [ ] Use TOP 1 in a loop
- [ ] Pagination is not possible

### Explanation
```sql
-- Offset pagination (page 500 reads and discards 10,000 rows)
SELECT Id, Title FROM Claims ORDER BY Id
OFFSET 10000 ROWS FETCH NEXT 20 ROWS ONLY;

-- Keyset pagination (index seek, constant cost)
SELECT TOP (20) Id, Title FROM Claims
WHERE Id > @LastSeenId
ORDER BY Id;
```

Keyset pagination needs a unique, indexed sort key (or composite `(CreatedAt, Id)`), and fits "load more"/infinite scroll. Offset suits UIs with page numbers on small data. In EF Core: `.Where(c => c.Id > lastId).OrderBy(c => c.Id).Take(20)`.

## Q: What is the difference between `MERGE`, upsert patterns and their concurrency risks?
id: sql-011
level: expert
tags: upsert, concurrency
- [ ] MERGE is always safe under concurrency
- [x] Without proper locking (HOLDLOCK/SERIALIZABLE or a unique constraint + retry), two sessions can both see "not exists" and insert duplicates; MERGE also has known edge-case bugs, so many teams prefer UPDATE then INSERT with locking hints
- [ ] Upserts are impossible in SQL Server
- [ ] MERGE only works on temp tables

### Explanation
Race condition: two transactions check `IF NOT EXISTS`, both insert.

```sql
BEGIN TRAN;
UPDATE dbo.Settings WITH (UPDLOCK, SERIALIZABLE)
   SET Value = @Value WHERE [Key] = @Key;
IF @@ROWCOUNT = 0
   INSERT dbo.Settings([Key], Value) VALUES (@Key, @Value);
COMMIT;
```

Always back it with a **unique constraint** so duplicates are impossible, and retry on violation (error 2627/2601). If using MERGE, add `WITH (HOLDLOCK)` on the target.

## Q: What is the difference between stored procedures and ad-hoc parameterized queries for security and performance?
id: sql-012
level: advanced
tags: stored-procedures, security
- [ ] Stored procedures are always faster and ad-hoc queries are always insecure
- [x] Both are safe from SQL injection when parameterized and both get cached plans; procedures add permission encapsulation and a stable contract, while ORM queries give flexibility. Dynamic SQL built by string concatenation is the real danger
- [ ] Ad-hoc queries cannot use indexes
- [ ] Stored procedures cannot be parameterized

### Explanation
SQL injection comes from **concatenating user input**:

```csharp
// Vulnerable
var sql = $"SELECT * FROM Users WHERE Name = '{name}'";

// Safe: parameterized (EF Core interpolation is parameterized too)
var users = db.Users.FromSql($"SELECT * FROM Users WHERE Name = {name}").ToList();
```

Inside procedures, dynamic SQL must use `sp_executesql` with parameters and `QUOTENAME` for identifiers. Procedures let you grant `EXECUTE` without table permissions. Plan caching works for both when parameterized.

## Q: What are columnstore indexes good for?
id: sql-013
level: advanced
tags: columnstore, analytics
- [ ] Single-row lookups by primary key
- [x] Analytical queries over large tables (aggregations, scans of few columns) thanks to column-wise compression and batch-mode execution
- [ ] Storing JSON documents
- [ ] Replacing all rowstore indexes in OLTP

### Explanation
Rowstore stores entire rows together; **columnstore** stores each column separately in compressed segments (often 10x compression).

Best for: data warehouses, reporting tables, `SUM/COUNT/AVG` over millions of rows, selective columns. **Batch mode** processes ~900 rows at a time.

```sql
CREATE NONCLUSTERED COLUMNSTORE INDEX NCCI_Sales
ON dbo.Sales (OrderDate, ProductId, Quantity, Amount);
```

Real-time operational analytics: a nonclustered columnstore on an OLTP table lets reports run without a separate warehouse (with some write overhead).

## Q: How do you design a database schema change for zero-downtime deployments?
id: sql-014
level: expert
tags: migrations, devops
- [ ] Rename columns directly during deployment
- [x] Use expand-and-contract: add new nullable columns/tables first (backward compatible), deploy code that writes both, backfill in batches, switch reads, then remove old columns in a later release
- [ ] Take the database offline every release
- [ ] Never change schemas

### Explanation
During slot swaps or rolling deployments, **old and new code run at the same time** against one database, so every migration must work with both.

Steps for renaming `Phone` to `MobileNumber`:
1. **Expand**: add `MobileNumber` (nullable).
2. Deploy code writing both columns.
3. Backfill in small batches (avoid long locks/log growth).
4. Deploy code reading `MobileNumber`.
5. **Contract**: drop `Phone` in a later release.

Generate idempotent scripts (`dotnet ef migrations script --idempotent`) or migration bundles and run them as a pipeline step, not at app startup in multi-instance apps.

## Q: What is the difference between `DELETE`, `TRUNCATE` and `DROP`?
id: sql-015
level: advanced
tags: ddl, dml
- [ ] They are all identical
- [x] DELETE removes rows one by one (fully logged, can filter, fires triggers); TRUNCATE deallocates all pages (minimally logged, resets identity, no WHERE); DROP removes the table definition and data
- [ ] TRUNCATE can have a WHERE clause
- [ ] DROP keeps the data

### Explanation
| | DELETE | TRUNCATE | DROP |
| --- | --- | --- | --- |
| WHERE | yes | no | n/a |
| Logging | each row | page deallocations | metadata |
| Triggers | fire | do not fire | no |
| Identity | kept | reset to seed | gone |
| Foreign keys referencing table | allowed (if no rows violate) | not allowed | not allowed |
| Rollback inside transaction | yes | yes (in SQL Server) | yes |

Large deletes should be **batched** (`DELETE TOP (5000) ... WHILE @@ROWCOUNT > 0`) to avoid huge log growth and lock escalation.
