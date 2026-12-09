# SQL (Scaler)
order: 22
part: Day 94: Aggregate queries - GROUP BY and HAVING

## P: Products Recommendation
level: easy
tags: book, scaler, sql
Find customers (id and name) who bought Bread and Milk but never Eggs, ordered by name.

**Sample tables**
```text
customers
customer_id      customer_name
1                Andrew
2                Erin
3                Stanley
orders
order_id         customer_id   product_name
10               1             Bread
20               1             Milk
40               1             Eggs
50               2             Bread
60               2             Milk
70               3             Butter
```
### Solution
```sql
SELECT c.customer_id, c.customer_name
FROM customers c
JOIN orders o ON o.customer_id = c.customer_id
GROUP BY c.customer_id, c.customer_name
HAVING SUM(o.product_name = 'Bread') > 0
    AND SUM(o.product_name = 'Milk') > 0
    AND SUM(o.product_name = 'Eggs') = 0
ORDER BY c.customer_name;
```
**Output on the sample tables**
```text
customer_id      customer_name
2                Erin
```
**How it runs:** 1. Collect each customer's orders into one group. 2. A true condition counts as 1, so SUM counts matching orders.
**Other ways this can be asked**
- Bought A but not B.
- Use EXISTS and NOT EXISTS.

## P: Game Play Analysis
level: easy
tags: book, scaler, sql
Show every player's first login date as first_login, ordered by player_id.

**Sample tables**
```text
activity
player_id        device_id    event_date  games_played
1                2            2022-05-24  4
1                3            2022-05-30  8
3                1            2022-10-28  4
3                5            2022-12-08  7
```
### Solution
```sql
SELECT player_id, MIN(event_date) AS first_login
FROM activity
GROUP BY player_id
ORDER BY player_id;
```
**Output on the sample tables**
```text
player_id        first_login
1                2022-05-24
3                2022-10-28
```
**How it runs:** 1. One group per player. 2. The smallest date is the first.
**Other ways this can be asked**
- Last login date.
- Device used on the first login (join back or use ROW_NUMBER).

## P: Queries Quality and Percentage
level: easy
tags: book, scaler, sql
For each query_name give quality = average of rating / position, and poor_query_percentage = percentage of rows with rating below 3. Round both to 2 decimals.

**Sample tables**
```text
queries
query_name       result    position  rating
Dog              Sphynx    1         5
Dog              Mule      200       1
Cat              Shirazi   5         2
Cat              Sphynx    3         3
Cat              Shepherd  7         4
```
### Solution
```sql
SELECT query_name,
    ROUND(AVG(rating * 1.0 / position), 2) AS quality,
    ROUND(AVG(rating < 3) * 100, 2) AS poor_query_percentage
FROM queries
GROUP BY query_name
ORDER BY query_name;
```
**Output on the sample tables**
```text
query_name       quality   poor_query_percentage
Cat              0.66      33.33
Dog              2.5       50.0
```
**How it runs:** 1. Each row gives a ratio; AVG averages the ratios. 2. rating < 3 is 1 or 0, so its average is a share.
**Other ways this can be asked**
- Percentage of good results.
- Use CASE WHEN inside SUM.

## P: Warehouse Manager
level: easy
tags: book, scaler, sql
Report the cubic feet each warehouse's stock occupies (units × width × length × height) as warehouse_name and volume, ordered by name.

**Sample tables**
```text
Warehouse
name        product_id      units
House1      1               1
House1      2               10
House2      1               2
Products
product_id       product_name      Width  Length      Height
1                TV                5      50          40
2                Phone             2      5           10
```
### Solution
```sql
SELECT w.name AS warehouse_name,
    SUM(w.units * p.Width * p.Length * p.Height) AS volume
FROM Warehouse w
JOIN Products p ON p.product_id = w.product_id
GROUP BY w.name
ORDER BY warehouse_name;
```
**Output on the sample tables**
```text
warehouse_name          volume
House1                  11000
House2                  20000
```
**How it runs:** 1. Attach the size to each stock row. 2. Multiply, then add per warehouse.
**Other ways this can be asked**
- Total value of stock per warehouse.
- Warehouses above a volume limit (HAVING).

## P: Average Selling Price
level: easy
tags: book, scaler, sql
Find each product's average selling price (rounded to 2). A sale uses the price whose date range contains the purchase date.

**Sample tables**
```text
prices
product_id       start_date     end_date    price
1                2022-02-17     2022-02-28  5
1                2022-03-01     2022-03-22  20
2                2022-02-01     2022-02-20  15
unitsSold
product_id       purchase_date  units
1                2022-02-25     100
1                2022-03-01     15
2                2022-02-10     200
```
### Solution
```sql
SELECT p.product_id,
    ROUND(SUM(p.price * u.units) * 1.0 / SUM(u.units), 2)
    AS average_price
FROM prices p
JOIN unitsSold u
    ON u.product_id = p.product_id
    AND u.purchase_date BETWEEN p.start_date AND p.end_date
GROUP BY p.product_id
ORDER BY p.product_id;
```
**Output on the sample tables**
```text
product_id       average_price
1                6.96
2                15.0
```
**How it runs:** 1. The range join picks the right price. 2. This is a weighted average, not AVG(price).
**Other ways this can be asked**
- Revenue per product.
- Include products with no sales (LEFT JOIN, IFNULL).

