# SQL (Scaler)
order: 22
part: Day 96: Subqueries and mixed practice

## P: Employee 107
level: easy
tags: book, scaler, sql
Show everyone with the same job as employee 107: full_name, salary, department_id, job_id, ordered by full_name.

**Sample tables**
```text
employees
employee_id       first_name      last_name      salary   department_id  job_id
103               Alexander       Hunold         9000     60             IT_PROG
107               Diana           Lorentz        4200     60             IT_PROG
101               Neena           Kochhar        17000    90             AD_VP
```
### Solution
```sql
SELECT CONCAT(first_name, ' ', last_name) AS full_name,
    salary, department_id, job_id
FROM employees
WHERE job_id = (SELECT job_id FROM employees
    WHERE employee_id = 107)
ORDER BY full_name;
```
**Output on the sample tables**
```text
full_name         salary          department_id          job_id
Alexander Hunold  9000            60                     IT_PROG
Diana Lorentz     4200            60                     IT_PROG
```
**How it runs:** 1. The inner query returns one job id. 2. The outer query finds everyone with it, 107 included.
**Other ways this can be asked**
- Leave out employee 107.
- Same department and same job.

## P: Seattle
level: easy
tags: book, scaler, sql
employee_id, first_name, last_name, job_id of employees whose department is in Seattle, ordered by id.

**Sample tables**
```text
employees
employee_id      first_name     last_name  job_id          department_id
100              Steven         King       AD_PRES         90
103              Alexander      Hunold     IT_PROG         60
departments
department_id    location_id
90               1700
60               1400
locations
location_id      city
1700             Seattle
1400             Southlake
```
### Solution
```sql
SELECT e.employee_id, e.first_name, e.last_name, e.job_id
FROM employees e
JOIN departments d ON d.department_id = e.department_id
JOIN locations l ON l.location_id = d.location_id
WHERE l.city = 'Seattle'
ORDER BY e.employee_id;
```
**Output on the sample tables**
```text
employee_id      first_name     last_name  job_id
100              Steven         King       AD_PRES
```
**How it runs:** 1. Two joins reach the city. 2. Filter and sort.
**Other ways this can be asked**
- Employee count per city.
- Write it with IN subqueries.

## P: Customers Who Bought All Products
level: easy
tags: book, scaler, sql
Customer ids who bought every product in the Product table, ordered.

**Sample tables**
```text
Customer
customer_id      product_key
1                7
1                8
2                7
2                7
3                7
3                8
Product
product_key
7
8
```
### Solution
```sql
SELECT customer_id
FROM Customer
GROUP BY customer_id
HAVING COUNT(DISTINCT product_key) =
    (SELECT COUNT(*) FROM Product)
ORDER BY customer_id;
```
**Output on the sample tables**
```text
customer_id
1
3
```
**How it runs:** 1. DISTINCT ignores repeat purchases. 2. Compare with the size of the Product table.
**Other ways this can be asked**
- Students who passed all subjects.
- Double NOT EXISTS (relational division).

## P: Consecutive Available Seats
level: easy
tags: book, scaler, sql
Report free seats that sit next to another free seat, ordered by seat_id. free is 1 for free.

**Sample tables**
```text
cinema
seat_id          free
100              1
101              0
102              1
103              1
104              1
105              0
```
### Solution
```sql
SELECT DISTINCT a.seat_id
FROM cinema a
JOIN cinema b ON ABS(a.seat_id - b.seat_id) = 1
WHERE a.free = 1 AND b.free = 1
ORDER BY a.seat_id;
```
**Output on the sample tables**
```text
seat_id
102
103
104
```
**How it runs:** 1. Pair each seat with its neighbours. 2. Both must be free; DISTINCT removes seats counted twice.
**Other ways this can be asked**
- Three in a row.
- Use LAG and LEAD.

## P: Candidates Skills
level: easy
tags: book, scaler, sql
Candidates who have all of Python, Tableau and MySQL, ordered by id.

**Sample tables**
```text
candidates
candidate_id     skill
100              Python
100              Tableau
100              MySQL
101              Python
101              Java
```
### Solution
```sql
SELECT candidate_id
FROM candidates
WHERE skill IN ('Python', 'Tableau', 'MySQL')
GROUP BY candidate_id
HAVING COUNT(*) = 3
ORDER BY candidate_id;
```
**Output on the sample tables**
```text
candidate_id
100
```
**How it runs:** 1. Throw away other skills. 2. Three remaining rows means all three (there are no duplicates).
**Other ways this can be asked**
- Any two of the three.
- Candidates missing at least one.

