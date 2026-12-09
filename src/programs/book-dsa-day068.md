# DSA (Scaler)
order: 21
part: Day 68: Tree views and diameter

## P: Vertical Order traversal
level: easy
tags: book, scaler, dsa, python
Group the nodes by vertical column, leftmost first. In a column, higher nodes come first.

- Input: the root.
- Output: a list of columns.

**Sample input**
```text
tree[6, 3, 7, 2, 5, -, 9]
```
**Sample output**
```text
[[2], [3], [6, 5], [7], [9]]
```
### Solution
```python
from collections import defaultdict, deque
class Solution:
    def verticalOrderTraversal(self, A):
        if not A:
            return []
        columns = defaultdict(list)
        q = deque([(A, 0)])
        while q:
            node, c = q.popleft()
            columns[c].append(node.val)
            if node.left:
                q.append((node.left, c - 1))
            if node.right:
                q.append((node.right, c + 1))
        return [columns[c] for c in sorted(columns)]
```
Time and space: O(n log n) time or better
**Other ways this can be asked**
- Top view and bottom view.
- Diagonal traversal.

## P: Top View of Binary tree
level: easy
tags: book, scaler, dsa, python
Return the nodes seen from above, in any order.

- Input: the root.
- Output: the visible values.

**Sample input**
```text
tree[1, 2, 3, 4, 5, 6, 7]
```
**Sample output**
```text
[1, 2, 3, 4, 7]
```
### Solution
```python
from collections import deque
class Solution:
    def solve(self, A):
        first = {}
        q = deque([(A, 0)] if A else [])
        while q:
            node, c = q.popleft()
            first.setdefault(c, node.val)
            if node.left:
                q.append((node.left, c - 1))
            if node.right:
                q.append((node.right, c + 1))
        return list(first.values())
```
Time and space: O(n) time
**Other ways this can be asked**
- Bottom view.
- Left or right view.

## P: Diameter of binary tree
level: easy
tags: book, scaler, dsa, python
Count the edges on the longest path between any two nodes.

- Input: the root.
- Output: the diameter in edges.

**Sample input**
```text
tree[1, 2, 3, 4, 5]
```
**Sample output**
```text
3
```
### Solution
```python
import sys
sys.setrecursionlimit(200000)
class Solution:
    def solve(self, A):
        best = 0
        def height(node):
            nonlocal best
            if not node:
                return 0
            l, r = height(node.left), height(node.right)
            best = max(best, l + r)
            return 1 + max(l, r)
        height(A)
        return best
```
Time and space: O(n) time
**Other ways this can be asked**
- Maximum path sum.
- Largest distance in a general tree.

## P: Next Pointer Binary Tree
level: easy
tags: book, scaler, dsa, python
In a perfect binary tree, make each node's next point to its neighbour on the right, or None.

- Input: the root of a perfect tree.
- Output: the same tree with next pointers set.
### Solution
```python
class Solution:
    def connect(self, root):
        level = root
        while level and level.left:
            node = level
            while node:
                node.left.next = node.right
                if node.next:
                    node.right.next = node.next.left
                node = node.next
            level = level.left
```
Time and space: O(n) time, O(1) space
**Other ways this can be asked**
- The tree is not perfect.
- Level order traversal.

## P: Identical Binary Trees
level: easy
tags: book, scaler, dsa, python
Return 1 if both trees have the same shape and values, else 0.

- Input: two roots.
- Output: 1 or 0.

**Sample input**
```text
tree[1, 2, 3]
tree[1, 2, 3]
```
**Sample output**
```text
1
```
### Solution
```python
class Solution:
    def isSameTree(self, A, B):
        if not A or not B:
            return 1 if A is B else 0
        if A.val != B.val:
            return 0
        return 1 if self.isSameTree(A.left, B.left) and self.isSameTree(A.right, B.right) else 0
```
Time and space: O(n) time
**Other ways this can be asked**
- Is one tree a subtree of the other?
- Is a tree symmetric?

## P: Invert the Binary Tree
level: easy
tags: book, scaler, dsa, python
Swap the left and right child of every node.

- Input: the root.
- Output: the mirrored tree.

**Sample input**
```text
tree[1, 2, 3, 4, 5, 6, 7]
```
**Sample output**
```text
tree[1, 3, 2, 7, 6, 5, 4]
```
### Solution
```python
class Solution:
    def invertTree(self, A):
        if A:
            A.left, A.right = self.invertTree(A.right), self.invertTree(A.left)
        return A
```
Time and space: O(n) time
**Other ways this can be asked**
- Mirror a tree.
