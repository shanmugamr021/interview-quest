# DSA (Scaler)
order: 21
part: Day 65: Linked list problems

## ~P: Middle element of linked list
level: easy
tags: book, scaler, dsa, python
Return the middle value. With an even number of nodes, take the second of the two middle ones.

- Input: the head.
- Output: the middle value.

**Sample input**
```text
1 -> 2 -> 3 -> 4 -> 5 -> 6
```
**Sample output**
```text
4
```
### Solution
```python
class Solution:
    def solve(self, A):
        slow = fast = A
        while fast and fast.next:
            slow = slow.next
            fast = fast.next.next
        return slow.val
```
Time and space: O(n) time, O(1) space
**Other ways this can be asked**
- Delete the middle node.
- Find the n-th node from the end.

## P: Merge Two Sorted Lists
level: easy
tags: book, scaler, dsa, python
Join two sorted linked lists into one sorted list by re-linking their nodes.

- Input: two sorted lists.
- Output: one sorted list.

**Sample input**
```text
5 -> 8 -> 20
4 -> 11 -> 15
```
**Sample output**
```text
4 -> 5 -> 8 -> 11 -> 15 -> 20
```
### Solution
```python
class Solution:
    def mergeTwoLists(self, A, B):
        dummy = tail = ListNode(0)
        while A and B:
            if A.val <= B.val:
                tail.next, A = A, A.next
            else:
                tail.next, B = B, B.next
            tail = tail.next
        tail.next = A or B
        return dummy.next
```
Time and space: O(n + m) time, O(1) space
**Other ways this can be asked**
- Merge two sorted arrays.
- Merge k sorted lists.

## P: Sort List
level: easy
tags: book, scaler, dsa, python
Sort a linked list in O(n log n).

- Input: the head.
- Output: the sorted list.

**Sample input**
```text
3 -> 4 -> 2 -> 8
```
**Sample output**
```text
2 -> 3 -> 4 -> 8
```
### Solution
```python
class Solution:
    def sortList(self, A):
        if not A or not A.next:
            return A
        slow, fast = A, A.next
        while fast and fast.next:
            slow, fast = slow.next, fast.next.next
        second, slow.next = slow.next, None
        a, b = self.sortList(A), self.sortList(second)
        dummy = tail = ListNode(0)
        while a and b:
            if a.val <= b.val:
                tail.next, a = a, a.next
            else:
                tail.next, b = b, b.next
            tail = tail.next
        tail.next = a or b
        return dummy.next
```
Time and space: O(n log n) time
**Other ways this can be asked**
- Merge sort on a linked list.
- Insertion sort list (O(n²)).

## P: Palindrome List
level: easy
tags: book, scaler, dsa, python
Does the list read the same both ways? Return 1 or 0.

- Input: the head.
- Output: 1 or 0.

**Sample input**
```text
1 -> 2 -> 2 -> 1
```
**Sample output**
```text
1
```
### Solution
```python
class Solution:
    def lPalin(self, A):
        slow = fast = A
        while fast and fast.next:
            slow, fast = slow.next, fast.next.next
        prev = None
        while slow:
            slow.next, prev, slow = prev, slow, slow.next
        while prev:
            if A.val != prev.val:
                return 0
            A, prev = A.next, prev.next
        return 1
```
Time and space: O(n) time, O(1) space
**Other ways this can be asked**
- Palindrome array or string.
- Longest palindromic part of a list.

## P: Swap List Nodes in pairs
level: easy
tags: book, scaler, dsa, python
Swap every two neighbouring nodes by changing links, not values.

- Input: the head.
- Output: the new head.

**Sample input**
```text
1 -> 2 -> 3 -> 4
```
**Sample output**
```text
2 -> 1 -> 4 -> 3
```
### Solution
```python
class Solution:
    def swapPairs(self, A):
        dummy = ListNode(0)
        dummy.next = A
        prev = dummy
        while prev.next and prev.next.next:
            a = prev.next
            b = a.next
            a.next = b.next
            b.next = a
            prev.next = b
            prev = a
        return dummy.next
```
Time and space: O(n) time, O(1) space
**Other ways this can be asked**
- Reverse in groups of k.
- Swap the k-th node from both ends.

## P: Add Two Numbers as Lists
level: easy
tags: book, scaler, dsa, python
Two numbers are stored as lists of digits, ones digit first. Return their sum in the same form.

- Input: two lists of digits.
- Output: the sum as a list.

**Sample input**
```text
2 -> 4 -> 3
5 -> 6 -> 4
```
**Sample output**
```text
7 -> 0 -> 8
```
### Solution
```python
class Solution:
    def addTwoNumbers(self, A, B):
        dummy = tail = ListNode(0)
        carry = 0
        while A or B or carry:
            if A:
                carry += A.val
                A = A.next
            if B:
                carry += B.val
                B = B.next
            tail.next = ListNode(carry % 10)
            tail = tail.next
            carry //= 10
        return dummy.next
```
Time and space: O(n) time
**Other ways this can be asked**
- Digits stored most significant first.
- Add two binary strings.

## P: Longest Palindromic List
level: easy
tags: book, scaler, dsa, python
Find the length of the longest palindrome made of consecutive nodes, using O(1) memory.

- Input: the head.
- Output: the longest palindrome length.

**Sample input**
```text
2 -> 3 -> 3 -> 3
```
**Sample output**
```text
3
```
### Solution
```python
class Solution:
    def solve(self, A):
        def common(a, b):
            n=0
            while a and b and a.val == b.val:
                n += 1
                a, b = a.next, b.next
            return n
        prev, node, best = None, A, 0
        while node:
            ahead = node.next
            node.next = prev
            best = max(best, 2 * common(prev, ahead) + 1, 2 * common(node, ahead))
            prev, node = node, ahead
        return best
```
Time and space: O(n²) time, O(1) space
**Other ways this can be asked**
- Is the whole list a palindrome?