## P: Sellers With No Sales
level: easy
tags: book, scaler, sql
Names of sellers who made no sale in 2020, ordered by name.

**Sample tables**
```text
seller
seller_id        seller_name
1                Daniel
2                Elizabeth
3                Frank
orders
order_id         sale_date    order_cost  customer_id                  seller_id
1                2020-03-01   1500        101                          1
2                2020-05-25   2400        102                          2
3                2019-05-25   800         101                          3
```
### Solution
```sql
SELECT s.seller_name
FROM seller s
WHERE NOT EXISTS (SELECT 1 FROM orders o
    WHERE o.seller_id = s.seller_id
    AND YEAR(o.sale_date) = 2020)
ORDER BY s.seller_name;
```
**Output on the sample tables**
```text
seller_name
Frank
```
**How it runs:** 1. For each seller, look for a 2020 order. 2. Keep sellers where none exists.
**Other ways this can be asked**
- LEFT JOIN with the year in ON, not WHERE.
- Products unsold this year.

## P: Find the Team Size
level: easy
tags: book, scaler, sql
For each employee show the size of their team (team_size), ordered by employee_id.

**Sample tables**
```text
employee
employee_id      team_id
100              8
101              8
102              7
103              7
104              8
```
### Solution
```sql
SELECT employee_id,
    COUNT(*) OVER (PARTITION BY team_id) AS team_size
FROM employee
ORDER BY employee_id;
```
**Output on the sample tables**
```text
employee_id      team_size
100              3
101              3
102              2
103              2
104              3
```
**How it runs:** 1. The window counts rows of the same team. 2. Unlike GROUP BY, every employee row stays.
**Other ways this can be asked**
- Join with a grouped subquery instead.
- Teams with only one member.

## P: Students With Invalid Departments
level: easy
tags: book, scaler, sql
id and name of students whose department no longer exists, ordered by id.

**Sample tables**
```text
departments
id  name
100 Business
101 IT
students
id  name         department_id
                 107
100 Agathe       101
                 106
101 Tami
102 Alisha
```
### Solution
```sql
SELECT s.id, s.name
FROM students s
LEFT JOIN departments d ON d.id = s.department_id
WHERE d.id IS NULL
ORDER BY s.id;
```
**Output on the sample tables**
```text
id  name
100 Agathe
102 Alisha
```
**How it runs:** 1. Look for each student's department. 2. Keep students whose lookup failed.
**Other ways this can be asked**
- Orphan rows in any foreign key.
- Departments with no students.

## P: Percentage of Users Attended a Contest
level: easy
tags: book, scaler, sql
For each contest give the percentage of all users who registered (2 decimals), highest first, then by contest_id.

**Sample tables**
```text
Users
user_id          user_name
1                Anu
2                Bala
3                Chitra
Register
contest_id       user_id
215              1
215              2
208              1
209              3
```
### Solution
```sql
SELECT contest_id,
    ROUND(COUNT(DISTINCT user_id) * 100.0 /
    (SELECT COUNT(*) FROM Users), 2) AS percentage
FROM Register
GROUP BY contest_id
ORDER BY percentage DESC, contest_id;
```
**Output on the sample tables**
```text
contest_id       percentage
215              66.67
208              33.33
209              33.33
```
**How it runs:** 1. The subquery gives the total number of users. 2. Multiply by 100.0 to keep decimals.
**Other ways this can be asked**
- Users who joined every contest.
- Contest with the most registrations.

## P: Request Confirmation Messages
level: easy
tags: book, scaler, sql
Find users who requested a confirmation message twice within 24 hours (exactly 24 hours counts). Order by user_id.

