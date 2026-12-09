# DSA (Scaler)
order: 21
part: Day 28: Interview problems (repeated on Day 32)

## P: Max Sum Contiguous Subarray
level: easy
tags: book, scaler, dsa, python
Return the largest sum of any non-empty subarray. Numbers can be negative.

- Input: a list of integers.
- Output: the largest subarray sum.

**Sample input**
```text
[-2, 1, -3, 4, -1, 2, 1, -5, 4]
```
**Sample output**
```text
6
```
### Solution
```python
class Solution:
    def maxSubArray(self, A):
        best = current = A[0]
        for x in A[1:]:
            current = max(x, current + x)
            best = max(best, current)
        return best
```
Dry run for [4,-5,3]: current 4, then -1, then 3. Best stays 4.
**Other ways this can be asked**
- Return the subarray itself.
- Maximum product subarray.

## P: Continuous Sum Query
level: easy
tags: book, scaler, dsa, python
A beggars sit in a row. Each query [L, R, P] gives P coins to every beggar from L to R (counting from 1). Return what each one has at the end.

- Input: number of beggars A and donations [L, R, P].
- Output: how much each beggar has at the end.

**Sample input**
```text
5
[[1, 2, 10], [2, 3, 20], [2, 5, 25]]
```
**Sample output**
```text
[10, 55, 45, 25, 25]
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        diff = [0] * (A + 1)
        for L, R, P in B:
            diff[L - 1] += P
            diff[R] -= P
        for i in range(1, A):
            diff[i] += diff[i - 1]
        return diff[:A]
```
**Other ways this can be asked**
- "Corporate flight bookings."
- "Car pooling": is capacity ever exceeded?

## P: Merge Sorted Overlapping Intervals - 2
level: easy
tags: book, scaler, dsa, python
Intervals are sorted by start. Merge all that overlap.

- Input: intervals sorted by start.
- Output: intervals with overlaps merged.

**Sample input**
```text
[[1, 3], [2, 6], [8, 10], [9, 12]]
```
**Sample output**
```text
[[1, 6], [8, 12]]
```
### Solution
```python
class Solution:
    def solve(self, A):
        result = [list(A[0])]
        for start, end in A[1:]:
            if start <= result[-1][1]:
                result[-1][1] = max(result[-1][1], end)
            else:
                result.append([start, end])
        return result
```
**Other ways this can be asked**
- The input is not sorted.
- How many meeting rooms are needed (Day 74)?

## P: Merge Intervals - 2
level: easy
tags: book, scaler, dsa, python
You have sorted intervals that do not overlap. Insert a new interval and merge wherever they overlap.

- Input: sorted intervals and a new interval.
- Output: the merged list.

**Sample input**
```text
[[1, 3], [6, 9]]
[2, 5]
```
**Sample output**
```text
[[1, 5], [6, 9]]
```
### Solution
```python
class Solution:
    def insert(self, intervals, new_interval):
        start, end = new_interval
        before, after = [], []
        for s, e in intervals:
            if e < start:
                before.append([s, e])
            elif s > end:
                after.append([s, e])
            else:
                start, end = min(start, s), max(end, e)
        return before + [[start, end]] + after
```
**Other ways this can be asked**
- Merge an unsorted list of intervals.
- Can a new meeting be booked without a clash?

## P: Flip
level: medium
tags: book, scaler, dsa, python
In a string of 0s and 1s you may flip one substring [L, R] (1-based) at most once, to get as many 1s as possible. Return [L, R] (the smallest such pair), or an empty list if no flip helps.

- Input: a binary string.
- Output: [L, R] or [].

**Sample input**
```text
'010'
```
**Sample output**
```text
[1, 1]
```
### Solution
```python
class Solution:
    def flip(self, A):
        best = current = 0
        left = 0
        answer = []
        for i, c in enumerate(A):
            current += 1 if c == "0" else -1
            if current < 0:
                current, left = 0, i + 1
            elif current > best:
                best = current
                answer = [left + 1, i + 1]
        return answer
```
**Other ways this can be asked**
- Return only the maximum number of 1s.
