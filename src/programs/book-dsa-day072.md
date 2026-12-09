# DSA (Scaler)
order: 21
part: Day 72: Heaps and greedy

## P: Finish Maximum Jobs
level: easy
tags: book, scaler, dsa, python
Jobs have start times A and finish times B. You can do one at a time. How many can you finish?

- Input: start times A and finish times B.
- Output: the maximum number of jobs.

**Sample input**
```text
[1, 5, 7, 1]
[7, 8, 8, 8]
```
**Sample output**
```text
2
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        end = float('-inf')
        count = 0
        for finish, start in sorted(zip(B, A)):
            if start >= end:
                count += 1
                end = finish
        return count
```
Time and space: O(n log n) time
**Other ways this can be asked**
- Activity selection.
- Fewest intervals to remove.

## P: Seats
level: easy
tags: book, scaler, dsa, python
In the string, x is a taken seat and . is empty. Move people one seat per jump until they all sit together. Return the fewest jumps, modulo 10^7+3.

- Input: a string of x and dots.
- Output: the fewest jumps.

**Sample input**
```text
'....x..xx...x..'
```
**Sample output**
```text
5
```
### Solution
```python
class Solution:
    def seats(self, A):
        people = [i for i, c in enumerate(A) if c == 'x']
        if not people:
            return 0
        shifted = [p - k for k, p in enumerate(people)]
        mid = shifted[len(shifted) // 2]
        return sum(abs(s - mid) for s in shifted) % 10000003
```
Time and space: O(n) time
**Other ways this can be asked**
- Minimum swaps to group all 1s.
- Best meeting point on a line.

## P: Running Median
level: easy
tags: book, scaler, dsa, python
Numbers arrive one by one. After each, give the median of all so far. With an even count, take the lower of the two middle values.

- Input: numbers in arrival order.
- Output: the median after each.

**Sample input**
```text
[5, 17, 100, 11]
```
**Sample output**
```text
[5, 5, 17, 11]
```
### Solution
```python
import heapq
class Solution:
    def solve(self, A):
        low, high, result = [], [], []
        for x in A:
            heapq.heappush(low, -x)
            heapq.heappush(high, -heapq.heappop(low))
            if len(high) > len(low):
                heapq.heappush(low, -heapq.heappop(high))
            result.append(-low[0])
        return result
```
Time and space: O(n log n) time
**Other ways this can be asked**
- Median from a data stream.
- Sliding window median.

## P: AI Coding: task-scheduler and heaps-greedy
level: hard
tags: book, scaler, dsa, python
Two interactive Scaler "AI Coding Challenges". Their task text appears only after pressing Start Coding, which I did not do. How to prepare: know how to schedule tasks by priority with a heap.
### Solution
```python
import heapq
tasks = []
heapq.heappush(tasks, (2, "write"))    # (priority, name)
heapq.heappush(tasks, (1, "fix bug"))
while tasks:
    priority, name = heapq.heappop(tasks)
    print(priority, name)
```
**Other ways this can be asked**
- Schedule tasks by priority with a heap.
- Extend the scheduler with deadlines or cooldowns.

## P: Assign Mice to Holes
level: easy
tags: book, scaler, dsa, python
Mice at positions A must go into holes at positions B, one mouse per hole. A step takes 1 minute. Make the time for the last mouse as small as possible.

- Input: mice positions A and hole positions B.
- Output: the minimum time.

**Sample input**
```text
[-4, 2, 3]
[0, -2, 4]
```
**Sample output**
```text
2
```
### Solution
```python
class Solution:
    def mice(self, A, B):
        return max(abs(m - h) for m, h in zip(sorted(A), sorted(B)))
```
Time and space: O(n log n) time
**Other ways this can be asked**
- Match workers to bikes on a line.
- Pair students to seats with least total moves.

## P: Ways to form Max Heap
level: easy
tags: book, scaler, dsa, python
How many different max heaps can be made from A distinct numbers? Answer modulo 10^9+7.

- Input: a number A.
- Output: the number of max heaps.

**Sample input**
```text
4
```
**Sample output**
```text
3
```
### Solution
```python
class Solution:
    def solve(self, A):
        MOD = 1000000007
        C = [[1]]
        for n in range(1, A + 1):
            row = [1] * (n + 1)
            for r in range(1, n):
                row[r] = (C[n - 1][r - 1] + C[n - 1][r]) % MOD
            C.append(row)
        ways = [1] * (A + 1)
        for n in range(2, A + 1):
            h = n.bit_length() - 1
            half = 1 << (h - 1)
            last = n - (1 << h) + 1
            left = half - 1 + min(last, half)
            ways[n] = C[n - 1][left] * ways[left] % MOD * ways[n - 1 - left] % MOD
        return ways[A]
```
Time and space: O(A²) time
**Other ways this can be asked**
- Count min heaps.
- Count BSTs with A keys.

## P: Another Coin Problem
level: easy
tags: book, scaler, dsa, python
Coins are worth 1, 5, 25, 125, ... Find the fewest coins that make exactly A.

- Input: the price A.
- Output: the fewest coins.

**Sample input**
```text
47
```
**Sample output**
```text
7
```
### Solution
```python
class Solution:
    def solve(self, A):
        coins = 0
        while A:
            coins += A % 5
            A //= 5
        return coins
```
Time and space: O(log A) time
**Other ways this can be asked**
- Coins of powers of 3.
