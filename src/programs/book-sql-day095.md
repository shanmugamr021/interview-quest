# SQL (Scaler)
order: 22
part: Day 95: Joins and aggregates together

## P: Three months
level: easy
tags: book, scaler, sql
Show employees hired in the 90 days from 1998-01-01: employee_id, first_name, last_name, salary, department_name, hire_date and city, ordered by employee_id.

**Sample tables**
```text
employees
employee_id      first_name  last_name          salary  hire_date   department_id
105              David       Austin             4800    1998-02-07  60
106              Valli       Pataballa          4800    1997-02-05  60
110              John        Chen               8200    1998-03-28  100
departments
department_id    department_name        location_id
60               IT                     1400
100              Finance                1700
locations
location_id      city
1400             Southlake
1700             Seattle
```
### Solution
```sql
SELECT e.employee_id, e.first_name, e.last_name, e.salary,
    d.department_name, e.hire_date, l.city
FROM employees e
JOIN departments d ON d.department_id = e.department_id
JOIN locations l ON l.location_id = d.location_id
WHERE DATEDIFF(e.hire_date, '1998-01-01') BETWEEN 0 AND 90
ORDER BY e.employee_id;
```
**Output on the sample tables**
```text
employee_id      first_name  last_name  salary  department_name     hire_date   city
105              David       Austin     4800    IT                  1998-02-07  Southlake
110              John        Chen       8200    Finance             1998-03-28  Seattle
```
**How it runs:** 1. Two joins reach the city. 2. DATEDIFF gives the days after 1 January.
**Other ways this can be asked**
- In MySQL: BETWEEN '1998-01-01' AND DATE_ADD('1998-01-01', INTERVAL 90 DAY).
- Hires per month.

## P: Customers Who Never Order
level: easy
tags: book, scaler, sql
Show the names (as Customers) of customers with no orders, ordered by name.

**Sample tables**
```text
Customers
id      name
100 Adele
101 Albertina
107 Ann-Marie
Orders
id      customerId
100 101
```
### Solution
```sql
SELECT c.name AS Customers
FROM Customers c
LEFT JOIN Orders o ON o.customerId = c.id
WHERE o.id IS NULL
ORDER BY c.name;
```
**Output on the sample tables**
```text
Customers
Adele
Ann-Marie
```
**How it runs:** 1. Customers without orders get NULL order columns. 2. Keep those.
**Other ways this can be asked**
- Use NOT IN or NOT EXISTS.
- Products never sold.

## P: Top Earners
level: easy
tags: book, scaler, sql
Earnings = salary × months. Show the highest earnings (as earnings) and how many employees have it (num_employees).

**Sample tables**
```text
employee
employee_id      name           months  salary
1                Gregory        30      5071
2                Christine      3       3796
3                Earl           30      5071
```
### Solution
```sql
SELECT salary * months AS earnings, COUNT(*) AS num_employees
FROM employee
GROUP BY salary * months
ORDER BY earnings DESC
LIMIT 1;
```
**Output on the sample tables**
```text
earnings         num_employees
152130           2
```
**How it runs:** 1. Group employees having equal earnings. 2. The first group after sorting is the maximum.
**Other ways this can be asked**
- Use a subquery with MAX.
- Names of the top earners.

## P: Retrieve Authors with No Published Books
level: easy
tags: book, scaler, sql
List authors with no books: author_id, author_name and book_title (NULL), ordered by name.

**Sample tables**
```text
Authors
author_id        author_name
1                Jane Doe
2                John Smith
3                Mary Johnson
Books
book_id          book_title              author_id
101              The Art of Coding       1
102              Data Science Basics     2
```
### Solution
```sql
SELECT a.author_id, a.author_name, b.book_title
FROM Authors a
LEFT JOIN Books b ON b.author_id = a.author_id
WHERE b.book_id IS NULL
ORDER BY a.author_name;
```
**Output on the sample tables**
```text
author_id        author_name          book_title
3                Mary Johnson         NULL
```
**How it runs:** 1. Keep all authors. 2. Only authors without a book remain.
**Other ways this can be asked**
- Authors with more than one book.
- Book count per author including zero.

