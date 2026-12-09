# DSA (Scaler)
order: 21
part: Day 71: Heaps

## P: Heap Queries
level: hard
tags: book, scaler, dsa, python
Start with an empty min heap. Query [1, -1] pops the smallest (answer -1 if empty). Query [2, Q] inserts Q. Return the answers of all pops.

- Input: a list of queries.
- Output: the popped values.

**Sample input**
```text
[[1, -1], [2, 2], [2, 1], [1, -1]]
```
**Sample output**
```text
[-1, 1]
```
### Solution
```python
import heapq
class Solution:
    def solve(self, A):
        heap, result = [], []
        for p, q in A:
            if p == 1:
                result.append(heapq.heappop(heap) if heap else -1)
            else:
                heapq.heappush(heap, q)
        return result
```
Time and space: O(q log q) time
**Other ways this can be asked**
- Implement a priority queue.
- Max heap version.

## P: Build a Heap
level: hard
tags: book, scaler, dsa, python
Rearrange the array into a min heap.

- Input: an array A.
- Output: a valid min heap.

**Sample input**
```text
[5, 13, -2, 11, 27, 31, 0, 19]
```
**Sample output**
```text
[-2, 11, 0, 13, 27, 31, 5, 19]
```
### Solution
```text
                 before
                                               5
                                13                -2
                       11           27
                 after                     -2
                                11                5
                 13                 27
Idea: sift down every parent, starting from the last one. This is O(n). More than one answer
can be a valid heap; if Scaler's check wants its own order, follow the steps below, not a full
sort.
```
```text
class Solution:
       def buildHeap(self, A):
               A = list(A)
               n = len(A)
               for start in range(n // 2 - 1, -1, -1):
                      i = start
                      while 2 * i + 1 < n:
                             child = 2 * i + 1
                             if child + 1 < n and A[child + 1] < A[child]:
                                     child += 1
                             if A[i] <= A[child]:
                                     break
                             A[i], A[child] = A[child], A[i]
                 i = child
   return A
```
Time and space: O(n) time
**Other ways this can be asked**
- Heap sort.
- Check whether an array is a heap.

## P: Connect ropes
level: easy
tags: book, scaler, dsa, python
Joining two ropes costs the sum of their lengths. Join all ropes at the least total cost.

- Input: rope lengths A.
- Output: the minimum total cost.

**Sample input**
```text
[1, 2, 3, 4, 5]
```
**Sample output**
```text
33
```
### Solution
```python
import heapq
class Solution:
    def solve(self, A):
        heap = list(A)
        heapq.heapify(heap)
        cost = 0
        while len(heap) > 1:
            s = heapq.heappop(heap) + heapq.heappop(heap)
            cost += s
            heapq.heappush(heap, s)
        return cost
```
Dry run: 1+2=3, 3+3=6, 4+5=9, 6+9=15. Total 33.
Time and space: O(n log n) time
**Other ways this can be asked**
- Optimal file merge.
- Huffman coding cost.

## P: Minimum largest element
level: easy
tags: book, scaler, dsa, python
Do B operations. Each adds an element's original value to it. Make the final largest element as small as possible.

- Input: array A and operation count B.
- Output: the smallest possible maximum.

**Sample input**
```text
[1, 2, 3, 4]
3
```
**Sample output**
```text
4
```
### Solution
```python
import heapq
class Solution:
    def solve(self, A, B):
        heap = [(x * 2, x) for x in A]
        heapq.heapify(heap)
        largest = max(A)
        for _ in range(B):
            value, original = heapq.heappop(heap)
            largest = max(largest, value)
            heapq.heappush(heap, (value + original, original))
        return largest
```
Time and space: O(n + B log n) time
**Other ways this can be asked**
- Schedule B jobs to workers to finish early.
- Binary search on the answer instead.

## P: Misha and Candies
level: medium
tags: book, scaler, dsa, python
Take the box with the fewest candies (only if it has at most B). Misha eats half (rounded down) and moves the rest to the next smallest box. Count the candies eaten.

- Input: boxes A and limit B.
- Output: candies eaten.

**Sample input**
```text
[3, 2, 3]
4
```
**Sample output**
```text
2
```
### Solution
```python
import heapq
class Solution:
    def solve(self, A, B):
        heap = list(A)
        heapq.heapify(heap)
        eaten = 0
        while heap and heap[0] <= B:
            box = heapq.heappop(heap)
            eaten += box // 2
            if heap:
                heapq.heappush(heap, heapq.heappop(heap) + box - box // 2)
        return eaten
```
Time and space: O(n log n + total pops)
**Other ways this can be asked**
- Last stone weight.
- Connect ropes (Day 71).

## P: Maximum array sum after B negations
level: easy
tags: book, scaler, dsa, python
Flip the sign of some element exactly B times (the same one may be chosen again). Make the sum as large as possible.

- Input: array A and number B.
- Output: the maximum sum.

**Sample input**
```text
[24, -68, -29, -9, 84]
4
```
**Sample output**
```text
196
```
### Solution
```python
import heapq
class Solution:
    def solve(self, A, B):
        heap = list(A)
        heapq.heapify(heap)
        for _ in range(B):
            heapq.heappush(heap, -heapq.heappop(heap))
        return sum(heap)
```
Time and space: O(n + B log n) time
**Other ways this can be asked**
- Minimum sum after B negations.