## P: List the Products Ordered in a Period
level: easy
tags: book, scaler, sql
Names of products with at least 100 units ordered in February 2022, with the total.

**Sample tables**
```text
products
product_id       product_name            product_category
101              Welcome Kit             Goodies
102              HP                      Laptop
105              Scaler Solutions        Book
orders
product_id       order_date        unit
105              2022-01-17        78
101              2022-02-05        60
101              2022-02-15        70
102              2022-02-20        30
```
### Solution
```sql
SELECT p.product_name, SUM(o.unit) AS unit
FROM orders o
JOIN products p ON p.product_id = o.product_id
WHERE o.order_date BETWEEN '2022-02-01' AND '2022-02-28'
GROUP BY p.product_id, p.product_name
HAVING SUM(o.unit) >= 100
ORDER BY p.product_name;
```
**Output on the sample tables**
```text
product_name     unit
Welcome Kit      130
```
**How it runs:** 1. WHERE keeps February rows before grouping. 2. HAVING tests the total after grouping.
**Other ways this can be asked**
- Best seller of each month.
- Products with no orders in February.

## P: Northern Latitudes
level: easy
tags: book, scaler, sql
Find the largest lat_n below 138.2523 in the station table, rounded to 4 decimals, as max.

**Sample tables**
```text
station
id  city         state  lat_n            long_w
                 CO     83.27433063      96.73
92  Watkins      CA     139.5583821      145.74
                 CA     79.89165657      65.93
426 Millville
844 Aguanga
```
### Solution
```sql
SELECT ROUND(MAX(lat_n), 4) AS max
FROM station
WHERE lat_n < 138.2523;
```
**Output on the sample tables**
```text
max
83.2743
```
**How it runs:** 1. Remove values at or above the limit. 2. Take the maximum and round it.
**Other ways this can be asked**
- Smallest value above a limit.
- The city having that value.

## P: Income greater than 2000
level: easy
tags: book, scaler, sql
Find cities where even the lowest income is above 2000. Show the city and Minimum_Income (2 decimals), ordered by city.

**Sample tables**
```text
employees
Id Name          City            Income      Phone
                 Delhi           14571.44    347
2  Alice         Bangalore       1676.14     512
                 Hyderabad       14191.12    114
3  Bob           Bangalore       7950.82     85
                 Hyderabad       6066.78     940
4  Daniel
24 Kelly
25 Dwight
```
### Solution
```sql
SELECT City AS city, ROUND(MIN(Income), 2) AS Minimum_Income
FROM employees
GROUP BY City
HAVING MIN(Income) > 2000
ORDER BY City;
```
**Output on the sample tables**
```text
city             Minimum_Income
Delhi            14571.44
Hyderabad        6066.78
```
**How it runs:** 1. One group per city. 2. Bangalore has an income below 2000, so the whole city drops out.
**Other ways this can be asked**
- Cities with any income above 2000 (use MAX).
- Filter people first with WHERE: a different answer, so read carefully.

## P: Average Employee Salary
level: easy
tags: book, scaler, sql
Average salary per department as avg_employee_salary, highest first, then by department_id.

**Sample tables**
```text
employees
employee_id      salary         department_id
114              11000          30
115              3100           30
200              4400           10
201              13000          20
202              6000           20
```
### Solution
```sql
SELECT department_id, AVG(salary) AS avg_employee_salary
FROM employees
GROUP BY department_id
ORDER BY avg_employee_salary DESC, department_id;
```
**Output on the sample tables**
```text
department_id    avg_employee_salary
20               9500.0
30               7050.0
10               4400.0
```
**How it runs:** 1. Average each department. 2. The second sort key only breaks ties.
**Other ways this can be asked**
- Departments above the company average.
- Add the department name with a join. Number of Unique Subjects Taught by Each

## P: Teacher
level: easy
tags: book, scaler, sql
Count the different subjects each teacher teaches, ordered by teacher_id.

**Sample tables**
```text
Teacher
teacher_id       subject_id   dept_id
1                2            3
1                2            4
1                3            3
2                1            1
```
### Solution
```sql
SELECT teacher_id, COUNT(DISTINCT subject_id) AS cnt
FROM Teacher
GROUP BY teacher_id
ORDER BY teacher_id;
```
**Output on the sample tables**
```text
teacher_id       cnt
1                2
2                1
```
**How it runs:** 1. The same subject in two departments counts once. 2. Check the sample on Scaler for the count column's name.
**Other ways this can be asked**
- Departments per teacher.
- Teachers with more than 3 subjects.

## P: Project Employees
level: easy
tags: book, scaler, sql
Average experience years of the employees on each project (average_years, 2 decimals), ordered by project_id.

