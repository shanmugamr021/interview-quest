# SQL (Scaler)
order: 22
part: Day 93: Joins

## P: Handles No Customers
level: medium
tags: book, scaler, sql
Find the employees who handle no customer. customers.salesRepEmployeeNumber points to employees.employeeNumber. Show employeeNumber, firstName, lastName ordered by number.

**Sample tables**
```text
employees
employeeNumber   firstName            lastName
1002             Diane                Murphy
1165             Leslie               Jennings
1056             Mary                 Patterson
customers
customerNumber   salesRepEmployeeNumber
103              1165
112              1165
```
### Solution
```sql
SELECT e.employeeNumber, e.firstName, e.lastName
FROM employees e
LEFT JOIN customers c
    ON c.salesRepEmployeeNumber = e.employeeNumber
WHERE c.customerNumber IS NULL
ORDER BY e.employeeNumber;
```
**Output on the sample tables**
```text
employeeNumber   firstName            lastName
1002             Diane                Murphy
1056             Mary                 Patterson
```
**How it runs:** 1. LEFT JOIN keeps every employee. 2. Employees without customers get NULL on the customer side; keep only those.
**Other ways this can be asked**
- Use NOT EXISTS.
- Count customers per employee, including zero.

## P: Ad-Free Sessions
level: easy
tags: book, scaler, sql
List sessions during which no ad was shown. An ad belongs to a session when the customer is the same and its timestamp is between start_time and end_time.

**Sample tables**
```text
Playback
session_id       customer_id   start_time  end_time
1                1             1           5
2                1             15          23
3                2             10          12
Ads
ad_id       customer_id  timestamp
1           1            5
2           2            17
```
### Solution
```sql
SELECT p.session_id
FROM Playback p
LEFT JOIN Ads a
    ON a.customer_id = p.customer_id
    AND a.timestamp BETWEEN p.start_time AND p.end_time
WHERE a.ad_id IS NULL
ORDER BY p.session_id;
```
**Output on the sample tables**
```text
session_id
2
3
```
**How it runs:** 1. The ON condition can test a range, not only equality. 2. Sessions with no matching ad show NULL and are kept.
**Other ways this can be asked**
- Count ads per session.
- Customers who never saw an ad.

## P: Article Views II
level: easy
tags: book, scaler, sql
Find people who viewed more than one article on the same date. Show viewer_id as id, ordered.

**Sample tables**
```text
views
article_id       author_id     viewer_id  view_date
1                3             5          2019-08-01
3                4             5          2019-08-01
1                3             6          2019-08-02
3                4             4          2019-07-21
3                4             4          2019-07-21
```
### Solution
```sql
SELECT DISTINCT viewer_id AS id
FROM views
GROUP BY viewer_id, view_date
HAVING COUNT(DISTINCT article_id) > 1
ORDER BY id;
```
**Output on the sample tables**
```text
id
5
```
**How it runs:** 1. One group per viewer per day. 2. COUNT DISTINCT ignores the same article viewed twice.
**Other ways this can be asked**
- The busiest viewing day per person.
- Articles viewed by more than one person per day.

## P: Combine Two Tables
level: easy
tags: book, scaler, sql
Show the city of every person; show NULL when a person has no address. Order by city.

**Sample tables**
```text
person
personId         firstname  lastname
100              Rosene     Brian
101              Roslyn     Mauer
102              Penelopa   Felizio
address
addressid        personId   city
1                101        Costa Rica
2                102        Tonga
```
### Solution
```sql
SELECT a.city
FROM person p
LEFT JOIN address a ON a.personId = p.personId
ORDER BY a.city;
```
**Output on the sample tables**
```text
city
NULL
Costa Rica
Tonga
```
**How it runs:** 1. Every person stays. 2. A missing address gives NULL, which sorts first.
**Other ways this can be asked**
- Show the name beside the city.
- Show 'Unknown' with IFNULL.

## P: Employees II
level: easy
tags: book, scaler, sql
Find the employees who are also managers and show their names as manager_name, in reverse alphabetical order.

