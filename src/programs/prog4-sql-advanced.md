# Advanced SQL and performance
order: 13

## P: How do you avoid parallel execution for a query?
level: hard
tags: maxdop, parallelism, performance
A heavy query makes SQL Server use many cores and hurts other users. How do you stop it going parallel?
### Solution
```sql
-- 1. Per query
SELECT ... FROM BigTable WHERE ...
OPTION (MAXDOP 1);

-- 2. Server wide (needs sysadmin)
EXEC sp_configure 'show advanced options', 1; RECONFIGURE;
EXEC sp_configure 'max degree of parallelism', 4; RECONFIGURE;      -- or 1 to disable
EXEC sp_configure 'cost threshold for parallelism', 50; RECONFIGURE; -- default is only 5

-- 3. Per database (SQL Server 2016+)
ALTER DATABASE SCOPED CONFIGURATION SET MAXDOP = 2;
```
- **MAXDOP** limits how many cores one query may use. `MAXDOP 1` means serial.
- **Cost threshold for parallelism** is the plan cost needed before parallelism is considered. Raising it from 5 to 25-50 keeps small queries serial.
- **Resource Governor** can cap MAXDOP for a workload group.
- Look for **CXPACKET / CXCONSUMER** waits, but they alone do not prove a problem. Check the plan and the real cause (missing index, bad estimates, scans).
- Better than forcing serial: fix the query so it needs less work. MAXDOP 1 can make a big report slower.
- OLTP servers usually use a low MAXDOP. Warehouses use more.

## P: ROW_NUMBER vs RANK vs DENSE_RANK
level: medium
tags: rank, dense_rank, row_number, window
What is the difference? Show it on salaries 100, 100, 90, 80.
### Solution
```sql
SELECT Name, Salary,
       ROW_NUMBER() OVER (ORDER BY Salary DESC) AS rn,
       RANK()       OVER (ORDER BY Salary DESC) AS rnk,
       DENSE_RANK() OVER (ORDER BY Salary DESC) AS drnk
FROM Employee;
```
| Salary | ROW_NUMBER | RANK | DENSE_RANK |
|---|---|---|---|
| 100 | 1 | 1 | 1 |
| 100 | 2 | 1 | 1 |
| 90 | 3 | 3 | 2 |
| 80 | 4 | 4 | 3 |

- **ROW_NUMBER**: unique, always 1, 2, 3... Ties get arbitrary order unless you add a tiebreaker.
- **RANK**: ties share a rank and the next rank skips numbers (1, 1, 3).
- **DENSE_RANK**: ties share a rank and there are no gaps (1, 1, 2).
- Use DENSE_RANK for Nth highest, ROW_NUMBER for de-duplicating or paging, RANK for competition style ranking.
- NTILE(n) splits rows into n buckets.

## P: How do you improve the performance of a slow query?
level: hard
tags: performance, tuning, execution-plan
A query that used to take 1 second now takes 30. What do you do?
### Solution
1. **Measure first**: get the actual execution plan, `SET STATISTICS IO, TIME ON`, and check Query Store for regressions.
2. **Read the plan**: look for table or index scans, key lookups, big estimate-versus-actual row differences, spills to tempdb, and expensive sorts.
3. **Indexes**: add or fix an index for the WHERE, JOIN and ORDER BY columns. Use INCLUDE columns to cover the query and avoid key lookups.
4. **Make predicates SARGable**: no functions on the column side.
5. **Statistics**: update them (`UPDATE STATISTICS` or enable auto update). Bad estimates cause bad plans.
6. **Fetch less**: select only needed columns, filter early, page results, avoid SELECT *.
7. **Rewrite**: replace cursors and loops with set-based statements, replace scalar UDFs, and avoid OR on different columns.
8. **Parameter sniffing**: check if the problem is only with some parameter values.
9. **Blocking**: check if the query waits on locks (sys.dm_exec_requests, wait stats).
10. **Hardware or design last**: partitioning, caching, archiving old data, read replicas.
```sql
SET STATISTICS IO ON; SET STATISTICS TIME ON;
SELECT ... ;   -- compare logical reads before and after each change
```
Change one thing at a time and compare logical reads, not just elapsed time.

