# DSA (Scaler)
order: 21
part: Day 73: More heaps

## P: Ath largest element
level: easy
tags: book, scaler, dsa, python
For each prefix of B, give its A-th largest value, or -1 if it has fewer than A elements.

- Input: number A and array B.
- Output: the A-th largest after each element.

**Sample input**
```text
4
[1, 2, 3, 4, 5, 6]
```
**Sample output**
```text
[-1, -1, -1, 1, 2, 3]
```
### Solution
**Idea:** keep a min heap of the A biggest values seen. Its top is the answer.
A = 2: second largest so far
```python
import heapq
class Solution:
    def solve(self, A, B):
        heap, result = [], []
        for x in B:
            heapq.heappush(heap, x)
            if len(heap) > A:
                heapq.heappop(heap)
            result.append(heap[0] if len(heap) == A else -1)
        return result
```
Time and space: O(n log A) time
**Other ways this can be asked**
- K-th largest in a stream.
- Top K elements.

## P: Merge K Sorted Lists
level: easy
tags: book, scaler, dsa, python
Merge N sorted linked lists into one.

- Input: a list of heads.
- Output: one sorted list.

**Sample input**
```text
[1 -> 10 -> 20, 4 -> 11 -> 13, 3 -> 8 -> 9]
```
**Sample output**
```text
1 -> 3 -> 4 -> 8 -> 9 -> 10 -> 11 -> 13 -> 20
```
### Solution
```python
import heapq
class Solution:
    def mergeKLists(self, A):
        heap = [(node.val, i, node) for i, node in enumerate(A) if node]
        heapq.heapify(heap)
        dummy = tail = ListNode(0)
        while heap:
            _, i, node = heapq.heappop(heap)
            tail.next = tail = node
            if node.next:
                heapq.heappush(heap, (node.next.val, i, node.next))
        return dummy.next
```
Time and space: O(N log k) time
**Other ways this can be asked**
- Merge k sorted arrays.
- Smallest range covering k lists. Flipkart's Challenge in Effective Inventory

## P: Management
level: medium
tags: book, scaler, dsa, python
Item i must be bought at a time not later than A[i] - 1 and gives profit B[i]. Buying takes 1 minute, one item at a time, starting at time 0. Return the maximum profit, modulo 10^9+7.

- Input: deadlines A and profits B.
- Output: the maximum profit.

**Sample input**
```text
[1, 3, 2, 3, 3]
[5, 6, 1, 3, 9]
```
**Sample output**
```text
20
```
### Solution
```python
import heapq
class Solution:
    def solve(self, A, B):
        taken = []
        for deadline, profit in sorted(zip(A, B)):
            heapq.heappush(taken, profit)
            if len(taken) > deadline:
                heapq.heappop(taken)
        return sum(taken) % 1000000007
```
Time and space: O(n log n) time
**Other ways this can be asked**
- Job sequencing with deadlines.
- Course schedule III.

## P: Distribute Candy
level: medium
tags: book, scaler, dsa, python
Children stand in a line with ratings. Each gets at least one candy, and a higher rating than a neighbour means more candies than that neighbour. Find the minimum total.

- Input: ratings A.
- Output: the minimum candies.

**Sample input**
```text
[1, 5, 2, 1]
```
**Sample output**
```text
7
```
### Solution
```python
class Solution:
    def candy(self, A):
        n = len(A)
        c = [1] * n
        for i in range(1, n):
            if A[i] > A[i - 1]:
                c[i] = c[i - 1] + 1
        for i in range(n - 2, -1, -1):
            if A[i] > A[i + 1]:
                c[i] = max(c[i], c[i + 1] + 1)
        return sum(c)
```
Time and space: O(n) time
**Other ways this can be asked**
- Equal ratings need equal candy (variation).
- Children in a circle.

## P: Product of 3
level: easy
tags: book, scaler, dsa, python
For every prefix of A, return the product of its three largest numbers (-1 while there are fewer than three).

- Input: an array A.
- Output: an array of products.

**Sample input**
```text
[1, 2, 3, 4, 5]
```
**Sample output**
```text
[-1, -1, 6, 24, 60]
```
### Solution
```python
import heapq
class Solution:
    def solve(self, A):
        heap, result = [], []
        for x in A:
            heapq.heappush(heap, x)
            if len(heap) > 3:
                heapq.heappop(heap)
            result.append(heap[0] * heap[1] * heap[2] if len(heap) == 3 else -1)
        return result
```
Time and space: O(n) time (heap size is 3)
**Other ways this can be asked**
- K-th largest element in a stream.
- Maximum product of three numbers.

## P: Kth Smallest Element in a Sorted Matrix
level: easy
tags: book, scaler, dsa, python
Rows and columns are sorted. Return the B-th smallest element (duplicates count).

- Input: matrix A and number B.
- Output: the B-th smallest value.

**Sample input**
```text
[[9, 11, 15], [10, 15, 17]]
6
```
**Sample output**
```text
17
```
### Solution
```python
import heapq
class Solution:
    def solve(self, A, B):
        heap = [(row[0], i, 0) for i, row in enumerate(A)]
        heapq.heapify(heap)
        for _ in range(B):
            value, i, j = heapq.heappop(heap)
            if j + 1 < len(A[i]):
                heapq.heappush(heap, (A[i][j + 1], i, j + 1))
        return value
```
Time and space: O(B log rows) time
**Other ways this can be asked**
- Binary search on the value.