## P: Same manager 2
level: easy
tags: book, scaler, sql
Show manager_id, Manager (full name) and Employee (full name), ordered by manager_id and Employee.

**Sample tables**
```text
employees
employee_id      first_name     last_name         manager_id
100              Steven         King              NULL
101              Neena          Kochhar           100
102              Lex            De Haan           100
103              Alexander      Hunold            102
```
### Solution
```sql
SELECT e.manager_id,
    CONCAT(m.first_name, ' ', m.last_name) AS Manager,
    CONCAT(e.first_name, ' ', e.last_name) AS Employee
FROM employees e
JOIN employees m ON m.employee_id = e.manager_id
ORDER BY e.manager_id, Employee;
```
**Output on the sample tables**
```text
manager_id       Manager        Employee
100              Steven King    Lex De Haan
100              Steven King    Neena Kochhar
102              Lex De Haan    Alexander Hunold
```
**How it runs:** 1. m is the manager's own row. 2. CONCAT builds full names.
**Other ways this can be asked**
- Use || in other databases.
- Team size per manager. Leaf-Level Product Category Revenue Analysis for

## P: Q2 2024
level: medium
tags: book, scaler, sql
For categories with no subcategories, total quantity × unit_price of order lines from April to June 2024 that were paid successfully and delivered. Show category_name and total_revenue, highest first.

**Sample tables**
```text
categories
category_id      category_name  parent_category_id
1                Electronics    NULL
2                Laptops        1
3                Smartphones    1
products
product_id       product_name   category_id  unit_price
101              Gaming Laptop  2            1200
103              Smartphone A   3            800
orders
order_id         order_date
1001             2024-04-10
1002             2024-05-05
1003             2024-07-15
order_items
order_item_id    order_id       product_id   quantity    unit_price
1                1001           101          2           1200
2                1002           103          1           800
3                1003           103          2           800
payments
payment_id       order_id       status
201              1001           Successful
202              1002           Successful
203              1003           Successful
shipments
shipment_id      order_id       status
301              1001           Delivered
302              1002           Delivered
303              1003           Delivered
```
### Solution
```sql
SELECT c.category_name,
SUM(oi.quantity * oi.unit_price) AS total_revenue
FROM orders o
JOIN order_items oi ON oi.order_id = o.order_id
JOIN products p  ON p.product_id = oi.product_id
JOIN categories c ON c.category_id = p.category_id
WHERE o.order_date BETWEEN '2024-04-01' AND '2024-06-30'
AND EXISTS (SELECT 1 FROM payments pay
    WHERE pay.order_id = o.order_id
    AND pay.status = 'Successful')
AND EXISTS (SELECT 1 FROM shipments s
    WHERE s.order_id = o.order_id
    AND s.status = 'Delivered')
AND NOT EXISTS (SELECT 1 FROM categories child
    WHERE child.parent_category_id = c.category_id)
GROUP BY c.category_id, c.category_name
ORDER BY total_revenue DESC;
```
**Output on the sample tables**
```text
category_name    total_revenue
Laptops          2400
Smartphones      800
```
**How it runs:** 1. Keep Q2 orders. 2. EXISTS checks payment and delivery without doubling rows. 3. A leaf is a category that is nobody's parent.
**Other ways this can be asked**
- Roll revenue up to the parent category.
- Why joining payments directly can double the total. Active Sellers and Delivered Items by Region

## P: (2024)
level: medium
tags: book, scaler, sql
For active sellers, total the quantity delivered in orders placed in 2024, by the buyer's region. Keep totals of at least 10. Show region_name, seller_id, seller_name, items_delivered, ordered by region then seller name.