## P: What does SARGable mean? Fix a non-SARGable query
level: medium
tags: sargable, index, performance
Why is this query slow even with an index on OrderDate?
```sql
SELECT * FROM Orders WHERE YEAR(OrderDate) = 2024;
```
### Solution
The function on the column forces SQL Server to compute it for every row, so it scans instead of seeking.
```sql
SELECT * FROM Orders
WHERE OrderDate >= '2024-01-01' AND OrderDate < '2025-01-01';
```
Other common cases:
- `WHERE LEFT(Name, 3) = 'Joh'` becomes `WHERE Name LIKE 'Joh%'`.
- `WHERE Col + 1 = 10` becomes `WHERE Col = 9`.
- `LIKE '%abc'` can't seek. Use full-text search or a reversed computed column.
- Implicit conversion (comparing a VARCHAR column to an NVARCHAR parameter) can also stop a seek. Match the data types.

## P: What is parameter sniffing and how do you fix it?
level: hard
tags: parameter-sniffing, plan-cache
A stored procedure is fast for one customer and slow for another.
### Solution
SQL Server builds the plan using the parameter values of the first call and caches it. If those values were not typical, the cached plan is bad for others.
```sql
-- Options
CREATE PROC GetOrders @CustomerId INT AS
SELECT * FROM Orders WHERE CustomerId = @CustomerId
OPTION (RECOMPILE);                          -- new plan each time

-- or
OPTION (OPTIMIZE FOR (@CustomerId UNKNOWN)); -- use average statistics
-- or
OPTION (OPTIMIZE FOR (@CustomerId = 1));     -- tune for a typical value
```
Other fixes: split into two procedures for big and small customers, add a better index, update statistics, use Query Store to force a good plan, or on SQL Server 2022 use Parameter Sensitive Plan optimization. Avoid copying the parameter into a local variable as a permanent fix: it hides values and gives average estimates.

## P: Clustered vs nonclustered index, covering index and key lookup
level: medium
tags: index, covering, key-lookup
How do you remove a key lookup from a query plan?
### Solution
```sql
-- Query
SELECT Email, CreatedOn FROM Users WHERE LastName = 'Smith';
-- Nonclustered index on LastName alone causes a key lookup for Email and CreatedOn
CREATE INDEX IX_Users_LastName ON Users(LastName)
    INCLUDE (Email, CreatedOn);              -- covering index, no lookup
```
- Clustered index: the table data itself in key order, one per table.
- Nonclustered index: separate structure with a pointer back to the row.
- Key lookup: per-row jump to the clustered index to fetch missing columns, costly for many rows.
- INCLUDE adds non-key columns only at the leaf, so the key stays small.
- Do not index everything: each index slows inserts and updates and uses space.

## P: Find and fix missing and unused indexes
level: hard
tags: dmv, index
How do you decide which indexes to add or drop?
### Solution
```sql
-- Suggestions (treat as hints, not orders)
SELECT TOP 20 d.statement AS TableName, d.equality_columns, d.inequality_columns, d.included_columns,
       s.user_seeks, s.avg_user_impact
FROM sys.dm_db_missing_index_details d
JOIN sys.dm_db_missing_index_groups g ON g.index_handle = d.index_handle
JOIN sys.dm_db_missing_index_group_stats s ON s.group_handle = g.index_group_handle
ORDER BY s.user_seeks * s.avg_user_impact DESC;

-- Unused indexes
SELECT OBJECT_NAME(i.object_id) AS TableName, i.name, s.user_seeks, s.user_scans, s.user_updates
FROM sys.indexes i
LEFT JOIN sys.dm_db_index_usage_stats s ON s.object_id = i.object_id AND s.index_id = i.index_id AND s.database_id = DB_ID()
WHERE i.type_desc = 'NONCLUSTERED' AND ISNULL(s.user_seeks, 0) + ISNULL(s.user_scans, 0) = 0;
```
Missing-index suggestions can overlap and ignore workload cost, so combine similar ones. Usage stats reset on restart, so look after a full business cycle before dropping.

