# Book · Threading and async
track: dotnet
order: 44
tags: book
source: Shan's .NET Book (Books section)

Process and thread: difference :: A process is a running program with its own memory; threads are paths of execution inside it and share that memory.
  > Simple: Two processes are like two houses: separate memory, so one cannot directly read the other. Threads are people inside one house sharing the kitchen. Sharing makes communication fast but means they can get in each other's way, which is why synchronisation exists.
  > 🎤 **Say it in the interview:** A process is an executing program with its own address space. A thread is a unit of execution within a process; threads share the process memory and each has its own stack.
  > ❓ **Likely follow-up:** Which is costlier to create? A process, because it needs its own memory and resources.
What is multithreading and why use it? What is multitasking? :: Several threads in one process, to keep the app responsive and use many cores. Multitasking is the operating system running several programs.
  > Simple: On a desktop app, if one thread both draws the window and processes a large file, the window freezes. Moving the file work to another thread keeps it responsive. On a server, many threads serve many requests. On a multi core machine, threads can truly run together. The price is complexity: shared data must be protected.
  > 🎤 **Say it in the interview:** Multithreading runs several threads within one process for responsiveness and to use multiple cores. Multitasking is the operating system running multiple processes or tasks by sharing the processor.
  > ❓ **Likely follow-up:** Does more threads always mean faster? No. Too many cause context switching and memory overhead.
How do you start a thread? Which namespace? :: Compare them side by side:
  > `using System.Threading;`
  > `var t = new Thread(() => Work()) { IsBackground = true };`
  > `t.Start(); t.Join();`
  > Simple: Start asks the operating system to schedule the thread; Join makes the caller wait for it. A background thread does not keep the process alive. In everyday code you rarely create threads yourself: Task.Run borrows one from the thread pool, which is cheaper.
  > 🎤 **Say it in the interview:** I create a Thread from System.Threading with a method and call Start. In most applications I prefer tasks, which use the thread pool.
  > ❓ **Likely follow-up:** When would you create a dedicated thread? For work that runs for the whole life of the app and would otherwise occupy a pool thread.
Thread properties and states :: Properties: Name, IsAlive, IsBackground, Priority, ManagedThreadId, ThreadState.
  > _**Unstarted**: Running · WaitSleepJoin · Stopped_
  > Simple: A thread starts as Unstarted, runs, may wait (sleeping, locked out or joining) and finally stops. A stopped thread cannot be restarted; you create a new one. Naming threads helps a lot when debugging.
  > 🎤 **Say it in the interview:** Useful properties are Name, IsAlive, IsBackground, Priority and ManagedThreadId. The main states are Unstarted, Running, WaitSleepJoin and Stopped.
  > ❓ **Likely follow-up:** Foreground and background difference? The process waits for foreground threads to finish but ends background threads when it exits.
What are Sleep, Suspend, Resume and Abort? :: Thread.Sleep(ms) pauses the current thread. Suspend, Resume and Abort are obsolete and not supported on modern .NET.
  > Simple: Killing or freezing a thread from outside is dangerous: it might be holding a lock or half way through updating data. That is why Abort and Suspend were abandoned. Thread.Sleep blocks the thread; in async code use await Task.Delay(ms), which waits without occupying it.
  > 🎤 **Say it in the interview:** Sleep pauses the current thread. Suspend, Resume and Abort are obsolete and unsupported in modern .NET; cancellation is done cooperatively with tokens.
  > ❓ **Likely follow-up:** Thread.Sleep or Task.Delay in a web request? Task.Delay, so the request thread is free to serve others.
How do you stop a long running task? :: Cooperatively, with a cancellation token.
  > `var cts = new CancellationTokenSource(TimeSpan.FromSeconds(5));`
  > `await Task.Run(() => { while (!cts.Token.IsCancellationRequested) Step(); });`
  > Simple: Cancellation is a polite request. One side holds a CancellationTokenSource and calls Cancel; the working code checks the token and exits cleanly, or passes it to library methods that do. In ASP.NET Core the request gives you a token that is cancelled if the user closes the browser.
  > 🧩 **Example:**
  > `while (true) { ct.ThrowIfCancellationRequested(); await ProcessNextAsync(ct); }`
  > 🎤 **Say it in the interview:** I pass a CancellationToken into the work, check it regularly and forward it to async calls. Cancelling the source signals the task to stop cooperatively.
  > ❓ **Likely follow-up:** What exception results? OperationCanceledException, or its subtype TaskCanceledException.
Synchronous and asynchronous: difference :: Synchronous waits for each step. Asynchronous starts it and frees the thread until it completes.
  > Simple: Synchronous is a phone call: you hold the line until you get the answer. Asynchronous is a message: you send it and do other things until the reply arrives. For database or network calls the waiting is long, so async lets a server handle many more requests with the same threads. It does not make a single query faster.
  > 🎤 **Say it in the interview:** Synchronous operations block the caller until they finish. Asynchronous operations let the thread do other work while waiting, improving scalability and responsiveness.
  > ❓ **Likely follow-up:** Is async the same as parallel? No. Async is about not blocking while waiting; parallel is doing several computations at once.
Threads and tasks: difference, and why tasks? :: A thread is a low level worker. A Task is a unit of work run by the thread pool, with return values, continuations, exceptions and cancellation.
  > Simple: A thread is a worker; a task is a job ticket. You hand tickets to the pool and it decides which worker takes each. A task can return a value, report an error, be cancelled and be combined (WhenAll, WhenAny). An I/O task, such as an HTTP call, may use no thread at all while it waits.
  > 🎤 **Say it in the interview:** A Task represents an asynchronous operation and is a higher level abstraction than a thread. Tasks use the thread pool and support results, exceptions, cancellation and composition.
  > ❓ **Likely follow-up:** When use Task.Run? To move CPU heavy work off the current thread, mainly in UI apps; not to wrap I/O in a web API.
What is the role of async and await? :: async marks a method that can await; await pauses that method without blocking the thread. Avoid .Result and async void (except event handlers).
  > `public async Task<string> GetAsync(HttpClient http) => await http.GetStringAsync("/api");`
  > `var both = await Task.WhenAll(GetAsync(a), GetAsync(b));`
  > Simple: At await, if the operation is not finished, the method returns to its caller and remembers where it was. When the operation completes, the rest of the method runs. The compiler builds a state machine to do this. .Result blocks the thread and can deadlock in UI or old ASP.NET. async void cannot be awaited and its exceptions can crash the process.
  > 🎤 **Say it in the interview:** async enables await inside a method, and await asynchronously waits for a task without blocking the thread. The method returns Task or Task of T, and I use async all the way up.
  > ❓ **Likely follow-up:** What happens to an exception in an async method? It is stored in the task and rethrown when the task is awaited.
What is a race condition? What do lock, Monitor and Mutex do? :: A race happens when threads change shared data at the same time. private readonly Lock gate = new(); // .NET 9+ lock (gate) { balance += amount; }
  > _**Tool**: Note_
  > **lock**: simple, within one process (uses Monitor)
  > **Monitor**: adds timeouts, Wait and Pulse
  > **Mutex**: can work across processes
  > **SemaphoreSlim**: limits N at once; works with await
  > Simple: balance += amount looks like one step but is three: read, add, write. Two threads can both read 100, and one update is lost. A lock is a single key to a room: only the holder may enter. Keep the locked block small. You cannot await inside lock; use SemaphoreSlim.
  > 🧩 **Example:**
  > `await sem.WaitAsync();`
  > `try { await SaveAsync(); } finally { sem.Release(); }`
  > 🎤 **Say it in the interview:** A race condition is when results depend on the timing of threads accessing shared data. I protect it with lock, or Monitor, Mutex or SemaphoreSlim depending on scope and whether the code is async, or use Interlocked and concurrent collections.
  > ❓ **Likely follow-up:** Why not lock(this)? Other code can lock the same object and cause deadlocks; lock on a private field.
