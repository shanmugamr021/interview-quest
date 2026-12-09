# DSA (Scaler)
order: 21
part: Day 18: Prefix sum

## P: Range Sum Query
level: easy
tags: book, scaler, dsa, python
For each query [L, R], return the sum of A from index L to R.

- Input: a list A and queries [L, R].
- Output: the sum for every query.

**Sample input**
```text
[1, 2, 3, 4, 5]
[[0, 3], [1, 2]]
```
**Sample output**
```text
[10, 5]
```
### Solution
```python
class Solution:
    def rangeSum(self, A, B):
        p = [0]
        for x in A:
            p.append(p[-1] + x)
        return [p[R + 1] - p[L] for L, R in B]
```
Dry run: p = [0,1,3,6,10,15]. Query [1,2] gives p[3] - p[1] = 6 - 1 = 5.
**Other ways this can be asked**
- "Range Sum Query - Immutable": design a class.
- The array can be updated: use a Fenwick tree.

## P: Generate all subarrays
level: easy
tags: book, scaler, dsa, python
A subarray is a continuous part of an array. Return all of them.

- Input: a list A.
- Output: every subarray.

**Sample input**
```text
[1, 2, 3]
```
**Sample output**
```text
[[1], [1, 2], [1, 2, 3], [2], [2, 3], [3]]
```
### Solution
```python
class Solution:
    def solve(self, A):
        n = len(A)
        return [A[i:j + 1] for i in range(n) for j in range(i, n)]
```
**Other ways this can be asked**
- Generate all subsequences (Day 61).
- Count the subarrays without listing them.

## P: Subarray in given range
level: easy
tags: book, scaler, dsa, python
Return the elements from index B to C, both included.

- Input: a list A and positions B and C.
- Output: the elements from B to C inclusive.

**Sample input**
```text
[4, 3, 2, 6]
1
3
```
**Sample output**
```text
[3, 2, 6]
```
### Solution
```python
class Solution:
    def solve(self, A, B, C):
        return A[B:C + 1]
```
**Other ways this can be asked**
- Return the sum of that part.
- Do it without slicing.

## P: Special Subsequences "AG" - 2
level: easy
tags: book, scaler, dsa, python
Count pairs (i, j) with i < j, A[i] = 'A' and A[j] = 'G'.

- Input: a string of capital letters.
- Output: the number of "A before G" pairs.

**Sample input**
```text
'ABCGAG'
```
**Sample output**
```text
3
```
### Solution
```python
class Solution:
    def solve(self, A):
        a_count = total = 0
        for ch in A:
            if ch == 'A':
                a_count += 1
            elif ch == 'G':
                total += a_count
        return total
```
**Other ways this can be asked**
- Count pairs i < j with 0 at i and 1 at j.
- Count the subsequence "ABC".

## P: Sum of Even indexed elements in a range
level: easy
tags: book, scaler, dsa, python
For each query [L, R], add only the elements at even indices inside that range.

- Input: a list A and queries [L, R].
- Output: the sum of elements at even indices in each range.

**Sample input**
```text
[1, 2, 3, 4, 5]
[[0, 2], [1, 4]]
```
**Sample output**
```text
[4, 8]
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        p = [0]
        for i, x in enumerate(A):
            p.append(p[-1] + (x if i % 2 == 0 else 0))
        return [p[R + 1] - p[L] for L, R in B]
```
**Other ways this can be asked**
- Use odd indices instead.
- Count even values in each range. Equilibrium index of an array [Google, Amazon,

## P: Walmart, Goldman Sachs]
level: medium
tags: book, scaler, dsa, python
Find the smallest index where the sum of everything on its left equals the sum of everything on its right. An empty side has sum 0. Return -1 if there is none.

- Input: an array A.
- Output: the smallest equilibrium index, or -1.

**Sample input**
```text
[-7, 1, 5, 2, -4, 3, 0]
```
**Sample output**
```text
3
```
### Solution
**Idea:** keep the left sum; right sum = total - left - A[i].
```python
left = right = -1
```
```python
class Solution:
    def solve(self, A):
        total, left = sum(A), 0
        for i, x in enumerate(A):
            if left == total - left - x:
                return i
            left += x
        return -1
```
**Other ways this can be asked**
- "Find the pivot index."
- Can the array be split into two parts with equal sum?

## P: In-place Prefix Sum [Amazon, Google, Facebook]
level: easy
tags: book, scaler, dsa, python
Change A so that every position holds the sum of all elements up to and including it.

- Input: an array A.
- Output: the same array holding prefix sums.

**Sample input**
```text
[1, 2, 3, 4, 5]
```
**Sample output**
```text
[1, 3, 6, 10, 15]
```
### Solution
```python
class Solution:
    def solve(self, A):
        for i in range(1, len(A)):
            A[i] += A[i - 1]
        return A
```
**Other ways this can be asked**
- Build suffix sums.
