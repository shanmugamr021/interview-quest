# SQL (Scaler)
order: 22
part: Day 100: Window functions

## P: Maximum salary within department
level: easy
tags: book, scaler, sql
Show each employee with the highest salary of their department (dept_max_salary) without merging rows.

**Sample tables**
```text
employee
id name department             salary
                               50000
1  Asha          Sales         70000
                               60000
2  Ravi          Sales
3  Kavi          HR
```
### Solution
```sql
SELECT id, name, department, salary,
    MAX(salary) OVER (PARTITION BY department)
    AS dept_max_salary
FROM employee
ORDER BY department, id;
```
**Output on the sample tables**
```text
id name department             salary  dept_max_salary
                               60000   60000
3  Kavi          HR            50000   70000
                               70000   70000
1  Asha          Sales
2  Ravi          Sales
```
**How it runs:** 1. Rows are split by department. 2. The maximum is written beside every row. Check Scaler's sample for the final order.
**Other ways this can be asked**
- Difference from the department maximum.
- Same with a joined GROUP BY subquery.

## P: Employees above their department average
level: easy
tags: book, scaler, sql
Employees paid strictly more than their department's average, with the average. Order by department, salary high to low, then id.

**Sample tables**
```text
employee
id department    salary
                 5000
1  Sales         7000
                 6000
2  Sales         6000
3  HR
4  HR
```
### Solution
```sql
SELECT id, department, salary, dept_avg
FROM (SELECT id, department, salary,
    AVG(salary) OVER (PARTITION BY department)
    AS dept_avg
    FROM employee) t
WHERE salary > dept_avg
ORDER BY department, salary DESC, id;
```
**Output on the sample tables**
```text
id department    salary  dept_avg
                 7000    6000.0
2  Sales
```
**How it runs:** 1. Window results cannot be used in WHERE of the same level. 2. So compute inside, filter outside.
**Other ways this can be asked**
- Employees below the company average.
- Check the sample on Scaler for the average column's name and rounding.

## P: Running total of orders per customer by date
level: medium
tags: book, scaler, sql
For each customer a running total of amount in date order (ties by order_id). NULL amounts count as 0. Show customer_id, order_id, order_date, amount, running_total.

**Sample tables**
```text
sales
order_id         customer_id   order_date  amount
10               1             2025-01-01  100
12               1             2025-01-03  50
11               1             2025-01-03  30
13               2             2025-01-02  NULL
```
### Solution
```sql
SELECT customer_id, order_id, order_date,
    COALESCE(amount, 0) AS amount,
    SUM(COALESCE(amount, 0)) OVER (
    PARTITION BY customer_id
    ORDER BY order_date, order_id) AS running_total
FROM sales
ORDER BY customer_id, order_date, order_id;
```
**Output on the sample tables**
```text
customer_id      order_id      order_date  amount  running_total
1                10            2025-01-01  100     100
1                11            2025-01-03  30      130
1                12            2025-01-03  50      180
2                13            2025-01-02  0       0
```
**How it runs:** 1. ORDER BY inside OVER makes the sum cumulative. 2. NULL dates sort first, as the question asks.
**Other ways this can be asked**
- Running average.
- Running total that restarts every month.

## P: Oldest order per customer
level: easy
tags: book, scaler, sql
Each customer's oldest order; on the same date take the lowest order_id.

**Sample tables**
```text
sales
order_id         customer_id  order_date      amount
1                1            2025-01-02      80
2                1            2025-01-02      120
4                2            2025-01-01      200
5                2            2025-01-03      50
```
### Solution
```sql
SELECT order_id, customer_id, order_date, amount
FROM (SELECT *, ROW_NUMBER() OVER (
    PARTITION BY customer_id
    ORDER BY order_date, order_id) AS rn
    FROM sales) t
WHERE rn = 1
ORDER BY customer_id;
```
**Output on the sample tables**
```text
order_id         customer_id  order_date      amount
1                1            2025-01-02      80
4                2            2025-01-01      200
```
**How it runs:** 1. The second sort key settles ties. 2. Exactly one row per customer has rn = 1.
**Other ways this can be asked**
- Latest order (DESC).
- Second order of each customer.