**Sample tables**
```text
project
project_id       employee_id
100              102
101              103
100              104
employee
employee_id      name         experience_years
102              Teddie       4
103              Brana        3
104              Frank        1
```
### Solution
```sql
SELECT p.project_id,
    ROUND(AVG(e.experience_years), 2) AS average_years
FROM project p
JOIN employee e ON e.employee_id = p.employee_id
GROUP BY p.project_id
ORDER BY p.project_id;
```
**Output on the sample tables**
```text
project_id       average_years
100              2.5
101              3.0
```
**How it runs:** 1. Attach experience to each assignment. 2. Average per project. If the table can repeat a pair, decide whether it should count twice.
**Other ways this can be asked**
- Most experienced person per project.
- Projects with the most members.

## P: Winning Candidate
level: easy
tags: book, scaler, sql
Report the name of the candidate with the most votes.

**Sample tables**
```text
candidate
id firstname
1     Arun
2     Ashlee
vote
id candidateId
1     2
2     1
3     2
```
### Solution
```sql
SELECT c.firstname
FROM vote v
JOIN candidate c ON c.id = v.candidateId
GROUP BY c.id, c.firstname
ORDER BY COUNT(*) DESC
LIMIT 1;
```
**Output on the sample tables**
```text
firstname
Ashlee
```
**How it runs:** 1. One group per candidate. 2. The biggest group wins.
**Other ways this can be asked**
- Return all winners when tied (RANK).
- Candidates with no votes. Actors and Directors Who Cooperated At Least

## P: Three Times
level: easy
tags: book, scaler, sql
Pairs (actor_id, director_id) that worked together at least 3 times, ordered by actor_id.

**Sample tables**
```text
actorDirector
actor_id         director_id    timestamp
101              100            1
101              100            2
101              100            3
102              102            4
102              102            5
100              101            6
```
### Solution
```sql
SELECT actor_id, director_id
FROM actorDirector
GROUP BY actor_id, director_id
HAVING COUNT(*) >= 3
ORDER BY actor_id;
```
**Output on the sample tables**
```text
actor_id         director_id
101              100
```
**How it runs:** 1. Group by the pair, not by one column. 2. Keep the big groups.
**Other ways this can be asked**
- Customer and product bought repeatedly.
- Pairs that worked together exactly once.

## P: Duplicate Emails
level: easy
tags: book, scaler, sql
Report every email that appears more than once, ordered by email.

**Sample tables**
```text
Person
id  email
100 c@d.com
101 e@s.com
102 c@d.com
103 a@b.com
104 a@b.com
```
### Solution
```sql
SELECT email
FROM Person
GROUP BY email
HAVING COUNT(*) > 1
ORDER BY email;
```
**Output on the sample tables**
```text
email
a@b.com
c@d.com
```
**How it runs:** 1. One group per email. 2. A group bigger than one is a duplicate.
**Other ways this can be asked**
- Delete duplicates keeping the smallest id.
- Show how many times each repeats.

## P: Classes More Than 5 Students
level: easy
tags: book, scaler, sql
List classes with at least five students, in reverse alphabetical order.

**Sample tables**
```text
courses
student          class
11               Math
12               SST
13               Math
14               Math
15               Math
16               Math
```
### Solution
```sql
SELECT class
FROM courses
GROUP BY class
HAVING COUNT(DISTINCT student) >= 5
ORDER BY class DESC;
```
**Output on the sample tables**
```text
class
Math
```
**How it runs:** 1. Count different students per class. 2. "At least five" means >= 5, whatever the title says.
**Other ways this can be asked**
- Classes with fewer than 5 students.
- Students taking more than 3 classes.

## P: Customer Placing the Largest Number of Orders
level: easy
tags: book, scaler, sql
Find the customer_number with the most orders (only one such customer).

**Sample tables**
```text
Orders
order_number     customer_number
1                101
2                105
3                105
```
### Solution
```sql
SELECT customer_number
FROM Orders
GROUP BY customer_number
ORDER BY COUNT(*) DESC
LIMIT 1;
```
**Output on the sample tables**
```text
customer_number
105
```
**How it runs:** 1. Count each customer's orders. 2. Take the top one.
**Other ways this can be asked**
- All customers tied for the maximum.
- The customer with the largest total value.

## P: SQL_Question_1
level: easy
tags: book, scaler, sql
Print department_name and its average salary as average_salary (2 decimals).

**Sample tables**
```text
employee
employee_id      first_name     salary   department_id
1                Anu            15000    1
2                Bala           16000    1
3                Chitra         9000     2
department
department_id    department_name
1                IT
2                HR
```
### Solution
```sql
SELECT d.department_name,
    ROUND(AVG(e.salary), 2) AS average_salary
FROM employee e
JOIN department d ON d.department_id = e.department_id
GROUP BY d.department_name
ORDER BY d.department_name;
```
**Output on the sample tables**
```text
department_name  average_salary
HR               9000.0
IT               15500.0
```
**How it runs:** 1. Join to get department names. 2. Average per name.
**Other ways this can be asked**
- Departments with average above 10000.