**Sample tables**
```text
confirmations
user_id          time_stamp           action
3                2020-03-21 10:00:00  confirmed
3                2020-03-22 10:00:00  timeout
7                2020-01-04 13:00:00  timeout
7                2020-01-06 13:00:00  confirmed
```
### Solution
```sql
SELECT DISTINCT a.user_id
FROM confirmations a
JOIN confirmations b
    ON a.user_id = b.user_id
    AND a.time_stamp < b.time_stamp
    AND UNIX_TIMESTAMP(b.time_stamp) -
    UNIX_TIMESTAMP(a.time_stamp) <= 86400
ORDER BY a.user_id;
```
**Output on the sample tables**
```text
user_id
3
```
**How it runs:** 1. Join each request with later requests of the same user. 2. UNIX_TIMESTAMP gives seconds, so 24 hours is 86400.
**Other ways this can be asked**
- Use LAG to compare with the previous request.
- TIMESTAMPDIFF(SECOND, a, b) in MySQL.

## P: Game Play Analysis 2
level: easy
tags: book, scaler, sql
Show the device each player first logged in with, ordered by player_id.

**Sample tables**
```text
activity
player_id        device_id  event_date  games_played
1                2          2022-05-24  4
1                3          2022-05-30  8
3                5          2022-12-08  7
3                1          2022-10-28  4
```
### Solution
```sql
SELECT player_id, device_id
FROM (SELECT player_id, device_id,
    ROW_NUMBER() OVER (PARTITION BY player_id
    ORDER BY event_date) AS rn
    FROM activity) t
WHERE rn = 1
ORDER BY player_id;
```
**Output on the sample tables**
```text
player_id        device_id
1                2
3                1
```
**How it runs:** 1. Number the rows inside each player, oldest first. 2. Row 1 is the first login.
**Other ways this can be asked**
- (player_id, event_date) IN a MIN subquery.
- Most used device per player.

## P: Biggest Single Number.
level: easy
tags: book, scaler, sql
Report the largest number that appears exactly once, as num.

**Sample tables**
```text
MyNumbers
  num
  8
  8
  3
  1
  4
  6
```
### Solution
```sql
SELECT MAX(num) AS num
FROM (SELECT num FROM MyNumbers
    GROUP BY num HAVING COUNT(*) = 1) t;
```
**Output on the sample tables**
```text
num
6
```
**How it runs:** 1. The inner query keeps single numbers. 2. MAX of an empty set is NULL, which is the right answer then.
**Other ways this can be asked**
- Smallest duplicated number.
- All single numbers.

## P: Immediate Food Delivery I
level: easy
tags: book, scaler, sql
An order is immediate if the preferred delivery date equals the order date. Give the percentage of immediate orders (2 decimals) as immediate_percentage.

**Sample tables**
```text
Delivery
delivery_id      customer_id  order_date  customer_pref_delivery_date
1                1            2019-08-01  2019-08-02
2                5            2019-08-02  2019-08-02
3                1            2019-08-11  2019-08-11
```
### Solution
```sql
SELECT ROUND(AVG(order_date = customer_pref_delivery_date)
    * 100, 2) AS immediate_percentage
FROM Delivery;
```
**Output on the sample tables**
```text
immediate_percentage
66.67
```
**How it runs:** 1. The comparison is 1 for immediate, 0 for scheduled. 2. Its average is the share.
**Other ways this can be asked**
- Count of scheduled orders.
- Percentage for each customer's first order.

## P: Sales Person
level: easy
tags: book, scaler, sql
Names of salespersons with no order for the company RED, ordered by name.

**Sample tables**
```text
salesperson
sales_id         name
1                John
2                Amy
4                Pam
company
com_id      name
1           RED
3           YELLOW
orders
order_id         com_id  sales_id  amount
1                3       4         10000
3                1       1         50000
4                1       4         25000
```
### Solution
```sql
SELECT s.name
FROM salesperson s
WHERE s.sales_id NOT IN (
    SELECT o.sales_id
    FROM orders o
    JOIN company c ON c.com_id = o.com_id
    WHERE c.name = 'RED')
ORDER BY s.name;
```
**Output on the sample tables**
```text
name
Amy
```
**How it runs:** 1. First list who has sold to RED. 2. Everyone else is the answer, including people with no orders.
**Other ways this can be asked**
- NOT EXISTS version.
- Total sales to RED per person.

## P: Customers order
level: easy
tags: book, scaler, sql
Names (as Customers) of customers who ordered nothing.

