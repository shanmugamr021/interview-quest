# Python (Scaler)
order: 20
part: Day 8: Matrices

## P: Print matrix row by row
level: easy
tags: book, scaler, python
Read N and M, then a matrix with N rows and M columns. Print it one row per line.

- Input: N and M on one line, then N rows.
- Output: the rows, one per line.

**Sample input**
```text
22
10 20
30 40
```
**Sample output**
```text
10 20
30 40
```
### Solution
```python
n, m = map(int, input().split())
for _ in range(n):
    print(*input().split())
```

## P: Print matrix column by column
level: easy
tags: book, scaler, python
Read the same kind of matrix. Print column 0 on the first line, column 1 on the next, and so on.

- Input: N and M, then N rows.
- Output: one column per line.

**Sample input**
```text
22
10 20
30 40
```
**Sample output**
```text
10 30
20 40
```
### Solution
```python
n, m = map(int, input().split())
A = [input().split() for _ in range(n)]
for j in range(m):
    for i in range(n):
        print(A[i][j], end=" ")
    print()
```

## P: Wave Print (Row Wise)
level: easy
tags: book, scaler, python
Read N and an N × N matrix. Print all elements on one line: row 0 left to right, row 1 right to left, row 2 left to right, and so on.

- Input: N, then an N by N matrix.
- Output: all values on one line in a zig-zag.

**Sample input**
```text
2
12
34
```
**Sample output**
```text
1243
```
### Solution
**Idea:** reverse every odd-numbered row.
```python
n = int(input())
for i in range(n):
    row = input().split()
    if i % 2 == 1:
        row.reverse()
    for x in row:
        print(x, end=" ")
```

## P: Matrix Transpose
level: easy
tags: book, scaler, python
Given matrix A, return its transpose: rows become columns. This appears again on Day 25.

- Input: a 2D list.
- Output: the transposed 2D list.

**Sample input**
```text
[[1, 2, 3], [4, 5, 6]]
```
**Sample output**
```text
[[1, 4], [2, 5], [3, 6]]
```
### Solution
```python
class Solution:
    def solve(self, A):
        return [[A[i][j] for i in range(len(A))] for j in range(len(A[0]))]
```

## P: Row Sum
level: easy
tags: book, scaler, python
Return a list holding the sum of each row of matrix A. This appears again on Day 23.

- Input: a matrix.
- Output: a list of row sums.

**Sample input**
```text
[[1, 2, 3, 4], [5, 6, 7, 8]]
```
**Sample output**
```text
[10, 26]
```
### Solution
```python
class Solution:
    def solve(self, A):
        return [sum(row) for row in A]
```

## P: Wave Print (Column Wise)
level: easy
tags: book, scaler, python
Print an N × N matrix on one line, column by column: first column downwards, second upwards, and so on.

- Input: N, then N rows of N numbers.
- Output: column 0 downwards, column 1 upwards, and so on.

**Sample input**
```text
2
12
34
```
**Sample output**
```text
1342
```
### Solution
```python
n = int(input())
m = [list(map(int, input().split())) for _ in range(n)]
out = []
for j in range(n):
    column = [m[i][j] for i in range(n)]
    out += column if j % 2 == 0 else column[::-1]
print(*out)
```

## P: Sum of Columns of 2D Array
level: easy
tags: book, scaler, python
C has A rows and B columns. Return the sum of each column.

- Input: rows A, columns B, and the matrix C.
- Output: a list of B column sums.

**Sample input**
```text
3
2
[[4, 1], [1, 3], [6, 2]]
```
**Sample output**
```text
[11, 6]
```
### Solution
```python
class Solution:
    def solve(self, A, B, C):
        return [sum(row[j] for row in C) for j in range(B)]
```

## P: Largest in each Row of 2D Array
level: easy
tags: book, scaler, python
Return an array holding the biggest value of every row.

- Input: a 2D array A.
- Output: the maximum of each row.

**Sample input**
```text
[[1, 2], [1, 3]]
```
**Sample output**
```text
[2, 3]
```
### Solution
```python
class Solution:
    def solve(self, A):
        return [max(row) for row in A]
```

## P: Add the matrices
level: easy
tags: book, scaler, python
Given two matrices of the same size, return their sum, cell by cell.

- Input: two matrices of equal size.
- Output: their sum.

**Sample input**
```text
[[1, 2], [3, 4]]
[[9, 8], [7, 6]]
```
**Sample output**
```text
[[10, 10], [10, 10]]
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        return [[a + b for a, b in zip(r, s)] for r, s in zip(A, B)]
```

## P: Are Matrices Same ?
level: easy
tags: book, scaler, python
Return 1 if the two matrices have the same value in every cell, else 0.

- Input: two matrices of equal size.
- Output: 1 or 0.

**Sample input**
```text
[[1, 2], [3, 4]]
[[1, 2], [3, 4]]
```
**Sample output**
```text
1
```
### Solution
```text
class Solution:
       def solve(self, A, B):
```