**Sample tables**
```text
regions
region_id        region_name
1                North
2                South
users
user_id          user_name    region_id
1                Alice        1
2                Bob          1
3                Carol        2
sellers
seller_id        seller_name        status
10               SellerA            active
11               SellerB            active
products
product_id       product_name       seller_id
101              Laptop             10
103              Tablet             11
orders
order_id         user_id      order_date
201              1            2024-03-10
202              2            2024-05-15
203              3            2024-09-20
order_items
order_item_id             order_id  product_id  quantity
301                       201       101         5
302                       202       101         6
303                       203       103         12
shipments
shipment_id      order_id           status
401              201                Delivered
402              202                Delivered
403              203                Delivered
```
### Solution
```sql
SELECT r.region_name, s.seller_id, s.seller_name,
SUM(oi.quantity) AS items_delivered
FROM orders o
JOIN users u     ON u.user_id = o.user_id
JOIN regions r   ON r.region_id = u.region_id
JOIN order_items oi ON oi.order_id = o.order_id
JOIN products p  ON p.product_id = oi.product_id
JOIN sellers s   ON s.seller_id = p.seller_id
WHERE s.status = 'active'
AND YEAR(o.order_date) = 2024
AND EXISTS (SELECT 1 FROM shipments sh
    WHERE sh.order_id = o.order_id
    AND sh.status = 'Delivered')
GROUP BY r.region_name, s.seller_id, s.seller_name
HAVING SUM(oi.quantity) >= 10
ORDER BY r.region_name, s.seller_name;
```
**Output on the sample tables**
```text
region_name      seller_id     seller_name         items_delivered
North            10            SellerA             11
South            11            SellerB             12
```
**How it runs:** 1. Walk the keys from the order to region and seller. 2. Filter rows first, then total per region and seller.
**Other ways this can be asked**
- Top seller per region.
- Sellers with no delivery in 2024.

## P: Department in US
level: easy
tags: book, scaler, sql
Show employee_id, first_name, last_name of employees whose manager works in a department located in the US.

**Sample tables**
```text
employees
employee_id      first_name   last_name  manager_id      department_id
100              Steven       King       NULL            90
101              Neena        Kochhar    100             90
201              Michael      Hartstein  100             20
202              Pat          Fay        201             20
departments
department_id    location_id
90               1700
20               1800
locations
location_id      country_id
1700             US
1800             CA
```
### Solution
```sql
SELECT e.employee_id, e.first_name, e.last_name
FROM employees e
JOIN employees m ON m.employee_id = e.manager_id
JOIN departments d ON d.department_id = m.department_id
JOIN locations l ON l.location_id = d.location_id
WHERE l.country_id = 'US'
ORDER BY e.employee_id;
```
**Output on the sample tables**
```text
employee_id      first_name   last_name
101              Neena        Kochhar
201              Michael      Hartstein
```
**How it runs:** 1. First find the manager. 2. Follow the manager's department to a country.
**Other ways this can be asked**
- The employee's own department in the US.
- Write it with nested IN subqueries.

## P: Job like sales
level: medium
tags: book, scaler, sql
From job history, find past jobs with "sales" in the title whose minimum salary is 6000 or more. Show employee_id, current department_name, past job_id, job_title and min_salary, ordered by employee_id and min_salary.

**Sample tables**
```text
employees
employee_id        department_id
176                80
departments
department_id       department_name
80                  Sales
job_history
employee_id        start_date       job_id
176                1998-03-24       SA_REP
176                1999-01-01       SA_MAN
jobs
job_id      job_title                       min_salary
SA_REP      Sales Representative            6000
SA_MAN      Sales Manager                   10000
```
### Solution
```sql
SELECT h.employee_id, d.department_name,
    j.job_id, j.job_title, j.min_salary
FROM job_history h
JOIN jobs j         ON j.job_id = h.job_id
JOIN employees e ON e.employee_id = h.employee_id
JOIN departments d ON d.department_id = e.department_id
WHERE LOWER(j.job_title) LIKE '%sales%'
AND j.min_salary >= 6000
ORDER BY h.employee_id, j.min_salary;
```
**Output on the sample tables**
```text
employee_id        department_name     job_id  job_title                 min_salary
176                Sales               SA_REP  Sales Representative      6000
176                Sales               SA_MAN  Sales Manager             10000
```
**How it runs:** 1. History supplies the old job; employees supplies today's department. 2. Filter on the old job's title and minimum salary.
**Other ways this can be asked**
- Employees who changed department.
- Count of past jobs per employee.

