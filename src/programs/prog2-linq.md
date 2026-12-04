# LINQ programs
order: 11

## P: Group employees by department and count them
level: easy
tags: groupby
Given a list of employees with Name, Dept and Salary, show each department with its employee count.
### Solution
```csharp
var result = employees
    .GroupBy(e => e.Dept)
    .Select(g => new { Dept = g.Key, Count = g.Count() });
```
GroupBy gives one group per key. Select projects the key and the group size.

## P: Find the second highest salary
level: medium
tags: orderby, skip
Return the second highest distinct salary.
### Solution
```csharp
var second = employees
    .Select(e => e.Salary)
    .Distinct()
    .OrderByDescending(s => s)
    .Skip(1)
    .FirstOrDefault();
```
Use Distinct so ties don't count twice. For the Nth highest, use Skip(n - 1).

## P: Get the Nth highest salary with the employee
level: medium
tags: groupby, skip
Return the employees who earn the 3rd highest salary.
### Solution
```csharp
int n = 3;
var result = employees
    .GroupBy(e => e.Salary)
    .OrderByDescending(g => g.Key)
    .Skip(n - 1)
    .FirstOrDefault()?.ToList();
```
Group by salary so ties stay together, order the groups and skip the first n - 1.

## P: Highest paid employee in each department
level: medium
tags: groupby, maxby
List the top earner of every department.
### Solution
```csharp
var top = employees
    .GroupBy(e => e.Dept)
    .Select(g => g.OrderByDescending(e => e.Salary).First());
// .NET 6+
var top2 = employees.GroupBy(e => e.Dept).Select(g => g.MaxBy(e => e.Salary));
```
MaxBy is cleaner and avoids a full sort.

## P: Inner join two lists
level: easy
tags: join
Join employees to departments by DeptId and show the employee name with the department name.
### Solution
```csharp
var result = from e in employees
             join d in departments on e.DeptId equals d.Id
             select new { e.Name, Dept = d.Name };
// method syntax
var r2 = employees.Join(departments, e => e.DeptId, d => d.Id, (e, d) => new { e.Name, Dept = d.Name });
```
Only employees with a matching department are returned.

## P: Left join in LINQ
level: medium
tags: join, groupjoin
Show all employees even when they have no department.
### Solution
```csharp
var result = from e in employees
             join d in departments on e.DeptId equals d.Id into gj
             from d in gj.DefaultIfEmpty()
             select new { e.Name, Dept = d?.Name ?? "None" };
```
GroupJoin plus DefaultIfEmpty gives a left join.

## P: Flatten a list of lists with SelectMany
level: easy
tags: selectmany
Each customer has many orders. Get one flat list of all orders.
### Solution
```csharp
var orders = customers.SelectMany(c => c.Orders);
var withOwner = customers.SelectMany(c => c.Orders, (c, o) => new { c.Name, o.Id });
```
Select would give a list of lists. SelectMany flattens them.

## P: Distinct by one property
level: medium
tags: distinct
Return one employee per city.
### Solution
```csharp
var one = employees.DistinctBy(e => e.City);          // .NET 6+
var old = employees.GroupBy(e => e.City).Select(g => g.First());
```
DistinctBy keeps the first item for each key.

## P: Paging with Skip and Take
level: easy
tags: paging
Return page number p with pageSize items.
### Solution
```csharp
var page = items.OrderBy(i => i.Id)
                .Skip((p - 1) * pageSize)
                .Take(pageSize);
```
Always order before paging. With EF this becomes OFFSET FETCH in SQL.

## P: Find duplicates by a key
level: easy
tags: groupby
Find emails used more than once.
### Solution
```csharp
var dups = users.GroupBy(u => u.Email)
                .Where(g => g.Count() > 1)
                .Select(g => g.Key);
```

## P: Sum, average, min and max in one pass per group
level: easy
tags: aggregate
For each department show total, average, min and max salary.
### Solution
```csharp
var stats = employees.GroupBy(e => e.Dept).Select(g => new
{
    Dept = g.Key,
    Total = g.Sum(e => e.Salary),
    Avg = g.Average(e => e.Salary),
    Min = g.Min(e => e.Salary),
    Max = g.Max(e => e.Salary)
});
```

## P: Use Aggregate to build a comma separated string
level: medium
tags: aggregate
Turn { "a","b","c" } into "a,b,c" using Aggregate.
### Solution
```csharp
var s = names.Aggregate((acc, n) => acc + "," + n);
var s2 = string.Join(",", names);   // better in real code
```
Aggregate folds items into one value. string.Join is faster and clearer for this case.

## P: First versus Single, and OrDefault variants
level: easy
tags: first, single
When do you use First, FirstOrDefault, Single and SingleOrDefault?
### Solution
```csharp
list.First();            // throws if empty
list.FirstOrDefault();   // default if empty
list.Single();           // throws if zero or more than one
list.SingleOrDefault();  // default if zero, throws if more than one
```
Use Single when more than one match would be a bug. Use First when you only need the earliest match.

## P: Deferred execution demo
level: medium
tags: deferred
What does this print and why?
```csharp
var nums = new List<int> { 1, 2, 3 };
var q = nums.Where(n => n > 1);
nums.Add(4);
Console.WriteLine(q.Count());
```
### Solution
It prints 3. The query is not run when it is written, only when it is enumerated. By then 4 was added, so 2, 3 and 4 match. Call ToList() to run it immediately and take a snapshot.

## P: Any, All and Contains
level: easy
tags: any, all
Check if any employee earns over 100k, whether all are adults and whether a name exists.
### Solution
```csharp
bool anyRich = employees.Any(e => e.Salary > 100_000);
bool allAdults = employees.All(e => e.Age >= 18);
bool hasAnna = employees.Any(e => e.Name == "Anna");
```
Any stops at the first match. Prefer Any() over Count() > 0.

## P: Zip two lists together
level: easy
tags: zip
Pair names with scores by position.
### Solution
```csharp
var pairs = names.Zip(scores, (n, s) => $"{n}: {s}");
```
Zip stops at the shorter list.

## P: Group by with multiple keys
level: medium
tags: groupby
Count orders per customer and per year.
### Solution
```csharp
var result = orders
    .GroupBy(o => new { o.CustomerId, o.Date.Year })
    .Select(g => new { g.Key.CustomerId, g.Key.Year, Count = g.Count() });
```
An anonymous type as the key compares by value, so it groups correctly.

## P: IEnumerable versus IQueryable in a query
level: medium
tags: efcore, queryable
Why does the position of ToList() matter in an EF query?
### Solution
```csharp
// Filters in SQL: good
var a = db.Orders.Where(o => o.Total > 100).ToList();
// Loads ALL orders, then filters in memory: bad
var b = db.Orders.ToList().Where(o => o.Total > 100);
```
IQueryable builds SQL and runs it on ToList. Once you call ToList or AsEnumerable, the rest runs in memory.
