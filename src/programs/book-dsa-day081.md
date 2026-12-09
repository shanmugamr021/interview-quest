# DSA (Scaler)
order: 21
part: Day 81: Spanning trees and grid BFS

## P: Commutable Islands
level: easy
tags: book, scaler, dsa, python
A islands and bridges [u, v, cost]. Connect all islands as cheaply as possible.

- Input: island count A and bridges B.
- Output: the minimum cost.

**Sample input**
```text
4
[[1, 2, 1], [2, 3, 4], [1, 4, 3], [4, 3, 2], [1, 3, 10]]
```
**Sample output**
```text
6
```
### Solution
```python
import heapq
class Solution:
    def solve(self, A, B):
        graph = [[] for _ in range(A + 1)]
        for u, v, c in B:
            graph[u].append((c, v))
            graph[v].append((c, u))
        seen = set()
        heap = [(0, 1)]
        total = 0
        while heap and len(seen) < A:
            c, u = heapq.heappop(heap)
            if u in seen:
                continue
            seen.add(u)
            total += c
            for edge in graph[u]:
                if edge[1] not in seen:
                    heapq.heappush(heap, edge)
        return total
```
Time and space: O(E log E) time
**Other ways this can be asked**
- Minimum spanning tree (Prim or Kruskal).
- Connect all points at least cost.

## P: Construction Cost
level: easy
tags: book, scaler, dsa, python
The same task for distribution centres, with the answer modulo 10^9+7.

- Input: centre count A and roads B.
- Output: the minimum cost modulo 10^9+7.

**Sample input**
```text
3
[[1, 2, 14], [2, 3, 7], [3, 1, 2]]
```
**Sample output**
```text
9
```
### Solution
```python
import heapq
class Solution:
    def solve(self, A, B):
        graph = [[] for _ in range(A + 1)]
        for u, v, c in B:
            graph[u].append((c, v))
            graph[v].append((c, u))
        seen = [False] * (A + 1)
        heap = [(0, 1)]
        total = 0
        while heap:
            c, u = heapq.heappop(heap)
            if not seen[u]:
                seen[u] = True
                total += c
                for edge in graph[u]:
                    if not seen[edge[1]]:
                        heapq.heappush(heap, edge)
        return total % 1000000007
```
Time and space: O(E log E) time
**Other ways this can be asked**
- Commutable islands.
- Maximum spanning tree.

## P: Rotten Oranges
level: easy
tags: book, scaler, dsa, python
0 is empty, 1 a fresh orange, 2 a rotten one. Each minute rot spreads up, down, left and right. How many minutes until none is fresh? Return -1 if impossible.

- Input: a grid of 0, 1, 2.
- Output: the minutes or -1.

**Sample input**
```text
[[2, 1, 1], [1, 1, 0], [0, 1, 1]]
```
**Sample output**
```text
4
```
### Solution
```python
class Solution:
    def solve(self, A):
        g = [list(r) for r in A]
        n, m = len(g), len(g[0])
        rotten = [(i, j) for i in range(n) for j in range(m) if g[i][j] == 2]
        fresh = sum(r.count(1) for r in g)
        minutes = 0
        while rotten and fresh:
            nxt = []
            for i, j in rotten:
                for x, y in ((i+1, j), (i-1, j), (i, j+1), (i, j-1)):
                    if 0 <= x < n and 0 <= y < m and g[x][y] == 1:
                        g[x][y] = 2
                        fresh -= 1
                        nxt.append((x, y))
            rotten = nxt
            minutes += 1
        return -1 if fresh else minutes
```
Time and space: O(rows x cols) time
**Other ways this can be asked**
- Walls and gates.
- Spread of fire in a forest.

## P: Capture Regions on Board
level: easy
tags: book, scaler, dsa, python
Flip to X every group of O's that is completely surrounded by X (it does not touch the border).

- Input: a board of X and O.
- Output: the board after capturing.

**Sample input**
```text
[['X', 'X', 'X', 'X'], ['X', 'O', 'O', 'X'], ['X', 'X', 'O', 'X'], ['X', 'O', 'X', 'X'
]]
```
**Sample output**
```text
[['X', 'X', 'X', 'X'], ['X', 'X', 'X', 'X'], ['X', 'X', 'X', 'X'], ['X', 'O', 'X', 'X'
]]
```
### Solution
```python
class Solution:
    def solve(self, A):
        n, m = len(A), len(A[0])
        stack = [(i, j) for i in range(n) for j in range(m)
                    if A[i][j] == 'O' and (i in (0, n - 1) or j in (0, m - 1))]
        safe = set(stack)
        while stack:
            i, j = stack.pop()
            for x, y in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)):
                if 0 <= x < n and 0 <= y < m and A[x][y] == 'O' and (x, y) not in safe:
                        safe.add((x, y))
                        stack.append((x, y))
        for i in range(n):
            A[i] = ['O' if (i, j) in safe else 'X' for j in range(m)]
        return A
```
Time and space: O(N x M) time
**Other ways this can be asked**
- Surrounded regions.
- Count enclaves.