## P: Students and Examinations
level: easy
tags: book, scaler, sql
For every student and subject, count the exams attended (attended_exams), including zero. Order by student_id and subject_name.

**Sample tables**
```text
students
student_id       student_name
101              Teriann
102              Daphne
subjects
subject_name
Maths
Physics
examinations
student_id       subject_name
101              Maths
101              Maths
102              Physics
```
### Solution
```sql
SELECT s.student_id, s.student_name, j.subject_name,
    COUNT(e.student_id) AS attended_exams
FROM students s
CROSS JOIN subjects j
LEFT JOIN examinations e
    ON e.student_id = s.student_id
    AND e.subject_name = j.subject_name
GROUP BY s.student_id, s.student_name, j.subject_name
ORDER BY s.student_id, j.subject_name;
```
**Output on the sample tables**
```text
student_id       student_name    subject_name          attended_exams
101              Teriann         Maths                 2
101              Teriann         Physics               0
102              Daphne          Maths                 0
102              Daphne          Physics               1
```
**How it runs:** 1. CROSS JOIN creates every pair first. 2. COUNT(column) gives 0 when nothing matched.
**Other ways this can be asked**
- Every store and every product sales report.
- Calendar days with zero orders.

## P: Joined first
level: easy
tags: book, scaler, sql
Employees (id, first_name, last_name) who joined before their manager did, ordered by id.

**Sample tables**
```text
employees
employee_id      first_name      last_name  hire_date   manager_id
100              Steven          King       1987-06-17  NULL
101              Neena           Kochhar    1989-09-21  100
123              Shanta          Vollman    1997-10-10  101
193              Britney         Everett    1997-03-03  123
```
### Solution
```sql
SELECT e.employee_id, e.first_name, e.last_name
FROM employees e
JOIN employees m ON m.employee_id = e.manager_id
WHERE e.hire_date < m.hire_date
ORDER BY e.employee_id;
```
**Output on the sample tables**
```text
employee_id      first_name      last_name
193              Britney         Everett
```
**How it runs:** 1. Put both hire dates in one row. 2. Earlier date means joined first.
**Other ways this can be asked**
- Joined in the same month as the manager.
- Earn more than the manager.

## P: Students in Departments
level: easy
tags: book, scaler, sql
Every department's name with its number of students (0 if none) as dept_name, student_number; biggest first, then by name.

**Sample tables**
```text
student
student_id       student_name    gender  dept_id
1                Jack            M       1
2                Jane            F       1
3                Mark            M       2
department
dept_id          dept_name
1                Engineering
2                Science
3                Law
```
### Solution
```sql
SELECT d.dept_name, COUNT(s.student_id) AS student_number
FROM department d
LEFT JOIN student s ON s.dept_id = d.dept_id
GROUP BY d.dept_id, d.dept_name
ORDER BY student_number DESC, d.dept_name;
```
**Output on the sample tables**
```text
dept_name        student_number
Engineering      2
Science          1
Law              0
```
**How it runs:** 1. Start from department so empty ones stay. 2. COUNT(*) would wrongly give 1 for an empty department.
**Other ways this can be asked**
- Departments with no students.
- Male and female counts per department. Overloaded Employees with Skill and Assignment

## P: Details
level: easy
tags: book, scaler, sql
Find employees whose allocation over Active projects adds to more than 100. Show emp_name, dept_name, country, total_allocation, highest first.

