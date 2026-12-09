# DSA (Scaler)
order: 21
part: Day 45: Binary search

## P: Sorted Insert Position
level: medium
tags: book, scaler, dsa, python
Return the index of B in a sorted array, or the index where it should be inserted.

- Input: a sorted array and a value B.
- Output: its index, or where it would be inserted.

**Sample input**
```text
[1, 3, 5, 6]
5
```
**Sample output**
```text
2
```
### Solution
```python
class Solution:
    def searchInsert(self, A, B):
        low, high = 0, len(A)
        while low < high:
            mid = (low + high) // 2
            if A[mid] < B:
                low = mid + 1
            else:
                high = mid
        return low
```
Dry run for [1,3,5,6], B = 5: mid index 2 holds 5, so high = 2; then low moves to 2. Answer
```python
2.
```
Time and space: O(log n) time
**Other ways this can be asked**
- "Lower bound."
- Count elements smaller than B.

## P: Search for a Range
level: easy
tags: book, scaler, dsa, python
Return the first and last index of B in a sorted array, or [-1, -1].

- Input: a sorted array and a value B.
- Output: [first index, last index], or [-1, -1].

**Sample input**
```text
[5, 7, 7, 8, 8, 10]
8
```
**Sample output**
```text
[3, 4]
```
### Solution
```python
from bisect import bisect_left, bisect_right
class Solution:
    def searchRange(self, A, B):
        first = bisect_left(A, B)
        if first == len(A) or A[first] != B:
            return [-1, -1]
        return [first, bisect_right(A, B) - 1]
```
Time and space: O(log n) time
**Other ways this can be asked**
- Count occurrences in a sorted array.
- Find the first bad version.

## P: Square Root of Integer
level: easy
tags: book, scaler, dsa, python
Return the square root of A rounded down, without sqrt.

- Input: a number A.
- Output: the whole part of its square root.

**Sample input**
```text
11
```
**Sample output**
```text
3
```
### Solution
A = 11: 3² = 9 fits, 4² = 16 is too big
```python
class Solution:
    def sqrt(self, A):
        low, high, answer = 0, A, 0
        while low <= high:
            mid = (low + high) // 2
            if mid * mid <= A:
                answer = mid
                low = mid + 1
            else:
                high = mid - 1
        return answer
```
Time and space: O(log A) time
**Other ways this can be asked**
- Is A a perfect square?
- Cube root by binary search.

## P: Find a peak element
level: easy
tags: book, scaler, dsa, python
The array has a single peak (a value not smaller than its neighbours). Return it in O(log n).

- Input: an array.
- Output: an element not smaller than its neighbours.

**Sample input**
```text
[1, 2, 3, 4, 5]
```
**Sample output**
```text
5
```
### Solution
```python
class Solution:
    def solve(self, A):
        low, high = 0, len(A) - 1
        while low < high:
            mid = (low + high) // 2
            if A[mid] < A[mid + 1]:
                low = mid + 1
            else:
                high = mid
        return A[low]
```
If the array has flat runs of equal values away from the peak, binary search alone is not
safe; max(A) is the O(n) fallback.
Time and space: O(log n) time
**Other ways this can be asked**
- Peak of a mountain array.
- Peak in a 2D grid.

## P: Maximum height of staircase
level: easy
tags: book, scaler, dsa, python
Step k of a staircase uses k blocks. With A blocks, how tall can it be?

- Input: the number of blocks.
- Output: the maximum height.

**Sample input**
```text
10
```
**Sample output**
```text
4
```
### Solution
```python
class Solution:
    def solve(self, A):
        low, high = 0, A
        while low <= high:
            mid = (low + high) // 2
            if mid * (mid + 1) // 2 <= A:
                low = mid + 1
            else:
                high = mid - 1
        return high
```
**Other ways this can be asked**
- "Arranging coins."
- Solve with the quadratic formula.

## P: Matrix Search
level: easy
tags: book, scaler, dsa, python
Every row is sorted and starts no lower than the previous row ends. Return 1 if B is in the matrix, else 0.

- Input: the matrix and the value B.
- Output: 1 or 0.

**Sample input**
```text
[[1, 3, 5, 7], [10, 11, 16, 20]]
3
```
**Sample output**
```text
1
```
### Solution
```python
class Solution:
    def searchMatrix(self, A, B):
        m = len(A[0])
        low, high = 0, len(A) * m - 1
        while low <= high:
            mid = (low + high) // 2
            value = A[mid // m][mid % m]
            if value == B:
                return 1
            if value < B:
                low = mid + 1
            else:
                high = mid - 1
        return 0
```
**Other ways this can be asked**
- Rows and columns are sorted separately (Day 29).
