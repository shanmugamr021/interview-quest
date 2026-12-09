# Python (Scaler)
order: 20
part: Day 4: Iteration

## P: From top to down
level: easy
tags: book, scaler, python
Read N (1 to 1,000,000). Print all numbers from 1 to N on one line, with a space after every number, including the last. This problem appears again on Day 5.

- Input: one number N.
- Output: 1 to N on one line.

**Sample input**
```text
5
```
**Sample output**
```text
12345
```
### Solution
**Idea:** range(1, n + 1) stops before n + 1, so n is included.
```python
n = int(input())
for i in range(1, n + 1):
    print(i, end=" ")
```

## P: From down to top
level: easy
tags: book, scaler, python
Read N (1 to 10,000,000). Print the numbers from N down to 1 on one line, separated by spaces. This also appears again on Day 5.

- Input: one number N.
- Output: N down to 1 on one line.

**Sample input**
```text
5
```
**Sample output**
```text
54321
```
### Solution
**Idea:** a step of -1 counts backwards.
```python
n = int(input())
for i in range(n, 0, -1):
    print(i, end=" ")
```

## P: Odd Game
level: easy
tags: book, scaler, python
Read N (1 to 2,000,000). Print every odd number from 1 to N, including N if it is odd. Put a space after every number.

- Input: one number N.
- Output: all odd numbers from 1 to N.

**Sample input**
```text
10
```
**Sample output**
```text
13579
```
### Solution
**Idea:** start at 1 and jump by 2.
```python
n = int(input())
for i in range(1, n + 1, 2):
    print(i, end=" ")
```

## P: Print perfect squares
level: medium
tags: book, scaler, python
A perfect square is a number like 1, 4, 9 or 16, made by multiplying a whole number by itself. Read A (1 to 10,000) and print all perfect squares up to and including A.

- Input: one number A.
- Output: every perfect square not bigger than A.

**Sample input**
```text
20
```
**Sample output**
```text
1 4 9 16
```
### Solution
**Idea:** square 1, 2, 3 and so on until the square is bigger than A.
```python
a = int(input())
i=1
while i * i <= a:
    print(i * i, end=" ")
    i += 1
```

## P: Multiples of 4
level: easy
tags: book, scaler, python
Read N (1 to 10,000). Print all multiples of 4 that are not bigger than N, separated by spaces.

- Input: one number N.
- Output: the multiples of 4 up to N.

**Sample input**
```text
22
```
**Sample output**
```text
4 8 12 16 20
```
### Solution
**Idea:** start at 4 and jump by 4.
```python
n = int(input())
for i in range(4, n + 1, 4):
    print(i, end=" ")
```

## P: Sum of Evens - easy
level: easy
tags: book, scaler, python
Print the sum of the even numbers from 1 to A.

- Input: one number A.
- Output: the sum.

**Sample input**
```text
4
```
**Sample output**
```text
6
```
### Solution
```python
print(sum(range(2, int(input()) + 1, 2)))
```

## P: Sum of Odds - Easy
level: easy
tags: book, scaler, python
Print the sum of the odd numbers from 1 to A.

- Input: one number A.
- Output: the sum of the odd numbers from 1 to A.

**Sample input**
```text
7
```
**Sample output**
```text
16
```
### Solution
```python
print(sum(range(1, int(input()) + 1, 2)))
```

## P: Bank Account - 2
level: medium
tags: book, scaler, python
Start with balance N and run M operations: type 1 adds X, type 2 subtracts X. Print the balance after each one, or "Insufficient Funds" (balance unchanged) if X is more than the balance.

- Input: the starting balance, the number of operations, then one "type amount" line each.
- Output: one line per operation.

**Sample input**
```text
1000
3
1 500
2 1400
2 500
```
**Sample output**
```text
1500
100
Insufficient Funds
```
### Solution
```python
balance = int(input())
for _ in range(int(input())):
    kind, x = map(int, input().split())
    if kind == 1:
        balance += x
    elif x <= balance:
        balance -= x
    else:
        print("Insufficient Funds")
        continue
    print(balance)
```

## P: Easy Power
level: easy
tags: book, scaler, python
Read A and B and print A to the power B.

- Input: two lines: A, then B.
- Output: A raised to B.

**Sample input**
```text
2
3
```
**Sample output**
```text
8
```
### Solution
```python
a = int(input())
b = int(input())
print(a ** b)
```

## P: Palindromic Integer
level: easy
tags: book, scaler, python
Print Yes if the number reads the same backwards, else No.

- Input: one number.
- Output: Yes or No.

**Sample input**
```text
1001
```
**Sample output**
```text
Yes
```
### Solution
```python
s = input().strip()
print("Yes" if s == s[::-1] else "No")
```

## P: Multiplication Table!
level: easy
tags: book, scaler, python
Print the first 10 multiples of A as lines like 2 * 1 = 2.

- Input: one number A.
- Output: ten lines of the table.

**Sample input**
```text
2
```
**Sample output**
```text
2*1=2
2*2=4
2*3=6
2*4=8
2 * 5 = 10
2 * 6 = 12
2 * 7 = 14
2 * 8 = 16
2 * 9 = 18
2 * 10 = 20
```
### Solution
```text
a = int(input())
for i in range(1, 11):
```