**Sample tables**
```text
employee
emp_id      emp_name    country    department_id
1           Anu         India      10
2           Ben         USA        10
department
department_id           dept_name
10                      IT
project
project_id       project_name      project_status
1                Alpha             Active
2                Beta              Active
3                Gamma             Completed
assignment
emp_id      project_id       allocation_pct
1           1                70
1           2                50
2           1                60
2           3                80
```
### Solution
```sql
SELECT e.emp_name, d.dept_name, e.country,
    SUM(a.allocation_pct) AS total_allocation
FROM employee e
JOIN department d ON d.department_id = e.department_id
JOIN assignment a ON a.emp_id = e.emp_id
JOIN project p ON p.project_id = a.project_id
WHERE p.project_status = 'Active'
GROUP BY e.emp_id, e.emp_name, d.dept_name, e.country
HAVING SUM(a.allocation_pct) > 100
ORDER BY total_allocation DESC;
```
**Output on the sample tables**
```text
emp_name         dept_name  country  total_allocation
Anu              IT         India    120
```
**How it runs:** 1. Remove completed projects before adding. 2. Keep totals above 100.
**Other ways this can be asked**
- Employees with spare capacity.
- Total allocation per project.

## P: Average Skill Proficiency by Department
level: medium
tags: book, scaler, sql
For each department and skill, average the verified proficiency (2 decimals), only where at least 3 employees are verified. Show dept_name, skill_name, avg_proficiency ordered by both names.

**Sample tables**
```text
department
department_id         dept_name
1                     IT
2                     HR
employee
emp_id      emp_name         department_id
101         Alice            1
102         Bob              1
103         Charlie          1
104         Diana            2
skill
skill_id         skill_name
1                SQL
3                Excel
employee_skill
emp_id      skill_id         proficiency_level     verified_flag
101         1                8.5                   Y
102         1                7.0                   Y
103         1                9.0                   Y
104         3                7.5                   Y
```
### Solution
```sql
SELECT d.dept_name, s.skill_name,
    ROUND(AVG(es.proficiency_level), 2) AS avg_proficiency
FROM employee_skill es
JOIN employee e ON e.emp_id = es.emp_id
JOIN department d ON d.department_id = e.department_id
JOIN skill s          ON s.skill_id = es.skill_id
WHERE es.verified_flag = 'Y'
GROUP BY d.department_id, d.dept_name, s.skill_id, s.skill_name
HAVING COUNT(DISTINCT es.emp_id) >= 3
ORDER BY d.dept_name, s.skill_name;
```
**Output on the sample tables**
```text
dept_name        skill_name  avg_proficiency
IT               SQL         8.17
```
**How it runs:** 1. Unverified rows never enter the average. 2. HAVING removes small groups. Check the mapping table's exact name on Scaler; employee_skill is assumed here.
**Other ways this can be asked**
- Best skill of each department.
- Skills nobody has verified.

## P: Project Workload Analysis by Country
level: easy
tags: book, scaler, sql
For each Active project and employee country, count the different employees. Show project_name, country, employee_count ordered by project and country.

**Sample tables**
```text
project
project_id       project_name     project_status
1                Alpha            Active
2                Beta             Completed
employee
emp_id      emp_name    country
1           Anu         India
2           Ravi        India
3           Ben         USA
assignment
emp_id      project_id
1           1
2           1
3           1
1           2
```
### Solution
```sql
SELECT p.project_name, e.country,
    COUNT(DISTINCT e.emp_id) AS employee_count
FROM project p
JOIN assignment a ON a.project_id = p.project_id
JOIN employee e ON e.emp_id = a.emp_id
WHERE p.project_status = 'Active'
GROUP BY p.project_id, p.project_name, e.country
ORDER BY p.project_name, e.country;
```
**Output on the sample tables**
```text
project_name     country          employee_count
Alpha            India            2
Alpha            USA              1
```
**How it runs:** 1. Filter active projects. 2. One group per project and country.
**Other ways this can be asked**
- Countries per project.
