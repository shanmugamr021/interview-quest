# Python (Scaler)
order: 20
part: Day 9: Lists lab

## P: Max and Min of an Array
level: easy
tags: book, scaler, python
One line holds N followed by N numbers. Print the largest and the smallest with one space between them.

- Input: one line: N followed by N numbers.
- Output: the largest, a space, the smallest.

**Sample input**
```text
512345
```
**Sample output**
```text
51
```
### Solution
```python
values = list(map(int, input().split()))
arr = values[1:]
print(max(arr), min(arr))
```

## P: Linear Search - Multiple Occurences
level: easy
tags: book, scaler, python
Count how many times the number B appears in list A.

- Input: a list A and a value B.
- Output: how many times B appears in A.

**Sample input**
```text
[1, 2, 1]
1
```
**Sample output**
```text
2
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        return A.count(B)
```

## P: Product of elements
level: easy
tags: book, scaler, python
Return the product of all numbers in the list.

- Input: a list of numbers.
- Output: all of them multiplied together.

**Sample input**
```text
[1, 2, 3]
```
**Sample output**
```text
6
```
### Solution
```python
def product(A):
    result = 1
    for x in A:
        result *= x
    return result
```

## P: Matrix Addition
level: easy
tags: book, scaler, python
A and B are matrices of the same size. Add the numbers in matching positions and return the new matrix.

- Input: two matrices of the same size.
- Output: their cell by cell sum.

**Sample input**
```text
[[1, 2], [3, 4]]
[[5, 6], [7, 8]]
```
**Sample output**
```text
[[6, 8], [10, 12]]
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        return [[A[i][j] + B[i][j] for j in range(len(A[0]))]
            for i in range(len(A))]
```

## P: Count Failed Students
level: easy
tags: book, scaler, python
A holds students' marks. A mark of 30 or less is a fail. Return the number of failed students.

- Input: a list of marks.
- Output: how many marks are 30 or less.

**Sample input**
```text
[35, 45, 50, 30, 70, 20]
```
**Sample output**
```text
2
```
### Solution
```python
class Solution:
    def solve(self, A):
        return sum(1 for mark in A if mark <= 30)
```

## P: Shopping list items
level: easy
tags: book, scaler, python
Keep reading item names until the word "end" appears. Then print all the items as a list. "end" itself is not part of the list.

- Input: item names, one per line, ending with "end".
- Output: a list of the items.

**Sample input**
```text
Fruits
Notebooks
end
```
**Sample output**
```text
['Fruits', 'Notebooks']
```
### Solution
```python
items = []
while True:
    item = input()
    if item == "end":
        break
    items.append(item)
print(items)
```

## P: Divisible by 5 and 7
level: easy
tags: book, scaler, python
From the array A, return the elements that can be divided by both 5 and 7.

- Input: an integer array A.
- Output: the elements divisible by both.

**Sample input**
```text
[5, 7, 70, 50, 35]
```
**Sample output**
```text
[70, 35]
```
### Solution
```python
class Solution:
    def solve(self, A):
        return [x for x in A if x % 35 == 0]
```

## P: Matrix Subtraction
level: easy
tags: book, scaler, python
Given two matrices of the same size, return A minus B, cell by cell.

- Input: matrices A and B of equal size.
- Output: A - B.

**Sample input**
```text
[[5, 6], [7, 8]]
[[1, 2], [3, 4]]
```
**Sample output**
```text
[[4, 4], [4, 4]]
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        return [[a - b for a, b in zip(r, s)] for r, s in zip(A, B)]
```
Second Largest [Zoho, Oracle, Info Edge (Naukri);

## P: Accenture]
level: medium
tags: book, scaler, python
Return the second largest value in the array. If there is no such value, return -1. In [2, 1, 2] the answer is 1, so repeated values of the largest do not count.

- Input: an integer array A.
- Output: the second largest value, or -1.

**Sample input**
```text
[2, 1, 2]
```
**Sample output**
```text
1
```
### Solution
**Idea:** keep the best two values while walking once, O(n).
```python
class Solution:
    def solve(self, A):
        first = second = None
        for x in A:
            if first is None or x > first:
                first, second = x, first
            elif x != first and (second is None or x > second):
                second = x
        return -1 if second is None else second
```

## P: Search Element
level: easy
tags: book, scaler, python
For each of T test cases, you get an array and a value B. Print 1 if B is in the array, else 0.

- Input: T; for each test: N, the array, then B.
- Output: 1 or 0 per test.

**Sample input**
```text
1
5
41591
5
```
**Sample output**
```text
1
```
### Solution
```python
for _ in range(int(input())):
    n = int(input())
    A = input().split()
    B = input().strip()
```
