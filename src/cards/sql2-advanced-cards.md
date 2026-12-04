# SQL Server advanced cards
track: sql
order: 20
source: written for this app

What is an execution plan? :: The steps SQL Server chooses to run a query. Read it to spot scans, key lookups and costly operators.
Index seek versus index scan? :: A seek jumps to matching rows using the index tree. A scan reads many or all rows.
  > Simple: A seek jumps straight to the matching rows. A scan reads the whole index from start to end.
  > Example: Looking up a name in a phone book by letter versus reading every page.
  > Remember: Seek is usually what you want on a big table.
What is a key lookup? :: A per-row trip to the clustered index to fetch columns missing from a nonclustered index. Fix it with INCLUDE columns.
  > Simple: After using an index the engine goes back to the main table for the missing columns, one row at a time.
  > Example: Finding a book in the index and then walking to the shelf for every single book.
  > Remember: Many lookups are slow. Cover the query or trim the columns.
What is a covering index? :: An index that holds every column a query needs, so no lookup is required.
  > Simple: An index that already contains every column the query needs, so the database never visits the table.
  > Example: A book index that lists the answer itself, so you never open the page.
  > Remember: INCLUDE the extra columns, avoid key lookups.
What is a filtered index? :: An index over only the rows that match a WHERE condition, small and fast for skewed data.
What is index fragmentation? :: Pages out of order or half empty, from inserts and updates. Fix with REORGANIZE or REBUILD.
REORGANIZE versus REBUILD? :: Reorganize is online and light for low fragmentation. Rebuild recreates the index and suits heavy fragmentation.
What are statistics? :: Data distribution summaries the optimiser uses to estimate row counts and choose plans.
What is parameter sniffing? :: A plan compiled for the first parameter values is reused for others and may be slow. Fix with OPTION (RECOMPILE), OPTIMIZE FOR or plan guides.
  > Simple: SQL Server builds a plan using the first parameter value it sees and reuses it, even when later values need a different plan.
  > Example: Packing for a trip using the first day's weather and keeping that bag for every trip.
  > Remember: Fast for one value, slow for another: check plans, use OPTIMIZE FOR or RECOMPILE.
What is SARGable? :: A predicate that can use an index seek. Wrapping the column in a function (WHERE YEAR(d)=2024) breaks it.
  > Simple: A condition written so an index can be used. Wrapping the column in a function usually breaks that.
  > Example: `WHERE YEAR(date) = 2024` is like reading every page. `WHERE date >= '2024-01-01'` uses the index.
  > Remember: Keep the column bare on the left side.
Why avoid SELECT *? :: It reads unneeded columns, blocks covering indexes and breaks when the table changes.
What is a temp table versus a table variable? :: Temp tables have statistics and suit larger sets. Table variables are lighter but had poor estimates for big data.
What is a CTE versus a temp table? :: A CTE is just a named query for one statement. A temp table stores results you can reuse and index.
What is a recursive CTE? :: A CTE that references itself to walk hierarchies like org charts, with a MAXRECURSION limit.
What are window functions? :: Functions that calculate over a set of rows related to the current one, like ROW_NUMBER, RANK, LAG and SUM OVER.
RANK versus DENSE_RANK versus ROW_NUMBER? :: ROW_NUMBER is unique. RANK leaves gaps after ties. DENSE_RANK has no gaps.
What does PARTITION BY do? :: Splits a window function into groups, like GROUP BY without collapsing rows.
What are transaction isolation levels? :: Read uncommitted, read committed, repeatable read, snapshot and serializable, trading consistency for concurrency.
What is a dirty read? :: Reading data another transaction has not committed. Possible only under read uncommitted.
What is a phantom read? :: New rows appear in a repeated range query within one transaction.
What is READ_COMMITTED_SNAPSHOT? :: A mode where readers use row versions instead of locks, so readers don't block writers.
What is a deadlock? :: Two transactions each hold a lock the other needs. SQL Server kills one as the victim.
How do you reduce deadlocks? :: Access tables in the same order, keep transactions short, add the right indexes and use snapshot isolation.
What is blocking? :: One session waits for a lock held by another. Find the head blocker with sys.dm_exec_requests.
What is a lock escalation? :: SQL Server converts many row locks into a table lock to save memory.
What is NOLOCK? :: A hint that reads uncommitted data. It can return wrong or duplicate rows, so avoid it for important data.
What is a transaction log? :: A record of every change used for recovery and rollback.
What are recovery models? :: Simple, full and bulk-logged. Full allows point-in-time restore with log backups.
Types of SQL Server backups? :: Full, differential and transaction log backups.
What is a deadlock graph? :: An XML diagram from Extended Events showing the processes and resources in a deadlock.
What are Extended Events? :: A lightweight tracing system for diagnosing performance and errors.
What is Query Store? :: A built-in history of queries, plans and runtime stats, used to find regressions and force a good plan.
What is a stored procedure's benefit for plans? :: Its plan is cached and reused, and parameters help avoid recompiles.
What is dynamic SQL and its risk? :: SQL built as a string at runtime. Use sp_executesql with parameters to avoid SQL injection.
How do you prevent SQL injection? :: Parameterised queries or stored procedures, least-privilege accounts and input validation.
What is MERGE and why be careful? :: One statement for insert, update and delete based on a match. It has known bugs, so test it or use separate statements.
What is a computed column? :: A column whose value comes from an expression, optionally persisted and indexed.
What is a sequence? :: A schema object that generates numbers, shareable across tables, unlike identity.
What are temporal tables? :: System-versioned tables that keep a history of every row change for time-travel queries.
What is columnstore? :: Column-based storage with strong compression, ideal for analytics and large scans.
What is table partitioning? :: Splitting a large table by a key into partitions for easier maintenance and some query gains.
What is sharding? :: Splitting data across several databases or servers by a key to scale writes.
What is an indexed view? :: A view with a unique clustered index so its results are stored and kept up to date.
What is a foreign key? :: A constraint linking a column to a primary key in another table to keep data consistent.
What is cascading delete? :: A rule that deletes child rows automatically when the parent row is deleted.
What is normalisation versus denormalisation? :: Normalisation removes duplication for integrity. Denormalisation adds some duplication to speed reads.
What is a deadlock-safe retry? :: Catch error 1205 and retry the transaction a few times.
What is an Always On availability group? :: High availability and disaster recovery with replicas of databases and automatic failover.
What is replication? :: Copying data from one database to others, as snapshot, transactional or merge replication.
How do you find slow queries? :: Query Store, DMVs like sys.dm_exec_query_stats, Extended Events and the actual execution plan.
What is the difference between UNION and UNION ALL? :: UNION removes duplicates and is slower. UNION ALL keeps all rows.
What is EXISTS versus IN? :: EXISTS stops at the first match and works well with correlated subqueries. IN compares to a list or subquery result. Beware NULLs with NOT IN.
What is a PIVOT? :: Turns row values into columns, usually with an aggregate.
What is COALESCE versus ISNULL? :: COALESCE is standard and takes many arguments. ISNULL takes two and uses the first argument's type.
How to remove duplicate rows? :: Use ROW_NUMBER() over the duplicate key in a CTE and delete rows where the number is above 1.
How to paginate results? :: ORDER BY with OFFSET n ROWS FETCH NEXT m ROWS ONLY, or keyset pagination for large tables.
What is optimistic concurrency? :: Check a rowversion value on update and fail if someone else changed the row. EF uses this.
What is a heap? :: A table with no clustered index. Rows are unordered.
