# DSA (Scaler)
order: 21
part: Day 67: Trees and ancestors

## P: Least Common Ancestor
level: easy
tags: book, scaler, dsa, python
Find the deepest node that has both values B and C below it (or is one of them). Return -1 if a value is missing.

- Input: root and values B, C.
- Output: the ancestor's value or -1.

**Sample input**
```text
tree[1, 2, 3, 4, 5]
4
5
```
**Sample output**
```text
2
```
### Solution
```python
class Solution:
    def lca(self, A, B, C):
        def path(target):
            stack = [(A, [A.val])] if A else []
            while stack:
                node, p = stack.pop()
                if node.val == target:
                    return p
                for child in (node.left, node.right):
                    if child:
                        stack.append((child, p + [child.val]))
            return None
        p, q = path(B), path(C)
        if p is None or q is None:
            return -1
        answer = -1
        for a, b in zip(p, q):
            if a != b:
                break
            answer = a
        return answer
```
This copies paths, which is slow for very deep trees. A faster version stores each node's
parent and walks upwards.
Time and space: O(n) time
**Other ways this can be asked**
- LCA with parent pointers.
- Distance between two nodes.

## P: LCA in BST
level: easy
tags: book, scaler, dsa, python
The same question, but the tree is a binary search tree.

- Input: BST root and values B, C.
- Output: the ancestor's value.

**Sample input**
```text
tree[5, 2, 8, 1, 4]
1
4
```
**Sample output**
```text
2
```
### Solution
```python
class Solution:
    def solve(self, A, B, C):
        low, high = min(B, C), max(B, C)
        while A:
            if high < A.val:
                A = A.left
            elif low > A.val:
                A = A.right
            else:
                return A.val
        return -1
```
Time and space: O(height) time, O(1) space
**Other ways this can be asked**
- First node where the search paths split.
- Distance between two BST nodes.

## P: Kth Smallest Element In BST
level: easy
tags: book, scaler, dsa, python
Return the B-th smallest value.

- Input: root and number B.
- Output: the B-th smallest value.

**Sample input**
```text
tree[2, 1, 3]
2
```
**Sample output**
```text
2
```
### Solution
```python
class Solution:
    def kthsmallest(self, A, B):
        stack, node = [], A
        while node or stack:
            while node:
                stack.append(node)
                node = node.left
            node = stack.pop()
            B -= 1
            if B == 0:
                return node.val
            node = node.right
```
Time and space: O(height + B) time
**Other ways this can be asked**
- K-th largest in a BST.
- Inorder iterator.

## P: Morris Inorder Traversal
level: easy
tags: book, scaler, dsa, python
Return the inorder traversal without recursion and without a stack.

- Input: the root.
- Output: the inorder list.

**Sample input**
```text
tree[1, 2, 3]
```
**Sample output**
```text
[2, 1, 3]
```
### Solution
```text
                                                                           4
                                       2         5
                                    1      3
                        temporary link: node 3 points back up to 4
Idea: before going left, make a temporary link from the rightmost node of the left subtree
back to the current node. Follow it to return, then remove it. O(1) extra memory.
```
```text
class Solution:
def solve(self, A):
result = []
node = A
while node:
                 if not node.left:
                 result.append(node.val)
                 node = node.right
                 else:
                 pred = node.left
                 while pred.right and pred.right is not node:
                        pred = pred.right
                 if not pred.right:
                        pred.right = node        # make the thread
                        node = node.left
                 else:
                        pred.right = None        # remove the thread
                        result.append(node.val)
                        node = node.right
return result
```
Time and space: O(n) time, O(1) extra space
**Other ways this can be asked**
- Preorder with Morris threading.
- Recover a BST in O(1) space.

## P: Recover Binary Search Tree
level: easy
tags: book, scaler, dsa, python
Two values in a BST were swapped. Return them in ascending order.

- Input: the root.
- Output: the two swapped values.

**Sample input**
```text
tree[2, 3, 1]
```
**Sample output**
```text
[1, 3]
```
### Solution
```python
class Solution:
    def recoverTree(self, A):
        stack, node, prev = [], A, None
        first = second = None
        while stack or node:
            while node:
                stack.append(node)
                node = node.left
            node = stack.pop()
            if prev and prev.val > node.val:
                if first is None:
                    first = prev.val
                second = node.val
            prev, node = node, node.right
        return sorted([first, second])
```
Time and space: O(n) time; Morris traversal makes the space O(1)
**Other ways this can be asked**
- Validate a BST.
- Find the two swapped items in a sorted array.

## P: Common Nodes in Two BST
level: easy
tags: book, scaler, dsa, python
Add up the values present in both trees, modulo 10^9+7.

- Input: two roots.
- Output: the sum of common values.

**Sample input**
```text
tree[5, 2, 8]
tree[7, 2, 8]
```
**Sample output**
```text
10
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        def values(root):
            stack = [root]
            while stack:
                node = stack.pop()
                if node:
                    yield node.val
                    stack += [node.left, node.right]
        first = set(values(A))
        return sum(v for v in values(B) if v in first) % 1000000007
```
Time and space: O(n + m) time and space
**Other ways this can be asked**
- Merge two BSTs into a sorted list.
- Intersection of two sorted arrays.

## P: Distance between Nodes of BST
level: easy
tags: book, scaler, dsa, python
Count the edges between the nodes holding B and C.

- Input: root and keys B, C.
- Output: the number of edges.

**Sample input**
```text
tree[5, 2, 8, 1, 4, 6, 11]
2
11
```
**Sample output**
```text
3
```
### Solution
```python
class Solution:
    def solve(self, A, B, C):
        while True:
            if B < A.val and C < A.val:
                A = A.left
            elif B > A.val and C > A.val:
                A = A.right
            else:
                break
        def depth(node, key):
            d=0
            while node.val != key:
                node = node.left if key < node.val else node.right
                d += 1
            return d
        return depth(A, B) + depth(A, C)
```
Time and space: O(height) time
**Other ways this can be asked**
- Distance in an ordinary binary tree.
