# DSA (Scaler)
order: 21
part: Day 52: Queues

## P: Queue Using Stacks
level: easy
tags: book, scaler, dsa, python
Build a queue (push, pop, peek, empty) using only stack operations.

- Input: a sequence of queue operations.
- Output: the values returned.

**Sample input**
```text
push(1), push(2), peek(), pop(), empty()
```
**Sample output**
```text
[1, 1, False]
```
### Solution
```python
class UserQueue:
    def __init__(self):
        self.inbox = []
        self.outbox = []
    def push(self, X):
        self.inbox.append(X)
    def peek(self):
        if not self.outbox:
            while self.inbox:
                self.outbox.append(self.inbox.pop())
        return self.outbox[-1]
    def pop(self):
        self.peek()
        return self.outbox.pop()
    def empty(self):
        return not self.inbox and not self.outbox
```
Time and space: amortised O(1) per operation
**Other ways this can be asked**
- Stack using queues.
- Min queue.

## P: Unique Letter
level: easy
tags: book, scaler, dsa, python
Letters are called out one by one. After each call, write down the first letter so far that has appeared only once, or # if there is none.

- Input: a stream of letters.
- Output: for each prefix, the first letter seen only once, or #.

**Sample input**
```text
'abadbc'
```
**Sample output**
```text
'aabbdd'
```
### Solution
```python
from collections import deque
class Solution:
    def solve(self, A):
        count = {}
        q = deque()
        board = []
        for c in A:
            count[c] = count.get(c, 0) + 1
            q.append(c)
            while q and count[q[0]] > 1:
                q.popleft()
            board.append(q[0] if q else '#')
        return "".join(board)
```
Time and space: O(n) time
**Other ways this can be asked**
- First unique character in a string.
- First unique number in a stream.

## P: Parking Ice Cream Truck
level: easy
tags: book, scaler, dsa, python
A lists the customers in each beach section. For every group of B neighbouring sections, report the largest single value in it.

- Input: array A and window size B.
- Output: the maximum of every window.

**Sample input**
```text
[1, 3, -1, -3, 5, 3, 6, 7]
3
```
**Sample output**
```text
[3, 3, 5, 5, 6, 7]
```
### Solution
```python
from collections import deque
class Solution:
    def slidingMaximum(self, A, B):
        q = deque()
        result = []
        for i, x in enumerate(A):
            while q and A[q[-1]] <= x:
                q.pop()
            q.append(i)
            if q[0] <= i - B:
                q.popleft()
            if i >= B - 1:
                result.append(A[q[0]])
        return result or [max(A)]
```
Time and space: O(n) time, O(B) space
**Other ways this can be asked**
- "Sliding window maximum."
- Sliding window minimum.

## P: N integers containing only 1, 2 & 3
level: easy
tags: book, scaler, dsa, python
Return the first A positive integers made only of the digits 1, 2 and 3.

- Input: a number A.
- Output: the first A such integers.

**Sample input**
```text
7
```
**Sample output**
```text
[1, 2, 3, 11, 12, 13, 21]
```
### Solution
```python
from collections import deque
class Solution:
    def solve(self, A):
        queue = deque([1, 2, 3])
        result = []
        while len(result) < A:
            x = queue.popleft()
            result.append(x)
            queue.extend([x * 10 + 1, x * 10 + 2, x * 10 + 3])
        return result
```
**Other ways this can be asked**
- Use only the digits 5 and 6.
- Generate binary numbers from 1 to N.

## P: Sum of min and max
level: easy
tags: book, scaler, dsa, python
For every window of size B, add its minimum and maximum. Return the total modulo 10^9+7.

- Input: array A and window size B.
- Output: the total.

**Sample input**
```text
[2, 5, -1, 7, -3, -1, -2]
4
```
**Sample output**
```text
18
```
### Solution
```python
from collections import deque
class Solution:
    def solve(self, A, B):
        big, small = deque(), deque()
        total = 0
        for i, x in enumerate(A):
            while big and A[big[-1]] <= x:
                big.pop()
            while small and A[small[-1]] >= x:
                small.pop()
            big.append(i)
            small.append(i)
            if big[0] <= i - B:
                big.popleft()
            if small[0] <= i - B:
                small.popleft()
            if i >= B - 1:
                total += A[big[0]] + A[small[0]]
        return total % 1000000007
```
**Other ways this can be asked**
- Sliding window maximum.