What are deadlock and livelock? :: Deadlock: threads wait on each other forever. Livelock: they keep reacting to each other but make no progress.
  > Simple: Deadlock: you hold the pen and wait for the paper, while I hold the paper and wait for the pen. Livelock: two people in a corridor keep stepping the same way to let each other pass. The usual cure for deadlock is to always take locks in the same order, or use timeouts.
  > 🎤 **Say it in the interview:** A deadlock is two or more threads waiting forever for each other's resources. A livelock is threads continually changing state without progressing. Consistent lock ordering and timeouts help.
  > ❓ **Likely follow-up:** How does async code deadlock? Blocking with .Result on a context that the continuation needs, as in UI apps. CHAPTER 7 SQL for .NET interviews Joins, indexes and procedures come up constantly. The topic from zero A database stores data in tables, which are like spreadsheets with strict rules. Each row is one record and each column one fact about it. SQL is the language for asking questions and making changes. .NET interviews nearly always include it, because most applications are a front for data. • Key: a column that identifies a row or points to another. • Join: combining rows from two tables. • Index: a lookup structure that makes searching fast.
DBMS and RDBMS: difference :: An RDBMS stores data in related tables with keys and constraints.
  > Simple: A DBMS is any software that manages data. A relational one organises it in tables linked by keys: Customers and Orders are linked by CustomerId. SQL Server, PostgreSQL, MySQL and Oracle are examples.
  > 🎤 **Say it in the interview:** A DBMS manages data in general; an RDBMS stores it in related tables, enforces keys and constraints and supports SQL and transactions.
  > ❓ **Likely follow-up:** Give a non relational example. MongoDB for documents, Redis for key value data.
What are constraints? :: NOT NULL, UNIQUE, PRIMARY KEY, FOREIGN KEY, CHECK, DEFAULT.
  > Simple: Constraints are rules the database enforces however the data arrives, whether from your app, a script or another system. Application validation can be bypassed; a constraint cannot.
  > 🧩 **Example:**
  > `CREATE TABLE Emp (`
  > `Id INT PRIMARY KEY,`
  > `Email NVARCHAR(200) NOT NULL UNIQUE,`
  > `Age INT CHECK (Age >= 18),`
  > `DeptId INT REFERENCES Dept(Id)`
  > 🎤 **Say it in the interview:** Constraints enforce data rules: not null, unique, primary key, foreign key, check and default.
  > ❓ **Likely follow-up:** What does a foreign key prevent? Rows that point to a parent that does not exist.
Primary key and unique key: difference :: clustered index by default non clustered by default
  > _**Primary key**: Unique key_
  > **one per table**: many
  > **no NULL**: one NULL allowed in SQL Server
  > Simple: Both stop duplicates. The primary key is the row's official identity, like a PAN number used by other tables to refer to it. Unique keys protect other facts that must not repeat, such as email.
  > 🎤 **Say it in the interview:** A table has one primary key, which cannot be null and is clustered by default. It can have several unique keys, which allow one null in SQL Server.
  > ❓ **Likely follow-up:** What is a composite key? A key made of two or more columns together.
What are relationships and data integrity? :: One to one, one to many, many to many (via a junction table). Integrity means data stays accurate and consistent.
  > Simple: One person has one passport (one to one). One customer has many orders (one to many). Students and courses are many to many, which needs a middle table holding pairs. Integrity is kept by keys, constraints and transactions.
  > 🎤 **Say it in the interview:** Relationships are one to one, one to many and many to many; integrity means the data stays accurate and consistent, enforced through keys and constraints.
  > ❓ **Likely follow-up:** Where is the foreign key in one to many? On the "many" side.
What is normalization and denormalization? :: Denormalization adds copies to make reads faster.
  > _**Form**: Rule_
  > **1NF**: atomic values
  > **2NF**: no partial dependency on part of a key
  > **3NF**: no dependency between non key columns
  > **BCNF**: every determinant is a key
  > Simple: If every order row repeats the customer's address, a change means editing many rows, and missing one leaves two truths. Normalization stores each fact once. Reports that join many tables can be slow, so sometimes you deliberately keep a copy: denormalization. Then you must keep the copy correct.
  > 🎤 **Say it in the interview:** Normalization organises tables to remove redundancy and update anomalies. Denormalization adds controlled redundancy to speed up reads.
  > ❓ **Likely follow-up:** Which form is usual for transaction systems? Third normal form.
What are joins and their types? :: SELECT e.Name, m.Name AS Manager FROM Emp e LEFT JOIN Emp m ON e.ManagerId = m.Id;
  > _**Join**: Returns_
  > **INNER**: matching rows
  > **LEFT / RIGHT**: all of one side plus matches
  > **FULL**: all rows of both
  > **CROSS**: every combination
  > **SELF**: a table joined to itself
  > Simple: Join answers questions that need two tables. INNER keeps only matches; LEFT keeps every left row, filling NULL where there is no match; FULL keeps both sides; CROSS pairs everything; a self join joins a table to itself (employee to manager).
  > 🧩 **Example:**
  > `SELECT c.Name, o.Id`
  > `FROM Customers c`
  > `LEFT JOIN Orders o ON o.CustomerId = c.Id`
  > `WHERE o.Id IS NULL; -- customers with no orders`
  > 🎤 **Say it in the interview:** A join combines rows using a related column. The main types are inner, left, right, full outer, cross and self join.
  > ❓ **Likely follow-up:** What happens if a LEFT JOIN filters the right table in WHERE? It behaves like an inner join; put that condition in ON.
WHERE and HAVING: difference :: WHERE filters rows before grouping; HAVING filters groups after.
  > _**1 FROM, JOIN**: build rows_
  > **2 WHERE**: filter rows
  > **3 GROUP BY**: group
  > **4 HAVING**: filter groups
  > **5 SELECT**: pick columns
  > **6 ORDER BY**: sort
  > Simple: Think of the order of work: pick rows (WHERE), group them (GROUP BY), then pick groups (HAVING). You cannot ask for COUNT(*) > 5 in WHERE because counting has not happened yet.
  > 🧩 **Example:**
  > `SELECT DeptId, COUNT(*) FROM Emp`
  > `WHERE Active = 1`
  > `GROUP BY DeptId`
  > `HAVING COUNT(*) > 5;`
  > 🎤 **Say it in the interview:** WHERE filters rows before grouping; HAVING filters groups after aggregation.
  > ❓ **Likely follow-up:** What is the logical order of a query? FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY.
