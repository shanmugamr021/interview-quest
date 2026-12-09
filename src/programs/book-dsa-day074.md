# DSA (Scaler)
order: 21
part: Day 74: Heaps, hashing and windows

## P: Shaggy and distances
level: easy
tags: book, scaler, dsa, python
Find the smallest distance between two positions holding equal values, or -1.

- Input: an array A.
- Output: the smallest distance or -1.

**Sample input**
```text
[7, 1, 3, 4, 1, 7]
```
**Sample output**
```text
3
```
### Solution
```python
class Solution:
    def solve(self, A):
        last, best = {}, -1
        for i, x in enumerate(A):
            if x in last and (best == -1 or i - last[x] < best):
                best = i - last[x]
            last[x] = i
        return best
```
Time and space: O(n) time and space
**Other ways this can be asked**
- Contains duplicate within distance k.
- First repeating element.

## P: K Places Apart
level: easy
tags: book, scaler, dsa, python
Every element is at most B places from its sorted position. Sort in O(n log B).

- Input: array A and distance B.
- Output: the sorted array.

**Sample input**
```text
[1, 40, 2, 3]
2
```
**Sample output**
```text
[1, 2, 3, 40]
```
### Solution
**Idea:** a min heap of B + 1 elements always contains the next smallest one.
B = 2: a heap of 3 is enough
```python
import heapq
class Solution:
    def solve(self, A, B):
        heap, result = [], []
        for x in A:
            heapq.heappush(heap, x)
            if len(heap) > B:
                result.append(heapq.heappop(heap))
        while heap:
            result.append(heapq.heappop(heap))
        return result
```
Time and space: O(n log B) time
**Other ways this can be asked**
- Sort a nearly sorted array.
- Insertion sort cost on such data.

## P: Meeting Rooms II
level: easy
tags: book, scaler, dsa, python
Given meetings as [start, end], how many rooms are needed? A holds the number of meetings and B the meetings.

- Input: meeting count A and intervals B.
- Output: the rooms needed.

**Sample input**
```text
3
[[0, 30], [5, 10], [15, 20]]
```
**Sample output**
```text
2
```
### Solution
```python
import heapq
class Solution:
    def solve(self, A, B):
        ends = []
        for start, end in sorted(B):
            if ends and ends[0] <= start:
                heapq.heapreplace(ends, end)
            else:
                heapq.heappush(ends, end)
        return len(ends)
```
Time and space: O(n log n) time
**Other ways this can be asked**
- Minimum railway platforms.
- Can one person attend all meetings?

## P: Minimum Window Substring
level: easy
tags: book, scaler, dsa, python
Find the shortest substring of A containing every letter of B, repeats included. Return "-1" if there is none, and the first one if several tie.

- Input: strings A and B.
- Output: the shortest window or "-1".

**Sample input**
```text
'ADOBECODEBANC'
'ABC'
```
**Sample output**
```text
'BANC'
```
### Solution
```python
from collections import Counter
class Solution:
    def minWindow(self, A, B):
        need = Counter(B)
        missing = len(B)
        left = 0
        best = None
        for right, c in enumerate(A):
            if need[c] > 0:
                missing -= 1
            need[c] -= 1
            while missing == 0:
                if best is None or right - left + 1 < best[1] - best[0]:
                    best = (left, right + 1)
                need[A[left]] += 1
                if need[A[left]] > 0:
                    missing += 1
                left += 1
        return A[best[0]:best[1]] if best else "-1"
```
Time and space: O(n + m) time
**Other ways this can be asked**
- Smallest window with all distinct letters.