## P: Read an execution plan: scan vs seek, and what to look for
level: medium
tags: execution-plan
What do you check in an execution plan?
### Solution
- **Seek vs scan**: a seek goes directly to rows. A scan reads many or all. Scans are fine for small tables or when most rows are needed.
- **Key lookup** or RID lookup with high row counts.
- **Estimated vs actual rows**: a large gap means bad statistics or sniffing.
- **Warnings**: yellow triangles for spills to tempdb, missing statistics and implicit conversions.
- **Thick arrows** and costly operators: sorts, hash matches, nested loops over many rows.
- **Parallelism** operators (yellow circles) and where the work is skewed.
- Compare **actual** plans, not only estimated ones.
```sql
SET STATISTICS XML ON;     -- or use Ctrl+M in SSMS
```

## P: Update statistics and why it matters
level: medium
tags: statistics
Queries got slower after a big data load. Why?
### Solution
The optimiser picks plans from statistics about data distribution. After large changes the statistics are stale, so row estimates are wrong and plans become poor.
```sql
UPDATE STATISTICS dbo.Orders WITH FULLSCAN;     -- one table
EXEC sp_updatestats;                            -- whole database
-- index rebuild also updates its statistics
ALTER INDEX ALL ON dbo.Orders REBUILD;
```
Keep AUTO_UPDATE_STATISTICS on, and consider AUTO_UPDATE_STATISTICS_ASYNC for busy systems.

## P: Index fragmentation: check and fix
level: medium
tags: fragmentation, maintenance
### Solution
```sql
SELECT OBJECT_NAME(ips.object_id) AS TableName, i.name, ips.avg_fragmentation_in_percent, ips.page_count
FROM sys.dm_db_index_physical_stats(DB_ID(), NULL, NULL, NULL, 'LIMITED') ips
JOIN sys.indexes i ON i.object_id = ips.object_id AND i.index_id = ips.index_id
WHERE ips.page_count > 1000 AND ips.avg_fragmentation_in_percent > 10;

ALTER INDEX IX_Name ON dbo.T REORGANIZE;   -- 10 to 30 percent
ALTER INDEX IX_Name ON dbo.T REBUILD;      -- over 30 percent
```
Ignore tiny indexes. On SSDs fragmentation matters less, so statistics usually matter more.

## P: Isolation levels, NOLOCK and RCSI
level: hard
tags: locking, isolation, rcsi, nolock
Readers block writers in your app. What are the options?
### Solution
- **READ COMMITTED** (default): readers take shared locks briefly, so they can block and be blocked.
- **READ COMMITTED SNAPSHOT (RCSI)**: readers read the last committed version, so they don't block writers.
```sql
ALTER DATABASE MyDb SET READ_COMMITTED_SNAPSHOT ON WITH ROLLBACK IMMEDIATE;
```
- **SNAPSHOT**: a transaction sees a consistent view from its start (update conflicts possible).
- **NOLOCK / READ UNCOMMITTED**: reads dirty data and can skip or duplicate rows during page splits. Avoid it for anything important.
- **SERIALIZABLE**: strongest, prevents phantom rows but causes the most blocking.
RCSI uses tempdb (version store), so watch its size.

## P: Find and fix a deadlock
level: hard
tags: deadlock, locking
Two sessions block each other. How do you find the cause and fix it?
### Solution
SQL Server picks a victim and rolls it back with error 1205.
```sql
-- find recent deadlock graphs
SELECT CAST(target_data AS XML) FROM sys.dm_xe_session_targets t
JOIN sys.dm_xe_sessions s ON s.address = t.event_session_address
WHERE s.name = 'system_health' AND t.target_name = 'ring_buffer';
```
Fixes:
- Access tables and rows in the **same order** everywhere.
- Keep transactions **short**, with no user input inside.
- Add **indexes** so statements lock fewer rows.
- Use **RCSI** or snapshot isolation to remove reader-writer deadlocks.
- Add **retry logic** for error 1205.

## P: Find who is blocking whom
level: medium
tags: blocking, dmv
### Solution
```sql
SELECT r.session_id, r.blocking_session_id, r.wait_type, r.wait_time, t.text
FROM sys.dm_exec_requests r
CROSS APPLY sys.dm_exec_sql_text(r.sql_handle) t
WHERE r.blocking_session_id <> 0;
```
Follow blocking_session_id up to the head blocker. It is often an open transaction that was never committed. Check with `DBCC OPENTRAN`.