**Sample tables**
```text
Employees
employee_id      employee_name   manager_id
1                Alice           NULL
2                Bob             1
3                Carol           1
4                David           2
```
### Solution
```sql
    manager = employee
SELECT DISTINCT m.employee_name AS manager_name
FROM Employees e
JOIN Employees m ON e.manager_id = m.employee_id
ORDER BY manager_name DESC;
```
**Output on the sample tables**
```text
manager_name
Bob
Alice
```
**How it runs:** 1. Join the table with itself: e is the report, m the manager. 2. A manager with many reports appears once.
**Other ways this can be asked**
- Employees who manage nobody.
- Number of direct reports per manager.

## P: Employees I
level: easy
tags: book, scaler, sql
List pairs of employees who share a manager as employee1, employee2, manager_name. employee1 has the smaller id. Order by employee1's name.

**Sample tables**
```text
Employees
employee_id      employee_name  manager_id
1                Alice          NULL
2                Bob            1
3                Carol          1
4                David          2
5                Eve            2
```
### Solution
```sql
SELECT a.employee_name AS employee1,
    b.employee_name AS employee2,
    m.employee_name AS manager_name
FROM Employees a
JOIN Employees b ON a.manager_id = b.manager_id
    AND a.employee_id < b.employee_id
JOIN Employees m ON m.employee_id = a.manager_id
ORDER BY employee1;
```
**Output on the sample tables**
```text
employee1        employee2     manager_name
Bob              Carol         Alice
David            Eve           Bob
```
**How it runs:** 1. a and b are two people with the same manager. 2. The < rule removes self pairs and mirrored pairs. 3. A third copy gives the manager's name.
**Other ways this can be asked**
- Pairs of customers from the same city.
- Count teammates per employee.

## P: Queries(NPV)
level: easy
tags: book, scaler, sql
For every row of queries (id, year) show its npv from the npv table, or 0 if there is none. Order by id and year.

**Sample tables**
```text
npv
id year          npv
                 100
1  2018          113
                 121
1  2019
2  2008
queries
id year
1  2019
2  2008
3  2009
```
### Solution
```sql
SELECT q.id, q.year, IFNULL(n.npv, 0) AS npv
FROM queries q
LEFT JOIN npv n ON n.id = q.id AND n.year = q.year
ORDER BY q.id, q.year;
```
**Output on the sample tables**
```text
id year          npv
                 113
1  2019          121
                 0
2  2008
3  2009
```
**How it runs:** 1. Both columns must match. 2. No match gives NULL, replaced by 0.
**Other ways this can be asked**
- Use COALESCE.
- Total npv asked for per year.

## P: Replace Employee ID With The Unique Identifier
level: easy
tags: book, scaler, sql
Show each employee's unique_id, or NULL if they have none, ordered by the employee id.

**Sample tables**
```text
employees
id  name
100 Luci
101 Jasmina
102 Loree
employeeUNI
id  unique_id
102 500
101 501
```
### Solution
```sql
SELECT u.unique_id
FROM employees e
LEFT JOIN employeeUNI u ON u.id = e.id
ORDER BY e.id;
```
**Output on the sample tables**
```text
unique_id
NULL
501
500
```
**How it runs:** 1. Keep every employee. 2. Order by the left table's id, which has no NULLs.
**Other ways this can be asked**
- Only employees who are missing an id.
- Show name and id together.

## P: Employee Bonus Query
level: easy
tags: book, scaler, sql
Show name and bonus of employees whose bonus is below 1000 or who have no bonus, ordered by name.

**Sample tables**
```text
employee
empId       name    supervisor        salary
3           Brad    NULL              4000
1           John    3                 1000
2           Dan     3                 2000
4           Thomas  3                 4000
Bonus
empId       bonus
2           500
4           2000
```
### Solution
```sql
SELECT e.name, b.bonus
FROM employee e
LEFT JOIN Bonus b ON b.empId = e.empId
WHERE b.bonus < 1000 OR b.bonus IS NULL
ORDER BY e.name;
```
**Output on the sample tables**
```text
name   bonus
Brad   NULL
Dan    500
John   NULL
```
**How it runs:** 1. NULL < 1000 is not true, so the IS NULL test is needed. 2. Check the sample output on Scaler for how it wants NULL shown.
**Other ways this can be asked**
- Total pay including bonus.
- Employees with no bonus only.