What is a subquery and its types? :: A query inside another: single row, multi row, or correlated (uses the outer row).
  > Simple: A query inside a query. A scalar one returns a single value, a multi row one returns a list, and a correlated one refers to the outer row, so it is evaluated for each row in logic.
  > 🧩 **Example:**
  > `SELECT * FROM Emp e`
  > `WHERE Salary > (SELECT AVG(Salary) FROM Emp x WHERE x.DeptId = e.DeptId);`
  > 🎤 **Say it in the interview:** A subquery is a nested query; it can be scalar, multi row, or correlated with the outer query.
  > ❓ **Likely follow-up:** IN or EXISTS? EXISTS stops at the first match and behaves safely with NULLs in the NOT form.
What are views, triggers and identity columns? :: View: a saved query. Trigger: code run automatically (AFTER, INSTEAD OF; DML, DDL, logon). Identity: auto number, Id INT IDENTITY(1,1).
  > Simple: A view is a saved SELECT that you query like a table; it hides complexity or columns. A trigger is code that runs automatically on a change, useful for auditing but easy to forget about. An identity column numbers rows by itself.
  > 🎤 **Say it in the interview:** A view is a stored query, a trigger is code fired by data changes and an identity column auto generates numbers.
  > ❓ **Likely follow-up:** Does a view store data? Normally no; an indexed (materialised) view does.
What are magic tables? :: The inserted and deleted tables available inside triggers for INSERT, UPDATE and DELETE (not SELECT).
  > Simple: Inside a trigger SQL Server gives you two temporary tables: inserted holds the new rows and deleted the old ones. An update fills both, so you can compare before and after. A trigger fires once per statement, so these tables may hold many rows.
  > 🎤 **Say it in the interview:** Magic tables are the inserted and deleted pseudo tables available in triggers for insert, update and delete.
  > ❓ **Likely follow-up:** Which are filled on update? Both.
What are indexes? Clustered and non clustered? :: A structure that speeds up searching. CREATE CLUSTERED INDEX ix_id ON Emp(Id); CREATE NONCLUSTERED INDEX ix_dept ON Emp(DeptId) INCLUDE (Name);
  > _**Clustered**: Non clustered_
  > **orders the table data itself**: separate structure with pointers
  > **one per table**: many
  > Simple: Without an index the database reads every row, like finding a word by reading a whole book. A clustered index is the book itself sorted in key order, so there is only one. A non clustered index is the index page at the back: sorted keys with pointers to the rows. Indexes speed reads but cost space and slow writes.
  > 🎤 **Say it in the interview:** An index is a structure that speeds lookups. A clustered index defines the storage order of the table; non clustered indexes are separate structures pointing to rows.
  > ❓ **Likely follow-up:** What is a covering index? One containing all columns a query needs, so the table is not visited.
Which column should you index for a query? :: Columns used in WHERE, JOIN and ORDER BY with many distinct values.
  > Simple: Look at WHERE, JOIN and ORDER BY. Columns with many different values (email) help more than ones with two or three values (gender). In a multi column index the order matters: put equality filters first, then ranges, and add selected columns with INCLUDE.
  > 🧩 **Example:**
  > `CREATE INDEX IX_Orders ON Orders(CustomerId, OrderDate) INCLUDE (Total);`
  > 🎤 **Say it in the interview:** I index columns used for filtering, joining and sorting, order composite keys by how they are queried, and confirm with the execution plan.
  > ❓ **Likely follow-up:** Why does WHERE YEAR(OrderDate) = 2026 miss the index? The function hides the column; use a date range.
Stored procedure and function: difference :: may return nothing or many results must return a value
  > _**Procedure**: Function_
  > **EXEC**: used inside SELECT
  > **can modify data**: cannot modify tables
  > **TRY CATCH allowed**: not allowed
  > Simple: A procedure is for doing things and can change data. A function is for calculating a value and can be used inside a SELECT. A function cannot modify tables.
  > 🎤 **Say it in the interview:** A procedure can modify data, use transactions and return multiple results, and is run with EXEC. A function must return a value, cannot change data and can be used in queries.
  > ❓ **Likely follow-up:** Which can use TRY CATCH? The procedure.
Advantages and disadvantages of stored procedures? Recursive :: Reuse, less network traffic, permissions; but harder to version and test. A recursive procedure calls itself and needs a stop condition.
  > Simple: Procedures keep logic close to data, reduce network round trips, allow permission on the procedure alone and can be reused. The cost: logic split between app and database, harder testing and version control, and dependence on one database product. A procedure may call itself, with a nesting limit of 32 in SQL Server.
  > 🎤 **Say it in the interview:** They give plan reuse, security and fewer round trips, at the cost of maintainability and portability. Recursion is allowed up to 32 levels.
  > ❓ **Likely follow-up:** Do they prevent SQL injection? Only if they do not build SQL by joining strings.
What are the types of functions? :: User defined: scalar, inline table valued, multi statement table valued. Built in: aggregate (SUM, COUNT) and scalar (UPPER, LEN).
  > Simple: Scalar functions return one value. Table valued functions return rows: the inline form is a single SELECT and optimises like a view; the multi statement form builds a table variable and is often slower. Built in ones include aggregate and ranking functions.
  > 🎤 **Say it in the interview:** User defined functions are scalar, inline table valued and multi statement table valued.
  > ❓ **Likely follow-up:** Which table valued form is usually faster? Inline.
How do you optimise a query? :: Read the execution plan, add proper indexes, select only needed columns, avoid functions on indexed columns, prefer set operations to cursors, use SET NOCOUNT ON and parameters.
  > Simple: Work in order: measure, read the execution plan, then change one thing. Look for table scans, missing indexes, key lookups and large estimate errors. Select only needed columns, filter early, avoid functions on indexed columns, page large results and update statistics.
  > 🎤 **Say it in the interview:** I find the slow query, inspect its execution plan and IO, then fix indexing, filtering and query shape, and measure again.
  > ❓ **Likely follow-up:** What is parameter sniffing? A cached plan built for one parameter value performing badly for another.
What is a cursor and why avoid it? :: Row by row processing; slow and holds resources.
  > Simple: A cursor walks rows one at a time. SQL is designed to work on whole sets, so one UPDATE is usually far faster than a loop of thousands.
  > 🧩 **Example:**
  > `UPDATE Emp SET Salary = Salary * 1.1 WHERE DeptId = 3; -- instead of a cursor`
  > 🎤 **Say it in the interview:** A cursor processes a result row by row; it is slow and holds resources, so I prefer set based statements.
  > ❓ **Likely follow-up:** When is it acceptable? Administrative tasks that must act per object.
SCOPE_IDENTITY and @@IDENTITY: difference :: SCOPE_IDENTITY() is the last identity in the current scope; @@IDENTITY may return one created by a trigger.
  > Simple: After inserting an order you want its new id. @@IDENTITY gives the last identity in the session, even one created by a trigger writing to an audit table, which is the wrong number. SCOPE_IDENTITY() stays in your own scope.
  > 🎤 **Say it in the interview:** SCOPE_IDENTITY returns the last identity in the current scope; @@IDENTITY returns the last in the session including triggers.
  > ❓ **Likely follow-up:** How do you get ids of many inserted rows? The OUTPUT clause.
What is a CTE? :: A named temporary result for one statement, also used for recursion.
  > Simple: A Common Table Expression names a temporary result so a long query reads in steps. It exists only for the next statement. A recursive CTE walks hierarchies.
  > 🧩 **Example:**
  > `WITH Tree AS (`
  > `SELECT Id, ManagerId, 1 AS Lvl FROM Emp WHERE ManagerId IS NULL`
  > `UNION ALL`
  > `SELECT e.Id, e.ManagerId, t.Lvl + 1 FROM Emp e JOIN Tree t ON e.ManagerId = t.Id`
  > `)`
  > 🎤 **Say it in the interview:** A CTE is a named result set defined with WITH, useful for readability and recursion.
  > ❓ **Likely follow-up:** CTE or temp table? A temp table stores rows and can be indexed and reused.
