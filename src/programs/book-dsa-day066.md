# DSA (Scaler)
order: 21
part: Day 66: Linked list design

## P: Intersection of Linked Lists
level: easy
tags: book, scaler, dsa, python
Two lists may join and share the same tail. Return the first shared node, or None. Do not change the lists.

- Input: two heads.
- Output: the first shared node or None.
### Solution
```python
class Solution:
    def getIntersectionNode(self, A, B):
        a, b = A, B
        while a is not b:
            a = a.next if a else B
            b = b.next if b else A
        return a
```
Time and space: O(n + m) time, O(1) space
**Other ways this can be asked**
- First common ancestor with parent pointers.
- Detect where a loop starts.

## P: Remove Loop from Linked List
level: easy
tags: book, scaler, dsa, python
Some node's next points back to an earlier node. Cut that link and return the head.

- Input: the head of a list with a loop.
- Output: the same list ending properly.

**Sample input**
```text
1 -> 2 -> 3 -> 4 -> ...
```
**Sample output**
```text
1 -> 2 -> 3 -> 4
```
### Solution
```python
class Solution:
    def solve(self, A):
        slow = fast = A
        while fast and fast.next:
            slow, fast = slow.next, fast.next.next
            if slow is fast:
                break
        else:
            return A          # no loop
        start = A
        while start is not slow:
            start, slow = start.next, slow.next
        last = start
        while last.next is not start:
            last = last.next
        last.next = None
        return A
```
Time and space: O(n) time, O(1) space
**Other ways this can be asked**
- Does the list have a cycle?
- Length of the loop.

## ~P: LRU Cache
level: easy
tags: book, scaler, dsa, python
Build a cache with a size limit. get(key) returns the value or -1. set(key, value) stores it; if the cache is full, first remove the key used least recently.

- Input: a capacity, then get and set calls.
- Output: the answers of get.

**Sample input**
```text
create(2), set(1, 10), set(5, 12), get(5), get(1), set(6, 14), get(5)
```
**Sample output**
```text
[12, 10, -1]
```
### Solution
```python
from collections import OrderedDict
class LRUCache:
    def __init__(self, capacity):
        self.cap = capacity
        self.data = OrderedDict()
    def get(self, key):
        if key not in self.data:
            return -1
        self.data.move_to_end(key)
        return self.data[key]
    def set(self, key, value):
        if key in self.data:
            self.data.move_to_end(key)
        elif len(self.data) == self.cap:
            self.data.popitem(last=False)
        self.data[key] = value
```
In an interview, say that this is a hash map plus a doubly linked list, giving O(1) for both
operations.
Time and space: O(1) per operation
**Other ways this can be asked**
- LFU cache.
- Build it with a doubly linked list and a hash map.

## P: Reorder List
level: easy
tags: book, scaler, dsa, python
Reorder first, last, second, second last, and so on, in place.

- Input: the head.
- Output: the reordered list.

**Sample input**
```text
1 -> 2 -> 3 -> 4 -> 5
```
**Sample output**
```text
1 -> 5 -> 2 -> 4 -> 3
```
### Solution
```python
class Solution:
    def reorderList(self, A):
        slow, fast = A, A
        while fast.next and fast.next.next:
            slow, fast = slow.next, fast.next.next
        second, slow.next = slow.next, None
        prev = None
        while second:
            nxt = second.next
            second.next = prev
            prev, second = second, nxt
        first = A
        while prev:
            a, b = first.next, prev.next
            first.next = prev
            prev.next = a
            first, prev = a, b
        return A
```
Time and space: O(n) time, O(1) space
**Other ways this can be asked**
- Weave two separate lists.
- Rearrange odd positions before even.

## P: Partition List
level: easy
tags: book, scaler, dsa, python
Put all nodes smaller than B before the others, keeping the original order inside each group.

- Input: the head and value B.
- Output: the partitioned list.

**Sample input**
```text
1 -> 4 -> 3 -> 2 -> 5 -> 2
3
```
**Sample output**
```text
1 -> 2 -> 2 -> 4 -> 3 -> 5
```
### Solution
```python
class Solution:
    def partition(self, A, B):
        small = s = ListNode(0)
        large = g = ListNode(0)
        while A:
            if A.val < B:
                s.next = A
                s=A
            else:
                g.next = A
                g=A
            A = A.next
        g.next = None
        s.next = large.next
        return small.next
```
Time and space: O(n) time, O(1) space
**Other ways this can be asked**
- Separate odd and even valued nodes.
- Three-way partition of a list.

## P: Flatten a linked list
level: easy
tags: book, scaler, dsa, python
Each node of the main list (right) heads a sorted list going down. Merge everything into one sorted down list.

- Input: the head of the grid-like list.
- Output: one sorted list through down pointers.
### Solution
```python
import heapq
class Solution:
    def flatten(self, root):
        heap, node, i = [], root, 0
        while node:
            heap.append((node.val, i, node))
            node, i = node.right, i + 1
        heapq.heapify(heap)
        head = tail = None
        while heap:
            _, i, node = heapq.heappop(heap)
            if node.down:
                heapq.heappush(heap, (node.down.val, i, node.down))
            node.right = None
            if tail:
                tail.down = node
            else:
                head = node
            tail = node
        return head
```
Time and space: O(N log k) time
**Other ways this can be asked**
- Merge k sorted lists.
