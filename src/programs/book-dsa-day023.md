# DSA (Scaler)
order: 21
part: Day 23: 2D matrices

## P: Main Diagonal Sum
level: easy
tags: book, scaler, dsa, python
Add the elements of a square matrix where row number equals column number.

- Input: a square matrix.
- Output: the sum of the main diagonal.

**Sample input**
```text
[[1, -2, -3], [-4, 5, -6], [-7, -8, 9]]
```
**Sample output**
```text
15
```
### Solution
```python
class Solution:
    def solve(self, A):
        return sum(A[i][i] for i in range(len(A)))
```
**Other ways this can be asked**
- "Trace of a matrix."
- Add the minor diagonal too.

## P: Column Sum
level: easy
tags: book, scaler, dsa, python
Return the sum of each column.

- Input: a matrix.
- Output: the sum of each column.

**Sample input**
```text
[[1, 2], [3, 4]]
```
**Sample output**
```text
[4, 6]
```
### Solution
```python
class Solution:
    def solve(self, A):
        return [sum(col) for col in zip(*A)]
```
**Other ways this can be asked**
- Row sums instead.
- Which column has the maximum sum?

## P: Row to Column Zero
level: easy
tags: book, scaler, dsa, python
Wherever a cell is 0, make its whole row and whole column 0.

- Input: a matrix.
- Output: rows and columns holding a 0 turned fully to 0.

**Sample input**
```text
[[1, 2, 3], [4, 0, 6], [7, 8, 9]]
```
**Sample output**
```text
[[1, 0, 3], [0, 0, 0], [7, 0, 9]]
```
### Solution
```python
class Solution:
    def solve(self, A):
        rows = {i for i, r in enumerate(A) if 0 in r}
        cols = {j for r in A for j, x in enumerate(r) if x == 0}
        return [[0 if i in rows or j in cols else x for j, x in enumerate(r)]
            for i, r in enumerate(A)]
```
**Other ways this can be asked**
- "Set Matrix Zeroes" with O(1) extra space.
- Set rows and columns of every 1 to 1.

## P: Anti Diagonals
level: easy
tags: book, scaler, dsa, python
For an N × N matrix, return 2N - 1 rows. Row k lists the diagonal running from top right to bottom left where i + j = k. Fill the unused places with 0.

- Input: a square matrix.
- Output: one row per anti diagonal, padded with 0.

**Sample input**
```text
[[1, 2, 3], [4, 5, 6], [7, 8, 9]]
```
**Sample output**
```text
[[1, 0, 0], [2, 4, 0], [3, 5, 7], [6, 8, 0], [9, 0, 0]]
```
### Solution
```python
class Solution:
    def diagonal(self, A):
        n = len(A)
        rows = [[] for _ in range(2 * n - 1)]
        for i in range(n):
            for j in range(n):
                rows[i + j].append(A[i][j])
        return [r + [0] * (n - len(r)) for r in rows]
```
**Other ways this can be asked**
- "Diagonal traverse" in zig-zag order.
- Group the main-direction diagonals. Count Increasing Triplets [Google, Amazon,

## P: Facebook, Microsoft]
level: easy
tags: book, scaler, dsa, python
Count the index triples i < j < k with A[i] < A[j] < A[k].

- Input: an array A.
- Output: the number of triplets.

**Sample input**
```text
[1, 2, 4, 3]
```
**Sample output**
```text
2
```
### Solution
```python
class Solution:
    def solve(self, A):
        total = 0
        for j in range(len(A)):
            left = sum(1 for x in A[:j] if x < A[j])
            right = sum(1 for x in A[j + 1:] if x > A[j])
            total += left * right
        return total
```
**Other ways this can be asked**
- Count decreasing triplets.
- Does any increasing triplet exist? (possible in O(n))

## P: Matrix Scalar Product
level: easy
tags: book, scaler, dsa, python
Multiply every element of matrix A by the number B.

- Input: matrix A and number B.
- Output: the scaled matrix.

**Sample input**
```text
[[1, 2, 3], [4, 5, 6]]
2
```
**Sample output**
```text
[[2, 4, 6], [8, 10, 12]]
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        return [[x * B for x in row] for row in A]
```
**Other ways this can be asked**
- Add B to every element.
- Multiply two matrices.

## P: Minor Diagonal Sum [Cloud Analogy]
level: easy
tags: book, scaler, dsa, python
Add the elements of the diagonal that runs from the top right to the bottom left.

- Input: a square matrix.
- Output: the sum of the minor diagonal.

**Sample input**
```text
[[1, -2, -3], [-4, 5, -6], [-7, -8, 9]]
```
**Sample output**
```text
-5
```
### Solution
```python
class Solution:
    def solve(self, A):
        n = len(A)
        return sum(A[i][n - 1 - i] for i in range(n))
```
**Other ways this can be asked**
- Sum both diagonals, counting the centre once.