DELETE, TRUNCATE and DROP :: Compare them side by side:
  > _**Command**: Removes · WHERE · Table stays_
  > **DELETE**: chosen rows, logged per row · yes · yes
  > **TRUNCATE**: all rows, resets identity · no · yes
  > **DROP**: the table itself · no · no
  > Simple: DELETE removes chosen rows and logs each. TRUNCATE empties the table quickly and resets identity. DROP removes the table itself. In SQL Server both DELETE and TRUNCATE can be rolled back inside a transaction.
  > 🎤 **Say it in the interview:** DELETE is DML with a WHERE clause, TRUNCATE removes all rows with minimal logging and DROP removes the object.
  > ❓ **Likely follow-up:** Can you truncate a table referenced by a foreign key? No.
How do you get the nth highest salary? :: Compare them side by side:
  > `WITH r AS (SELECT Salary, DENSE_RANK() OVER (ORDER BY Salary DESC) AS rn FROM Emp)`
  > `SELECT TOP 1 Salary FROM r WHERE rn = 3;`
  > Simple: The point of the question is handling ties. DENSE_RANK gives equal salaries the same rank without gaps.
  > 🧩 **Example:**
  > `SELECT Salary FROM (`
  > `SELECT Salary, DENSE_RANK() OVER (ORDER BY Salary DESC) AS r FROM Emp`
  > `) x WHERE r = 3;`
  > 🎤 **Say it in the interview:** I rank salaries with DENSE_RANK in descending order and select rank n.
  > ❓ **Likely follow-up:** ROW_NUMBER, RANK, DENSE_RANK difference? Unique numbers; ties with gaps; ties without gaps.
What are ACID properties and OLTP? :: Atomicity, Consistency, Isolation, Durability. OLTP systems handle many small transactions; a data warehouse stores history for analysis.
  > Simple: Move money between two accounts. Atomic: both steps happen or neither. Consistent: rules still hold. Isolated: others do not see a half done state. Durable: once committed it survives a crash. OLTP systems run many small transactions like this; OLAP systems analyse large histories.
  > 🎤 **Say it in the interview:** ACID stands for atomicity, consistency, isolation and durability. OLTP is online transaction processing: many short reads and writes.
  > ❓ **Likely follow-up:** Name the isolation levels. Read uncommitted, read committed, repeatable read, snapshot and serializable.
UNION, EXCEPT and INTERSECT :: UNION combines (removing duplicates; UNION ALL keeps them), EXCEPT (Oracle MINUS) gives rows only in the first, INTERSECT gives common rows.
  > Simple: These combine two results with the same column count and compatible types. UNION adds them, INTERSECT keeps what is in both, EXCEPT keeps what is only in the first. UNION ALL keeps duplicates and is faster.
  > 🎤 **Say it in the interview:** UNION combines distinct rows, INTERSECT returns common rows and EXCEPT returns rows from the first not in the second.
  > ❓ **Likely follow-up:** UNION or JOIN? UNION stacks rows; JOIN adds columns.
Common query tasks :: SELECT Id FROM A INTERSECT SELECT Id FROM B; -- common rows SELECT * FROM (SELECT *, ROW_NUMBER() OVER (ORDER BY Id) n FROM Emp) t
  > _**SELECT * INTO EmpCopy FROM Emp WHERE 1 = 0;**: -- empty copy_
  > **WHERE n % 2 = 1;**: -- alternate rows
  > **SELECT DISTINCT City FROM Emp;**: -- unique
  > **SELECT LEFT(Name, 5) FROM Emp;**: -- first 5 characters
  > **SELECT * FROM Emp WHERE Name LIKE 'S%';**: -- pattern
  > Simple: These come up in practical rounds. Practise writing them without help.
  > 🧩 **Example:**
  > `-- duplicates`
  > `SELECT Email, COUNT(*) FROM Users GROUP BY Email HAVING COUNT(*) > 1;`
  > `-- delete duplicates, keep the first`
  > `WITH d AS (SELECT *, ROW_NUMBER() OVER (PARTITION BY Email ORDER BY Id) rn FROM Users)`
  > `DELETE FROM d WHERE rn > 1;`
  > 🎤 **Say it in the interview:** I use GROUP BY with HAVING to find duplicates and window functions with PARTITION BY for per group results.
  > ❓ **Likely follow-up:** What does PARTITION BY do? Restarts the calculation for each group without collapsing rows.
What are clauses, aliases, variables and collation? :: A clause is a part of a statement (WHERE, ORDER BY). An alias renames a column or table. Local variables start with @; built in values such as @@ROWCOUNT were called global variables. Collation sets sorting and comparison rules: case, accent, kana and width sensitivity.
  > Simple: Clauses are the parts of a statement (SELECT, WHERE, ORDER BY). An alias is a short temporary name. A variable (DECLARE @n INT = 5) holds a value in a batch. Collation decides how text sorts and compares, including whether a equals A.
  > 🎤 **Say it in the interview:** Clauses build a statement, aliases rename within a query, variables hold values and collation defines text comparison rules.
  > ❓ **Likely follow-up:** Why might a join on text columns fail? The columns have different collations. CHAPTER 8 ADO.NET and Entity Framework Two levels of data access. The topic from zero Your C# program and the database are separate. ADO.NET is the basic plumbing: open a connection, send SQL, read results. Entity Framework sits on top and lets you work with C# objects while it writes the SQL.
What are the main components and layers of ADO.NET? :: A data provider (Connection, Command, DataReader, DataAdapter) and the disconnected DataSet (DataTable, DataRow, relations) in System.Data. Providers: SQL Server, OLE DB, ODBC, Oracle.
  > Simple: A Connection is the phone line, a Command is what you say, a DataReader reads the answer as it arrives, and a DataAdapter fills a DataSet, an in memory copy. The data provider (for example Microsoft.Data.SqlClient) knows how to talk to one database.
  > 🧩 **Example:**
  > `await using var conn = new SqlConnection(cs);`
  > `await conn.OpenAsync();`
  > `await using var cmd = new SqlCommand("SELECT Name FROM Emp WHERE Id = @id", conn);`
  > `cmd.Parameters.AddWithValue("@id", 7);`
  > `var name = (string?)await cmd.ExecuteScalarAsync();`
  > 🎤 **Say it in the interview:** The core objects are Connection, Command, DataReader, DataAdapter and DataSet, supplied through a data provider.
  > ❓ **Likely follow-up:** Why use parameters? They prevent SQL injection and help plan reuse.
Connected and disconnected architecture :: Connected: DataReader reads while the connection stays open. Disconnected: DataAdapter fills a DataSet and closes the connection.
  > Simple: Connected is a phone call kept open while you read. Disconnected is taking a photocopy home: fetch, close the connection, work offline and send changes later.
  > 🎤 **Say it in the interview:** Connected access uses a DataReader with an open connection; disconnected access uses a DataAdapter and DataSet and closes the connection while working.
  > ❓ **Likely follow-up:** Which scales better for a web request that reads and shows rows? The reader, opened late and closed early.
