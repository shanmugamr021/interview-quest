# DSA (Scaler)
order: 21
part: Day 83: Graph and greedy problems

## P: Best Time to Buy and Sell Stocks II
level: easy
tags: book, scaler, dsa, python
Buy and sell as often as you like, holding one share at most. Find the maximum profit.

- Input: prices A.
- Output: the maximum profit.

**Sample input**
```text
[5, 2, 10]
```
**Sample output**
```text
8
```
### Solution
```python
class Solution:
    def maxProfit(self, A):
        return sum(max(0, A[i] - A[i - 1]) for i in range(1, len(A)))
```
Time and space: O(n) time
**Other ways this can be asked**
- Only one transaction allowed.
- With a transaction fee.

## P: Jump Game 2
level: easy
tags: book, scaler, dsa, python
A[i] is the longest jump allowed from index i. Find the fewest jumps to reach the last index, or -1.

- Input: jump lengths A.
- Output: the fewest jumps or -1.

**Sample input**
```text
[2, 3, 1, 1, 4]
```
**Sample output**
```text
2
```
### Solution
```python
class Solution:
    def solve(self, A):
        jumps = end = far = 0
        for i in range(len(A) - 1):
            far = max(far, i + A[i])
            if i == end:
                if far <= i:
                    return -1
                jumps += 1
                end = far
        return jumps
```
Time and space: O(n) time
**Other ways this can be asked**
- Can you reach the end at all?
- Minimum taps to water a garden.

## P: Number of islands
level: easy
tags: book, scaler, dsa, python
Count the groups of 1s. Cells touching by a side or a corner belong to the same island.

- Input: a grid of 0 and 1.
- Output: the number of islands.

**Sample input**
```text
[[0, 1, 0], [0, 0, 1], [1, 0, 0]]
```
**Sample output**
```text
2
```
### Solution
```python
class Solution:
    def solve(self, A):
        n, m = len(A), len(A[0])
        seen = set()
        count = 0
        for i in range(n):
            for j in range(m):
                if A[i][j] == 1 and (i, j) not in seen:
                    count += 1
                    seen.add((i, j))
                    stack = [(i, j)]
                    while stack:
                        a, b = stack.pop()
                        for x in (a - 1, a, a + 1):
                            for y in (b - 1, b, b + 1):
                                if (0 <= x < n and 0 <= y < m and A[x][y] == 1
                                        and (x, y) not in seen):
                                    seen.add((x, y))
                                    stack.append((x, y))
        return count
```
Time and space: O(rows x cols) time
**Other ways this can be asked**
- Only 4 directions.
- Largest island.

## P: Shortest Distance in a Maze
level: medium
tags: book, scaler, dsa, python
1 is a wall, 0 is empty. A ball rolls up, down, left or right and stops only when it hits a wall or the edge. Find the shortest distance (cells travelled) from start B to destination C, where the ball must stop, or -1.

- Input: grid A, start B, destination C.
- Output: the shortest distance or -1.

**Sample input**
```text
[[0, 0], [0, 0]]
[0, 0]
[0, 1]
```
**Sample output**
```text
1
```
### Solution
```python
import heapq
class Solution:
    def solve(self, A, B, C):
        n, m = len(A), len(A[0])
        start, goal = tuple(B), tuple(C)
        best = {start: 0}
        heap = [(0, start)]
        while heap:
            d, (i, j) = heapq.heappop(heap)
            if (i, j) == goal:
                return d
            if d > best[(i, j)]:
                continue
            for di, dj in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                x, y, steps = i, j, 0
                while 0 <= x + di < n and 0 <= y + dj < m and A[x + di][y + dj] == 0:
                    x, y, steps = x + di, y + dj, steps + 1
                if d + steps < best.get((x, y), float('inf')):
                    best[(x, y)] = d + steps
                    heapq.heappush(heap, (d + steps, (x, y)))
        return -1
```
Time and space: O(cells x (rows + cols) x log) time
**Other ways this can be asked**
- The maze: can the ball stop there?
- Ice sliding puzzle.

## P: Valid Path
level: medium
tags: book, scaler, dsa, python
In the rectangle from (0,0) to (A,B) there are C circles of radius D with centres (E[i], F[i]). Can you walk from (0,0) to (A,B), moving to any of 8 neighbouring points, without touching a circle? Return "YES" or "NO".

- Input: width A, height B, circle count C, radius D, centres E, F.
- Output: "YES" or "NO".

**Sample input**
```text
2
3
1
1
[2]
[3]
```
**Sample output**
```text
'NO'
```
### Solution
```python
class Solution:
    def solve(self, A, B, C, D, E, F):
        def free(x, y):
            return all((x - a) ** 2 + (y - b) ** 2 > D * D for a, b in zip(E, F))
        if not free(0, 0):
            return "NO"
        stack, seen = [(0, 0)], {(0, 0)}
        while stack:
            x, y = stack.pop()
            if (x, y) == (A, B):
                return "YES"
            for a in (x - 1, x, x + 1):
                for b in (y - 1, y, y + 1):
                    if 0 <= a <= A and 0 <= b <= B and (a, b) not in seen and free(a, b):
                        seen.add((a, b))
                        stack.append((a, b))
        return "NO"
```
Time and space: O(A x B x C) time
**Other ways this can be asked**
- Path in a grid with obstacles.
- Union-find on touching circles.