## P: Top 2 earners per department
level: easy
tags: book, scaler, sql
Everyone whose salary is 1st or 2nd in the department, ties included (dense ranking).

**Sample tables**
```text
employee
id department    salary
                 90
1  Sales         90
                 80
2  Sales         70
                 60
3  Sales
4  Sales
5  HR
```
### Solution
```sql
SELECT id, department, salary
FROM (SELECT *, DENSE_RANK() OVER (
    PARTITION BY department
    ORDER BY salary DESC) AS rk
    FROM employee) t
WHERE rk <= 2
ORDER BY department, salary DESC, id;
```
**Output on the sample tables**
```text
id department    salary
                 60
5  HR            90
                 90
1  Sales         80
2  Sales
3  Sales
```
**How it runs:** 1. Ties get the same rank. 2. DENSE_RANK does not skip, so 80 is still second.
**Other ways this can be asked**
- Top 3 per category.
- What RANK would return instead.

## P: Company rank of orders by amount
level: easy
tags: book, scaler, sql
Rank all orders by amount, highest first, ties by lower order_id. Return the top 5 with rank rn.

**Sample tables**
```text
sales
order_id         customer_id  amount
1                100          250
2                101          180
3                102          250
4                103          499
5                104          120
6                105          300
```
### Solution
```sql
SELECT order_id, customer_id, amount, rn
FROM (SELECT *, ROW_NUMBER() OVER (
    ORDER BY amount DESC, order_id) AS rn
    FROM sales) t
WHERE rn <= 5
ORDER BY rn;
```
**Output on the sample tables**
```text
order_id         customer_id  amount rn
4                103
6                105          499     1
1                100
3                102          300     2
2                101
                              250     3
                              250     4
                              180     5
```
**How it runs:** 1. No PARTITION BY: the whole table is one window. 2. ROW_NUMBER gives unique ranks.
**Other ways this can be asked**
- ORDER BY with LIMIT 5.
- Keep all ties at fifth place.

## P: Average payment per customer
level: easy
tags: book, scaler, sql
Show each payment with the customer's average (avg_per_customer) and the company total (company_total).

**Sample tables**
```text
payment
payment_id       customer_id  amount
1                1            5.0
2                1            7.0
3                2            2.0
4                2            6.0
5                3            10.0
```
### Solution
```sql
SELECT payment_id, customer_id, amount,
    AVG(amount) OVER (PARTITION BY customer_id)
    AS avg_per_customer,
    SUM(amount) OVER () AS company_total
FROM payment
ORDER BY payment_id;
```
**Output on the sample tables**
```text
payment_id       customer_id  amount  avg_per_customer   company_total
1                1            5.0     6.0                30.0
2                1            7.0     6.0                30.0
3                2            2.0     4.0                30.0
4                2            6.0     4.0                30.0
5                3            10.0    10.0               30.0
```
**How it runs:** 1. OVER () means all rows. 2. Two windows can sit in the same SELECT.
**Other ways this can be asked**
- Each payment minus the customer's average.
- Percentage of company total per payment.

## P: Latest Payment per customer
level: easy
tags: book, scaler, sql
Each customer's latest payment; on the same date take the highest payment_id.

**Sample tables**
```text
payment
payment_id       customer_id  payment_date        amount
1                1            2025-01-02          5
2                1            2025-02-02          7
3                1            2025-02-02          9
4                2            2025-01-10          3
```
### Solution
```sql
SELECT payment_id, customer_id, payment_date, amount
FROM (SELECT *, ROW_NUMBER() OVER (
    PARTITION BY customer_id
    ORDER BY payment_date DESC, payment_id DESC) AS rn
    FROM payment) t
WHERE rn = 1
ORDER BY customer_id;
```
**Output on the sample tables**
```text
payment_id       customer_id  payment_date        amount
3                1            2025-02-02          9
4                2            2025-01-10          3
```
**How it runs:** 1. Newest first inside each customer. 2. Keep the first row.
**Other ways this can be asked**
- Latest login per user.
- Last three payments.