**Sample tables**
```text
customers
Id Name
1  Ajay
2  Vijay
3  Priya
orders
Id Cust_id
1  1
2  3
```
### Solution
```sql
SELECT c.Name AS Customers
FROM customers c
LEFT JOIN orders o ON o.Cust_id = c.Id
WHERE o.Id IS NULL;
```
**Output on the sample tables**
```text
Customers
Vijay
```
**How it runs:** 1. Unmatched customers have NULL order ids. 2. Show their names.
**Other ways this can be asked**
- Customers with exactly one order.
- NOT IN version.

## P: 4 or More employees
level: easy
tags: book, scaler, sql
Full names of managers with four or more direct reports, in alphabetical order.

**Sample tables**
```text
employees
employee_id      first_name  last_name  manager_id
103              Alexander   Hunold     NULL
104              Bruce       Ernst      103
105              David       Austin     103
106              Valli       Pataballa  103
107              Diana       Lorentz    103
108              Nancy       Greenberg  107
```
### Solution
```sql
SELECT CONCAT(m.first_name, ' ', m.last_name) AS full_name
FROM employees e
JOIN employees m ON m.employee_id = e.manager_id
GROUP BY m.employee_id, m.first_name, m.last_name
HAVING COUNT(*) >= 4
ORDER BY full_name;
```
**Output on the sample tables**
```text
full_name
Alexander Hunold
```
**How it runs:** 1. Each joined row is one report of a manager. 2. Count them per manager.
**Other ways this can be asked**
- Managers with no more than 2 reports.
- The biggest team.

## P: 3rd highest
level: easy
tags: book, scaler, sql
All columns of the employees earning the third highest salary, without using LIMIT.

**Sample tables**
```text
employees
employee_id      first_name  salary
100              Steven      24000
101              Neena       17000
102              Lex         17000
103              Alexander   9000
104              Bruce       6000
```
### Solution
```sql
SELECT employee_id, first_name, salary
FROM (SELECT *, DENSE_RANK() OVER (ORDER BY salary DESC) AS rk
    FROM employees) t
WHERE rk = 3;
```
**Output on the sample tables**
```text
employee_id      first_name  salary
103              Alexander   9000
```
**How it runs:** 1. Equal salaries share a rank and no rank is skipped. 2. Rank 3 is the third highest value. On Scaler list all the real columns instead of the three used here.
**Other ways this can be asked**
- Nth highest salary.
- Correlated subquery counting higher distinct salaries.

## P: No Job history
level: easy
tags: book, scaler, sql
Employees who do not appear in job_history, ordered by employee_id.

**Sample tables**
```text
employees
employee_id      first_name  job_id
100              Steven      AD_PRES
101              Neena       AD_VP
103              Alexander   IT_PROG
job_history
employee_id      job_id
101              AC_ACCOUNT
101              AC_MGR
```
### Solution
```sql
SELECT e.*
FROM employees e
WHERE NOT EXISTS (SELECT 1 FROM job_history h
    WHERE h.employee_id = e.employee_id)
ORDER BY e.employee_id;
```
**Output on the sample tables**
```text
employee_id      first_name  job_id
100              Steven      AD_PRES
103              Alexander   IT_PROG
```
**How it runs:** 1. Check each employee against history. 2. Keep those with no past job.
**Other ways this can be asked**
- Employees with more than one past job.
- LEFT JOIN version.

## P: Department name
level: easy
tags: book, scaler, sql
employee_id, full_name and salary of people in Administration, Marketing or Human Resources, ordered by id.

**Sample tables**
```text
employees
employee_id      first_name         last_name  salary    department_id
200              Jennifer           Whalen     4400      10
201              Michael            Hartstein  13000     20
105              David              Austin     4800      60
departments
department_id    department_name
10               Administration
20               Marketing
60               IT
```
### Solution
```sql
SELECT e.employee_id,
    CONCAT(e.first_name, ' ', e.last_name) AS full_name,
    e.salary
FROM employees e
JOIN departments d ON d.department_id = e.department_id
WHERE d.department_name IN
    ('Administration', 'Marketing', 'Human Resources')
ORDER BY e.employee_id;
```
**Output on the sample tables**
```text
employee_id      full_name                     salary
200              Jennifer Whalen               4400
201              Michael Hartstein             13000
```
**How it runs:** 1. Join for the department name. 2. IN checks the list.
**Other ways this can be asked**
- Highest paid in these departments.