DataReader and DataSet: difference :: several result sets with NextResult several tables with relations
  > _**DataReader**: DataSet_
  > **forward only, read only**: in memory, editable
  > **needs open connection**: works offline
  > **fast, low memory**: heavier
  > Simple: A reader streams rows one after another, only forward, using little memory. A DataSet holds whole tables in memory with relations, and you can move around and edit.
  > 🎤 **Say it in the interview:** DataReader is a fast, forward only, read only stream that needs an open connection. DataSet is an in memory, disconnected, editable collection of tables.
  > ❓ **Likely follow-up:** Which uses more memory? DataSet.
What are the execute methods? :: await using var con = new SqlConnection(cs); await con.OpenAsync(); await using var cmd = new SqlCommand("SELECT COUNT(*) FROM Emp WHERE DeptId = @d", con); var count = (int)(await cmd.ExecuteScalarAsync())!;
  > _**Method**: Returns_
  > **ExecuteReader**: rows
  > **ExecuteScalar**: first value of first row
  > **ExecuteNonQuery**: rows affected
  > **cmd.Parameters.Add("@d", SqlDbType.Int).Value = 3;**: // parameters stop SQL injection
  > Simple: Pick by what you expect back. Rows: ExecuteReader. One value such as a count: ExecuteScalar. Nothing but a number of affected rows: ExecuteNonQuery.
  > 🎤 **Say it in the interview:** ExecuteReader returns rows, ExecuteScalar returns the first column of the first row and ExecuteNonQuery returns the affected row count.
  > ❓ **Likely follow-up:** Which for an INSERT? ExecuteNonQuery.
What is connection pooling? :: Open connections are reused. Open late, dispose early.
  > Simple: Opening a database connection is slow. The pool keeps closed connections ready. Dispose or Close returns the connection to the pool rather than really closing it, so open late and close early. Forgetting to dispose exhausts the pool and requests time out.
  > 🎤 **Say it in the interview:** Pooling reuses physical connections that share the same connection string, reducing the cost of opening them.
  > ❓ **Likely follow-up:** What is a symptom of pool exhaustion? Timeout errors while obtaining a connection.
How do you authenticate to SQL Server? :: Windows authentication, SQL Server authentication, and Microsoft Entra ID (including managed identity in Azure).
  > Simple: Windows authentication uses the signed in Windows identity. SQL authentication uses a user name and password. In Azure the preferred way is Microsoft Entra ID with a managed identity, so there is no password in configuration at all.
  > 🧩 **Example:**
  > `Server=tcp:srv.database.windows.net;Database=db;Authentication=Active Directory Default;`
  > 🎤 **Say it in the interview:** Windows or SQL authentication, and in Azure, Entra ID with managed identity so that no secrets are stored.
  > ❓ **Likely follow-up:** Where should a password go if unavoidable? In a secret store such as Key Vault.
What is an ORM? What is Entity Framework? :: An ORM maps tables to classes (EF Core, Dapper as a micro ORM, NHibernate). EF Core is Microsoft's ORM.
  > Simple: An Object Relational Mapper translates between objects and tables. You write LINQ on db.Users, EF produces SQL and turns rows into User objects. It tracks changes and saves them with one call. You should still know what SQL it generates.
  > 🎤 **Say it in the interview:** Entity Framework Core is Microsoft's ORM that maps classes to tables, translates LINQ to SQL and tracks changes.
  > ❓ **Likely follow-up:** Name a lighter alternative. Dapper, where you write the SQL yourself.
ADO.NET and EF: difference :: ADO.NET: you write SQL and map results; fastest control. EF: you write LINQ and it generates SQL; faster to develop.
  > Simple: ADO.NET gives full control and the least overhead but more code. EF gives speed of development, type safety and migrations. Many projects use EF for most work and raw SQL or Dapper for heavy queries.
  > 🎤 **Say it in the interview:** ADO.NET is low level data access; EF is a higher level ORM built on it.
  > ❓ **Likely follow-up:** Can EF run raw SQL? Yes, with FromSql and ExecuteSqlAsync.
What are DbContext and DbSet? How do you set up EF Core? :: DbContext is a session with the database; DbSet is a table.
  > `public class AppDb(DbContextOptions<AppDb> o) : DbContext(o) {`
  > `public DbSet<Order> Orders => Set<Order>();`
  > `}`
  > `builder.Services.AddDbContext<AppDb>(o => o.UseSqlServer(cs));`
  > `// dotnet ef migrations add Init then dotnet ef database update`
  > `var list = await db.Orders.AsNoTracking().Where(x => x.Total > 100).ToListAsync();`
  > Simple: DbContext is a session with the database: it knows the model, tracks objects and saves them. DbSet<T> represents one table. Register the context as scoped, one per request.
  > 🧩 **Example:**
  > `public class AppDb(DbContextOptions<AppDb> o) : DbContext(o) {`
  > `public DbSet<User> Users => Set<User>();`
  > `}`
  > `builder.Services.AddDbContext<AppDb>(o => o.UseSqlServer(cs));`
  > `// dotnet ef migrations add Init`
  > 🎤 **Say it in the interview:** DbContext is the unit of work and DbSet a collection mapped to a table. I add the provider package, register the context and manage schema with migrations.
  > ❓ **Likely follow-up:** Is DbContext thread safe? No; one context must not run two operations at once.
What are the EF development approaches? :: Code first (classes to database), database first (scaffold from database). Model first existed only in the old designer.
  > Simple: Code first: write classes, generate the database with migrations. Database first: generate classes from an existing database (scaffolding). The old model first designer belongs to EF6.
  > 🎤 **Say it in the interview:** EF Core supports code first with migrations and database first through scaffolding.
  > ❓ **Likely follow-up:** Which command scaffolds? dotnet ef dbcontext scaffold.
LINQ to SQL and EF: difference :: LINQ to SQL is old, SQL Server only, near one to one mapping. EF supports many databases and rich mapping.
  > Simple: LINQ to SQL was an early, SQL Server only mapper with a close table to class mapping. EF supports many databases and richer models, and is the one still being developed.
  > 🎤 **Say it in the interview:** LINQ to SQL is a legacy, SQL Server only ORM; Entity Framework is the actively developed, multi database one.
  > ❓ **Likely follow-up:** Would you start a new project with LINQ to SQL? No.
What are loading strategies and the N+1 problem? :: Eager (Include), explicit, and lazy loading. Lazy loading inside a loop causes one query per item (N+1); load related data up front or project with Select.
  > Simple: Load 100 orders (1 query), then touch each order's customer and load it separately (100 more): that is N+1. Eager loading brings related data in the first query, explicit loads it when you ask, lazy loads silently on access, which hides the problem. Often best is a projection selecting only needed fields.
  > 🧩 **Example:**
  > `var list = await db.Orders`
  > `.Select(o => new { o.Id, Customer = o.Customer.Name })`
  > `.ToListAsync();`
  > 🎤 **Say it in the interview:** EF offers eager, explicit and lazy loading. N+1 is one query per related item; I fix it with Include or projection.
  > ❓ **Likely follow-up:** What is a risk of many Includes? Row multiplication; split queries can help. CHAPTER 9 ASP.NET MVC The classic MVC framework (.NET Framework). The same ideas continue in ASP.NET Core MVC. The topic from zero A web server receives a request and must return a response. MVC divides that work into three roles so that each can change on its own. Think of a restaurant: the controller is the waiter who takes the order, the model is the kitchen with the food and rules, and the view is the plate as it is served. This chapter describes classic MVC on .NET Framework, which many existing applications still use.
