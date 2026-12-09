# Python (Scaler)
order: 20
part: Day 7: Lists

## P: Sum the Array
level: medium
tags: book, scaler, python
You are given a list of N numbers (N is 1 to 1,000, each number 1 to 1,000). Print their sum. Scaler passes the list to your function.

- Input: a list of numbers.
- Output: their sum, printed.

**Sample input**
```text
[1, 2, 3, 4, 5]
```
**Sample output**
```text
15
```
### Solution
**Idea:** use sum.
```python
def calculate_sum(input_list):
    print(sum(input_list))
```
If the interviewer says not to use sum:
```python
def calculate_sum(input_list):
    total = 0
    for x in input_list:
        total += x
    print(total)
```

## P: Remove that
level: easy
tags: book, scaler, python
You are given a list and a position X. Delete the element at that position and print the rest. Positions start at 1, but Python indexes start at 0.

- Input: N, the N numbers, then position X (from 1).
- Output: the list without that element.

**Sample input**
```text
5
23142
3
```
**Sample output**
```text
2342
```
### Solution
**Idea:** position X is index X - 1, and pop removes it.
```python
n = int(input())
arr = input().split()
x = int(input())
arr.pop(x - 1)
print(*arr)
```

## P: Insert that
level: medium
tags: book, scaler, python
You are given a list, a position X (counting from 1) and a value Y. Put Y at position X. The elements from that position onwards move one step right; nothing is replaced.

- Input: N, the numbers, position X, value Y.
- Output: the list with Y at position X.

**Sample input**
```text
5
23142
3
5
```
**Sample output**
```text
235142
```
### Solution
**Idea:** insert(index, value) shifts the rest for you.
```python
n = int(input())
arr = input().split()
x = int(input())
y = input()
arr.insert(x - 1, y)
print(*arr)
```

## P: Print in Reverse
level: medium
tags: book, scaler, python
One line of input holds N followed by N numbers. Print the N numbers in reverse order, with a space after each.

- Input: one line: N followed by N numbers.
- Output: the numbers backwards.

**Sample input**
```text
4 10 50 40 80
```
**Sample output**
```text
80 40 50 10
```
### Solution
**Idea:** drop the first value (N), then walk the list backwards.
```python
values = input().split()
arr = values[1:]
for x in arr[::-1]:
    print(x, end=" ")
```
If the interviewer says not to use slicing:
```python
values = input().split()                     # index 0 is N, so stop before it
for i in range(len(values) - 1, 0, -1):
    print(values[i], end=" ")
```

## P: Difference of even and odd
level: easy
tags: book, scaler, python
Return (sum of even elements) minus (sum of odd elements).

- Input: a list of integers.
- Output: even sum minus odd sum.

**Sample input**
```text
[2, 8, 4, 6]
```
**Sample output**
```text
20
```
### Solution
```python
def solve(A):
    return sum(x if x % 2 == 0 else -x for x in A)
```

## P: Consecutive Duplicate
level: easy
tags: book, scaler, python
Return True if two neighbouring elements are equal.

- Input: a list.
- Output: True or False.

**Sample input**
```text
[1, 2, 3, 3]
```
**Sample output**
```text
True
```
### Solution
```python
def solve(A):
    return any(a == b for a, b in zip(A, A[1:]))
```

## P: First Multiple
level: easy
tags: book, scaler, python
Return the first element of the list that is a multiple of x, or -1.

- Input: a number x and a list.
- Output: the first element divisible by x, else -1.

**Sample input**
```text
3
[4, 9, 6]
```
**Sample output**
```text
9
```
### Solution
```python
def solve(x, ls):
    for v in ls:
        if v % x == 0:
            return v
    return -1
```

## P: Negative Integers
level: easy
tags: book, scaler, python
Read N and N numbers on one line. Print the negative ones in order, each followed by a space.

- Input: one line: N then N numbers.
- Output: the negative ones, in order.

**Sample input**
```text
5 1 -5 2 -8 -4
```
**Sample output**
```text
-5 -8 -4
```
### Solution
```text
data = list(map(int, input().split()))
for v in data[1:data[0] + 1]:
       if v < 0:
```
