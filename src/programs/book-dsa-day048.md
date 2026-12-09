# DSA (Scaler)
order: 21
part: Day 48: Linked lists

## P: Print Linked List
level: easy
tags: book, scaler, dsa, python
You get the head of a linked list. Print all values separated by spaces (a space after the last one too), then a new line.

- Input: the head of a list.
- Output: the values, printed.

**Sample input**
```text
1 -> 2 -> 3
```
**Sample output**
```text
123
```
### Solution
```python
class Solution:
    def solve(self, A):
        while A:
            print(A.val, end=" ")
            A = A.next
        print()
```
Time and space: O(n) time
**Other ways this can be asked**
- Print it backwards.
- Count the nodes.

## P: Kth Node in a List
level: easy
tags: book, scaler, dsa, python
Return the value of the node at index k (counting from 0), or -1 if the list is shorter.

- Input: the head and k (0-based, as in the program).
- Output: the value of that node.

**Sample input**
```text
1 -> 2 -> 3
1
```
**Sample output**
```text
2
```
### Solution
k=2
```python
class Solution:
    def solve(self, A, k):
        while A and k > 0:
            A = A.next
            k -= 1
        return A.val if A else -1
```
Time and space: O(k) time
**Other ways this can be asked**
- K-th node from the end.
