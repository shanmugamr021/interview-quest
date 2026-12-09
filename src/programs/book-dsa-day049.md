# DSA (Scaler)
order: 21
part: Day 49: Linked list operations

## P: Insert in Linked List
level: easy
tags: book, scaler, dsa, python
Insert a new node with value B at position C (from 0). If C is past the end, add it at the tail.

- Input: the head, a value and a position, as the program takes them.
- Output: the new head.

**Sample input**
```text
1 -> 2
3
0
```
**Sample output**
```text
3 -> 1 -> 2
```
### Solution
```python
class Solution:
    def solve(self, A, B, C):
        dummy = ListNode(0)
        dummy.next = A
        prev = dummy
        while C > 0 and prev.next:
            prev = prev.next
            C -= 1
        node = ListNode(B)
        node.next = prev.next
        prev.next = node
        return dummy.next
```
Time and space: O(position) time
**Other ways this can be asked**
- Insert into a sorted list.
- Insert into a doubly linked list.

## P: Delete in Linked List
level: easy
tags: book, scaler, dsa, python
Delete the B-th node (counting from 0). B is always inside the list.

- Input: the head and a position.
- Output: the new head.

**Sample input**
```text
1 -> 2 -> 3
1
```
**Sample output**
```text
1 -> 3
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        if B == 0:
            return A.next
        prev = A
        for _ in range(B - 1):
            prev = prev.next
        prev.next = prev.next.next
        return A
```
Time and space: O(position) time
**Other ways this can be asked**
- Delete all nodes with a value.
- Delete a node when only that node is given.

## ~P: Reverse Linked List
level: easy
tags: book, scaler, dsa, python
Reverse the list in place, in one pass, and return the new head.

- Input: the head.
- Output: the head of the reversed list.

**Sample input**
```text
1 -> 2 -> 3 -> 4 -> 5
```
**Sample output**
```text
5 -> 4 -> 3 -> 2 -> 1
```
### Solution
```python
class Solution:
    def reverseList(self, A):
        prev = None
        while A:
            nxt = A.next      # remember the rest
            A.next = prev # turn the arrow
            prev = A
            A = nxt
        return prev
```
Dry run for 1 -> 2 -> 3: prev becomes 1, then 2 -> 1, then 3 -> 2 -> 1.
Time and space: O(n) time, O(1) space
**Other ways this can be asked**
- Reverse it recursively.
- Is the list a palindrome?

## P: Copy List
level: easy
tags: book, scaler, dsa, python
Every node has next and also random, which points to any node or None. Make a completely separate copy of the whole list.

- Input: the head of a list with random pointers.
- Output: an independent copy.
### Solution
```python
class Solution:
    def copyRandomList(self, head):
        clone = {None: None}
        node = head
        while node:
            clone[node] = type(head)(node.val if hasattr(node, 'val') else node.label)
            node = node.next
        node = head
        while node:
            clone[node].next = clone[node.next]
            clone[node].random = clone[node.random]
            node = node.next
        return clone[head]
```
The value field may be called val or label in the node class; check the template on Scaler.
Time and space: O(n) time, O(n) space
**Other ways this can be asked**
- Clone a graph.
- Do it with O(1) extra space by weaving nodes.

## P: Remove Duplicates from Sorted List
level: easy
tags: book, scaler, dsa, python
The list is sorted. Keep only one node for every value.

- Input: the head of a sorted list.
- Output: the head without duplicates.

**Sample input**
```text
1 -> 1 -> 2 -> 3 -> 3
```
**Sample output**
```text
1 -> 2 -> 3
```
### Solution
```python
class Solution:
    def deleteDuplicates(self, A):
        node = A
        while node and node.next:
            if node.next.val == node.val:
                node.next = node.next.next
            else:
                node = node.next
        return A
```
**Other ways this can be asked**
- Remove every value that was duplicated.
- The list is not sorted.

## P: Remove Nth Node from List End
level: easy
tags: book, scaler, dsa, python
Remove the B-th node counted from the end. If B is larger than the length, remove the first node.

- Input: the head and number B.
- Output: the new head.

**Sample input**
```text
1 -> 2 -> 3 -> 4 -> 5
2
```
**Sample output**
```text
1 -> 2 -> 3 -> 5
```
### Solution
```python
class Solution:
    def removeNthFromEnd(self, A, B):
        fast = A
        for _ in range(B):
            if not fast:
                return A.next
            fast = fast.next
        if not fast:
            return A.next
        slow = A
        while fast.next:
            slow, fast = slow.next, fast.next
        slow.next = slow.next.next
        return A
```
**Other ways this can be asked**
- Find the middle node.
- Delete the k-th node from the start.

## P: Reverse Link List II
level: easy
tags: book, scaler, dsa, python
Reverse the nodes from position B to position C (1-based), in place and in one pass.

- Input: the head and positions B, C.
- Output: the new head.

**Sample input**
```text
1 -> 2 -> 3 -> 4 -> 5
2
4
```
**Sample output**
```text
1 -> 4 -> 3 -> 2 -> 5
```
### Solution
```python
class Solution:
    def reverseBetween(self, A, B, C):
        dummy = ListNode(0)
        dummy.next = A
        before = dummy
        for _ in range(B - 1):
            before = before.next
        current = before.next
        for _ in range(C - B):
            moved = current.next
            current.next = moved.next
            moved.next = before.next
            before.next = moved
        return dummy.next
```
**Other ways this can be asked**
- Reverse the whole list.
- Swap nodes in pairs.

## P: K reverse linked list
level: easy
tags: book, scaler, dsa, python
Reverse the list in groups of B nodes. The length is a multiple of B.

- Input: the head and group size B.
- Output: the new head.

**Sample input**
```text
1 -> 2 -> 3 -> 4 -> 5 -> 6
2
```
**Sample output**
```text
2 -> 1 -> 4 -> 3 -> 6 -> 5
```
### Solution
```python
class Solution:
    def reverseList(self, A, B):
        dummy = ListNode(0)
        group_prev = dummy
        node = A
        while node:
            prev, first = None, node
            for _ in range(B):
                if not node:
                    break
                nxt = node.next
                node.next = prev
                prev, node = node, nxt
            group_prev.next = prev
            group_prev = first
        return dummy.next
```
**Other ways this can be asked**
- Reverse alternate groups only.
