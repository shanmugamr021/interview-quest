# DSA (Scaler)
order: 21
part: Day 29: Interview problems (repeated on Day 33)

## P: First Missing Integer
level: easy
tags: book, scaler, dsa, python
Find the smallest positive integer that is not in A, in O(n) time and constant extra space.

- Input: an unsorted list.
- Output: the smallest positive number not in it.

**Sample input**
```text
[3, 4, -1, 1]
```
**Sample output**
```text
2
```
### Solution
```python
class Solution:
    def firstMissingPositive(self, A):
        A = list(A)
        n = len(A)
        for i in range(n):
            while 1 <= A[i] <= n and A[A[i] - 1] != A[i]:
                j = A[i] - 1
                A[i], A[j] = A[j], A[i]
        for i in range(n):
            if A[i] != i + 1:
                return i + 1
        return n + 1
```
**Other ways this can be asked**
- Find the missing number in 1..N.
- Find all disappeared numbers.

## P: Sum of all Submatrices
level: easy
tags: book, scaler, dsa, python
Add up the sums of every possible submatrix of an N × N matrix.

- Input: a square matrix.
- Output: the total of all submatrix sums.

**Sample input**
```text
[[1, 1], [1, 1]]
```
**Sample output**
```text
16
```
### Solution
**Idea:** count how many submatrices contain each cell: (i+1)(j+1) choices of top left and
total = 4 × (1+2+3+4) = 40
(n-i)(n-j) of bottom right.
```python
class Solution:
    def solve(self, A):
        n = len(A)
        return sum(A[i][j] * (i + 1) * (j + 1) * (n - i) * (n - j)
            for i in range(n) for j in range(n))
```
**Other ways this can be asked**
- Sum of one submatrix with 2D prefix sums.
- In how many submatrices does cell (i, j) appear? Search in a row wise and column wise sorted

## P: matrix
level: easy
tags: book, scaler, dsa, python
Rows and columns are sorted. Find B and return i × 1009 + j using positions counted from 1, choosing the smallest such value. Return -1 if absent.

- Input: the matrix and the value B.
- Output: the code for its position, or -1.

**Sample input**
```text
[[1, 2, 3], [4, 5, 6], [7, 8, 9]]
2
```
**Sample output**
```text
1011
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        i, j = 0, len(A[0]) - 1
        answer = -1
        while i < len(A) and j >= 0:
            if A[i][j] > B:
                j -= 1
            elif A[i][j] < B:
                i += 1
            else:
                value = (i + 1) * 1009 + (j + 1)
                if answer == -1 or value < answer:
                    answer = value
                j -= 1
        return answer
```
**Other ways this can be asked**
- "Search a 2D matrix II."
- Count the negative numbers in a sorted matrix.

## P: Row with maximum number of ones
level: easy
tags: book, scaler, dsa, python
In an N × N matrix of 0s and 1s with every row sorted, find the row with the most 1s (the lowest index if tied), in O(rows + columns).

- Input: a binary matrix with sorted rows.
- Output: the row index.

**Sample input**
```text
[[0, 1, 1], [0, 0, 1], [0, 1, 1]]
```
**Sample output**
```text
0
```
### Solution
```python
class Solution:
    def solve(self, A):
        row, col, best = 0, len(A[0]) - 1, 0
        while row < len(A) and col >= 0:
            if A[row][col] == 1:
                best = row
                col -= 1
            else:
                row += 1
        return best
```
**Other ways this can be asked**
- Count the zeros in a row and column sorted matrix.
