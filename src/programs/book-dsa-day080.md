# DSA (Scaler)
order: 21
part: Day 80: Graph basics

## P: Path in Directed Graph
level: easy
tags: book, scaler, dsa, python
With nodes 1 to A and directed edges B, is there a path from 1 to A? Return 1 or 0.

- Input: node count A and edges B.
- Output: 1 or 0.

**Sample input**
```text
5
[[1, 2], [4, 1], [2, 4], [3, 4], [5, 2], [1, 3]]
```
**Sample output**
```text
0
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        graph = [[] for _ in range(A + 1)]
        for u, v in B:
            graph[u].append(v)
        seen = {1}
        stack = [1]
        while stack:
            u = stack.pop()
            for v in graph[u]:
                if v not in seen:
                    seen.add(v)
                    stack.append(v)
        return 1 if A in seen else 0
```
Time and space: O(V + E) time
**Other ways this can be asked**
- Can all rooms be visited?
- Count the paths in a DAG.

## P: Cycle in Directed Graph
level: hard
tags: book, scaler, dsa, python
Does the directed graph contain a cycle?

- Input: node count A and edges B.
- Output: 1 or 0.

**Sample input**
```text
5
[[1, 2], [4, 1], [2, 4], [3, 4], [5, 2], [1, 3]]
```
**Sample output**
```text
1
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        graph = [[] for _ in range(A + 1)]
        indegree = [0] * (A + 1)
        for u, v in B:
            graph[u].append(v)
            indegree[v] += 1
        ready = [u for u in range(1, A + 1) if indegree[u] == 0]
        removed = 0
        while ready:
            u = ready.pop()
            removed += 1
            for v in graph[u]:
                indegree[v] -= 1
                if indegree[v] == 0:
                    ready.append(v)
        return 0 if removed == A else 1
```
Time and space: O(V + E) time
**Other ways this can be asked**
- Course schedule.
- Deadlock detection.

## P: Connected Components in an Undirected Graph
level: easy
tags: book, scaler, dsa, python
Nodes are 0 to A - 1. Return each connected group as a sorted list, with the groups ordered by their first node.

- Input: node count A and edges B.
- Output: the groups.

**Sample input**
```text
4
[[0, 1], [1, 2]]
```
**Sample output**
```text
[[0, 1, 2], [3]]
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        graph = [[] for _ in range(A)]
        for u, v in B:
            graph[u].append(v)
            graph[v].append(u)
        seen = [False] * A
        result = []
        for start in range(A):
            if seen[start]:
                continue
            seen[start] = True
            group, stack = [], [start]
            while stack:
                u = stack.pop()
                group.append(u)
                for v in graph[u]:
                    if not seen[v]:
                        seen[v] = True
                        stack.append(v)
            result.append(sorted(group))
        return result
```
Time and space: O(V + E) time
**Other ways this can be asked**
- Number of provinces.
- Solve it with union-find.

## P: First Depth First Search
level: easy
tags: book, scaler, dsa, python
Town i+1 has one road coming from town A[i]. Can you reach town B starting from town C?

- Input: parent array A and towns B, C.
- Output: 1 or 0.

**Sample input**
```text
[1, 1, 2]
1
2
```
**Sample output**
```text
0
```
### Solution
```python
class Solution:
    def solve(self, A, B, C):
        while B != C and B != 1:
            B = A[B - 1]
        return 1 if B == C else 0
```
Time and space: O(n) time
**Other ways this can be asked**
- Is C an ancestor of B?
- Path existence in a directed graph.

## P: Maximum Depth
level: easy
tags: book, scaler, dsa, python
A rooted tree has node 1 as root and every node has a value. Each query (L, X) asks for the smallest value >= X on level L mod (MaxDepth+1), or -1.

- Input: node count A, edges B-C, values D, queries E-F.
- Output: one answer per query.

**Sample input**
```text
5
[1, 4, 3, 1]
[5, 2, 4, 4]
[7, 38, 27, 37, 1]
[1, 1, 2]
[32, 18, 26]
```
**Sample output**
```text
[37, 37, 27]
```
### Solution
```python
from bisect import bisect_left
class Solution:
    def solve(self, A, B, C, D, E, F):
        graph = [[] for _ in range(A + 1)]
        for u, v in zip(B, C):
            graph[u].append(v)
            graph[v].append(u)
        levels, frontier, seen = [], [1], {1}
        while frontier:
            levels.append(sorted(D[n - 1] for n in frontier))
            nxt = []
            for u in frontier:
                for v in graph[u]:
                    if v not in seen:
                        seen.add(v)
                        nxt.append(v)
            frontier = nxt
        result = []
        for level, x in zip(E, F):
            row = levels[level % len(levels)]
            i = bisect_left(row, x)
            result.append(row[i] if i < len(row) else -1)
        return result
```
Time and space: O(A log A + Q log A) time
**Other ways this can be asked**
- Smallest value per tree level.
