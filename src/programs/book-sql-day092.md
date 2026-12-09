# SQL (Scaler)
order: 22
part: Day 92: SQL basics - SELECT, WHERE, ORDER BY

## P: Total Amount
level: medium
tags: book, scaler, sql
For every order line show orderNumber, productCode and sub_total (quantityOrdered × priceEach, 2 decimals). Sort by orderNumber, then sub_total from high to low.

**Sample tables**
```text
orderdetails
orderNumber      productCode        quantityOrdered             priceEach
10101            S18_2325           25                          108.06
10100            S18_1749           30                          136.0
10100            S18_2248           50                          55.09
```
### Solution
```sql
SELECT orderNumber, productCode,
    ROUND(quantityOrdered * priceEach, 2) AS sub_total
FROM orderdetails
ORDER BY orderNumber, sub_total DESC;
```
**Output on the sample tables**
```text
orderNumber      productCode        sub_total
10100            S18_1749           4080.0
10100            S18_2248           2754.5
10101            S18_2325           2701.5
```
**How it runs:** 1. Read every order line. 2. Multiply the two columns and round; name the result sub_total. 3. Sort by order, biggest line first.
**Other ways this can be asked**
- Total value of each whole order (add GROUP BY orderNumber).
- Show only lines worth more than 3000.

## P: Selected Departments
level: easy
tags: book, scaler, sql
Show the employees who work in department 30, 40 or 90, ordered by employee_id.

**Sample tables**
```text
employees
employee_id      first_name      job_id    department_id
203              Susan           HR_REP    40
120              Matthew         ST_MAN    50
100              Steven          AD_PRES   90
116              Shelli          PU_CLERK  30
```
### Solution
```sql
SELECT *
FROM employees
WHERE department_id IN (30, 40, 90)
ORDER BY employee_id;
```
**Output on the sample tables**
```text
employee_id      first_name      job_id    department_id
100              Steven          AD_PRES   90
116              Shelli          PU_CLERK  30
203              Susan           HR_REP    40
```
**How it runs:** 1. Check each row's department against the list. 2. Keep the matches and sort them.
**Other ways this can be asked**
- Everyone except these departments (NOT IN).
- Departments between 30 and 90 (BETWEEN).

## P: Filter Movies not in Specific Genre
level: easy
tags: book, scaler, sql
Show the titles of movies whose genre is neither Romance nor Drama, ordered by movie_id.

**Sample tables**
```text
movies
movie_id         movie_title      genre    release_year
1                Inception        Sci-Fi   2010
2                Titanic          Romance  1997
3                The Dark Knight  Action   2008
4                Forrest Gump     Drama    1994
```
### Solution
```sql
SELECT movie_title
FROM movies
WHERE genre NOT IN ('Romance', 'Drama')
ORDER BY movie_id;
```
**Output on the sample tables**
```text
movie_title
Inception
The Dark Knight
```
**How it runs:** 1. Drop rows whose genre is in the list. 2. Sort by movie_id even though it is not shown.
**Other ways this can be asked**
- Count movies per genre.
- Include movies whose genre is NULL (add OR genre IS NULL).

## P: Retrieve Customers with Specific Name
level: easy
tags: book, scaler, sql
Find customers whose first name is John or last name is Smith, but not the person John Smith. Order by customer_id.

**Sample tables**
```text
customers
customer_id      first_name       last_name  email
1                John             Smith      john.smith@example.com
2                Jane             Doe        jane@example.com
4                John             Williams   john@example.com
5                Steve            Smith      steve@example.org
```
### Solution
```sql
    last = Smith
SELECT *
FROM customers
WHERE (first_name = 'John' OR last_name = 'Smith')
    AND NOT (first_name = 'John' AND last_name = 'Smith')
ORDER BY customer_id;
```
**Output on the sample tables**
```text
customer_id      first_name       last_name  email
4                John             Williams   john@example.com
5                Steve            Smith      steve@example.org
```
**How it runs:** 1. The brackets pick John or Smith rows. 2. The second condition removes the exact person John Smith.
**Other ways this can be asked**
- Exactly one of the two conditions (XOR).
- Names starting with J (LIKE 'J%').

## P: Sort the Olympic Table
level: easy
tags: book, scaler, sql
Sort countries by gold, then silver, then bronze medals (all high to low); remaining ties by country name.

**Sample tables**
```text
Olympic
country          gold_medals  silver_medals       bronze_medals
China            10           10                  20
South Sudan      0            0                   1
USA              10           10                  20
Israel           2            2                   3
Egypt            2            2                   2
```
### Solution
```sql
SELECT *
FROM Olympic
ORDER BY gold_medals DESC, silver_medals DESC,
    bronze_medals DESC, country;
```
**Output on the sample tables**
```text
country          gold_medals  silver_medals       bronze_medals
China            10           10                  20
USA              10           10                  20
Israel           2            2                   3
Egypt            2            2                   2
South Sudan      0            0                   1
```
**How it runs:** 1. Compare gold first. 2. Only on a tie look at the next sort column.
**Other ways this can be asked**
- Show a rank number too (RANK window function).
- Sort by total medals.