## P: Top categories by average rental rate
level: easy
tags: book, scaler, sql
The top 3 film categories by average rental_rate, ties included. Show category, avg_rate, rk.

**Sample tables**
```text
t_film
film_id          title  rental_rate
1                A      3.99
2                B      2.99
3                C      3.99
4                D      4.99
5                E      2.99
6                F      4.99
t_film_category
film_id          category_id
1                1
2                2
3                1
4                3
5                2
6                4
t_category
category_id             name
1                       Action
2                       Comedy
3                       Drama
4                       Family
```
### Solution
```sql
SELECT category, avg_rate, rk
FROM (SELECT c.name AS category,
    ROUND(AVG(f.rental_rate), 2) AS avg_rate,
    RANK() OVER (ORDER BY AVG(f.rental_rate) DESC) AS rk
    FROM t_film f
    JOIN t_film_category fc ON fc.film_id = f.film_id
    JOIN t_category c ON c.category_id = fc.category_id
    GROUP BY c.category_id, c.name) t
WHERE rk <= 3
ORDER BY rk, category;
```
**Output on the sample tables**
```text
category         avg_rate  rk
Drama            4.99      1
Family           4.99      1
Action           3.99      3
```
**How it runs:** 1. GROUP BY runs first, then the window ranks the averages. 2. RANK gives 1, 1, 3.
**Other ways this can be asked**
- Top films in each category.
- Use DENSE_RANK and compare. Identify department leaders vs department

## P: average
level: easy
tags: book, scaler, sql
For every employee show dept_avg and a flag is_above_avg (salary strictly above). Order by department, salary high to low, id.

**Sample tables**
```text
employee
id department    salary
                 50
1  Sales         70
                 60
2  Sales
3  HR
```
### Solution
```sql
SELECT id, department, salary,
    AVG(salary) OVER (PARTITION BY department) AS dept_avg,
    CASE WHEN salary > AVG(salary)
    OVER (PARTITION BY department)
    THEN 1 ELSE 0 END AS is_above_avg
FROM employee
ORDER BY department, salary DESC, id;
```
**Output on the sample tables**
```text
id department    salary      dept_avg  is_above_avg
                 60          60.0      0
3  HR            70          60.0      1
                 50          60.0      0
2  Sales
1  Sales
```
**How it runs:** 1. Equal to the average is not above. 2. CASE turns the comparison into a flag.
**Other ways this can be asked**
- Label Above, Below or Equal.
- Count how many are above per department. Count of payments per customer next to each

## P: payment
level: easy
tags: book, scaler, sql
Show each payment with the number of payments that customer made (payments_by_customer), ordered by customer then payment.

**Sample tables**
```text
payment
payment_id       customer_id    amount
1                1              5
2                1              7
3                2              2
```
### Solution
```sql
SELECT payment_id, customer_id, amount,
    COUNT(*) OVER (PARTITION BY customer_id)
    AS payments_by_customer
FROM payment
ORDER BY customer_id, payment_id;
```
**Output on the sample tables**
```text
payment_id       customer_id    amount    payments_by_customer
1                1              5         2
2                1              7         2
3                2              2         1
```
**How it runs:** 1. Count rows in each customer's window. 2. No rows are removed.
**Other ways this can be asked**
- Customers with more than one payment.
- Payment number 1, 2, 3 per customer.

## P: Monthly average payment per customer
level: easy
tags: book, scaler, sql
Show each payment with that customer's average for the same calendar month (avg_amount_month), ordered by payment_id.

