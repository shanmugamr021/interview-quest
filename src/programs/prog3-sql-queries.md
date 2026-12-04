# SQL programs
order: 12

## P: Find the Nth highest salary (DENSE_RANK)
level: medium
tags: salary, dense_rank, nth
Table Employee(Id, Name, Salary, DeptId). Return the 3rd highest distinct salary.
### Solution
```sql
SELECT DISTINCT Salary
FROM (
    SELECT Salary, DENSE_RANK() OVER (ORDER BY Salary DESC) AS rnk
    FROM Employee
) t
WHERE rnk = 3;
```
DENSE_RANK gives tied salaries the same rank with no gaps, so rank 3 is the 3rd distinct salary. Change 3 to N.

## P: Nth highest salary with OFFSET FETCH
level: medium
tags: salary, offset, nth
Do the same without window functions.
### Solution
```sql
SELECT Salary
FROM (SELECT DISTINCT Salary FROM Employee) d
ORDER BY Salary DESC
OFFSET 2 ROWS FETCH NEXT 1 ROW ONLY;      -- N - 1 = 2
```
Distinct first, then skip N - 1 rows. Returns no row if there are fewer than N salaries.

## P: Nth highest salary with a correlated subquery
level: medium
tags: salary, subquery, nth
The classic version that works on any database.
### Solution
```sql
SELECT DISTINCT e1.Salary
FROM Employee e1
WHERE 2 = (SELECT COUNT(DISTINCT e2.Salary)
           FROM Employee e2
           WHERE e2.Salary > e1.Salary);   -- N - 1 = 2
```
A salary is the Nth highest when exactly N - 1 distinct salaries are higher. It runs the subquery per row, so it is slow on big tables.

## P: Second highest salary using MAX
level: easy
tags: salary, subquery
Get the second highest salary with the simplest query.
### Solution
```sql
SELECT MAX(Salary) AS SecondHighest
FROM Employee
WHERE Salary < (SELECT MAX(Salary) FROM Employee);
```
Returns NULL if there is no second salary.

## P: Highest salary in each department
level: medium
tags: group, join
Show the employee with the highest salary per department.
### Solution
```sql
SELECT d.Name AS Dept, e.Name, e.Salary
FROM Employee e
JOIN Department d ON d.Id = e.DeptId
WHERE e.Salary = (SELECT MAX(Salary) FROM Employee WHERE DeptId = e.DeptId);
-- window version (handles ties with RANK, or one row with ROW_NUMBER)
SELECT * FROM (
  SELECT e.*, RANK() OVER (PARTITION BY DeptId ORDER BY Salary DESC) AS rnk FROM Employee e
) x WHERE rnk = 1;
```

## P: Top 3 salaries per department
level: medium
tags: window, partition
Return the top 3 distinct salaries in each department.
### Solution
```sql
SELECT DeptId, Name, Salary
FROM (
  SELECT DeptId, Name, Salary,
         DENSE_RANK() OVER (PARTITION BY DeptId ORDER BY Salary DESC) AS rnk
  FROM Employee
) t
WHERE rnk <= 3;
```
PARTITION BY restarts the ranking for each department.

## P: Find duplicate rows
level: easy
tags: duplicates, having
Find emails that appear more than once.
### Solution
```sql
SELECT Email, COUNT(*) AS Cnt
FROM Users
GROUP BY Email
HAVING COUNT(*) > 1;
```

## P: Delete duplicate rows but keep one
level: medium
tags: duplicates, cte
Delete extra copies of the same email and keep the lowest Id.
### Solution
```sql
WITH d AS (
    SELECT *, ROW_NUMBER() OVER (PARTITION BY Email ORDER BY Id) AS rn
    FROM Users
)
DELETE FROM d WHERE rn > 1;
```
SQL Server lets you delete through a CTE. Test with a SELECT first.

## P: Employees who earn more than their manager
level: medium
tags: self-join
Employee(Id, Name, Salary, ManagerId).
### Solution
```sql
SELECT e.Name
FROM Employee e
JOIN Employee m ON m.Id = e.ManagerId
WHERE e.Salary > m.Salary;
```
A self join treats the same table as employee and manager.

