# Python (Scaler)
order: 20
part: Day 5: Lab session on iteration

## P: Stair Pattern
level: easy
tags: book, scaler, python
Read N (1 to 100). Print N rows of stars, where row 1 has one star, row 2 has two, and so on.

- Input: one number N.
- Output: N rows of stars.

**Sample input**
```text
3
```
**Sample output**
```text
*
**
***
```
### Solution
**Idea:** "*" * i repeats the star i times.
```python
n = int(input())
for i in range(1, n + 1):
    print("*" * i)
```

## P: Numeric Stair Pattern
level: easy
tags: book, scaler, python
Read N (1 to 100). Print N rows, where row i shows the numbers 1 to i with single spaces between them. No space is allowed at the start or end of a row.

- Input: one number N.
- Output: row i holds 1 to i.

**Sample input**
```text
3
```
**Sample output**
```text
1
12
123
```
### Solution
**Idea:** print(*range(...)) puts spaces only between the numbers.
```python
n = int(input())
for i in range(1, n + 1):
    print(*range(1, i + 1))
```

## P: Inverted Numeric Pyramid
level: easy
tags: book, scaler, python
Read N (1 to 100). The first row shows 1 to N, and each following row has one number less, until only 1 is left. No extra spaces.

- Input: one number N.
- Output: rows that get shorter by one each time.

**Sample input**
```text
3
```
**Sample output**
```text
123
12
1
```
### Solution
**Idea:** run the row length backwards from N to 1.
```python
n = int(input())
for i in range(n, 0, -1):
    print(*range(1, i + 1))
```

## P: Is It Prime?
level: medium
tags: book, scaler, python
A prime number is greater than 1 and can be divided only by 1 and itself. Read A (1 to 1,000,000). Print YES if it is prime, otherwise NO.

- Input: one number A.
- Output: YES or NO.

**Sample input**
```text
25
```
**Sample output**
```text
NO
```
### Solution
Brute force, O(A): try every number from 2 to A - 1.
```python
a = int(input())
prime = a > 1
for i in range(2, a):
    if a % i == 0:
        prime = False
        break
print("YES" if prime else "NO")
```
Easy way, still O(A) but half the work: apart from A itself, no divisor is bigger than A // 2.
```python
a = int(input())
prime = a > 1
for i in range(2, a // 2 + 1):
    if a % i == 0:
        prime = False
        break
print("YES" if prime else "NO")
```
Hard way, O(√A): divisors come in pairs, so one of each pair is at most √A.
```python
a = int(input())
prime = a > 1
i=2
while i * i <= a:
    if a % i == 0:
        prime = False
        break
    i += 1
print("YES" if prime else "NO")
```
Watch out: range(2, a // 2) stops one short. It prints YES for 4, and without the a > 1
check also for 1.

## P: Count the digits
level: medium
tags: book, scaler, python
You are given T test cases (1 to 1,000). Each test case is one number N (0 to 100,000,000). For each, print how many digits it has. The number 0 has 1 digit.

- Input: T, then T numbers.
- Output: the digit count of each.

**Sample input**
```text
2
100
10101
```
**Sample output**
```text
3
5
```
### Solution
**Idea:** the input is already text, so take its length.
```python
for _ in range(int(input())):
    print(len(input().strip()))
```
If the interviewer says to use maths only:
```python
for _ in range(int(input())):
    n = int(input())
    count = 1
    while n >= 10:
        n //= 10
        count += 1
    print(count)
```

## P: Print N stars
level: easy
tags: book, scaler, python
Read N (2 to 100) and print N stars on one line.

- Input: one number N.
- Output: N stars on one line.

**Sample input**
```text
3
```
**Sample output**
```text
***
```
### Solution
**Idea:** repeat the star N times.
```python
n = int(input())
print("*" * n)
```

## P: Print a matrix of stars
level: easy
tags: book, scaler, python
Read the number of rows N, then the number of columns M. Print a rectangle with N rows and M stars in each row.

- Input: two lines: rows N, columns M.
- Output: an N by M block of stars.

**Sample input**
```text
2
3
```
**Sample output**
```text
***
***
```
### Solution
**Idea:** print a row of M stars, N times.
```python
n = int(input())
m = int(input())
for _ in range(n):
    print("*" * m)
```

## P: Reverse a Number
level: medium
tags: book, scaler, python
You are given a number A (0 to 1,000,000,000). Return the number with its digits in reverse order. Leading zeros disappear. Here you complete a function and return the answer; you do not read input or print.

- Input: one number A (a function argument).
- Output: the reversed number.

**Sample input**
```text
321
```
**Sample output**
```text
123
```
### Solution
**Idea:** take the last digit with % 10, add it to the result, then drop it with // 10.
```python
class Solution:
    def reverse(self, A):
        result = 0
        while A > 0:
            result = result * 10 + A % 10
            A //= 10
        return result
```

## P: HCF - Easy
level: easy
tags: book, scaler, python
Read two numbers on one line and print their highest common factor.

- Input: one line with two numbers.
- Output: their highest common factor.

**Sample input**
```text
24 36
```
**Sample output**
```text
12
```
### Solution
**Idea:** Euclid: replace (a, b) with (b, a % b) until b is 0.
```python
a, b = map(int, input().split())
while b:
    a, b = b, a % b
print(a)
```

## P: Two Line Star Pattern
level: easy
tags: book, scaler, python
Print N rows, each with a star, N-2 spaces and a star.

- Input: one number N.
- Output: N rows, a star at both ends.

**Sample input**
```text
4
```
**Sample output**
```text
**
**
**
**
```
### Solution
```text
n = int(input())
for _ in range(n):
```