**Sample tables**
```text
payment
payment_id       customer_id        payment_date  amount
1                1                  2025-01-02    5
2                1                  2025-01-20    7
3                1                  2025-02-01    10
4                2                  2025-01-05    4
```
### Solution
```sql
SELECT payment_id, customer_id, payment_date, amount,
    AVG(amount) OVER (
    PARTITION BY customer_id,
    DATE_FORMAT(payment_date, '%Y-%m'))
    AS avg_amount_month
FROM payment
ORDER BY payment_id;
```
**Output on the sample tables**
```text
payment_id       customer_id        payment_date  amount                        avg_amount_month
1                1                  2025-01-02    5                             6.0
2                1                  2025-01-20    7                             6.0
3                1                  2025-02-01    10                            10.0
4                2                  2025-01-05    4                             4.0
```
**How it runs:** 1. A partition can use two things: customer and month. 2. Year is included so January 2025 and 2026 stay apart.
**Other ways this can be asked**
- Monthly total per customer.
- Compare each month with the previous one (LAG).

## P: Rank customers by total spend
level: easy
tags: book, scaler, sql
customer_id, total_spent and rank_order (ties share, next rank skips), ordered by total then id.

**Sample tables**
```text
payment
customer_id      amount
1                5
1                5
2                7
3                10
4                3
```
### Solution
```sql
SELECT customer_id, SUM(amount) AS total_spent,
    RANK() OVER (ORDER BY SUM(amount) DESC) AS rank_order
FROM payment
GROUP BY customer_id
ORDER BY total_spent DESC, customer_id;
```
**Output on the sample tables**
```text
customer_id      total_spent       rank_order
1                10                1
3                10                1
2                7                 3
4                3                 4
```
**How it runs:** 1. Total first, rank second. 2. Two customers at 10 share rank 1; the next is 3.
**Other ways this can be asked**
- Top spender only.
- Dense ranking.

## P: First order per customer by date
level: easy
tags: book, scaler, sql
Each customer's first order by date (ties: lowest order_id), ordered by customer_id.

**Sample tables**
```text
sales
order_id         customer_id    order_date     amount
7                2              2025-03-01     20
3                1              2025-01-05     60
2                1              2025-01-05     90
```
### Solution
```sql
SELECT order_id, customer_id, order_date, amount
FROM (SELECT *, ROW_NUMBER() OVER (
    PARTITION BY customer_id
    ORDER BY order_date, order_id) AS rn
    FROM sales) t
WHERE rn = 1
ORDER BY customer_id;
```
**Output on the sample tables**
```text
order_id         customer_id    order_date     amount
2                1              2025-01-05     90
7                2              2025-03-01     20
```
**How it runs:** 1. This is the "first row per group" pattern. 2. Learn it once: it answers many questions.
**Other ways this can be asked**
- First product bought.
- New customers per month.

## P: Customer total and share of company revenue
level: easy
tags: book, scaler, sql
For each payment show customer_total, company_total and customer_share_pct (2 decimals), ordered by payment_id.

**Sample tables**
```text
payment
payment_id          customer_id         amount
1                   1                   5
2                   1                   7
3                   2                   8
```
### Solution
```sql
SELECT payment_id, customer_id, amount,
    SUM(amount) OVER (PARTITION BY customer_id)
    AS customer_total,
    SUM(amount) OVER () AS company_total,
    ROUND(SUM(amount) OVER (PARTITION BY customer_id)
    * 100.0 / SUM(amount) OVER (), 2)
    AS customer_share_pct
FROM payment
ORDER BY payment_id;
```
**Output on the sample tables**
```text
payment_id customer_id           amoun  customer_total  company_total customer_share_pct
                                 t
1                1               5      12              20     60.0
                                 7      12
2                1               8      8               20     60.0
3                2                                      20     40.0
```
**How it runs:** 1. Two totals at two levels. 2. Multiply by 100.0 before dividing.
**Other ways this can be asked**
- Share of each product in its category.
- Guard against a zero total with NULLIF.

## P: Top 2 salaries per department including ties
level: easy
tags: book, scaler, sql
All employees ranked 1st or 2nd in their department, ordered by department, salary DESC, id.

