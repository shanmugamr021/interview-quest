# DSA (AlgoDaily)
order: 25
part: Linked lists

## P: Union of Linked Lists
level: medium
tags: algodaily, dsa, python, linked list, set
Return a linked list with every distinct value found in either of two linked lists.

*Same topic as the AlgoDaily book, page 343. Written fresh here, not copied.*

### Solution
```python
class ListNode:
    def __init__(self, val, next=None):
        self.val, self.next = val, next

def build(vals):
    head = None
    for v in reversed(vals):
        head = ListNode(v, head)
    return head

def to_list(h):
    out = []
    while h:
        out.append(h.val); h = h.next
    return out

def union(a, b):
    seen, vals = set(), []
    for h in (a, b):
        while h:
            if h.val not in seen:
                seen.add(h.val); vals.append(h.val)
            h = h.next
    return build(vals)

print(to_list(union(build([1, 2, 3]), build([3, 4, 1]))))  # [1, 2, 3, 4]
```
A set remembers what is already in the result. O(n + m) time and space. Without extra space you would sort both lists first and merge.

## P: Delete Nodes From A Linked List
level: easy
tags: algodaily, dsa, python, linked list, dummy node
Remove every node that holds a given value from a linked list.

*Same topic as the AlgoDaily book, page 350. Written fresh here, not copied.*

### Solution
```python
class ListNode:
    def __init__(self, val, next=None):
        self.val, self.next = val, next

def remove_all(head, target):
    dummy = ListNode(0, head)
    cur = dummy
    while cur.next:
        if cur.next.val == target:
            cur.next = cur.next.next
        else:
            cur = cur.next
    return dummy.next

h = ListNode(1, ListNode(2, ListNode(1, ListNode(3))))
h = remove_all(h, 1)
out = []
while h:
    out.append(h.val); h = h.next
print(out)  # [2, 3]
```
A dummy node in front removes the special case of deleting the head. O(n), O(1) space.

## P: Linked List to Binary Search Tree
level: medium
tags: algodaily, dsa, python, linked list, tree, recursion
Turn a sorted linked list into a height-balanced binary search tree.

*Same topic as the AlgoDaily book, page 368. Written fresh here, not copied.*

### Solution
```python
class ListNode:
    def __init__(self, val, next=None):
        self.val, self.next = val, next

class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right

def list_to_bst(head):
    vals = []
    while head:
        vals.append(head.val); head = head.next
    def build(lo, hi):
        if lo > hi:
            return None
        mid = (lo + hi) // 2
        return TreeNode(vals[mid], build(lo, mid - 1), build(mid + 1, hi))
    return build(0, len(vals) - 1)

def inorder(t):
    return inorder(t.left) + [t.val] + inorder(t.right) if t else []

h = ListNode(1, ListNode(2, ListNode(3, ListNode(4, ListNode(5)))))
t = list_to_bst(h)
print(t.val, inorder(t))  # 3 [1, 2, 3, 4, 5]
```
Copy to an array, pick the middle as root, recurse on each half. O(n). To avoid the copy, build bottom up while advancing the list pointer in inorder.
