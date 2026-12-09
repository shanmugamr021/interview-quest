# DSA (AlgoDaily)
order: 25
part: 4. Trees

## P: Zig Zag Traversal
level: medium
tags: algodaily, dsa, python, tree, bfs
Return the values of a binary tree level by level, alternating left to right and right to left.

*Same topic as the AlgoDaily book, page 300. Written fresh here, not copied.*

### Solution
```python
from collections import deque

class Node:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right

def zigzag(root):
    if not root:
        return []
    out, level, ltr = [], deque([root]), True
    while level:
        vals = [n.val for n in level]
        out.append(vals if ltr else vals[::-1])
        for _ in range(len(level)):
            n = level.popleft()
            if n.left:
                level.append(n.left)
            if n.right:
                level.append(n.right)
        ltr = not ltr
    return out

t = Node(1, Node(2, Node(4), Node(5)), Node(3))
print(zigzag(t))  # [[1], [3, 2], [4, 5]]
```
Normal level order, reverse every second level. O(n).