**Sample tables**
```text
employee
id department    salary
                 100
1  Eng           100
                 90
2  Eng           80
3  Eng
4  Eng
```
### Solution
```sql
SELECT id, department, salary
FROM (SELECT *, DENSE_RANK() OVER (
    PARTITION BY department
    ORDER BY salary DESC) AS rk
    FROM employee) t
WHERE rk <= 2
ORDER BY department, salary DESC, id;
```
**Output on the sample tables**
```text
id department    salary
                 100
1  Eng           100
                 90
2  Eng
3  Eng
```
**How it runs:** 1. The same idea as "Top 2 earners per department". 2. Check whether Scaler also wants the rank column.
**Other ways this can be asked**
- Second highest per department.
- Bottom 2.

## P: Top 1 highest salary per department
level: easy
tags: book, scaler, sql
Exactly one top earner per department (ties: lowest id), output ordered by id.

**Sample tables**
```text
employee
id department    salary
                 100
1  Eng           100
                 60
2  Eng
3  HR
```
### Solution
```sql
SELECT id, department, salary
FROM (SELECT *, ROW_NUMBER() OVER (
    PARTITION BY department
    ORDER BY salary DESC, id) AS rn
    FROM employee) t
WHERE rn = 1
ORDER BY id;
```
**Output on the sample tables**
```text
id department    salary
                 100
1  Eng           60
3  HR
```
**How it runs:** 1. ROW_NUMBER never ties. 2. The id decides between equal salaries.
**Other ways this can be asked**
- All top earners including ties (RANK).
- MAX with a join.

## P: Running total of sales by customer
level: easy
tags: book, scaler, sql
Running total of amount per customer by order_date (ties by order_id). Columns: customer_id, order_id, order_date, amount, running_total.

**Sample tables**
```text
sales
order_id         customer_id   order_date  amount
1                1             2025-01-01  10
2                1             2025-01-02  20
3                2             2025-01-01  5
```
### Solution
```sql
SELECT customer_id, order_id, order_date, amount,
    SUM(amount) OVER (PARTITION BY customer_id
    ORDER BY order_date, order_id)
    AS running_total
FROM sales
ORDER BY customer_id, order_date, order_id;
```
**Output on the sample tables**
```text
customer_id      order_id      order_date  amount                            running_total
1                1             2025-01-01  10                                10
1                2             2025-01-02  20                                30
2                3             2025-01-01  5                                 5
```
**How it runs:** 1. Each row adds itself to the rows before it. 2. The total restarts for a new customer.
**Other ways this can be asked**
- Moving sum of the last 3 orders (ROWS BETWEEN).
- When did a customer cross 1000?

## P: Department average next to each employee
level: easy
tags: book, scaler, sql
Each employee with dept_avg_salary (2 decimals), ordered by id.

**Sample tables**
```text
employee
id name department      salary
                        50000
1  Asha          Sales  70000
                        60000
2  Ravi          Sales
3  Kavi          HR
```
### Solution
```sql
SELECT id, name, department, salary,
    ROUND(AVG(salary) OVER (PARTITION BY department), 2)
    AS dept_avg_salary
FROM employee
ORDER BY id;
```
**Output on the sample tables**
```text
id name department      salary      dept_avg_salary
                        50000       60000.0
1  Asha          Sales  70000       60000.0
                        60000       60000.0
2  Ravi          Sales
3  Kavi          HR
```
**How it runs:** 1. A department with one person averages to that salary. 2. Rows are not collapsed.
**Other ways this can be asked**
- Salary minus department average.
- Department median.

## P: Companywide avg next to each employee
level: easy
tags: book, scaler, sql
Each employee with company_avg_salary, the average over all employees.

**Sample tables**
```text
employee
id department    salary
                 50
1  Sales         70
                 60
2  Eng
3  HR
```
### Solution
```sql
SELECT id, department, salary,
    AVG(salary) OVER () AS company_avg_salary
FROM employee
ORDER BY id;
```
**Output on the sample tables**
```text
id department    salary  company_avg_salary
                 50      60.0
1  Sales         70      60.0
                 60      60.0
2  Eng
3  HR
```
**How it runs:** 1. Empty OVER () covers the whole table. 2. Each row repeats the value.
**Other ways this can be asked**
- Employees above the company average.
