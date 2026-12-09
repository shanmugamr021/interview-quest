# DSA (Scaler)
order: 21
part: Day 82: Shortest paths and ordering

## P: Topological Sort
level: easy
tags: book, scaler, dsa, python
Order nodes 1 to A so that every edge u -> v has u before v. Give the lexicographically smallest order, or an empty list if there is a cycle.

- Input: node count A and edges B.
- Output: the order or an empty list.

**Sample input**
```text
6
[[6, 3], [6, 1], [5, 1], [5, 2], [3, 4], [4, 2]]
```
**Sample output**
```text
[5, 6, 1, 3, 4, 2]
```
### Solution
```python
import heapq
class Solution:
    def solve(self, A, B):
        graph = [[] for _ in range(A + 1)]
        indegree = [0] * (A + 1)
        for u, v in B:
            graph[u].append(v)
            indegree[v] += 1
        ready = [u for u in range(1, A + 1) if indegree[u] == 0]
        heapq.heapify(ready)
        order = []
        while ready:
            u = heapq.heappop(ready)
            order.append(u)
            for v in graph[u]:
                indegree[v] -= 1
                if indegree[v] == 0:
                    heapq.heappush(ready, v)
        return order if len(order) == A else []
```
Time and space: O((V + E) log V) time
**Other ways this can be asked**
- Course schedule II.
- Build order of packages.

## P: Possibility of Finishing
level: easy
tags: book, scaler, dsa, python
There are A courses. B[i] must be taken before C[i]. Can you finish them all?

- Input: course count A, arrays B and C.
- Output: 1 or 0.

**Sample input**
```text
3
[1, 2]
[2, 3]
```
**Sample output**
```text
1
```
### Solution
```python
class Solution:
    def solve(self, A, B, C):
        graph = [[] for _ in range(A + 1)]
        indegree = [0] * (A + 1)
        for u, v in zip(B, C):
            graph[u].append(v)
            indegree[v] += 1
        ready = [u for u in range(1, A + 1) if indegree[u] == 0]
        done = 0
        while ready:
            u = ready.pop()
            done += 1
            for v in graph[u]:
                indegree[v] -= 1
                if indegree[v] == 0:
                    ready.append(v)
        return 1 if done == A else 0
```
Time and space: O(V + E) time
**Other ways this can be asked**
- Detect a cycle in prerequisites.
- Give one valid order.

## P: Dijkstra
level: hard
tags: book, scaler, dsa, python
Find the shortest distance from node C to every node in a weighted undirected graph (-1 if unreachable).

- Input: node count A, edges B, source C.
- Output: distances to all nodes.

**Sample input**
```text
6
[[0, 4, 9], [3, 4, 6], [1, 2, 1], [2, 5, 1], [2, 4, 5], [0, 3, 7], [0, 1, 1], [4, 5, 7
]...
4
```
**Sample output**
```text
[7, 6, 5, 6, 0, 6]
```
### Solution
```python
import heapq
class Solution:
    def solve(self, A, B, C):
        graph = [[] for _ in range(A)]
        for u, v, w in B:
            graph[u].append((v, w))
            graph[v].append((u, w))
        dist = [-1] * A
        heap = [(0, C)]
        while heap:
            d, u = heapq.heappop(heap)
            if dist[u] != -1:
                continue
            dist[u] = d
            for v, w in graph[u]:
                if dist[v] == -1:
                    heapq.heappush(heap, (d + w, v))
        return dist
```
Time and space: O(E log V) time
**Other ways this can be asked**
- Network delay time.
- Bellman-Ford with negative weights.

## P: Another BFS
level: easy
tags: book, scaler, dsa, python
Edge weights are only 1 or 2. Find the shortest distance from C to D in O(nodes + edges), or -1.

- Input: node count A, edges B, source C, target D.
- Output: the distance or -1.

