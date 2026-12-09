# DSA (Scaler)
order: 21
part: Day 59: Maths and pairs

## P: Pascal Triangle
level: easy
tags: book, scaler, dsa, python
Return the first A rows of Pascal's triangle as an A × A matrix, with 0 in unused places.

- Input: number of rows A.
- Output: an A x A matrix.

**Sample input**
```text
3
```
**Sample output**
```text
[[1, 0, 0], [1, 1, 0], [1, 2, 1]]
```
### Solution
```python
class Solution:
    def solve(self, A):
        M = [[0] * A for _ in range(A)]
        for i in range(A):
            M[i][0] = 1
            for j in range(1, i + 1):
                M[i][j] = M[i - 1][j - 1] + M[i - 1][j]
        return M
```
Time and space: O(A²) time
**Other ways this can be asked**
- Return only the k-th row.
- Value at row r, column c.

## P: Count of divisors
level: easy
tags: book, scaler, dsa, python
For each number in A, return how many divisors it has.

- Input: an array A.
- Output: the divisor count of each value.

**Sample input**
```text
[2, 3, 4, 5]
```
**Sample output**
```text
[2, 2, 3, 2]
```
### Solution
```python
class Solution:
    def solve(self, A):
        top = max(A)
        count = [0] * (top + 1)
        for d in range(1, top + 1):
            for m in range(d, top + 1, d):
                count[m] += 1
        return [count[x] for x in A]
```
Time and space: O(max log max + n) time
**Other ways this can be asked**
- Sum of divisors of each value.
- Open doors problem.

## P: Pairs with given sum II
level: easy
tags: book, scaler, dsa, python
A is sorted and may repeat values. Count pairs of different positions with sum B, modulo 10^9+7.

- Input: sorted array A and sum B.
- Output: the number of index pairs.

**Sample input**
```text
[1, 1, 1]
2
```
**Sample output**
```text
3
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        seen = {}
        total = 0
        for x in A:
            total += seen.get(B - x, 0)
            seen[x] = seen.get(x, 0) + 1
        return total % 1000000007
```
Interviewers may ask for O(1) memory: use two pointers on the sorted array and count
blocks of equal values.
Time and space: O(n) time
**Other ways this can be asked**
- Two sum on a sorted array.
- Count pairs in an unsorted array with a hash map.

## P: 3 Sum
level: easy
tags: book, scaler, dsa, python
Find three numbers whose sum is closest to B and return that sum.

- Input: array A and target B.
- Output: the closest triplet sum.

**Sample input**
```text
[-1, 2, 1, -4]
1
```
**Sample output**
```text
2
```
### Solution
```python
class Solution:
    def threeSumClosest(self, A, B):
        A = sorted(A)
        best = sum(A[:3])
        for i in range(len(A) - 2):
            j, k = i + 1, len(A) - 1
            while j < k:
                s = A[i] + A[j] + A[k]
                if abs(s - B) < abs(best - B):
                    best = s
                if s < B:
                    j += 1
                elif s > B:
                    k -= 1
                else:
                    return s
        return best
```
Time and space: O(n²) time
**Other ways this can be asked**
- Find all triplets that add to zero.
- Count triplets with sum below B.

## P: Lucky Numbers
level: easy
tags: book, scaler, dsa, python
A lucky number has exactly 2 different prime divisors. Count them from 1 to A.

- Input: a number A.
- Output: how many lucky numbers up to A.

**Sample input**
```text
12
```
**Sample output**
```text
3
```
### Solution
```python
class Solution:
    def solve(self, A):
        primes = [0] * (A + 1)
        for p in range(2, A + 1):
            if primes[p] == 0:
                for m in range(p, A + 1, p):
                    primes[m] += 1
        return sum(1 for c in primes if c == 2)
```
Time and space: O(A log log A) time
**Other ways this can be asked**
- Count numbers with exactly 3 divisors.
- Count distinct prime factors of every number.

## P: Another Count Rectangles
level: easy
tags: book, scaler, dsa, python
Choose length and breadth from the sorted array A (order matters). Count the rectangles with area less than B, modulo 10^9+7.

- Input: sorted distinct array A and limit B.
- Output: the number of rectangles.

**Sample input**
```text
[1, 2]
5
```
**Sample output**
```text
4
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        i, j, count = 0, len(A) - 1, 0
        while i < len(A) and j >= 0:
            if A[i] * A[j] < B:
                count += j + 1
                i += 1
            else:
                j -= 1
        return count % 1000000007
```
Time and space: O(n) time
**Other ways this can be asked**
- Count pairs with product below B.
- Count pairs with sum below B.

## P: Closest pair from sorted arrays
level: easy
tags: book, scaler, dsa, python
Pick one element from each sorted array so that their sum is closest to C. On ties take the smallest index in A, then in B.

- Input: sorted arrays A, B and target C.
- Output: the pair [a, b].

**Sample input**
```text
[1, 2, 3, 4, 5]
[2, 4, 6, 8]
9
```
**Sample output**
```text
[1, 8]
```
### Solution
```python
class Solution:
    def solve(self, A, B, C):
        i, j = 0, len(B) - 1
        best = (float('inf'), 0, 0)
        while i < len(A) and j >= 0:
            s = A[i] + B[j]
            best = min(best, (abs(s - C), i, j))
            if s >= C:
                j -= 1
            else:
                i += 1
        return [A[best[1]], B[best[2]]]
```
Time and space: O(n + m) time
**Other ways this can be asked**
- Closest pair within one array.