What is MVC and its life cycle? :: Model (data and rules), View (HTML), Controller (handles the request). Life cycle: routing, controller creation, action selection, model binding, filters, action, result execution.
  > `MVC`
  > `Model              View        Controller`
  > _**data and rules**: what users see · handles requests_
  > Simple: Follow one request, /orders/details/5. Routing reads the URL, chooses OrdersController and Details. Model binding turns 5 into the parameter. Filters run. The action gets data and returns a view, which renders HTML.
  > 🎤 **Say it in the interview:** MVC separates data, presentation and request handling. A request passes through routing, controller creation, model binding, filters, action execution and result rendering.
  > ❓ **Likely follow-up:** Which part should hold business rules? The model or a service layer, not the controller.
What are the advantages over Web Forms? :: Separation of concerns, easy unit testing and TDD, full control of HTML, clean URLs, no ViewState.
  > Simple: Web Forms imitated desktop programming: controls and events, with state hidden in the page. MVC accepts how the web really works, with requests and responses, so you control the HTML and can test controllers without a browser.
  > 🎤 **Say it in the interview:** Better separation of concerns, testability, clean URLs, control over markup and no ViewState.
  > ❓ **Likely follow-up:** What was Web Forms' strength? Fast building of data entry screens with ready controls.
Which assembly and folders? :: System.Web.Mvc. Folders: Controllers, Models, Views, App_Start, Content, Scripts, Areas.
  > Simple: Convention over configuration: a controller named HomeController looks for views in Views/Home. Knowing the convention explains most "view not found" errors.
  > 🎤 **Say it in the interview:** System.Web.Mvc, with conventional folders such as Controllers, Models and Views.
  > ❓ **Likely follow-up:** Which suffix must a controller class have? Controller.
What are filters and their types? In what order do they run? :: Code that runs around actions: authentication, authorization, action, result and exception filters. Exception filters run when something throws. Order within a type: global, controller, action.
  > _**authentication**: authorization · action · result_
  > `filters  filters`
  > Simple: Filters are security gates and checkpoints around an action, so you do not repeat logging or permission code in every method.
  > 🎤 **Say it in the interview:** Filters add cross cutting logic. They run as authentication, authorization, action, then result, with exception filters on errors.
  > ❓ **Likely follow-up:** If authorization fails, does the action run? No.
Levels, custom filters and cancelling :: Apply globally, on a controller or on an action. Create custom ones by implementing IActionFilter or deriving from ActionFilterAttribute. Setting filterContext.Result in an earlier filter stops further processing. OutputCacheAttribute is an action and result filter; examples of authorization filters: [Authorize], [RequireHttps].
  > Simple: Setting a result early is how you short circuit: like a guard refusing entry before you reach the counter.
  > 🧩 **Example:**
  > `public class LogAttribute : ActionFilterAttribute {`
  > `public override void OnActionExecuting(ActionExecutingContext c) { /* before */ }`
  > `}`
  > 🎤 **Say it in the interview:** Filters can be global, controller or action level; custom ones implement filter interfaces and can short circuit by setting the result.
  > ❓ **Likely follow-up:** Where are global filters registered? In FilterConfig.
What are authentication and authorization, and their types? :: Authentication: who you are. Authorization: what you may do. Types: Forms, Windows, token or claims based, external providers (Passport is obsolete).
  > `FormsAuthentication.SetAuthCookie(user, remember); // web.config: <authentication mode="Forms" />`
  > `[Authorize(Roles = "Admin")] public ActionResult Delete(int id) { ... }`
  > Simple: Showing an ID card at the office gate is authentication. Whether your card opens the server room is authorization. Always do both on the server.
  > 🎤 **Say it in the interview:** Authentication establishes identity and authorization checks permissions, using Windows, forms, or token and claims based schemes.
  > ❓ **Likely follow-up:** What is a claim? A statement about the user, such as an email or role.
What is output caching? :: [OutputCache(Duration = 60, VaryByParam = "id")] stores the result of an action.
  > Simple: If a product page is the same for everyone for a minute, render it once and reuse it. Be careful with personal pages: caching them wrongly can show one user another's data.
  > 🎤 **Say it in the interview:** Output caching stores an action's rendered result for a duration, varying by parameters.
  > ❓ **Likely follow-up:** How do you invalidate it? Let it expire or remove the item in code.
What is routing? Default route and where is it defined? :: Maps URLs to actions, defined in App_Start/RouteConfig.cs and registered from Global.asax into the route table. Settings used by routing: web.config (the routing module) and Global.asax. Web Forms uses MapPageRoute; MVC uses MapRoute.
  > `routes.MapRoute("Default", "{controller}/{action}/{id}",`
  > `new { controller = "Home", action = "Index", id = UrlParameter.Optional });`
  > Simple: Routing is the receptionist matching the URL to a desk. Routes are tried in order, so specific ones come before general ones.
  > 🎤 **Say it in the interview:** Routing maps URL patterns to controllers and actions; the default is controller, action and optional id, defined in RouteConfig.
  > ❓ **Likely follow-up:** What URL reaches Home and Index? The site root.
What are attribute routing and route constraints? :: Compare them side by side:
  > `routes.MapMvcAttributeRoutes();`
  > `[Route("orders/{id:int:min(1)}")] public ActionResult Get(int id) => View();`
  > Simple: Placing the route on the action keeps URL and code together. A constraint such as int makes /orders/abc fail to match instead of causing a conversion error.
  > 🎤 **Say it in the interview:** Attribute routing declares routes on controllers and actions; constraints restrict parameter values.
  > ❓ **Likely follow-up:** Are constraints validation? No, they only decide whether a route matches.
ViewData, ViewBag and TempData: difference :: a TempData.Keep() retains read values; TempData.Peek() reads without marking for deletion.
  > _**Item**: Type · Lifetime_
  > **ViewData**: dictionary · current request
  > **ViewBag**: dynamic wrapper of ViewData · current request
  > **TempDat**: dictionary (session) · until read, can cross a redirect
  > Simple: Think of notes: ViewData and ViewBag are notes for this visit only; TempData is a note that waits for your next visit and is thrown away once read. The classic use is "Saved successfully" after a redirect.
  > 🎤 **Say it in the interview:** ViewData and ViewBag carry data within a request; TempData survives until read, including across a redirect.
  > ❓ **Likely follow-up:** Why prefer a view model? Compile time checking and clarity.
How is data passed from controller to view? :: A strongly typed model (best), ViewData, ViewBag or TempData.
  > 🧩 **Example:**
  > `// controller`
  > `return View(new OrderVm { Id = 5, Total = 400 });`
  > `// view`
  > `@model OrderVm`
  > `<p>@Model.Total</p>`
  > 🎤 **Say it in the interview:** Preferably through a strongly typed model, or through ViewData, ViewBag and TempData.
  > ❓ **Likely follow-up:** What fails if you misspell a ViewBag name? Nothing at compile time; the value is simply null.
