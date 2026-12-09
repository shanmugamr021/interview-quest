# DSA (Scaler)
order: 21
part: Day 55: Tree problems

## P: Binary Tree From Inorder And Postorder
level: easy
tags: book, scaler, dsa, python
Rebuild the tree from its inorder list A and postorder list B. All values are different.

- Input: inorder A and postorder B.
- Output: the root.

**Sample input**
```text
[2, 1, 3]
[2, 3, 1]
```
**Sample output**
```text
tree[1, 2, 3]
```
### Solution
```python
class Solution:
    def buildTree(self, A, B):
        where = {v: i for i, v in enumerate(A)}
        post = list(B)
        def build(low, high):
            if low > high:
                return None
            node = TreeNode(post.pop())
            mid = where[node.val]
            node.right = build(mid + 1, high)
            node.left = build(low, mid - 1)
            return node
        return build(0, len(A) - 1)
```
Time and space: O(n) time and space
**Other ways this can be asked**
- From inorder and preorder.
- Print preorder without building the tree.

## P: Balanced Binary Tree
level: easy
tags: book, scaler, dsa, python
Return 1 if at every node the two subtree heights differ by at most 1.

- Input: the root.
- Output: 1 if every node's subtree heights differ by at most 1.

**Sample input**
```text
tree[1, 2, 3]
```
**Sample output**
```text
1
```
### Solution
```python
class Solution:
    def isBalanced(self, A):
        def height(node):
            if not node:
                return 0
            l = height(node.left)
            r = height(node.right)
            if l < 0 or r < 0 or abs(l - r) > 1:
                return -1
            return 1 + max(l, r)
        return 1 if height(A) >= 0 else 0
```
Time and space: O(n) time
**Other ways this can be asked**
- Find the height of a tree.
- Diameter of a tree.

## P: Path Sum
level: easy
tags: book, scaler, dsa, python
Is there a path from the root to a leaf whose values add up to B? Return 1 or 0.

- Input: the root and a sum B.
- Output: 1 if a root-to-leaf path adds to B.

**Sample input**
```text
tree[5, 4, 8]
9
```
**Sample output**
```text
1
```
### Solution
```python
class Solution:
    def hasPathSum(self, A, B):
        if not A:
            return 0
        B -= A.val
        if not A.left and not A.right:
            return 1 if B == 0 else 0
        return 1 if self.hasPathSum(A.left, B) or self.hasPathSum(A.right, B) else 0
```
Time and space: O(n) time
**Other ways this can be asked**
- List all such paths.
- Paths that may start anywhere.

## P: Equal Tree Partition
level: easy
tags: book, scaler, dsa, python
Can you cut exactly one edge so that the two parts have equal sums?

- Input: the root.
- Output: 1 if removing one edge gives two equal sums.

**Sample input**
```text
tree[5, 3, 7, 4, 6, 5, 6]
```
**Sample output**
```text
1
```
### Solution
```python
class Solution:
    def solve(self, A):
        sums = []
    def total(node):
        if not node:
            return 0
            s = node.val + total(node.left) + total(node.right)
            sums.append(s)
            return s
    whole = total(A)
    sums.pop()                  # the root itself is not a cut
    return 1 if whole % 2 == 0 and whole // 2 in sums else 0
```
Time and space: O(n) time and space
**Other ways this can be asked**
- Split to maximise the product of the two sums.
- Most frequent subtree sum.

## P: Binary Tree From Inorder And Preorder
level: easy
tags: book, scaler, dsa, python
Build the tree from its preorder list A and inorder list B (no duplicate values).

- Input: preorder A and inorder B.
- Output: the root.

**Sample input**
```text
[1, 2, 3]
[2, 1, 3]
```
**Sample output**
```text
tree[1, 2, 3]
```
### Solution
```python
class Solution:
    def buildTree(self, A, B):
        index = {v: i for i, v in enumerate(B)}
        values = iter(A)
        def build(low, high):
            if low > high:
                return None
            v = next(values)
            node = TreeNode(v)
            node.left = build(low, index[v] - 1)
            node.right = build(index[v] + 1, high)
            return node
        return build(0, len(B) - 1)
```
**Other ways this can be asked**
- Use inorder and postorder (Day 55).