## P: Recyclable and Low Fat Products
level: easy
tags: book, scaler, sql
Find ids of products that are both low fat and recyclable ('Y'), ordered by id.

**Sample tables**
```text
Products
product_id       low_fats      recyclable
0                Y             N
1                Y             Y
2                N             Y
3                Y             Y
```
### Solution
```sql
    low_fats = Y  AND recyclable = Y  ORDER BY id
SELECT product_id
FROM Products
WHERE low_fats = 'Y' AND recyclable = 'Y'
ORDER BY product_id;
```
**Output on the sample tables**
```text
product_id
1
3
```
**How it runs:** 1. A row must pass both tests. 2. Show only the id.
**Other ways this can be asked**
- Products that are low fat or recyclable.
- Count of each combination.

## P: Big Countries
level: easy
tags: book, scaler, sql
A big country has area above 300000 and population above 20000000. Show name, population, area, ordered by population.

**Sample tables**
```text
world
name             continent   area     population        gdp
Maseru           Europe      323383   20274332          100
Abuja            America     1686700  3021740           100
Vitoria          America     389018   21787505          100
```
### Solution
```sql
SELECT name, population, area
FROM world
WHERE area > 300000 AND population > 20000000
ORDER BY population;
```
**Output on the sample tables**
```text
name             population  area
Maseru           20274332    323383
Vitoria          21787505    389018
```
**How it runs:** 1. Test both limits on each country. 2. Smallest population first.
**Other ways this can be asked**
- The LeetCode version uses OR: read the wording carefully.
- Count big countries per continent.

## P: Invalid Tweets
level: easy
tags: book, scaler, sql
A tweet is invalid if its content is longer than 15 characters. List the invalid tweet ids in order.

**Sample tables**
```text
tweets
tweet_id         content
100              This question is very easy
101              Hello!
102              Let's learn SQL programming
```
### Solution
```sql
SELECT tweet_id
FROM tweets
WHERE LENGTH(content) > 15
ORDER BY tweet_id;
```
**Output on the sample tables**
```text
tweet_id
100
102
```
**How it runs:** 1. LENGTH counts the characters (CHAR_LENGTH counts letters, not bytes, for other scripts). 2. Keep the long ones.
**Other ways this can be asked**
- Tweets containing a given word (LIKE).
- Show each tweet with its length.

## P: 2012-2015
level: easy
tags: book, scaler, sql
From the movies table show original_title, genres, vote_average and revenue for releases from 2012 to 2015 (both included), ordered by title.

**Sample tables**
```text
movies
original_title   genres  vote_average         revenue     release_year
Furious 7        Action  7.3                  1506249360  2015
Avatar           Action  7.1                  2781505847  2009
Gravity          Drama   7.4                  716392705   2013
```
### Solution
```sql
SELECT original_title, genres, vote_average, revenue
FROM movies
WHERE release_year BETWEEN 2012 AND 2015
ORDER BY original_title;
```
**Output on the sample tables**
```text
original_title   genres  vote_average         revenue
Furious 7        Action  7.3                  1506249360
Gravity          Drama   7.4                  716392705
```
**How it runs:** 1. BETWEEN includes both ends. 2. Sort the remaining titles alphabetically.
**Other ways this can be asked**
- Highest earning movie of each year.
- Movies released outside this range.

## P: Filter Products in Electronics Category
level: easy
tags: book, scaler, sql
Show Electronics products priced above 500, or Apparel products priced below 50, ordered by product_id.

**Sample tables**
```text
Products
product_id       product_name       category      price
1                Laptop             Electronics   800
2                SmartPhone         Electronics   500
3                T-Shirt            Apparel       20
4                Sneakers           Apparel       60
```
### Solution
```sql
SELECT *
FROM Products
WHERE (category = 'Electronics' AND price > 500)
    OR (category = 'Apparel' AND price < 50)
ORDER BY product_id;
```
**Output on the sample tables**
```text
product_id       product_name       category      price
1                Laptop             Electronics   800
3                T-Shirt            Apparel       20
```
**How it runs:** 1. Each bracket is one complete rule. 2. A row passing either rule stays.
**Other ways this can be asked**
- Most expensive product per category.
- Use UNION of two simple queries.

## P: Low-Quality Problems
level: easy
tags: book, scaler, sql
A problem is low quality if likes / (likes + dislikes) is below 60%. List those problem_ids in order.

**Sample tables**
```text
Problems
problem_id       likes  dislikes
6                1290   425
11               2677   8659
1                4446   2760
7                8569   6086
```
### Solution
```sql
SELECT problem_id
FROM Problems
WHERE likes * 1.0 / (likes + dislikes) < 0.6
ORDER BY problem_id;
```
**Output on the sample tables**
```text
problem_id
7
11
```
**How it runs:** 1. Multiply by 1.0 so the division keeps decimals. 2. Compare with 0.6.
**Other ways this can be asked**
- Show the percentage with 2 decimals.
- Handle problems with no votes (NULLIF).