## P: All the Matches of the League 1
level: easy
tags: book, scaler, sql
Every team plays every other team twice, once at home and once away. List all matches as home_team, away_team ordered by home_team.

**Sample tables**
```text
teams
  team_name
  Team SQL
  Real Coders
  Scaler Team
```
### Solution
```sql
SELECT a.team_name AS home_team, b.team_name AS away_team
FROM teams a
CROSS JOIN teams b
WHERE a.team_name <> b.team_name
ORDER BY home_team, away_team;
```
**Output on the sample tables**
```text
home_team        away_team
Real Coders      Scaler Team
Real Coders      Team SQL
Scaler Team      Real Coders
Scaler Team      Team SQL
Team SQL         Real Coders
Team SQL         Scaler Team
```
**How it runs:** 1. CROSS JOIN makes every combination. 2. A team cannot play itself.
**Other ways this can be asked**
- Each pair only once (a.team_name < b.team_name).
- All size and colour combinations.

## P: Sales Analysis III
level: easy
tags: book, scaler, sql
Name the 2 products with the highest sale_amount.

**Sample tables**
```text
Sales
sale_id          product_id  sale_amount
1                101         500
2                102         800
3                103         300
4                104         1200
Products
product_id       product_name
101              Laptop
102              Smartphone
103              T-Shirt
104              Sneakers
```
### Solution
```sql
SELECT p.product_name
FROM Sales s
JOIN Products p ON p.product_id = s.product_id
GROUP BY p.product_id, p.product_name
ORDER BY SUM(s.sale_amount) DESC
LIMIT 2;
```
**Output on the sample tables**
```text
product_name
Sneakers
Smartphone
```
**How it runs:** 1. Add up sales for each product. 2. Take the two largest totals. If the question means single sales, order by sale_amount instead.
**Other ways this can be asked**
- Top product per category.
- The second best seller only.

## P: Sales Analysis II
level: easy
tags: book, scaler, sql
Name the employees who sold a Laptop, ordered by name.

**Sample tables**
```text
Sales
sale_id          product_id  employee_id
1                101         301
2                102         302
3                101         303
Products
product_id       product_name
101              Laptop
102              Smartphone
Employees
employee_id      employee_name
301              Ravi
302              Mala
303              Arun
```
### Solution
```sql
SELECT DISTINCT e.employee_name
FROM Sales s
JOIN Products p ON p.product_id = s.product_id
JOIN Employees e ON e.employee_id = s.employee_id
WHERE p.product_name = 'Laptop'
ORDER BY e.employee_name;
```
**Output on the sample tables**
```text
employee_name
Arun
Ravi
```
**How it runs:** 1. Follow the two keys from the sale. 2. Filter on the product name; DISTINCT avoids repeats.
**Other ways this can be asked**
- Employees who never sold a Laptop.
- Laptop sales count per employee.

## P: Sales Analysis I
level: easy
tags: book, scaler, sql
For every sale show sale_id, product name, customer name, employee name and sale_amount, biggest amount first.

**Sample tables**
```text
Sales
sale_id          product_id    customer_id     employee_id  sale_amount
1                101           201             301          500
2                102           202             302          800
Products
product_id       product_name
101              Laptop
102              Smartphone
Customers
customer_id      customer_name
201              Alice
202              Bob
Employees
employee_id      employee_name
301              Ravi
302              Mala
```
### Solution
```sql
SELECT s.sale_id, p.product_name, c.customer_name,
    e.employee_name, s.sale_amount
FROM Sales s
JOIN Products p ON p.product_id = s.product_id
JOIN Customers c ON c.customer_id = s.customer_id
JOIN Employees e ON e.employee_id = s.employee_id
ORDER BY s.sale_amount DESC;
```
**Output on the sample tables**
```text
sale_id          product_name  customer_name        employee_name  sale_amount
2                Smartphone    Bob                  Mala           800
1                Laptop        Alice                Ravi           500
```
**How it runs:** 1. Each join swaps an id for a readable name. 2. Sort by amount.
**Other ways this can be asked**
- Totals per customer.
- Keep sales with a missing employee (LEFT JOIN).