## P: Black Shapes
level: easy
tags: book, scaler, dsa, python
Count the groups of X cells connected up, down, left or right.

- Input: a grid of X and O.
- Output: the number of shapes.

**Sample input**
```text
['XO', 'OX']
```
**Sample output**
```text
2
```
### Solution
```python
class Solution:
    def black(self, A):
        n, m = len(A), len(A[0])
        seen, shapes = set(), 0
        for i in range(n):
            for j in range(m):
                if A[i][j] == 'X' and (i, j) not in seen:
                    shapes += 1
                    seen.add((i, j))
                    stack = [(i, j)]
                    while stack:
                        a, b = stack.pop()
                        for x, y in ((a + 1, b), (a - 1, b), (a, b + 1), (a, b - 1)):
                            if 0 <= x < n and 0 <= y < m and A[x][y] == 'X' and (x, y) not in seen:
                                seen.add((x, y))
                                stack.append((x, y))
        return shapes
```
Time and space: O(N x M) time
**Other ways this can be asked**
- Number of islands.
- Largest island area.

## P: Knight On Chess Board
level: easy
tags: book, scaler, dsa, python
On an A x B board, find the fewest knight moves from (C, D) to (E, F), or -1.

- Input: board size A x B, start (C, D), target (E, F).
- Output: the fewest moves or -1.

**Sample input**
```text
8
8
1
1
8
8
```
**Sample output**
```text
6
```
### Solution
```python
from collections import deque
class Solution:
    def knight(self, A, B, C, D, E, F):
        queue = deque([(C, D, 0)])
        seen = {(C, D)}
        while queue:
            x, y, steps = queue.popleft()
            if (x, y) == (E, F):
                return steps
            for dx, dy in ((1, 2), (2, 1), (-1, 2), (-2, 1), (1, -2), (2, -1), (-1, -2), (-2, -1)):
                a, b = x + dx, y + dy
                if 1 <= a <= A and 1 <= b <= B and (a, b) not in seen:
                    seen.add((a, b))
                    queue.append((a, b, steps + 1))
        return -1
```
Time and space: O(A x B) time
**Other ways this can be asked**
- Shortest path in a maze.
- Snakes and ladders.

## P: Damaged Roads
level: medium
tags: book, scaler, dsa, python
Cities form an (N+1) x (M+1) grid. Every road between rows i and i+1 costs A[i]; every road between columns j and j+1 costs B[j]. Find the cheapest repair that connects all cities, modulo 10^9+7.

- Input: arrays A and B.
- Output: the minimum repair cost.

**Sample input**
```text
[1, 1, 1]
[1, 1, 2]
```
**Sample output**
```text
16
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        A, B = sorted(A), sorted(B)
        i = j = total = 0
        rows, cols = len(A) + 1, len(B) + 1
        while i < len(A) or j < len(B):
            if j == len(B) or (i < len(A) and A[i] <= B[j]):
                total += A[i] * cols
                rows -= 1
                i += 1
            else:
                total += B[j] * rows
                cols -= 1
                j += 1
        return total % 1000000007
```
Time and space: O(n log n + m log m) time
**Other ways this can be asked**
- Minimum cost to cut a board.
- Prim or Kruskal on a general graph.

## P: Edge in MST
level: easy
tags: book, scaler, dsa, python
For every edge say 1 if it can belong to some minimum spanning tree, else 0.

- Input: node count A and edges B.
- Output: a 0/1 array, one per edge.

**Sample input**
```text
3
[[1, 2, 2], [1, 3, 2], [2, 3, 3]]
```
**Sample output**
```text
[1, 1, 0]
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        parent = list(range(A + 1))
        def find(x):
            while parent[x] != x:
                parent[x] = parent[parent[x]]
                x = parent[x]
            return x
        order = sorted(range(len(B)), key=lambda i: B[i][2])
        answer = [0] * len(B)
        start = 0
        while start < len(order):
            end = start
            while end < len(order) and B[order[end]][2] == B[order[start]][2]:
                end += 1
            for i in order[start:end]:
                answer[i] = 1 if find(B[i][0]) != find(B[i][1]) else 0
            for i in order[start:end]:
                parent[find(B[i][0])] = find(B[i][1])
            start = end
        return answer
```
Time and space: O(M log M) time
**Other ways this can be asked**
- Find critical edges of the MST.