## P: Find the slowest queries on the server
level: medium
tags: dmv, query-store
### Solution
```sql
SELECT TOP 10
       qs.total_elapsed_time / qs.execution_count AS avg_elapsed_us,
       qs.execution_count,
       qs.total_logical_reads / qs.execution_count AS avg_reads,
       SUBSTRING(t.text, qs.statement_start_offset / 2 + 1,
         (CASE qs.statement_end_offset WHEN -1 THEN DATALENGTH(t.text) ELSE qs.statement_end_offset END
          - qs.statement_start_offset) / 2 + 1) AS stmt
FROM sys.dm_exec_query_stats qs
CROSS APPLY sys.dm_exec_sql_text(qs.sql_handle) t
ORDER BY avg_elapsed_us DESC;
```
Query Store (turn it on per database) keeps history across restarts and lets you compare plans and force a good one.

## P: Replace a cursor with a set-based query
level: medium
tags: cursor, set-based
Give every employee a raise based on their department, without a cursor.
### Solution
```sql
-- Slow: cursor row by row
-- Fast: one statement
UPDATE e
SET Salary = Salary * CASE d.Name WHEN 'IT' THEN 1.10 WHEN 'HR' THEN 1.05 ELSE 1.03 END
FROM Employee e JOIN Department d ON d.Id = e.DeptId;
```
Set-based work lets the optimiser use indexes and parallelism. Use cursors only for row-by-row operations that cannot be expressed in sets.

## P: Delete millions of rows without blocking everything
level: hard
tags: batch, delete, log
### Solution
```sql
WHILE 1 = 1
BEGIN
    DELETE TOP (5000) FROM AuditLog WHERE CreatedOn < DATEADD(YEAR, -2, GETDATE());
    IF @@ROWCOUNT = 0 BREAK;
    WAITFOR DELAY '00:00:01';      -- let others work, let log backups run
END
```
A single huge DELETE holds locks, escalates to a table lock and grows the log. Batches keep each transaction small. For removing a whole partition, use partition switching or TRUNCATE.

## P: Pagination that stays fast on big tables
level: medium
tags: paging, keyset
### Solution
```sql
-- OFFSET: gets slower on deep pages
SELECT * FROM Orders ORDER BY Id OFFSET 100000 ROWS FETCH NEXT 50 ROWS ONLY;

-- Keyset: always fast, needs a unique ordered key
SELECT TOP (50) * FROM Orders WHERE Id > @LastSeenId ORDER BY Id;
```
OFFSET reads and discards all skipped rows. Keyset seeks straight to the next page with an index.

## P: Avoid the common causes of tempdb pressure
level: hard
tags: tempdb
### Solution
- Avoid big sorts and hash joins that **spill**: fix estimates and add indexes.
- Don't create huge temp tables or table variables when a smaller result will do.
- Index temp tables if they are joined to big tables.
- RCSI and snapshot isolation use the **version store**: keep transactions short.
- Use several equally sized tempdb data files, one per core up to 8.
- Watch it with `sys.dm_db_file_space_usage` and `sys.dm_tran_version_store_space_usage`.

## P: Write a safe, parameterised dynamic SQL query
level: medium
tags: dynamic-sql, injection
Build a search query with optional filters without allowing SQL injection.
### Solution
```sql
DECLARE @sql NVARCHAR(MAX) = N'SELECT Id, Name FROM Customer WHERE 1 = 1';
IF @Name IS NOT NULL SET @sql += N' AND Name LIKE @Name';
IF @City IS NOT NULL SET @sql += N' AND City = @City';
EXEC sp_executesql @sql, N'@Name NVARCHAR(100), @City NVARCHAR(50)', @Name = @Name, @City = @City;
```
Values are passed as parameters, never concatenated. Table or column names cannot be parameters, so check them against a whitelist and wrap with QUOTENAME.

## P: Use a transaction with proper error handling
level: medium
tags: transaction, try-catch
### Solution
```sql
SET XACT_ABORT ON;
BEGIN TRY
    BEGIN TRAN;
    UPDATE Account SET Balance = Balance - 100 WHERE Id = 1;
    UPDATE Account SET Balance = Balance + 100 WHERE Id = 2;
    COMMIT;
END TRY
BEGIN CATCH
    IF @@TRANCOUNT > 0 ROLLBACK;
    THROW;       -- rethrow the original error
END CATCH
```
XACT_ABORT makes most runtime errors roll the transaction back. THROW keeps the original error info.
