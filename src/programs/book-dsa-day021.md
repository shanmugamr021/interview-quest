# DSA (Scaler)
order: 21
part: Day 21: Sorting

## P: Kth Smallest Element
level: medium
tags: book, scaler, dsa, python
Return the B-th smallest value in A.

- Input: a list A and number B.
- Output: the B-th smallest value.

**Sample input**
```text
[2, 1, 4, 3, 2]
3
```
**Sample output**
```text
2
```
### Solution
```python
k=3
```
Easy way: sorted(A)[B - 1].
Without full sorting (what the question hints at): put the smallest remaining value in
place, B times. O(n × B).
```python
class Solution:
    def kthsmallest(self, A, B):
        A = list(A)
        for i in range(B):
            m=i
            for j in range(i + 1, len(A)):
                if A[j] < A[m]:
                    m=j
            A[i], A[m] = A[m], A[i]
        return A[B - 1]
```
For large input the easy way is much faster in Python.
**Other ways this can be asked**
- Find the k-th largest.
- Use a heap or quickselect instead of sorting.

## P: Noble Integer
level: easy
tags: book, scaler, dsa, python
Return 1 if some value p in A has exactly p numbers greater than it, else -1.

- Input: a list A.
- Output: 1 if some value equals the number of larger elements, else -1.

**Sample input**
```text
[3, 2, 1, 3]
```
**Sample output**
```text
1
```
### Solution
```python
class Solution:
    def solve(self, A):
        A = sorted(A, reverse=True)
        for i, x in enumerate(A):
            if (i == 0 or A[i - 1] != x) and x == i:
                return 1
        return -1
```
**Other ways this can be asked**
- "H-index" of research papers.
- Count all noble integers.

## P: Elements Removal
level: easy
tags: book, scaler, dsa, python
Removing an element costs the sum of all elements present before the removal. Find the minimum total cost to remove everything.

- Input: a list A.
- Output: the minimum total cost.

**Sample input**
```text
[2, 1]
```
**Sample output**
```text
4
```
### Solution
**Idea:** remove the biggest first, so big values are counted fewer times.
cost = 4×1 + 2×2 + 1×3 = 11
```python
class Solution:
    def solve(self, A):
        A = sorted(A, reverse=True)
        return sum(x * (i + 1) for i, x in enumerate(A))
```
**Other ways this can be asked**
- Maximum cost instead: remove smallest first.
- Order tasks to minimise total waiting time.

## P: Arithmetic Progression?
level: easy
tags: book, scaler, dsa, python
Return 1 if the numbers can be rearranged so that every neighbouring difference is the same, else 0.

- Input: an array A.
- Output: 1 or 0.

**Sample input**
```text
[3, 5, 1]
```
**Sample output**
```text
1
```
### Solution
```python
class Solution:
    def solve(self, A):
        A = sorted(A)
        d = A[1] - A[0] if len(A) > 1 else 0
        return 1 if all(A[i] - A[i - 1] == d for i in range(1, len(A))) else 0
```
**Other ways this can be asked**
- Is it a geometric progression?
