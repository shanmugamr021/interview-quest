# DSA (Scaler)
order: 21
part: Day 47: Binary search, harder

## P: Single Element in Sorted Array
level: easy
tags: book, scaler, dsa, python
In a sorted array every value appears twice except one. Find it in O(log n).

- Input: a sorted array where all but one value appear twice.
- Output: the single value.

**Sample input**
```text
[1, 1, 2, 3, 3, 4, 4]
```
**Sample output**
```text
2
```
### Solution
```python
class Solution:
    def solve(self, A):
        low, high = 0, len(A) - 1
        while low < high:
            mid = (low + high) // 2
            mid -= mid % 2
            if A[mid] == A[mid + 1]:
                low = mid + 2
            else:
                high = mid
        return A[low]
```
Time and space: O(log n) time
**Other ways this can be asked**
- Solve with XOR in O(n).
- Find the missing number in a sorted array.

## P: Rotated Sorted Array Search
level: easy
tags: book, scaler, dsa, python
A sorted array was rotated at an unknown point. Return the index of B, or -1.

- Input: a rotated sorted array and a value B.
- Output: its index or -1.

**Sample input**
```text
[4, 5, 6, 7, 0, 1, 2, 3]
4
```
**Sample output**
```text
0
```
### Solution
```python
class Solution:
    def search(self, A, B):
        low, high = 0, len(A) - 1
        while low <= high:
            mid = (low + high) // 2
            if A[mid] == B:
                return mid
            if A[low] <= A[mid]:
                if A[low] <= B < A[mid]:
                    high = mid - 1
                else:
                    low = mid + 1
            else:
                if A[mid] < B <= A[high]:
                    low = mid + 1
                else:
                    high = mid - 1
        return -1
```
Time and space: O(log n) time
**Other ways this can be asked**
- Find the minimum of a rotated array.
- Duplicates are allowed.

## P: Median of two sorted arrays
level: easy
tags: book, scaler, dsa, python
Return the median of two sorted arrays, rounded down.

- Input: two sorted arrays.
- Output: the median of all values.

**Sample input**
```text
[1, 4, 5]
[2, 3]
```
**Sample output**
```text
3
```
### Solution
blue = left half; median = biggest blue or smallest of the rest: 7 Easy way, O((m+n) log(m+n)):
```python
def easy(A, B):
    C = sorted(list(A) + list(B))
    n = len(C)
    return (C[(n - 1) // 2] + C[n // 2]) // 2
```
Hard way, O(log(min(m, n))): cut both arrays so the left part holds half of all the elements.
```text
class Solution:
       def solve(self, A, B):
               if len(A) > len(B):
                      A, B = B, A
               m, n = len(A), len(B)
               half = (m + n + 1) // 2
               low, high = 0, m
               INF = float('inf')
               while low <= high:
                      i = (low + high) // 2
                      j = half - i
                      al = A[i - 1] if i > 0 else -INF
                      ar = A[i] if i < m else INF
                      bl = B[j - 1] if j > 0 else -INF
                      br = B[j] if j < n else INF
                      if al > br:
                             high = i - 1
                      elif bl > ar:
                             low = i + 1
                      else:
                             if (m + n) % 2:
                                     return max(al, bl)
              return (max(al, bl) + min(ar, br)) // 2
```
Time and space: O(log min(n, m)) time
**Other ways this can be asked**
- K-th element of two sorted arrays.
- Median of a data stream (Day 72).

## P: Matrix Median
level: easy
tags: book, scaler, dsa, python
Each row is sorted (the total number of elements is odd). Find the median without extra memory.

- Input: a row-sorted matrix.
- Output: the median.

**Sample input**
```text
[[1, 3, 5], [2, 6, 9], [3, 6, 9]]
```
**Sample output**
```text
5
```
### Solution
```python
from bisect import bisect_right
class Solution:
    def findMedian(self, A):
        low = min(row[0] for row in A)
        high = max(row[-1] for row in A)
        need = len(A) * len(A[0]) // 2 + 1
        while low < high:
            mid = (low + high) // 2
            if sum(bisect_right(row, mid) for row in A) < need:
                low = mid + 1
            else:
                high = mid
        return low
```
**Other ways this can be asked**
- K-th smallest element in a sorted matrix.
- Median of two sorted arrays (Day 47).

## P: Minimum Difference
level: easy
tags: book, scaler, dsa, python
Pick one element from every row of an A × B matrix. The cost is the smallest difference between neighbouring picks. Find the minimum possible cost.

- Input: rows A, columns B and the matrix C.
- Output: the minimum cost.

**Sample input**
```text
2
2
[[8, 4], [6, 8]]
```
**Sample output**
```text
0
```
### Solution
```python
from bisect import bisect_left
class Solution:
    def solve(self, A, B, C):
        rows = [sorted(r) for r in C]
        best = float('inf')
        for upper, lower in zip(rows, rows[1:]):
            for x in upper:
                i = bisect_left(lower, x)
                for j in (i - 1, i):
                    if 0 <= j < B:
                        best = min(best, abs(x - lower[j]))
        return best
```
**Other ways this can be asked**
- Smallest range covering one element from each list.
- Closest pair between two arrays.

## P: Ath Magical Number
level: easy
tags: book, scaler, dsa, python
A number is magical if B or C divides it. Return the A-th magical number modulo 10^9+7.

- Input: numbers A, B, C.
- Output: the A-th magical number.

**Sample input**
```text
4
2
3
```
**Sample output**
```text
6
```
### Solution
```python
from math import gcd
class Solution:
    def solve(self, A, B, C):
        lcm = B * C // gcd(B, C)
        low, high = 1, A * min(B, C)
        while low < high:
            mid = (low + high) // 2
            if mid // B + mid // C - mid // lcm < A:
                low = mid + 1
            else:
                high = mid
        return low % 1000000007
```
**Other ways this can be asked**
- "Nth ugly number III" with three divisors.
- Count magical numbers up to N.

## P: Find Smallest Again
level: easy
tags: book, scaler, dsa, python
Consider the sums of all triplets i < j < k. Return the B-th smallest.

- Input: array A and number B.
- Output: the B-th smallest triplet sum.

**Sample input**
```text
[2, 4, 3, 2]
3
```
**Sample output**
```text
9
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        A = sorted(A)
        n = len(A)
        def count(limit):
            total = 0
            for i in range(n - 2):
                j, k = i + 1, n - 1
                while j < k:
                    if A[i] + A[j] + A[k] <= limit:
                        total += k - j
                        j += 1
                    else:
                        k -= 1
            return total
        low, high = sum(A[:3]), sum(A[-3:])
        while low < high:
            mid = (low + high) // 2
            if count(mid) < B:
                low = mid + 1
            else:
                high = mid
        return low
```
**Other ways this can be asked**
- K-th smallest pair distance.
