# DSA (Scaler)
order: 21
part: Day 78: Knapsack

## P: Fractional Knapsack
level: easy
tags: book, scaler, dsa, python
Items have values A and weights B; the bag holds weight C. You may take part of an item. Return floor(best value × 100).

- Input: values A, weights B, capacity C.
- Output: floor(best value x 100).

**Sample input**
```text
[60, 100, 120]
[10, 20, 30]
50
```
**Sample output**
```text
24000
```
### Solution
```python
from fractions import Fraction
class Solution:
    def solve(self, A, B, C):
        items = sorted(zip(A, B), key=lambda x: x[0] / x[1], reverse=True)
        total = Fraction(0)
        for value, weight in items:
            take = min(weight, C)
            total += Fraction(value * take, weight)
            C -= take
            if C == 0:
                break
        return int(total * 100)
```
Time and space: O(n log n) time
**Other ways this can be asked**
- Fill a truck with the most valuable cargo.
- Why greedy fails for 0/1 knapsack.

## P: 0-1 Knapsack
level: medium
tags: book, scaler, dsa, python
The same, but each item is taken whole or not at all.

- Input: values A, weights B, capacity C.
- Output: the best total value.

**Sample input**
```text
[60, 100, 120]
[10, 20, 30]
50
```
**Sample output**
```text
220
```
### Solution
```python
class Solution:
    def solve(self, A, B, C):
        dp = [0] * (C + 1)
        for value, weight in zip(A, B):
            for w in range(C, weight - 1, -1):
                dp[w] = max(dp[w], dp[w - weight] + value)
        return dp[C]
```
Dry run for values [60,100,120], weights [10,20,30], capacity 50: the best is 100 + 120 =
```python
220.
```
Time and space: O(n x C) time, O(C) space
**Other ways this can be asked**
- Subset sum.
- Partition equal subset sum.

## P: Unbounded Knapsack
level: easy
tags: book, scaler, dsa, python
Capacity A, values B, weights C. Each item can be used any number of times.

- Input: capacity A, values B, weights C.
- Output: the best total value.

**Sample input**
```text
10
[5]
[10]
```
**Sample output**
```text
5
```
### Solution
```python
class Solution:
    def solve(self, A, B, C):
        dp = [0] * (A + 1)
        for value, weight in zip(B, C):
            for w in range(weight, A + 1):
                dp[w] = max(dp[w], dp[w - weight] + value)
        return dp[A]
```
Time and space: O(A x n) time
**Other ways this can be asked**
- Rod cutting.
- Coin change.

## P: Tushar's Birthday Party
level: medium
tags: book, scaler, dsa, python
Friends have eating capacities A. Dish j fills B[j] and costs C[j]; each dish can be ordered any number of times. Every friend must reach exactly their capacity. Find the minimum total cost.

- Input: capacities A, fill values B, costs C.
- Output: the minimum total cost.

**Sample input**
```text
[4, 6]
[1, 3]
[5, 3]
```
**Sample output**
```text
14
```
### Solution
```python
class Solution:
    def solve(self, A, B, C):
        top = max(A)
        cost = [0] + [float('inf')] * top
        for fill, price in zip(B, C):
            for w in range(fill, top + 1):
                cost[w] = min(cost[w], cost[w - fill] + price)
        return sum(cost[c] for c in A)
```
Time and space: O(max capacity x dishes + friends)
**Other ways this can be asked**
- Coin change with minimum cost.
- Unbounded knapsack.

## P: Ways to send the signal
level: easy
tags: book, scaler, dsa, python
A row of A lights; no two neighbouring lights may both be on. Count the patterns, modulo 10^9+7.

- Input: number of lights A.
- Output: the number of safe patterns.

**Sample input**
```text
3
```
**Sample output**
```text
5
```
### Solution
```python
class Solution:
    def solve(self, A):
        off, on = 1, 1
        for _ in range(A - 1):
            off, on = (off + on) % 1000000007, off
        return (off + on) % 1000000007
```
Time and space: O(A) time
**Other ways this can be asked**
- Binary strings with no two 1s together.
- Paint fence without adjacent colours.

## P: Buying Candies
level: easy
tags: book, scaler, dsa, python
Packet i has A[i] candies of sweetness B[i] and costs C[i]. Packets can be bought any number of times. With D money, find the largest total sweetness.

- Input: arrays A, B, C and money D.
- Output: the maximum sweetness.

**Sample input**
```text
[1, 2, 3]
[2, 2, 10]
[2, 3, 9]
8
```
**Sample output**
```text
10
```
### Solution
```python
class Solution:
    def solve(self, A, B, C, D):
        best = [0] * (D + 1)
        for count, sweet, cost in zip(A, B, C):
            for money in range(cost, D + 1):
                best[money] = max(best[money], best[money - cost] + count * sweet)
        return best[D]
```
Time and space: O(n x D) time, O(D) space
**Other ways this can be asked**
- Rod cutting.
