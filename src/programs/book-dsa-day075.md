# DSA (Scaler)
order: 21
part: Day 75: Dynamic programming 1

## P: Fibonacci Number
level: easy
tags: book, scaler, dsa, python
Return the A-th Fibonacci number (0, 1, 1, 2, 3, ...).

- Input: a number A.
- Output: the A-th Fibonacci number.

**Sample input**
```text
6
```
**Sample output**
```text
8
```
### Solution
```python
class Solution:
    def solve(self, A):
        a, b = 0, 1
        for _ in range(A):
            a, b = b, a + b
        return a
```
Time and space: O(A) time, O(1) space
**Other ways this can be asked**
- Matrix power method.
- Climbing stairs.

## P: Stairs
level: easy
tags: book, scaler, dsa, python
Count the ways to climb A steps taking 1 or 2 at a time, modulo 10^9+7.

- Input: number of steps A.
- Output: the number of ways.

**Sample input**
```text
4
```
**Sample output**
```text
5
```
### Solution
**Idea:** the last move was 1 or 2, so ways(n) = ways(n-1) + ways(n-2).
index = number of steps
```python
class Solution:
    def climbStairs(self, A):
        a, b = 1, 1
        for _ in range(A - 1):
            a, b = b, (a + b) % 1000000007
        return b
```
Time and space: O(A) time
**Other ways this can be asked**
- Steps of 1, 2 or 3.
- Minimum cost climbing stairs.

## P: Minimum Number of Squares
level: easy
tags: book, scaler, dsa, python
What is the fewest perfect squares that add up to A?

- Input: a number A.
- Output: the fewest squares.

**Sample input**
```text
6
```
**Sample output**
```text
3
```
### Solution
**Idea:** dp[n] = 1 + the best dp[n - k*k].
dp[6] = 1 + dp[6 - 4] = 3
```python
class Solution:
    def countMinSquares(self, A):
        dp = [0] * (A + 1)
        squares = [k * k for k in range(1, int(A ** 0.5) + 1)]
        for n in range(1, A + 1):
            best = n
            for s in squares:
                if s > n:
                    break
                if dp[n - s] < best:
                    best = dp[n - s]
            dp[n] = best + 1
        return dp[A]
```
Time and space: O(A sqrt A) time
**Other ways this can be asked**
- Perfect squares.
- Coin change with square coins.

## P: Max Product Subarray
level: easy
tags: book, scaler, dsa, python
Find the largest product of a contiguous subarray.

- Input: an array A.
- Output: the largest product.

**Sample input**
```text
[4, 2, -5, 1]
```
**Sample output**
```text
8
```
### Solution
```python
class Solution:
    def maxProduct(self, A):
        high = low = best = A[0]
        for x in A[1:]:
            options = (x, high * x, low * x)
            high, low = max(options), min(options)
            best = max(best, high)
        return best
```
Time and space: O(n) time, O(1) space
**Other ways this can be asked**
- Maximum sum subarray (Kadane).
- Longest subarray with positive product.

## P: Maximum Sum Value
level: easy
tags: book, scaler, dsa, python
Maximise A[i]*B + A[j]*C + A[k]*D with i <= j <= k.

- Input: array A and factors B, C, D.
- Output: the maximum value.

**Sample input**
```text
[1, 5, -3, 4, -2]
2
1
-1
```
**Sample output**
```text
18
```
### Solution
```python
class Solution:
    def solve(self, A, B, C, D):
        one = two = three = float('-inf')
        for x in A:
            one = max(one, x * B)
            two = max(two, one + x * C)
            three = max(three, two + x * D)
        return three
```
Time and space: O(n) time, O(1) space
**Other ways this can be asked**
- Prefix and suffix maximum arrays.
