# DSA (AlgoDaily)
order: 26
part: Trees and tries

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

## P: Validate a BST
level: medium
tags: algodaily, dsa, python, tree, bst, recursion
Check whether a binary tree is a valid binary search tree.

*Same topic as the AlgoDaily book, page 412. Written fresh here, not copied.*

### Solution
```python
class Node:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right

def is_bst(node, lo=float("-inf"), hi=float("inf")):
    if not node:
        return True
    if not (lo < node.val < hi):
        return False
    return is_bst(node.left, lo, node.val) and is_bst(node.right, node.val, hi)

good = Node(5, Node(3), Node(8))
bad = Node(5, Node(3, None, Node(6)), Node(8))
print(is_bst(good), is_bst(bad))  # True False
```
Pass down the allowed range. Checking only a node against its parent is the common bug, since 6 under 3 sits inside the root's left side. O(n).

## P: String From Binary Tree
level: easy
tags: algodaily, dsa, python, tree, recursion, string
Write a binary tree as a string: value, then the left subtree in parentheses, then the right subtree in parentheses. Leave out empty parentheses that are not needed.

*Same topic as the AlgoDaily book, page 422. Written fresh here, not copied.*

### Solution
```python
class Node:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right

def tree_to_str(n):
    if not n:
        return ""
    s = str(n.val)
    if n.left or n.right:
        s += "(" + tree_to_str(n.left) + ")"
    if n.right:
        s += "(" + tree_to_str(n.right) + ")"
    return s

t = Node(1, Node(2, Node(4)), Node(3))
print(tree_to_str(t))  # 1(2(4))(3)
print(tree_to_str(Node(1, None, Node(2))))  # 1()(2)
```
Preorder. An empty left child is kept as () only when a right child exists, otherwise the string would be ambiguous. O(n).

## P: Merge Two Binary Trees
level: easy
tags: algodaily, dsa, python, tree, recursion
Overlay two binary trees. Where both have a node, add the values. Where only one has a node, use it.

*Same topic as the AlgoDaily book, page 426. Written fresh here, not copied.*

### Solution
```python
class Node:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right

def merge(a, b):
    if not a:
        return b
    if not b:
        return a
    return Node(a.val + b.val, merge(a.left, b.left), merge(a.right, b.right))

def preorder(n):
    return [n.val] + preorder(n.left) + preorder(n.right) if n else []

x = Node(1, Node(3, Node(5)), Node(2))
y = Node(2, Node(1, None, Node(4)), Node(3, None, Node(7)))
print(preorder(merge(x, y)))  # [3, 4, 5, 4, 5, 7]
```
Recurse on both trees together. A missing side returns the other side as is. O(min(n, m)).

## P: Implement the Trie Data Structure
level: medium
tags: algodaily, dsa, python, trie, design, string
Build a trie with insert, search for a whole word, and starts_with for a prefix.

*Same topic as the AlgoDaily book, page 439. Written fresh here, not copied.*

### Solution
```python
class Trie:
    def __init__(self):
        self.root = {}

    def insert(self, word):
        node = self.root
        for ch in word:
            node = node.setdefault(ch, {})
        node["$"] = True

    def _walk(self, s):
        node = self.root
        for ch in s:
            if ch not in node:
                return None
            node = node[ch]
        return node

    def search(self, word):
        node = self._walk(word)
        return bool(node and "$" in node)

    def starts_with(self, prefix):
        return self._walk(prefix) is not None

t = Trie()
t.insert("apple")
print(t.search("apple"), t.search("app"), t.starts_with("app"))  # True False True
```
Each node maps a letter to the next node, and a marker shows a word ends there. Every operation is O(length of the word).
