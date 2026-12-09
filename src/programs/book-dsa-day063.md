# DSA (Scaler)
order: 21
part: Day 63: Paths

## P: Print paths in Staircase
level: easy
tags: book, scaler, dsa, python
Climb A steps, 1 or 2 at a time. Return every way, in sorted order.

- Input: number of steps A.
- Output: all step lists.

**Sample input**
```text
3
```
**Sample output**
```text
[[1, 1, 1], [1, 2], [2, 1]]
```
### Solution
```python
class Solution:
    def WaysToClimb(self, A):
        result = []
        def go(left, path):
            if left == 0:
                result.append(path)
                return
            for step in (1, 2):
                if step <= left:
                    go(left - step, path + [step])
        go(A, [])
        return result
```
Time and space: exponential in A
**Other ways this can be asked**
- Count the ways only.
- Allow 1, 2 or 3 steps.

## P: Print All Maze Paths
level: easy
tags: book, scaler, dsa, python
On an A × B board, move only down (D) or right (R) from top left to bottom right. Return all paths in alphabetical order.

- Input: board size A x B.
- Output: all path strings.

**Sample input**
```text
3
2
```
**Sample output**
```text
['DDR', 'DRD', 'RDD']
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        result = []
        def go(down, right, path):
            if down == 0 and right == 0:
                result.append(path)
                return
            if down:
                go(down - 1, right, path + "D")
            if right:
                go(down, right - 1, path + "R")
        go(A - 1, B - 1, "")
        return result
```
Time and space: exponential in A + B
**Other ways this can be asked**
- Count unique paths.
- Paths avoiding blocked cells.

## P: Shortest path in a Binary Maze with Hurdles
level: easy
tags: book, scaler, dsa, python
In a grid, 1 is open and 0 is a hurdle. Find the fewest moves from cell (B, C) to cell (D, E), moving up, down, left or right. Return -1 if impossible.

- Input: grid A, start (B, C), target (D, E).
- Output: the fewest moves or -1.

**Sample input**
```text
[[1, 1, 1], [0, 0, 1], [1, 1, 1]]
0
0
2
0
```
**Sample output**
```text
6
```
### Solution
**Idea:** breadth-first search visits cells in order of distance, so the first arrival is the shortest.
```text
numbers = moves from the start; answer 6
   01##
   #23#
   ##45
   ###6
```
```python
from collections import deque
class Solution:
    def solve(self, A, B, C, D, E):
        n, m = len(A), len(A[0])
        if not A[B][C] or not A[D][E]:
            return -1
        q = deque([(B, C, 0)])
        seen = {(B, C)}
        while q:
            i, j, d = q.popleft()
            if (i, j) == (D, E):
                return d
            for x, y in ((i+1, j), (i-1, j), (i, j+1), (i, j-1)):
                if 0 <= x < n and 0 <= y < m and A[x][y] and (x, y) not in seen:
                    seen.add((x, y))
                    q.append((x, y, d + 1))
        return -1
```
Time and space: O(rows x cols) time
**Other ways this can be asked**
- Rotten oranges.
- Knight on a chess board.

## P: Kth Symbol - Hard
level: easy
tags: book, scaler, dsa, python
The same as Kth Symbol - Easy, but the row can be huge.

- Input: row A and index B (large).
- Output: 0 or 1.

**Sample input**
```text
4
4
```
**Sample output**
```text
1
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        return bin(B).count("1") % 2
```
Time and space: O(log B) time
**Other ways this can be asked**
- Count the 1 bits of B.
- K-th bit of a recursively built string.

## P: Subset Sum equal to K
level: easy
tags: book, scaler, dsa, python
Is there a subset of A (it may be empty) with sum B? Numbers can be negative.

- Input: array A and target B.
- Output: 1 or 0.

**Sample input**
```text
[3, 34, -3, 12, 5, 2]
9
```
**Sample output**
```text
1
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        sums = {0}
        for x in A:
            sums |= {s + x for s in sums}
        return 1 if B in sums else 0
```
Time and space: up to O(2^n) sums
**Other ways this can be asked**
- Partition into two equal halves.
