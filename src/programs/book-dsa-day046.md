# DSA (Scaler)
order: 21
part: Day 46: Binary search on the answer

## P: Aggressive cows
level: easy
tags: book, scaler, dsa, python
Place B cows in stalls at positions A so that the smallest gap between any two cows is as large as possible. Return that gap.

- Input: stall positions A and number of cows B.
- Output: the largest possible minimum distance.

**Sample input**
```text
[1, 2, 3, 4, 5]
3
```
**Sample output**
```text
2
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        A = sorted(A)
        def fits(gap):
            cows, last = 1, A[0]
            for x in A[1:]:
                if x - last >= gap:
                    cows += 1
                    last = x
            return cows >= B
        low, high, best = 0, A[-1] - A[0], 0
        while low <= high:
            mid = (low + high) // 2
            if fits(mid):
                best = mid
                low = mid + 1
            else:
                high = mid - 1
        return best
```
Dry run for stalls [1,2,3,4,5], 3 cows: gap 2 fits (1, 3, 5), gap 3 does not. Answer 2.
Time and space: O(n log(range)) time
**Other ways this can be asked**
- "Magnetic force between balls."
- Place routers to maximise the gap.

## P: Allocate Books
level: medium
tags: book, scaler, dsa, python
Give N books to B students in continuous blocks, each student at least one. Make the largest page total as small as possible. Return -1 if there are more students than books.

- Input: page counts A and number of students B.
- Output: the smallest possible maximum pages, or -1.

**Sample input**
```text
[12, 34, 67, 90]
2
```
**Sample output**
```text
113
```
### Solution
```python
class Solution:
    def books(self, A, B):
        if B > len(A):
            return -1
        low, high = max(A), sum(A)
        while low < high:
            limit = (low + high) // 2
            students, pages = 1, 0
            for x in A:
                if pages + x > limit:
                    students += 1
                    pages = 0
                pages += x
            if students <= B:
                high = limit
            else:
                low = limit + 1
        return low
```
Time and space: O(n log(sum)) time
**Other ways this can be asked**
- "Split array largest sum."
- Ship packages within D days.

## P: Painter's Partition Problem
level: easy
tags: book, scaler, dsa, python
A painters each paint continuous boards; each unit of board takes B time. Boards have lengths C. Return the minimum total time, modulo 10000003.

- Input: painters A, time per unit B, board lengths C.
- Output: the minimum time, modulo 10000003.

**Sample input**
```text
2
5
[1, 10]
```
**Sample output**
```text
50
```
### Solution
```python
class Solution:
    def paint(self, A, B, C):
        low, high = max(C), sum(C)
        while low < high:
            limit = (low + high) // 2
            painters, length = 1, 0
            for x in C:
                if length + x > limit:
                    painters += 1
                    length = 0
                length += x
            if painters <= A:
                high = limit
            else:
                low = limit + 1
        return low * B % 10000003
```
Time and space: O(n log(sum)) time
**Other ways this can be asked**
- Same as Allocate Books.
- Minimum speed to eat all bananas.

## P: ADD OR NOT
level: easy
tags: book, scaler, dsa, python
You may add 1 to elements at most B times in total. Return [largest possible count of one value, that value]; take the smallest value if tied.

- Input: array A and the operation limit B.
- Output: [count, value].

**Sample input**
```text
[3, 1, 2, 2, 1]
3
```
**Sample output**
```text
[4, 2]
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        A = sorted(A)
        left = total = 0
        best, value = 0, 0
        for right, x in enumerate(A):
            total += x
            while x * (right - left + 1) - total > B:
                total -= A[left]
                left += 1
            if right - left + 1 > best:
                best, value = right - left + 1, x
        return [best, value]
```
**Other ways this can be asked**
- "Frequency of the most frequent element."
- You may also decrease elements.

## P: Special Integer
level: easy
tags: book, scaler, dsa, python
Find the largest K such that no subarray of size K has a sum greater than B. Elements are positive.

- Input: array A and limit B.
- Output: the maximum K.

**Sample input**
```text
[1, 2, 3, 4, 5]
10
```
**Sample output**
```text
2
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        def fits(k):
            window = sum(A[:k])
            if window > B:
                return False
            for i in range(k, len(A)):
                window += A[i] - A[i - k]
                if window > B:
                    return False
            return True
        low, high = 1, len(A)
        while low <= high:
            mid = (low + high) // 2
            if fits(mid):
                low = mid + 1
            else:
                high = mid - 1
        return high
```
**Other ways this can be asked**
- Longest subarray with sum at most B.