What is a ViewModel? :: A class shaped for one view, combining only the fields it needs.
  > Simple: Your User table has a password hash; your profile page must not receive it. A view model carries exactly what the screen needs and also protects against over posting, where a request sets fields you never meant to expose.
  > 🎤 **Say it in the interview:** A view model is a class tailored to a view, separating presentation from domain entities.
  > ❓ **Likely follow-up:** How do you map to it? Manually or with a mapping tool.
What are partial views, areas and child actions? Can views be :: Partial view: reusable piece of a page. Areas: split a large app into modules, each with an AreaRegistration class. Child action: Html.Action renders another action inside a view. Views in Views/Shared serve many controllers.
  > Simple: Partials are reusable blocks such as a product card. Areas are departments in a large site, each with its own controllers and views. A child action runs its own logic, such as a cart summary on every page.
  > 🎤 **Say it in the interview:** Partial views reuse markup, areas modularise an application, child actions render another action and shared views serve all controllers.
  > ❓ **Likely follow-up:** What replaced child actions in ASP.NET Core? View components.
How does validation work? Data annotations and validation :: Remote calls the server while the user types. Always validate on the server.
  > `public class User {`
  > `[Required, StringLength(50)] public string Name { get; set; }`
  > `[EmailAddress] public string Email { get; set; }`
  > `[Range(18, 60)] public int Age { get; set; }`
  > `[Remote("IsFree", "Account")] public string Login { get; set; }`
  > `}`
  > Simple: Rules are written once on the model. Client script gives quick feedback, but a user can bypass the browser, so ModelState.IsValid on the server is what really protects the data.
  > 🎤 **Say it in the interview:** Data annotations declare rules; model binding validates them and records errors in ModelState, which the view displays.
  > ❓ **Likely follow-up:** How do you validate across two fields? A custom attribute or IValidatableObject.
What are scaffolding, bundling and minification? :: Scaffolding generates CRUD code from a model. Bundling joins files and minification removes spaces, configured in BundleConfig.cs.
  > Simple: Scaffolding is a starter kit that you then edit. Bundling and minification reduce the number and size of files a browser downloads. Modern front ends use tools such as Vite for the latter.
  > 🎤 **Say it in the interview:** Scaffolding generates code from models; bundling combines files and minification shrinks them.
  > ❓ **Likely follow-up:** Is bundling applied in debug mode? Normally not.
What are view engines? Razor and ASPX difference :: Compare them side by side:
  > _**Point**: Razor · ASPX_
  > **Code start**: @ · <% %>
  > **Extension**: .cshtml, .vbhtml · .aspx
  > **Style**: concise · verbose
  > Simple: The view engine turns a template with code into HTML. Razor uses a single @ and works out where the code ends, so pages stay readable. It also encodes output by default, which protects against script injection.
  > 🎤 **Say it in the interview:** A view engine renders views; Razor is the concise, current syntax compared with the older ASPX style.
  > ❓ **Likely follow-up:** How do you output raw HTML? Html.Raw, only with trusted content.
Razor syntax rules, comments and use in JavaScript :: <p>@x and @(x * 2)</p> // expressions @* a comment *@ <script> var id = @Model.Id; </script> // only inside a .cshtml file
  > _**@{ var x = 5; }**: // code block_
  > Simple: Server code runs before the page reaches the browser; JavaScript runs after. When passing server values into script, serialise them so quotes cannot break the code.
  > 🎤 **Say it in the interview:** @ introduces expressions and blocks, @* *@ comments, and Razor works only inside view files.
  > ❓ **Likely follow-up:** How do you print a literal @ sign? Write @@.
What are sections, RenderSection and _ViewStart? :: A layout calls @RenderSection("scripts", required: false); a view fills @section scripts { }. _ViewStart.cshtml runs before each view, usually to set the layout.
  > Simple: The layout is a picture frame with labelled empty slots; each page fills the slots it needs, for example page specific scripts.
  > 🎤 **Say it in the interview:** Sections let views supply content to named places in a layout; _ViewStart runs common code before views.
  > ❓ **Likely follow-up:** What does RenderBody do? Places the main content of the view in the layout.
What are display modes? :: Choosing a different view for devices, such as Index.Mobile.cshtml.
  > Simple: A classic technique from before responsive CSS became normal. Today one responsive view usually replaces separate mobile views.
  > 🎤 **Say it in the interview:** Display modes select device specific views by naming convention.
  > ❓ **Likely follow-up:** What is preferred now? Responsive design.
What is NonAction? :: [NonAction] stops a public method from being called as an action.
  > Simple: Every public method on a controller is reachable by URL unless you say otherwise. A public helper left exposed can be a security hole.
  > 🎤 **Say it in the interview:** NonAction marks a public controller method as not invokable by requests.
  > ❓ **Likely follow-up:** What is a simpler option? Make the helper private or move it to a service.
How do you handle errors? :: try/catch, overriding OnException, [HandleError] exception filter, Application_Error, and custom error pages through customErrors in web.config.
  > Simple: Handle expected problems where they happen; let unexpected ones reach one central place that logs details and shows a friendly page. Never show stack traces to users.
  > 🎤 **Say it in the interview:** Local try catch, OnException or HandleError filters, Application_Error and custom error pages.
  > ❓ **Likely follow-up:** What should be logged? The error and context, without secrets.
How do you secure an MVC application? :: HTTPS, [Authorize], anti forgery tokens against CSRF, output encoding against XSS, parameterised queries against SQL injection, input validation and no open redirects.
  > Simple: Name the attack with each defence. CSRF: another site makes your browser submit a request; the anti forgery token stops it. XSS: injected script runs; encoding stops it. SQL injection: input becomes SQL; parameters stop it.
  > 🧩 **Example:**
  > `@Html.AntiForgeryToken()`
  > `[HttpPost, ValidateAntiForgeryToken]`
  > 🎤 **Say it in the interview:** HTTPS, authentication and authorization, anti forgery tokens, output encoding, parameterised queries and validation.
  > ❓ **Likely follow-up:** What is over posting? Binding unexpected fields; use view models.
Unit testing and combining with Web Forms :: Tools: MSTest, NUnit, xUnit, Moq. MVC suits TDD better than Web Forms. Both can live in one web application.
  > Simple: Because a controller is an ordinary class, you can create it with fake services and check the result. Teams migrate old sites by adding MVC pages beside Web Forms and moving screen by screen.
  > 🎤 **Say it in the interview:** Controllers are testable with tools like xUnit and Moq, and MVC can coexist with Web Forms.
  > ❓ **Likely follow-up:** What makes a controller hard to test? Creating its dependencies itself or using static context. CHAPTER 10 ASP.NET Web Forms Older technology, still asked for maintenance roles. It exists only on .NET Framework. The topic from zero Web Forms (2002) let developers build web pages like desktop forms: drag a button, double click, write the click code. Because the web forgets everything between requests, the framework stores page state in a hidden field. Do not use it for new work, but expect questions if the job includes maintenance. • Postback: the page submitting to itself. • ViewState: remembered control values.
What are the page life cycle events? :: As shown above. ViewState is loaded after Init, so it is available from PreLoad and Page_Load.
  > Simple: The page is created again on every request. Memory trick: initialise controls, load their values, handle what the user did, prepare, save state, render HTML, unload.
  > 🎤 **Say it in the interview:** PreInit, Init, Load, control events, PreRender, SaveStateComplete, Render and Unload.
  > ❓ **Likely follow-up:** What does IsPostBack tell you? Whether this is a first load or a submit, so you bind data only once.
