# DSA (AlgoDaily)
order: 27
part: Graphs

## P: Is This Graph a Tree
level: medium
tags: algodaily, dsa, python, graph, dfs
Given n nodes and a list of undirected edges, decide whether the graph is a tree: connected with no cycle.

*Same topic as the AlgoDaily book, page 434. Written fresh here, not copied.*

### Solution
```python
def is_tree(n, edges):
    if len(edges) != n - 1:
        return False
    parent = list(range(n))
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    for a, b in edges:
        ra, rb = find(a), find(b)
        if ra == rb:
            return False
        parent[ra] = rb
    return True

print(is_tree(4, [(0, 1), (1, 2), (1, 3)]), is_tree(4, [(0, 1), (1, 2), (2, 0)]))  # True False
```
A tree on n nodes has exactly n - 1 edges. With that count right, no cycle means connected. Union-find spots a cycle when an edge joins two nodes already in the same group. Near O(n).

## P: Flood Fill Paintbucket
level: easy
tags: algodaily, dsa, python, graph, grid, dfs
Given a grid of colours, a start cell and a new colour, repaint the start cell and every cell connected to it (up, down, left, right) that shares its old colour.

*Same topic as the AlgoDaily book, page 507. Written fresh here, not copied.*

### Solution
```python
def flood_fill(grid, r, c, new):
    old = grid[r][c]
    if old == new:
        return grid
    stack = [(r, c)]
    while stack:
        i, j = stack.pop()
        if 0 <= i < len(grid) and 0 <= j < len(grid[0]) and grid[i][j] == old:
            grid[i][j] = new
            stack += [(i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)]
    return grid

print(flood_fill([[1, 1, 0], [1, 0, 0], [1, 1, 1]], 0, 0, 2))
# [[2, 2, 0], [2, 0, 0], [2, 2, 2]]
```
DFS with an explicit stack. The early return when old equals new stops an endless loop. O(cells).

## P: Most Strongly Connected
level: medium
tags: algodaily, dsa, python, graph, grid, dfs
In a grid of 0s and 1s, find the size of the largest group of connected 1s. Cells touch in 8 directions, diagonals included.

*Same topic as the AlgoDaily book, page 511. Written fresh here, not copied.*

### Solution
```python
def largest_group(grid):
    rows, cols = len(grid), len(grid[0])
    seen = set()
    best = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 1 and (r, c) not in seen:
                size, stack = 0, [(r, c)]
                seen.add((r, c))
                while stack:
                    i, j = stack.pop()
                    size += 1
                    for di in (-1, 0, 1):
                        for dj in (-1, 0, 1):
                            ni, nj = i + di, j + dj
                            if (0 <= ni < rows and 0 <= nj < cols
                                    and grid[ni][nj] == 1 and (ni, nj) not in seen):
                                seen.add((ni, nj))
                                stack.append((ni, nj))
                best = max(best, size)
    return best

g = [[1, 1, 0, 0, 0], [0, 1, 1, 0, 0], [0, 1, 0, 1, 0], [1, 0, 0, 0, 0]]
print(largest_group(g))  # 7
```
Start a search from each unvisited 1 and count its group. Ask whether diagonals count, since the answer changes. O(cells).

## P: Course Prerequisites
level: medium
tags: algodaily, dsa, python, graph, topological sort
There are n courses. Each pair (a, b) means you must finish b before a. Can all courses be finished?

*Same topic as the AlgoDaily book, page 520. Written fresh here, not copied.*

### Solution
```python
from collections import deque, defaultdict

def can_finish(n, prereqs):
    graph = defaultdict(list)
    indeg = [0] * n
    for a, b in prereqs:
        graph[b].append(a)
        indeg[a] += 1
    q = deque(i for i in range(n) if indeg[i] == 0)
    done = 0
    while q:
        x = q.popleft()
        done += 1
        for y in graph[x]:
            indeg[y] -= 1
            if indeg[y] == 0:
                q.append(y)
    return done == n

print(can_finish(2, [(1, 0)]), can_finish(2, [(1, 0), (0, 1)]))  # True False
```
Kahn's topological sort. If every course can be taken off the queue, there is no cycle. O(n + edges).

## P: Detect An Undirected Graph Cycle
level: medium
tags: algodaily, dsa, python, graph, dfs, union find
Given an undirected graph, decide whether it contains a cycle.

*Same topic as the AlgoDaily book, page 531. Written fresh here, not copied.*

### Solution
```python
from collections import defaultdict

def has_cycle(n, edges):
    graph = defaultdict(list)
    for a, b in edges:
        graph[a].append(b)
        graph[b].append(a)
    seen = set()
    for start in range(n):
        if start in seen:
            continue
        seen.add(start)
        stack = [(start, -1)]
        while stack:
            node, parent = stack.pop()
            for nb in graph[node]:
                if nb == parent:
                    continue
                if nb in seen:
                    return True
                seen.add(nb)
                stack.append((nb, node))
    return False

print(has_cycle(3, [(0, 1), (1, 2), (2, 0)]), has_cycle(3, [(0, 1), (1, 2)]))  # True False
```
DFS and remember who you came from. Meeting an already seen node that is not your parent means a cycle. O(n + edges). Union-find does the same job.

## P: Union Find
level: medium
tags: algodaily, dsa, python, graph, union find, design
Implement union-find (disjoint sets) with find and union, so you can ask whether two items are in the same group.

*Same topic as the AlgoDaily book, page 498. Written fresh here, not copied.*

### Solution
```python
class UnionFind:
    def __init__(self, n):
        self.parent = list(range(n))
        self.size = [1] * n

    def find(self, x):
        while self.parent[x] != x:
            self.parent[x] = self.parent[self.parent[x]]
            x = self.parent[x]
        return x

    def union(self, a, b):
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False
        if self.size[ra] < self.size[rb]:
            ra, rb = rb, ra
        self.parent[rb] = ra
        self.size[ra] += self.size[rb]
        return True

uf = UnionFind(5)
uf.union(0, 1); uf.union(1, 2)
print(uf.find(0) == uf.find(2), uf.find(0) == uf.find(4))  # True False
```
Path compression plus union by size make each operation almost O(1). Use it for connected groups and cycle checks.

## P: How Many Strongly Connected
level: hard
tags: algodaily, dsa, python, graph, scc
Count the strongly connected components of a directed graph: groups where every node can reach every other node in the group.

*Same topic as the AlgoDaily book, page 670. Written fresh here, not copied.*

### Solution
```python
def count_scc(n, edges):
    graph = [[] for _ in range(n)]
    rgraph = [[] for _ in range(n)]
    for a, b in edges:
        graph[a].append(b)
        rgraph[b].append(a)
    seen, order = [False] * n, []
    for s in range(n):
        if seen[s]:
            continue
        seen[s] = True
        stack = [(s, iter(graph[s]))]
        while stack:
            node, it = stack[-1]
            for nb in it:
                if not seen[nb]:
                    seen[nb] = True
                    stack.append((nb, iter(graph[nb])))
                    break
            else:
                order.append(node)
                stack.pop()
    seen = [False] * n
    count = 0
    for s in reversed(order):
        if seen[s]:
            continue
        count += 1
        seen[s] = True
        stack = [s]
        while stack:
            x = stack.pop()
            for nb in rgraph[x]:
                if not seen[nb]:
                    seen[nb] = True
                    stack.append(nb)
    return count

print(count_scc(5, [(0, 1), (1, 2), (2, 0), (3, 4)]))  # 3
```
Kosaraju: do a DFS and record finish order, then DFS the reversed graph in reverse finish order. Each search in that second pass is one component. O(n + edges).