## P: Article Views 1
level: easy
tags: book, scaler, sql
Find the authors who viewed at least one of their own articles; show them as id, ordered.

**Sample tables**
```text
views
article_id       author_id  viewer_id   view_date
103              106        106         2022-05-18
102              107        107         2022-06-17
101              104        105         2022-09-22
102              106        106         2022-03-14
```
### Solution
```sql
SELECT DISTINCT author_id AS id
FROM views
WHERE author_id = viewer_id
ORDER BY id;
```
**Output on the sample tables**
```text
id
106
107
```
**How it runs:** 1. Keep self views. 2. DISTINCT shows each author once.
**Other ways this can be asked**
- Authors who never viewed their own article.
- Number of self views per author.

## P: Not Boring Movies
level: easy
tags: book, scaler, sql
Show movies with an odd id whose description is not "boring", best rating first, then by id.

**Sample tables**
```text
Cinema
id movie         description     rating
                 great 3D        8.9
1  War           fiction         8.5
                 boring          6.2
2  Science       Interesting     9.1
3  Irish
5  House card
```
### Solution
```sql
SELECT *
FROM Cinema
WHERE MOD(id, 2) = 1 AND description <> 'boring'
ORDER BY rating DESC, id;
```
**Output on the sample tables**
```text
id movie         description     rating
                 Interesting     9.1
5  House card    great 3D        8.9
1  War
```
**How it runs:** 1. MOD gives the remainder; 1 means odd. 2. Remove boring ones and sort.
**Other ways this can be asked**
- Even ids only.
- Average rating of the movies that are not boring.

## P: Keywords
level: easy
tags: book, scaler, sql
List movies whose keywords contain sport, sequel or suspense. Show title, director, genres, cast, budget, revenue, runtime and vote_average, ordered by title.

**Sample tables**
```text
movies
original_titl    director   genre   cast        bud  reven    runti  vote_aver  keywords
e                James Wan  s       Vin Diesel  get  ue       me     age
Furious 7                                                            7.3        car
                            Action              190  1506     137               race|sequel
Brooklyn                                                             7.3        love|new york
                 John       Roma Saoirse        11   62       111
Goal Day         Crowley                                             7.0        sport|team
                            nce     Ronan
                 A Kumar
                            Dram    R Madhavan 20    90       120
                            a
```
### Solution
```sql
SELECT original_title, director, genres, `cast`, budget,
    revenue, runtime, vote_average
FROM movies
WHERE keywords LIKE '%sport%'
    OR keywords LIKE '%sequel%'
    OR keywords LIKE '%suspense%'
ORDER BY original_title;
```
**Output on the sample tables**
```text
original_title   director        genres cast         budge    revenue runtime vote_average
                                                     t
Furious 7        James Wan       Action  Vin Diesel           1506   137        7.3
Goal Day         A Kumar         Drama   R Madhavan  190
                                                              90     120        7.0
                                                     20
```
**How it runs:** 1. % means any text, so the word can be anywhere. 2. CAST is also an SQL word, so the column name is written in backticks.
**Other ways this can be asked**
- Use REGEXP 'sport|sequel|suspense'.
- Movies with none of these words.

## P: Top 5 popular movies
level: easy
tags: book, scaler, sql
Show original_title, tagline and director of the 5 most popular movies.

**Sample tables**
```text
movies
original_title     tagline                director          popularity
Jurassic World     The park is open.      Colin Trevorrow   32.9
Mad Max            What a lovely day.     George Miller     28.4
Insurgent          One choice.            Robert Schwentke  13.1
Star Wars          A story awakens.       JJ Abrams         11.1
Furious 7          Vengeance hits home.   James Wan         9.3
Jupiter Ascending  Expand your universe.  Wachowskis        6.1
```
### Solution
```sql
SELECT original_title, tagline, director
FROM movies
ORDER BY popularity DESC
LIMIT 5;
```
**Output on the sample tables**
```text
original_title     tagline                director
Jurassic World     The park is open.      Colin Trevorrow
Mad Max            What a lovely day.     George Miller
Insurgent          One choice.            Robert Schwentke
Star Wars          A story awakens.       JJ Abrams
Furious 7          Vengeance hits home.   James Wan
```
**How it runs:** 1. Sort the whole table by popularity. 2. Keep the first five rows.
**Other ways this can be asked**
- The 6th to 10th (LIMIT 5 OFFSET 5).
- Keep ties (use DENSE_RANK).

## P: Find Customers With Positive Revenue this Year
level: easy
tags: book, scaler, sql
List the distinct customers with positive revenue in the year 2021.

**Sample tables**
```text
customers
customer_id      year  revenue
108              2021  -1
106              2019  15
100              2021  4
100              2020  9
```
### Solution
```sql
SELECT DISTINCT customer_id
FROM customers
WHERE year = 2021 AND revenue > 0;
```
**Output on the sample tables**
```text
customer_id
100
```
**How it runs:** 1. Keep 2021 rows with revenue above zero. 2. Show each customer once.
**Other ways this can be asked**
- Total 2021 revenue per customer must be positive (GROUP BY, HAVING).
