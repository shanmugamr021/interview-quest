# DSA (Scaler)
order: 21
part: Day 19: Prefix sum problems

## P: Sum of Odd indexed elements in a range
level: easy
tags: book, scaler, dsa, python
Same as above, but add the elements at odd indices.

- Input: a list A and queries [L, R].
- Output: the sum of elements at odd indices in each range.

**Sample input**
```text
[1, 2, 3, 4, 5]
[[0, 2], [1, 4]]
```
**Sample output**
```text
[2, 6]
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        p = [0]
        for i, x in enumerate(A):
            p.append(p[-1] + (x if i % 2 == 1 else 0))
        return [p[R + 1] - p[L] for L, R in B]
```
**Other ways this can be asked**
- Use even indices instead.
- Sum of even minus sum of odd in each range.

## P: Even numbers in a range
level: easy
tags: book, scaler, dsa, python
For each query [L, R], count the even numbers in that part of A.

- Input: a list A and queries [L, R].
- Output: how many even values each range holds.

**Sample input**
```text
[1, 2, 3, 4, 5]
[[0, 2], [2, 4]]
```
**Sample output**
```text
[1, 1]
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        p = [0]
        for x in A:
            p.append(p[-1] + (x % 2 == 0))
        return [p[R + 1] - p[L] for L, R in B]
```
**Other ways this can be asked**
- Count primes in each range.
- Count vowels in ranges of a string.

## P: Special Index
level: easy
tags: book, scaler, dsa, python
Count the indices where removing that one element makes the sum at even positions equal the sum at odd positions.

- Input: a list A.
- Output: how many indices make even and odd sums equal after removal.

**Sample input**
```text
[2, 1, 6, 4]
```
**Sample output**
```text
1
```
### Solution
```python
class Solution:
    def solve(self, A):
        right = [sum(A[0::2]), sum(A[1::2])]
        left = [0, 0]
        count = 0
        for i, x in enumerate(A):
            p=i%2
            right[p] -= x
            if left[0] + right[1] == left[1] + right[0]:
                count += 1
            left[p] += x
        return count
```
**Other ways this can be asked**
- "Ways to make a fair array."
- Return the indices themselves.

## P: Closest MinMax
level: easy
tags: book, scaler, dsa, python
Find the length of the shortest subarray holding both the maximum and the minimum of A.

- Input: a list A.
- Output: the length of the shortest subarray holding both the minimum and maximum.

**Sample input**
```text
[1, 2, 3, 1, 3, 4, 6, 4, 6, 3]
```
**Sample output**
```text
4
```
### Solution
```python
class Solution:
    def solve(self, A):
        lo, hi = min(A), max(A)
        if lo == hi:
            return 1
        last_lo = last_hi = -1
        best = len(A)
        for i, x in enumerate(A):
            if x == lo:
                last_lo = i
            if x == hi:
                last_hi = i
            if last_lo >= 0 and last_hi >= 0:
                best = min(best, abs(last_lo - last_hi) + 1)
        return best
```
**Other ways this can be asked**
- Shortest subarray containing two given values.
- Shortest distance between two words in a list. Leaders in an array [Microsoft, Amazon, Adobe,

## P: Goldman Sachs]
level: easy
tags: book, scaler, dsa, python
A leader is strictly greater than every element to its right. The last element is always a leader. Return all leaders.

- Input: an array of distinct integers.
- Output: all leaders (any order).

**Sample input**
```text
[16, 17, 4, 3, 5, 2]
```
**Sample output**
```text
[2, 5, 17]
```
### Solution
```python
class Solution:
    def solve(self, A):
        leaders, best = [], float('-inf')
        for x in reversed(A):
            if x > best:
                leaders.append(x)
                best = x
        return leaders
```
**Other ways this can be asked**
- Replace each element with the greatest element on its right.
- Which buildings see the sunset when it is on the right? Pick from both sides! [Uber, Microsoft, Google,

## P: Flipkart]
level: easy
tags: book, scaler, dsa, python
Remove exactly B elements, each time from the left end or the right end. Find the largest possible sum of the removed elements.

- Input: array A and number B.
- Output: the maximum sum of B removed elements.

**Sample input**
```text
[5, -2, 3, 1, 2]
3
```
**Sample output**
```text
8
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        current = sum(A[:B])
        best = current
        for k in range(1, B + 1):
            current += A[-k] - A[B - k]
            best = max(best, current)
        return best
```
**Other ways this can be asked**
- "Maximum points you can obtain from cards."
- Find the smallest-sum window of length N - B; the answer is total minus that. Best Time to Buy and Sell Stocks I [Amazon,

## P: Microsoft, Google, Flipkart]
level: easy
tags: book, scaler, dsa, python
A[i] is the share price on day i. Buy once and sell once later. Find the maximum profit (0 if no profit is possible). The array may be empty.

- Input: an array of prices.
- Output: the maximum profit from one trade.

**Sample input**
```text
[1, 4, 5, 2, 4]
```
**Sample output**
```text
4
```
### Solution
```python
class Solution:
    def maxProfit(self, A):
        cheapest, best = float('inf'), 0
        for price in A:
            cheapest = min(cheapest, price)
            best = max(best, price - cheapest)
        return best
```
**Other ways this can be asked**
- Find the maximum difference A[j] - A[i] with j > i.