What is the base class? What is Response.Output.Write? :: Pages derive from System.Web.UI.Page. Response.Output.Write writes formatted output.
  > 🧩 **Example:**
  > `public partial class Home : System.Web.UI.Page { }`
  > `Response.Output.Write("Total: {0:N2}", total);`
  > 🎤 **Say it in the interview:** System.Web.UI.Page; Response.Output.Write supports format strings.
  > ❓ **Likely follow-up:** Why is the class partial? The other part is generated from the markup.
Server.Transfer and Response.Redirect: difference :: on the server, URL unchanged tells browser to request again RedirectPermanent sends status 301.
  > _**Server.Transfer**: Response.Redirect_
  > **same application only**: any URL
  > Simple: Transfer is a receptionist passing your file to a colleague inside the office. Redirect is telling you to go to another counter yourself, which costs one more round trip but updates the address bar.
  > 🎤 **Say it in the interview:** Transfer happens on the server keeping the URL; Redirect asks the browser to make a new request.
  > ❓ **Likely follow-up:** Which status code does Redirect send? 302.
What are the types of caching? :: Page output caching, fragment caching (part of a page, via user controls), and data caching.
  > Simple: Cache the whole page, one part of it, or just the data. Data caching is the most flexible, because different pages can share it.
  > 🎤 **Say it in the interview:** Page output caching, fragment caching and data caching.
  > ❓ **Likely follow-up:** What is a sliding expiration? The time restarts on each access.
What are the types of state management? :: Compare them side by side:
  > `State`
  > `management`
  > _**Client side**: cookies · query string · hidden fields_
  > **Server side**: Application · Cache
  > `Session`
  > Simple: The question behind all of them: where is the information kept? In the browser (light on the server, but visible to the user) or on the server (private, but uses memory).
  > 🎤 **Say it in the interview:** Client side: ViewState, cookies, query strings and hidden fields. Server side: session, application state and cache.
  > ❓ **Likely follow-up:** Which should hold a password? None of them.
What is ViewState and how long does it last? :: Values stored in a hidden field __VIEWSTATE in the page, kept across postbacks of that page only.
  > Simple: Open page source on an old site and you see a long encoded string: that is it. Large grids make it huge and slow the page, so disable it where not needed. It is encoded, not automatically secret.
  > 🎤 **Say it in the interview:** ViewState preserves control values across postbacks of the same page in a hidden field.
  > ❓ **Likely follow-up:** Does it survive navigating to another page? No.
How can session state be stored? Cookieless session? :: InProc, StateServer, SQLServer, Custom. Cookieless sessions put the session id in the URL.
  > Simple: InProc is fastest but is lost when the application restarts and does not work across several servers. State Server or SQL Server share it. Putting the session id in the URL risks it being copied or logged.
  > 🎤 **Say it in the interview:** In process, state server, SQL Server or custom providers; cookieless mode embeds the id in the URL.
  > ❓ **Likely follow-up:** What must objects be for out of process storage? Serializable.
What are cookie types? :: Session cookies (until browser closes) and persistent cookies (with an expiry date).
  > Simple: A session cookie is a visitor badge returned when you leave; a persistent cookie is a membership card with an expiry date.
  > 🎤 **Say it in the interview:** Session cookies and persistent cookies.
  > ❓ **Likely follow-up:** How do you make a cookie persistent? Set its Expires property.
What are the validators? :: RequiredFieldValidator, RangeValidator, CompareValidator (two controls match), RegularExpressionValidator, CustomValidator, ValidationSummary. Page.Validate() runs all. Validate on both client and server.
  > Simple: Controls that check input in the browser and again on the server. On the server you must still check Page.IsValid.
  > 🎤 **Say it in the interview:** Required field, range, compare, regular expression and custom validators, plus the validation summary.
  > ❓ **Likely follow-up:** What are validation groups? Sets of validators triggered separately.
Event handlers, JavaScript and Global.asax :: Add handlers in markup (OnClick="Save") or code (btn.Click += Save;). Register scripts with ClientScript.RegisterStartupScript. Global.asax events: Application_Start, End, Error, BeginRequest, Session_Start, Session_End.
  > Simple: Global.asax is the application's diary of life events: started, request began, error happened, session started.
  > 🎤 **Say it in the interview:** Events are wired in markup or code, scripts registered through ClientScript and application events handled in Global.asax.
  > ❓ **Likely follow-up:** Which event is good for central error logging? Application_Error.
web.config and machine.config :: machine.config applies to the whole machine; web.config to an application and can exist in several folders. A site can run without web.config using defaults. appSettings holds key and value settings. Protected configuration encrypts sections.
  > Simple: Settings are inherited from general to specific: machine, site, folder. A child file can override the parent unless the setting is locked.
  > 🎤 **Say it in the interview:** machine.config holds server wide defaults; web.config configures an application or folder.
  > ❓ **Likely follow-up:** What happens when web.config changes? The application restarts.
App_Code, themes and localisation :: All files in one App_Code folder must use one language unless configured with subfolders. Themes go in App_Themes with skins and CSS. Localisation uses resource files and System.Globalization, System.Resources.
  > Simple: These are folder conventions that ASP.NET treats specially, so their names must be exact.
  > 🎤 **Say it in the interview:** App_Code holds shared code, App_Themes holds skins and styles, and resource files provide localisation.
  > ❓ **Likely follow-up:** What is a skin file? Default appearance settings for server controls.
Role security, Passport and security controls :: Role based security allows by role. Passport was Microsoft's old single sign on and is gone; use OpenID Connect today. Security controls: Login, LoginView, LoginStatus, LoginName, CreateUserWizard, ChangePassword, PasswordRecovery.
  > Simple: The login controls provided ready made screens. Today identity is usually delegated to an identity provider such as Microsoft Entra ID.
  > 🎤 **Say it in the interview:** Roles restrict access, Passport is obsolete and ASP.NET offers login related controls.
  > ❓ **Likely follow-up:** What replaces Passport style sign in? OpenID Connect.
Repeater templates and built in objects :: Templates: HeaderTemplate, ItemTemplate, AlternatingItemTemplate, SeparatorTemplate, FooterTemplate. Objects: Request, Response, Server, Session, Application, Context.
  > Simple: A repeater gives full control of markup: you say what the header, each item and the footer look like.
  > 🎤 **Say it in the interview:** Header, item, alternating item, separator and footer templates; Request, Response, Server, Session and Application are built in.
  > ❓ **Likely follow-up:** Which template is mandatory in practice? ItemTemplate.
Email, browser caching and cross page posting :: Cross page posting submits to another page with PostBackUrl; read it through PreviousPage. For new mail code Microsoft suggests a library such as MailKit.
  > `using var mail = new SmtpClient("smtp.example.com");`
  > `mail.Send("from@example.com", "to@example.com", "Subject", "Body");`
  > `Response.Cache.SetCacheability(HttpCacheability.NoCache);`
  > Simple: These are practical tasks from old applications. Keep mail server settings in configuration and passwords out of source code, and send slow email from a background job.
  > 🎤 **Say it in the interview:** Mail is sent with an SMTP client, caching is controlled through Response.Cache and PostBackUrl enables cross page posting.
  > ❓ **Likely follow-up:** Which is the safer way to pass data between pages? Server side state or validated query values. CHAPTER 11
