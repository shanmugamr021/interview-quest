# Python (Scaler)
order: 20
part: Day 3: Operators and control statements

## P: Check even/odd
level: easy
tags: book, scaler, python
Read a whole number N (1 to 1,000,000). Print 1 if it is odd and 0 if it is even.

- Input: one number N.
- Output: 1 if N is odd, 0 if it is even.

**Sample input**
```text
5
```
**Sample output**
```text
1
```
### Solution
**Idea:** the remainder after dividing by 2 is 1 for odd and 0 for even.
```python
n = int(input())
print(n % 2)
```

## P: Max of two
level: medium
tags: book, scaler, python
Read two numbers A and B (1 to 1,000,000), one per line. Print the bigger one.

- Input: two lines: A, then B.
- Output: the bigger number.

**Sample input**
```text
5
6
```
**Sample output**
```text
6
```
### Solution
**Idea:** use max.
```python
a = int(input())
b = int(input())
print(max(a, b))
```
If the interviewer says not to use max:
```python
a = int(input())
b = int(input())
if a > b:
    print(a)
else:
    print(b)
```

## P: Print the result of expression
level: easy
tags: book, scaler, python
Print the value of (3 + 4) // 2 + 6. There is no input.

- Input: none.
- Output: the value of the expression.

**Sample input**
```text
(nothing)
```
**Sample output**
```text
9
```
### Solution
**Idea:** brackets give 7. // divides and rounds down, so 7 // 2 is 3. Then 3 + 6 is 9.
```python
print((3 + 4) // 2 + 6)
```

## P: Set the values
level: medium
tags: book, scaler, python
The code below prints False because a, b and c are all -1. Change their values so that it prints True. The last two lines must stay as they are.

- Input: none.
- Output: True

**Sample input**
```text
(nothing)
```
**Sample output**
```text
True
```
### Solution
**Idea:** pick any values where a is smaller than b + c. Here 1 < 2 + 3.
```python
a = -1
b = -1
c = -1
x=a<b+c
print(x)
```
```python
a=1
b=2
c=3
x=a<b+c
print(x) # True
```

## P: Categorise the number
level: easy
tags: book, scaler, python
Read a whole number. Print 1 if it is positive, -1 if it is negative, and 0 if it is zero.

- Input: one whole number.
- Output: 1 for positive, -1 for negative, 0 for zero.

**Sample input**
```text
-101
```
**Sample output**
```text
-1
```
### Solution
**Idea:** check the three cases one after another.
```python
n = int(input())
if n > 0:
    print(1)
elif n < 0:
    print(-1)
else:
    print(0)
```

## P: Max of three
level: easy
tags: book, scaler, python
Read three numbers and print the largest.

- Input: three lines: A, B, C.
- Output: the largest of the three.

**Sample input**
```text
5
6
7
```
**Sample output**
```text
7
```
### Solution
```python
a, b, c = int(input()), int(input()), int(input())
print(max(a, b, c))
```

## P: Min of two
level: easy
tags: book, scaler, python
Read two numbers and print the smaller.

- Input: two lines: A, then B.
- Output: the smaller number.

**Sample input**
```text
5
6
```
**Sample output**
```text
5
```
### Solution
```python
print(min(int(input()), int(input())))
```

## P: Coding Rating
level: medium
tags: book, scaler, python
Print the category of a rating: 2100+ grand master, 1900+ candidate master, 1600+ expert, 1400+ pupil, otherwise newbie. Lowercase if the rating is odd, uppercase if even.

- Input: one number n.
- Output: the title, lowercase for odd n and uppercase for even n.

**Sample input**
```text
1601
```
**Sample output**
```text
expert
```
### Solution
```python
n = int(input())
if n >= 2100:
    name = "grand master"
elif n >= 1900:
    name = "candidate master"
elif n >= 1600:
    name = "expert"
elif n >= 1400:
    name = "pupil"
else:
    name = "newbie"
print(name if n % 2 else name.upper())
```

## P: Profit Or Loss
level: easy
tags: book, scaler, python
Read cost price C and selling price S. Print 1 for profit or -1 for loss, then the amount on the next line.

- Input: two lines: cost price C, selling price S.
- Output: 1 or -1 on the first line, the amount on the second.

**Sample input**
```text
4
1
```
**Sample output**
```text
-1
3
```
### Solution
```python
c = int(input())
s = int(input())
print(1 if s > c else -1)
print(abs(s - c))
```

## P: Angles Of Valid Triangle?
level: easy
tags: book, scaler, python
Read three angles. Print 1 if they add to 180, else 0.

- Input: three lines: angles A, B and C.
- Output: 1 if valid, 0 if not.

**Sample input**
```text
30
40
50
```
**Sample output**
```text
0
```
### Solution
```python
a, b, c = int(input()), int(input()), int(input())
```
