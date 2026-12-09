# DSA (Scaler)
order: 21
part: Day 53: Tree traversals

## P: Preorder Traversal
level: easy
tags: book, scaler, dsa, python
Return the values in preorder: node, then left subtree, then right subtree.

- Input: the root.
- Output: root, left, right order.

**Sample input**
```text
tree[1, -, 2, 3]
```
**Sample output**
```text
[1, 2, 3]
```
### Solution
```python
class Solution:
    def preorderTraversal(self, A):
        result, stack = [], [A]
        while stack:
            node = stack.pop()
            if node:
                result.append(node.val)
                stack.append(node.right)
                stack.append(node.left)
        return result
```
Time and space: O(n) time
**Other ways this can be asked**
- Do it iteratively.
- Serialize a tree.

## P: Inorder Traversal
level: easy
tags: book, scaler, dsa, python
Return the values in inorder: left subtree, node, right subtree.

- Input: the root.
- Output: left, root, right order.

**Sample input**
```text
tree[1, -, 2, 3]
```
**Sample output**
```text
[1, 3, 2]
```
### Solution
```python
class Solution:
    def inorderTraversal(self, A):
        result, stack = [], []
        node = A
        while node or stack:
            while node:
                stack.append(node)
                node = node.left
            node = stack.pop()
            result.append(node.val)
            node = node.right
        return result
```
Time and space: O(n) time
**Other ways this can be asked**
- Do it without recursion.
- K-th smallest in a BST.

## P: Level Order
level: easy
tags: book, scaler, dsa, python
Return the values level by level, left to right, one list per level.

- Input: the root.
- Output: the values level by level.

**Sample input**
```text
tree[3, 9, 20, -, -, 15, 7]
```
**Sample output**
```text
[[3], [9, 20], [15, 7]]
```
### Solution
```python
class Solution:
    def solve(self, A):
        result = []
        level = [A] if A else []
        while level:
            result.append([n.val for n in level])
            level = [c for n in level for c in (n.left, n.right) if c]
        return result
```
Time and space: O(n) time and space
**Other ways this can be asked**
- Zig-zag level order.
- Average of each level.

## P: Right View of Binary tree
level: easy
tags: book, scaler, dsa, python
Return the nodes visible when you look at the tree from the right side, top to bottom.

- Input: the root.
- Output: the last node of every level.

**Sample input**
```text
tree[1, 2, 3, 4]
```
**Sample output**
```text
[1, 3, 4]
```
### Solution
```python
class Solution:
    def solve(self, A):
        result = []
        level = [A] if A else []
        while level:
            result.append(level[-1].val)
            level = [c for n in level for c in (n.left, n.right) if c]
        return result
```
Time and space: O(n) time and space
**Other ways this can be asked**
- Left view.
- Top view (Day 68).

## P: Postorder Traversal
level: easy
tags: book, scaler, dsa, python
Return the values in left, right, root order.

- Input: the root.
- Output: the postorder list.

**Sample input**
```text
tree[1, -, 2, 3]
```
**Sample output**
```text
[3, 2, 1]
```
### Solution
```python
class Solution:
    def postorderTraversal(self, A):
        result = []
        def walk(node):
            if not node:
                return
            walk(node.left)
            walk(node.right)
            result.append(node.val)
        walk(A)
        return result
```
**Other ways this can be asked**
- Do it iteratively with a stack.
- Delete a whole tree safely.

## P: Sum binary tree or not
level: easy
tags: book, scaler, dsa, python
Return 1 if every non-leaf node equals the sum of all values in its two subtrees, else 0.

- Input: the root.
- Output: 1 or 0.

**Sample input**
```text
tree[26, 10, 3, 4, 6, -, 3]
```
**Sample output**
```text
1
```
### Solution
```python
class Solution:
    def solve(self, A):
        ok = True
        def total(node):
            nonlocal ok
            if not node:
                return 0
            if not node.left and not node.right:
                return node.val
            below = total(node.left) + total(node.right)
            if node.val != below:
                ok = False
            return node.val + below
        total(A)
        return 1 if ok else 0
```
**Other ways this can be asked**
- Check the children-sum property only.
- Convert a tree into its sum tree.

## P: Serialize Binary Tree
level: easy
tags: book, scaler, dsa, python
Turn the tree into a level order list, writing -1 for a missing child.

- Input: the root.
- Output: the level order list with -1.

**Sample input**
```text
tree[1, 2, 3, -, -, 4, 5]
```
**Sample output**
```text
[1, 2, 3, -1, -1, 4, 5, -1, -1, -1, -1]
```
### Solution
```python
class Solution:
    def solve(self, A):
        result, queue = [], [A]
        for node in queue:
            if node:
                result.append(node.val)
                queue.append(node.left)
                queue.append(node.right)
            else:
                result.append(-1)
        return result
```
**Other ways this can be asked**
- Serialize with preorder.
- Serialize a BST without null markers.

## P: Deserialize Binary Tree
level: easy
tags: book, scaler, dsa, python
Rebuild the tree from its level order list, where -1 means no child.

- Input: the level order list.
- Output: the root of the tree.

**Sample input**
```text
[1, 2, 3, 4, 5, -1, -1, -1, -1, -1, -1]
```
**Sample output**
```text
tree[1, 2, 3, 4, 5]
```
### Solution
```python
class Solution:
    def solve(self, A):
        root = TreeNode(A[0])
        queue = [root]
        i=1
        for node in queue:
            if i < len(A) and A[i] != -1:
                node.left = TreeNode(A[i])
                queue.append(node.left)
            i += 1
            if i < len(A) and A[i] != -1:
                node.right = TreeNode(A[i])
                queue.append(node.right)
            i += 1
        return root
```
**Other ways this can be asked**
- Rebuild from preorder with null markers.