## P: Employees Earning More Than Their Managers
level: easy
tags: book, scaler, sql
Names (as Employee) of people who earn more than their manager, ordered by name.

**Sample tables**
```text
employee
id  name         salary   managerId
                 8766     104
100 Clarice      9132     NULL
                 7651     103
103 Marcy
104 Lesly
```
### Solution
```sql
SELECT e.name AS Employee
FROM employee e
JOIN employee m ON e.managerId = m.id
WHERE e.salary > m.salary
ORDER BY Employee;
```
**Output on the sample tables**
```text
Employee
Clarice
```
**How it runs:** 1. Put each employee beside the manager's row. 2. Compare the two salaries.
**Other ways this can be asked**
- Employees hired before their manager.
- Salary difference with the manager.

## P: Manager left
level: easy
tags: book, scaler, sql
Find employees earning below 15000 whose manager has left (manager_id points to nobody). Show employee_id, ordered.

**Sample tables**
```text
Employees
employee_id      name    manager_id  salary
1                Luis    2           14384
2                Den     NULL        12208
4                Shelli  3           6943
5                Sigal   6           5564
```
### Solution
```sql
SELECT e.employee_id
FROM Employees e
LEFT JOIN Employees m ON e.manager_id = m.employee_id
WHERE e.salary < 15000
    AND e.manager_id IS NOT NULL
    AND m.employee_id IS NULL
ORDER BY e.employee_id;
```
**Output on the sample tables**
```text
employee_id
4
5
```
**How it runs:** 1. Try to find the manager's row. 2. A manager_id with no row means that manager left.
**Other ways this can be asked**
- Orders pointing to deleted customers.
- Use NOT IN (be careful with NULL).

## P: Friendly Movies Streamed Last Month
level: easy
tags: book, scaler, sql
Distinct titles of kid friendly movies shown in June 2020, ordered by title.

**Sample tables**
```text
TVProgram
program_date     content_id  channel
2020-07-10       10          LC-CHANNEL
2020-06-20       12          DISNEY
2020-06-20       11          LC-CHANNEL
content
content_id       title       kids_content         content_type
10               JASMINE     Y                    MOVIES
11               ROSE        N                    SERIES
12               SNOW-WHITE  Y                    MOVIES
```
### Solution
```sql
SELECT DISTINCT c.title
FROM TVProgram t
JOIN content c ON c.content_id = t.content_id
WHERE c.kids_content = 'Y'
    AND c.content_type = 'MOVIES'
    AND MONTH(t.program_date) = 6
    AND YEAR(t.program_date) = 2020
ORDER BY c.title;
```
**Output on the sample tables**
```text
title
SNOW-WHITE
```
**How it runs:** 1. Join each showing with its content. 2. Apply all four filters.
**Other ways this can be asked**
- Use a date range (faster with an index).
- Channels that showed kid content.

## P: Human Resources
level: easy
tags: book, scaler, sql
Show employee_id, department_id, first_name, last_name, job_id and department_name for people in the Human Resources department, ordered by employee_id.

**Sample tables**
```text
employees
employee_id      first_name      last_name   job_id      department_id
200              Jennifer        Whalen      AD_ASST     10
203              Susan           Mavris      HR_REP      40
departments
department_id    department_name
10               Administration
40               Human Resources
```
### Solution
```sql
SELECT e.employee_id, e.department_id, e.first_name,
    e.last_name, e.job_id, d.department_name
FROM employees e
JOIN departments d ON d.department_id = e.department_id
WHERE d.department_name = 'Human Resources'
ORDER BY e.employee_id;
```
**Output on the sample tables**
```text
employee_id      department_id   first_name  last_name   job_id  department_name
203              40              Susan       Mavris      HR_REP  Human Resources
```
**How it runs:** 1. Join on the department id. 2. Filter by the department's name.
**Other ways this can be asked**
- Employees per department.