**Sample input**
```text
6
[[2, 5, 1], [1, 3, 1], [0, 5, 2], [0, 2, 2], [1, 4, 1], [0, 1, 1]]
3
2
```
**Sample output**
```text
4
```
### Solution
```python
class Solution:
    def solve(self, A, B, C, D):
        graph = [[] for _ in range(A)]
        def link(u, v):
            graph[u].append(v)
            graph[v].append(u)
        for u, v, w in B:
            if w == 1:
                link(u, v)
            else:
                graph.append([])
                mid = len(graph) - 1
                link(u, mid)
                link(mid, v)
        dist = [-1] * len(graph)
        dist[C] = 0
        frontier = [C]
        while frontier:
            nxt = []
            for u in frontier:
                for v in graph[u]:
                    if dist[v] == -1:
                        dist[v] = dist[u] + 1
                        nxt.append(v)
            frontier = nxt
        return dist[D]
```
Time and space: O(V + E) time
**Other ways this can be asked**
- 0-1 BFS.
- Dijkstra with small weights.

## P: Ways to Decode
level: easy
tags: book, scaler, dsa, python
A=1 ... Z=26. Count the ways to turn a digit string back into letters, modulo 10^9+7.

- Input: a digit string A.
- Output: the number of decodings.

**Sample input**
```text
'12'
```
**Sample output**
```text
2
```
### Solution
```python
class Solution:
    def numDecodings(self, A):
        before, current = 0, 1
        for i, c in enumerate(A):
            ways = current if c != '0' else 0
            if i and '10' <= A[i - 1:i + 1] <= '26':
                ways += before
            before, current = current, ways % 1000000007
        return current
```
Time and space: O(n) time, O(1) space
**Other ways this can be asked**
- Decode ways with a wildcard.
- Climbing stairs with conditions.

## P: Largest Distance between nodes of a Tree
level: easy
tags: book, scaler, dsa, python
The tree is given as a parent array (the root has -1). Find the longest path, counted in edges.

- Input: parent array A.
- Output: the diameter in edges.

**Sample input**
```text
[-1, 0, 0, 0, 3]
```
**Sample output**
```text
3
```
### Solution
```python
class Solution:
    def solve(self, A):
        children = [[] for _ in A]
        for node, p in enumerate(A):
            if p == -1:
                root = node
            else:
                children[p].append(node)
        order = [root]
        for node in order:
            order += children[node]
        height = [0] * len(A)
        best = 0
        for node in reversed(order[1:]):
            p = A[node]
            best = max(best, height[p] + height[node] + 1)
            height[p] = max(height[p], height[node] + 1)
        return best
```
Time and space: O(n) time
**Other ways this can be asked**
- Diameter of a binary tree.
- Two BFS passes on an edge list.

## P: Flip Array
level: easy
tags: book, scaler, dsa, python
Flip the signs of some positive numbers so the total is as small as possible but not negative. Return the fewest flips needed.

- Input: positive array A.
- Output: the minimum number of flips.

**Sample input**
```text
[15, 10, 6]
```
**Sample output**
```text
1
```
### Solution
```python
class Solution:
    def solve(self, A):
        half = sum(A) // 2
        count = {0: 0}
        for x in A:
            for s, c in list(count.items()):
                t=s+x
                if t <= half and c + 1 < count.get(t, len(A) + 1):
                    count[t] = c + 1
        return count[max(count)]
```
Time and space: O(n x sum) time
**Other ways this can be asked**
- Partition into two closest sums.
- Target sum with signs.

## P: Perfect Numbers
level: easy
tags: book, scaler, dsa, python
Perfect numbers here use only 1 and 2, have even length and are palindromes. Return the A-th one as a string.

- Input: a number A.
- Output: the A-th perfect number as a string.

**Sample input**
```text
3
```
**Sample output**
```text
'1111'
```
### Solution
```python
class Solution:
    def solve(self, A):
        half = bin(A + 1)[3:].replace('1', '2').replace('0', '1')
        return half + half[::-1]
```
Time and space: O(log A) time
**Other ways this can be asked**
- A-th number using only 4 and 7.
