# SQL Server fundamentals
track: sql
order: 12
source: .NET Interview Questions Part I (reworded)

DBMS versus RDBMS? :: An RDBMS stores data in related tables with keys and constraints. A plain DBMS may not enforce relations.
What are constraints? :: Rules on columns: NOT NULL, UNIQUE, PRIMARY KEY, FOREIGN KEY, CHECK and DEFAULT.
Primary key versus unique key? :: A table has one primary key and it cannot be null. It can have several unique keys and they allow a null.
What are triggers? :: Code that runs automatically on insert, update or delete (AFTER or INSTEAD OF), or on DDL events.
What is a view? :: A saved query that acts like a virtual table.
HAVING versus WHERE? :: WHERE filters rows before grouping. HAVING filters groups after aggregation.
What is a subquery? :: A query nested inside another query, used in WHERE, FROM or SELECT.
What is an identity column? :: A column whose value SQL Server generates automatically with a seed and increment.
What are joins? :: Ways to combine rows from tables based on a related column.
Types of joins? :: INNER, LEFT, RIGHT, FULL OUTER, CROSS and self joins.
What is a self join? :: Joining a table to itself, for example to match employees with their managers.
What are indexes? :: Structures that speed up lookups at the cost of extra storage and slower writes.
What is a clustered index? :: It defines the physical order of rows, so a table has only one.
What is a non-clustered index? :: A separate structure with key values and pointers to rows. A table can have many.
Clustered versus non-clustered? :: Clustered stores the data itself in key order. Non-clustered stores pointers and needs a lookup to fetch other columns.
Which column should get an index? :: Columns used often in WHERE, JOIN and ORDER BY with good selectivity.
Stored procedure versus function? :: A procedure can change data, return several results and have output parameters. A function must return a value and is usable inside queries.
How do you optimise a query or procedure? :: Check the execution plan, add proper indexes, avoid SELECT *, avoid cursors and functions on indexed columns, and use set-based logic.
What is a cursor and why avoid it? :: It processes rows one at a time. It is slow compared with set-based statements.
SCOPE_IDENTITY versus @@IDENTITY? :: SCOPE_IDENTITY returns the last identity in the current scope. @@IDENTITY may include values from triggers.
What is a CTE? :: A named temporary result defined with WITH, useful for readability and recursion.
DELETE, TRUNCATE and DROP? :: DELETE removes chosen rows and is logged. TRUNCATE removes all rows quickly and resets identity. DROP removes the table itself.
How to find the Nth highest salary? :: Use DENSE_RANK() over salary descending and pick rank N, or OFFSET FETCH after distinct ordering.
What are ACID properties? :: Atomicity, consistency, isolation and durability of transactions.
What are magic tables? :: The inserted and deleted tables a trigger can read to see new and old row values.
