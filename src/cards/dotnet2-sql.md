# SQL, deeper
track: sql
order: 22
source: .NET Interview Questions Part II (reworded)

What are the normal forms? :: 1NF no repeating groups, 2NF no partial dependency, 3NF no transitive dependency, plus BCNF and higher.
What are relationships? :: Links between tables: one-to-one, one-to-many and many-to-many.
Types of subquery? :: Single-row, multi-row, correlated and nested subqueries.
Local versus global variables? :: Local variables (@x) live inside a batch or procedure. Global ones like @@ROWCOUNT are system values.
What is data integrity? :: Accuracy and consistency of data, enforced by constraints and keys.
What is a data warehouse? :: A central store of historical data from many sources, built for reporting and analysis.
What is a cross join? :: Every row of one table paired with every row of the other (a Cartesian product).
What is collation? :: Rules for sorting and comparing text, including case and accents.
Collation sensitivities? :: Case, accent, kana and width sensitivity.
Pros and cons of stored procedures? :: Faster through plan reuse, reusable, secure, less network traffic. But logic is split from app code and harder to version and test.
What is OLTP? :: Online transaction processing: many small, fast reads and writes, as in orders and payments.
What is a clause? :: A part of a statement, such as WHERE, GROUP BY or ORDER BY.
What is a recursive stored procedure? :: One that calls itself until a stop condition. SQL Server limits nesting to 32 levels.
UNION, MINUS and INTERSECT? :: UNION combines results, INTERSECT keeps rows common to both, and MINUS (EXCEPT in SQL Server) keeps rows only in the first.
What is an alias? :: A temporary name for a column or table using AS.
How to copy a table's structure only? :: SELECT * INTO NewTable FROM Old WHERE 1 = 0.
How to find common records in two tables? :: INNER JOIN on the key, or INTERSECT.
How to get alternate records? :: Use ROW_NUMBER() and filter where the number is odd or even.
How to select unique records? :: SELECT DISTINCT, or GROUP BY.
How to take the first 5 characters? :: SELECT LEFT(col, 5) or SUBSTRING(col, 1, 5).
Types of user-defined functions? :: Scalar, inline table-valued and multi-statement table-valued.
Aggregate versus scalar functions? :: Aggregate functions work on many rows and return one value (SUM, AVG). Scalar functions work on one value and return one.
Which operator does pattern matching? :: LIKE, with % and _ wildcards.
What are magic tables? :: Inserted and deleted, which triggers use to see the new and old row values.