## P: Employees with no department
level: easy
tags: join, null
List employees who have no matching department.
### Solution
```sql
SELECT e.Name
FROM Employee e
LEFT JOIN Department d ON d.Id = e.DeptId
WHERE d.Id IS NULL;
-- or
SELECT Name FROM Employee e WHERE NOT EXISTS (SELECT 1 FROM Department d WHERE d.Id = e.DeptId);
```

## P: Departments with more than 5 employees
level: easy
tags: group, having
### Solution
```sql
SELECT DeptId, COUNT(*) AS Cnt
FROM Employee
GROUP BY DeptId
HAVING COUNT(*) > 5;
```
HAVING filters after grouping. WHERE filters before.

## P: Running total
level: medium
tags: window, running-total
Show each order with a cumulative total by date.
### Solution
```sql
SELECT OrderDate, Amount,
       SUM(Amount) OVER (ORDER BY OrderDate
                         ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS RunningTotal
FROM Orders;
```
Always give an explicit ROWS frame. The default RANGE frame is slower and treats ties together.

## P: Compare each row with the previous row
level: medium
tags: window, lag
Show each day's sales and the change from the day before.
### Solution
```sql
SELECT SaleDate, Amount,
       Amount - LAG(Amount) OVER (ORDER BY SaleDate) AS ChangeFromPrev
FROM DailySales;
```
LAG looks back one row. LEAD looks forward.

## P: Customers who never ordered
level: easy
tags: not-exists
### Solution
```sql
SELECT c.Id, c.Name
FROM Customer c
WHERE NOT EXISTS (SELECT 1 FROM Orders o WHERE o.CustomerId = c.Id);
```
NOT EXISTS is safer than NOT IN, which fails when the subquery returns a NULL.

## P: Pivot monthly sales into columns
level: medium
tags: pivot
Turn rows of (Product, Month, Amount) into one row per product with a column per month.
### Solution
```sql
SELECT Product, [Jan], [Feb], [Mar]
FROM (SELECT Product, Month, Amount FROM Sales) s
PIVOT (SUM(Amount) FOR Month IN ([Jan], [Feb], [Mar])) p;
-- portable version
SELECT Product,
  SUM(CASE WHEN Month='Jan' THEN Amount END) AS Jan,
  SUM(CASE WHEN Month='Feb' THEN Amount END) AS Feb
FROM Sales GROUP BY Product;
```

## P: Find consecutive numbers or gaps
level: hard
tags: window, gaps-islands
Find ids that appear in a run of at least 3 consecutive rows.
### Solution
```sql
SELECT DISTINCT Num
FROM (
  SELECT Num,
         LAG(Num) OVER (ORDER BY Id) AS p1,
         LAG(Num, 2) OVER (ORDER BY Id) AS p2
  FROM Logs
) t
WHERE Num = p1 AND Num = p2;
```
For long islands use the ROW_NUMBER difference trick: Id - ROW_NUMBER() OVER (PARTITION BY Num ORDER BY Id) is constant within a run.

## P: Copy a table structure without data
level: easy
tags: ddl
### Solution
```sql
SELECT * INTO EmployeeCopy FROM Employee WHERE 1 = 0;
```

## P: Get alternate (odd or even) rows
level: easy
tags: window
### Solution
```sql
SELECT * FROM (
  SELECT *, ROW_NUMBER() OVER (ORDER BY Id) AS rn FROM Employee
) t WHERE rn % 2 = 1;     -- use = 0 for even rows
```

## P: Update with a join
level: medium
tags: update, join
Give a 10% raise to everyone in the Sales department.
### Solution
```sql
UPDATE e
SET e.Salary = e.Salary * 1.10
FROM Employee e
JOIN Department d ON d.Id = e.DeptId
WHERE d.Name = 'Sales';
```
Always run it as a SELECT first, and wrap it in a transaction.

## P: Count of employees per department including empty departments
level: easy
tags: left-join, group
### Solution
```sql
SELECT d.Name, COUNT(e.Id) AS Cnt
FROM Department d
LEFT JOIN Employee e ON e.DeptId = d.Id
GROUP BY d.Name;
```
COUNT(e.Id) ignores NULLs, so empty departments show 0. COUNT(*) would show 1.

## P: Find the median salary
level: hard
tags: window, median
### Solution
```sql
SELECT DISTINCT PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY Salary) OVER () AS Median
FROM Employee;
```
PERCENTILE_CONT interpolates between the two middle values when the count is even.
