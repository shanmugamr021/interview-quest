# DSA (Scaler)
order: 21
part: Day 54: Binary search trees

## P: Search in BST
level: easy
tags: book, scaler, dsa, python
Return 1 if value B is in the BST, else 0.

- Input: the root and a value B.
- Output: 1 if found, else 0.

**Sample input**
```text
tree[8, 6, 21, 1, 7]
7
```
**Sample output**
```text
1
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        while A:
            if A.val == B:
                return 1
            A = A.left if B < A.val else A.right
        return 0
```
Time and space: O(height) time
**Other ways this can be asked**
- Insert a value into a BST.
- Find the closest value.

## P: Sorted Array To Balanced BST
level: easy
tags: book, scaler, dsa, python
Turn a sorted array into a height-balanced BST.

- Input: a sorted array.
- Output: the root of a height balanced BST.

**Sample input**
```text
[1, 2, 3, 5, 10]
```
**Sample output**
```text
tree[3, 1, 5, -, 2, -, 10]
```
### Solution
```python
class Solution:
    def sortedArrayToBST(self, A):
        def build(low, high):
            if low > high:
                return None
            mid = (low + high) // 2
            node = TreeNode(A[mid])
            node.left = build(low, mid - 1)
            node.right = build(mid + 1, high)
            return node
        return build(0, len(A) - 1)
```
Time and space: O(n) time
**Other ways this can be asked**
- Sorted linked list to BST.
- Balance an unbalanced BST.

## ~P: Valid Binary Search Tree
level: easy
tags: book, scaler, dsa, python
Return 1 if the tree is a BST, else 0.

- Input: the root.
- Output: 1 if it is a BST, else 0.

**Sample input**
```text
tree[2, 1, 3]
```
**Sample output**
```text
1
```
### Solution
```python
class Solution:
    def isValidBST(self, A):
        stack = [(A, float('-inf'), float('inf'))]
        while stack:
            node, low, high = stack.pop()
            if not node:
                continue
            if not low < node.val < high:
                return 0
            stack.append((node.left, low, node.val))
            stack.append((node.right, node.val, high))
        return 1
```
Time and space: O(n) time
**Other ways this can be asked**
- Check with inorder traversal.
- Recover a BST with two swapped nodes.

## P: Delete a node in BST
level: easy
tags: book, scaler, dsa, python
Delete value B from the BST and return the tree. A node with two children is replaced by its inorder predecessor (the biggest value on its left).

- Input: the root and a value B.
- Output: the root after deletion.

**Sample input**
```text
tree[15, 12, 20, 10, 14, 16, 27]
15
```
**Sample output**
```text
tree[14, 12, 20, 10, -, 16, 27]
```
### Solution
```text
                 delete 12
                                               15
                                  12                   20
                 10                   14           16       27
                 its predecessor 10 moves up
                                               15
                                  10                   20
                                      14           16       27
Idea: three cases: no left child, no right child, or both.
```
```text
class Solution:
       def solve(self, A, B):
               if not A:
                      return None
               if B < A.val:
                      A.left = self.solve(A.left, B)
               elif B > A.val:
                      A.right = self.solve(A.right, B)
               else:
                      if not A.left:
                             return A.right
                      if not A.right:
                             return A.left
                      pred = A.left
          while pred.right:
                 pred = pred.right
          A.val = pred.val
          A.left = self.solve(A.left, pred.val)
   return A
```
Time and space: O(height) time
**Other ways this can be asked**
- Delete all values outside a range.
- What replaces a node with two children?

## P: Two Sum BST
level: easy
tags: book, scaler, dsa, python
Return 1 if two different nodes add up to B, else 0.

- Input: the root and target B.
- Output: 1 or 0.

**Sample input**
```text
tree[10, 9, 20]
19
```
**Sample output**
```text
1
```
### Solution
```python
class Solution:
    def t2Sum(self, A, B):
        seen = set()
        stack = [A]
        while stack:
            node = stack.pop()
            if not node:
                continue
            if B - node.val in seen:
                return 1
            seen.add(node.val)
            stack.append(node.left)
            stack.append(node.right)
        return 0
```
**Other ways this can be asked**
- Use two inorder iterators for O(height) space.
- Find three nodes with a given sum.

## P: Check for BST with One Child
level: easy
tags: book, scaler, dsa, python
Could this list be the preorder of a BST in which every non-leaf node has exactly one child? Return "YES" or "NO".

- Input: a preorder list.
- Output: "YES" or "NO".

**Sample input**
```text
[4, 10, 5, 8]
```
**Sample output**
```text
'YES'
```
### Solution
```python
class Solution:
    def solve(self, A):
        low, high = float('-inf'), float('inf')
        for i in range(len(A) - 1):
            if not low < A[i + 1] < high:
                return "NO"
            if A[i + 1] > A[i]:
                low = A[i]
            else:
                high = A[i]
        return "YES"
```
**Other ways this can be asked**
- Can a list be the preorder of any BST?
- Build the BST from preorder.

## P: BST nodes in a range
level: easy
tags: book, scaler, dsa, python
Count the nodes with values between B and C, inclusive.

- Input: the root and the range B, C.
- Output: the count.

**Sample input**
```text
tree[8, 6, 21, 1, 7]
2
20
```
**Sample output**
```text
3
```
### Solution
```python
class Solution:
    def solve(self, A, B, C):
        if not A:
            return 0
        if A.val < B:
            return self.solve(A.right, B, C)
        if A.val > C:
            return self.solve(A.left, B, C)
        return 1 + self.solve(A.left, B, C) + self.solve(A.right, B, C)
```
**Other ways this can be asked**
- Sum of values in the range.
