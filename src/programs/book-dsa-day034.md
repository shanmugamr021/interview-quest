# DSA (Scaler)
order: 21
part: Day 34: Matrix walks

## P: Spiral Matrix I
level: easy
tags: book, scaler, dsa, python
Return all elements of an m × n matrix in clockwise spiral order.

- Input: a matrix.
- Output: its elements in spiral order.

**Sample input**
```text
[[1, 2, 3], [4, 5, 6], [7, 8, 9]]
```
**Sample output**
```text
[1, 2, 3, 6, 9, 8, 7, 4, 5]
```
### Solution
```python
class Solution:
    def spiralOrder(self, A):
        result = []
        M = [list(r) for r in A]
        while M:
            result += M.pop(0)
            M = [list(r) for r in zip(*M)][::-1]
        return result
```
This is short but copies the matrix often. For large input, use four boundaries (top, bottom,
left, right).
**Other ways this can be asked**
- Return only the k-th element of the spiral.
- Fill a matrix in spiral order.

## P: Boundary in Clockwise Direction
level: easy
tags: book, scaler, dsa, python
Return only the outer edge of the matrix, clockwise from the top left.

- Input: a square matrix.
- Output: the border elements, clockwise.

**Sample input**
```text
[[1, 2, 3], [4, 5, 6], [7, 8, 9]]
```
**Sample output**
```text
[1, 2, 3, 6, 9, 8, 7, 4]
```
### Solution
```python
class Solution:
    def solve(self, A):
        if len(A) == 1:
            return list(A[0])
        if len(A[0]) == 1:
            return [r[0] for r in A]
        top = list(A[0])
        right = [r[-1] for r in A[1:-1]]
        bottom = list(A[-1])[::-1]
        left = [r[0] for r in A[1:-1]][::-1]
        return top + right + bottom + left
```
**Other ways this can be asked**
- Sum of the border elements.
