# DSA (Scaler)
order: 21
part: Day 79: Knapsack problems

## P: Coin Sum Infinite
level: easy
tags: book, scaler, dsa, python
In how many ways can coins A (unlimited supply) make the sum B? Order does not matter. Answer modulo 10^6+7.

- Input: coins A and sum B.
- Output: the number of ways.

**Sample input**
```text
[1, 2, 3]
4
```
**Sample output**
```text
4
```
### Solution
```python
class Solution:
    def coinchange2(self, A, B):
        dp = [1] + [0] * B
        for coin in A:
            for s in range(coin, B + 1):
                dp[s] = (dp[s] + dp[s - coin]) % 1000007
        return dp[B]
```
Time and space: O(n x B) time
**Other ways this can be asked**
- Count ordered ways instead.
- Minimum number of coins.

## P: Cutting a Rod
level: easy
tags: book, scaler, dsa, python
A[i] is the price of a piece of length i + 1. Cut a rod of length N for the most money.

- Input: prices by length.
- Output: the most money.

**Sample input**
```text
[3, 4, 1, 6, 2]
```
**Sample output**
```text
15
```
### Solution
```python
class Solution:
    def solve(self, A):
        n = len(A)
        dp = [0] * (n + 1)
        for length in range(1, n + 1):
            dp[length] = max(A[c - 1] + dp[length - c] for c in range(1, length + 1))
        return dp[n]
```
Time and space: O(N²) time
**Other ways this can be asked**
- Unbounded knapsack.
- Also return the pieces.

## P: 0-1 Knapsack II
level: easy
tags: book, scaler, dsa, python
0-1 knapsack where the capacity and weights are huge but the values are small.

- Input: values A, weights B, capacity C.
- Output: the best total value.

**Sample input**
```text
[6, 10, 12]
[10, 20, 30]
50
```
**Sample output**
```text
22
```
### Solution
```python
class Solution:
    def solve(self, A, B, C):
        total = sum(A)
        dp = [0] + [float('inf')] * total
        for value, weight in zip(A, B):
            for v in range(total, value - 1, -1):
                if dp[v - value] + weight < dp[v]:
                    dp[v] = dp[v - value] + weight
        return max(v for v in range(total + 1) if dp[v] <= C)
```
Time and space: O(n x total value) time
**Other ways this can be asked**
- Swap the DP roles of value and weight.
- Meet in the middle for tiny n.

## P: Distinct Subsequences
level: easy
tags: book, scaler, dsa, python
In how many ways can string B be obtained from A by deleting characters? Answer modulo 10^9+7.

- Input: strings A and B.
- Output: the number of ways.

**Sample input**
```text
'rabbbit'
'rabbit'
```
**Sample output**
```text
3
```
### Solution
```python
class Solution:
    def numDistinct(self, A, B):
        ways = [1] + [0] * len(B)
        for c in A:
            for j in range(len(B), 0, -1):
                if B[j - 1] == c:
                    ways[j] = (ways[j] + ways[j - 1]) % 1000000007
        return ways[len(B)]
```
Time and space: O(len A x len B) time
**Other ways this can be asked**
- Is B a subsequence of A?
- Longest common subsequence.

## P: Let's Party
level: easy
tags: book, scaler, dsa, python
Each of A people parties alone or in a pair. Count the ways, modulo 10003.

- Input: number of people A.
- Output: the number of ways.

**Sample input**
```text
5
```
**Sample output**
```text
26
```
### Solution
```python
class Solution:
    def solve(self, A):
        before, current = 1, 1
        for n in range(2, A + 1):
            before, current = current, (current + (n - 1) * before) % 10003
        return current
```
Time and space: O(A) time
**Other ways this can be asked**
- Friends pairing problem.
- Telephone numbers (involutions).

## P: Length of Longest Fibonacci Subsequence
level: easy
tags: book, scaler, dsa, python
Find the longest subsequence of the increasing array A in which each term is the sum of the two before it (at least 3 terms), else 0.

- Input: increasing array A.
- Output: the longest length or 0.

**Sample input**
```text
[1, 2, 3, 4, 5, 6, 7, 8]
```
**Sample output**
```text
5
```
### Solution
```python
class Solution:
    def solve(self, A):
        index = {v: i for i, v in enumerate(A)}
        length, best = {}, 0
        for k in range(len(A)):
            for j in range(k):
                i = index.get(A[k] - A[j])
                if i is not None and i < j:
                    length[j, k] = length.get((i, j), 2) + 1
                    best = max(best, length[j, k])
        return best
```
Time and space: O(n²) time
**Other ways this can be asked**
- Longest arithmetic subsequence.
