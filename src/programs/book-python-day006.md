# Python (Scaler)
order: 20
part: Day 6: Functions

## P: Celsius to Fahrenheit
level: easy
tags: book, scaler, python
You are given a day's temperature in degrees Celsius. Return it in Fahrenheit, rounded to 2 decimal places. The formula is F = (9/5 × C) + 32.

- Input: the temperature C.
- Output: the temperature in Fahrenheit, 2 decimals.

**Sample input**
```text
36.8
```
**Sample output**
```text
98.24
```
### Solution
**Idea:** apply the formula, then round(value, 2).
```python
def celsius_farhen(C):
    return round((9 / 5 * C) + 32, 2)
```

## P: Print Sum of squares
level: medium
tags: book, scaler, python
Given n (1 to 100), return 1² + 2² + ... + n² as a whole number. There can be several test cases, and your function handles one at a time.

- Input: n.
- Output: 1² + 2² + ... + n².

**Sample input**
```text
6
```
**Sample output**
```text
91
```
### Solution
Brute force, O(n): add the squares one by one.
```python
def sum_squares(n):
    total = 0
    for i in range(1, n + 1):
        total += i * i
    return total
```
Hard way, O(1): use the formula n(n+1)(2n+1)/6. // keeps the result a whole number.
```python
def sum_squares(n):
    return n * (n + 1) * (2 * n + 1) // 6
```

## P: Find the Area of Circle
level: easy
tags: book, scaler, python
Given the radius of a circle, return its area rounded to 2 decimal places. Use 3.14159 as pi.

- Input: the radius.
- Output: the area, 2 decimals.

**Sample input**
```text
5
```
**Sample output**
```text
78.54
```
### Solution
**Idea:** area = pi × r × r.
```python
def circle_area(r):
    return round(3.14159 * r * r, 2)
```

## P: Sequence [1-N] & [N-1]
level: easy
tags: book, scaler, python
Print 1 to N on one line and N down to 1 on the next, separated by spaces.

- Input: N (a function argument).
- Output: two lines, counting up then down.

**Sample input**
```text
5
```
**Sample output**
```text
12345
54321
```
### Solution
```python
def solve(n):
    print(*range(1, n + 1))
    print(*range(n, 0, -1))
```

## P: Road tax
level: easy
tags: book, scaler, python
Return the tax on a vehicle's price, rounded to 1 decimal.

- Input: the cost price.
- Output: the tax as a decimal number.

**Sample input**
```text
60000
```
**Sample output**
```text
6000.0
```
### Solution
**Idea:** the samples show 5% up to 50,000 and 10% up to 75,000. The slab above 75,000
was not visible to me; 15% is my assumption, so check it on the page.
```python
def road_tax(price):
    if price <= 50000:
        rate = 0.05
    elif price <= 75000:
        rate = 0.10
    else:
        rate = 0.15
    return round(price * rate, 1)
```

## P: Simple Interest
level: easy
tags: book, scaler, python
Given days t, principal P and yearly rate r in percent, return the total P × (1 + t/365 × r/100), rounded to 2 decimals.

- Input: days, principal, yearly rate in percent.
- Output: total amount with 2 decimals.

**Sample input**
```text
789
10000.0
1.3
```
**Sample output**
```text
10281.01
```
### Solution
def total_amount(t, p, r):
