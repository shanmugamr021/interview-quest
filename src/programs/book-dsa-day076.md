# DSA (Scaler)
order: 21
part: Day 76: Dynamic programming 2

## P: Max Sum Without Adjacent Elements
level: easy
tags: book, scaler, dsa, python
From a 2 × N grid, choose numbers with the biggest sum so that no two chosen cells touch, even diagonally.

- Input: a 2 x N grid.
- Output: the largest sum.

**Sample input**
```text
[[1, 2, 3, 4], [2, 3, 4, 5]]
```
**Sample output**
```text
8
```
### Solution
```python
class Solution:
    def adjacent(self, A):
        skip = take = 0
        for top_cell, bottom_cell in zip(A[0], A[1]):
            value = max(top_cell, bottom_cell)
            skip, take = max(skip, take), skip + value
        return max(skip, take)
```
Time and space: O(N) time, O(1) space
**Other ways this can be asked**
- House robber.
- House robber in a circle.

## P: Unique Paths in a Grid
level: easy
tags: book, scaler, dsa, python
Count the paths from top left to bottom right moving right or down. Cells marked 1 are blocked.

- Input: a grid of 0 and 1.
- Output: the number of paths.

**Sample input**
```text
[[0, 0, 0], [0, 1, 0], [0, 0, 0]]
```
**Sample output**
```text
2
```
### Solution
```python
class Solution:
    def uniquePathsWithObstacles(self, A):
        m = len(A[0])
        dp = [0] * m
        dp[0] = 1
        for row in A:
            for j in range(m):
                if row[j] == 1:
                    dp[j] = 0
                elif j:
                    dp[j] += dp[j - 1]
        return dp[-1]
```
Time and space: O(M x N) time
**Other ways this can be asked**
- Paths without obstacles (a binomial).
- Minimum path sum.

## P: Unique Binary Search Trees II
level: easy
tags: book, scaler, dsa, python
How many different BST shapes hold the values 1 to A?

- Input: a number A.
- Output: the number of BSTs.

**Sample input**
```text
3
```
**Sample output**
```text
5
```
### Solution
**Idea:** choose each value as root; multiply the counts of the left and right sides.
A = 2 gives 2 trees
```python
class Solution:
    def numTrees(self, A):
        dp = [1] + [0] * A
        for n in range(1, A + 1):
            dp[n] = sum(dp[r] * dp[n - 1 - r] for r in range(n))
        return dp[A]
```
Time and space: O(A²) time
**Other ways this can be asked**
- Count balanced bracket strings.
- Generate all the trees.

## P: N digit numbers
level: easy
tags: book, scaler, dsa, python
Count the A-digit numbers (no leading zero) whose digits add up to B, modulo 10^9+7.

- Input: digit count A and digit sum B.
- Output: the count.

**Sample input**
```text
2
4
```
**Sample output**
```text
4
```
### Solution
**Idea:** dp[s] = how many digit strings of the current length have digit sum s.
A=2, B=4 13 22 31 40 4 numbers
```python
class Solution:
    def solve(self, A, B):
        M = 1000000007
        dp = [1 if 1 <= s <= 9 else 0 for s in range(B + 1)]
        for _ in range(A - 1):
            new = [0] * (B + 1)
            window = 0
            for s in range(B + 1):
                window += dp[s]
                if s >= 10:
                    window -= dp[s - 10]
                new[s] = window % M
            dp = new
        return dp[B]
```
Time and space: O(A x B x 10) time
**Other ways this can be asked**
- Dice roll sum ways.
- Digit DP up to a limit.

## P: Min Sum Path in Matrix
level: easy
tags: book, scaler, dsa, python
Go from the top left to the bottom right, only right or down. Find the smallest path sum.

- Input: a grid A.
- Output: the smallest path sum.

**Sample input**
```text
[[1, 3, 2], [4, 3, 1], [5, 6, 1]]
```
**Sample output**
```text
8
```
### Solution
```python
class Solution:
    def minPathSum(self, A):
        row = [float('inf')] * len(A[0])
        row[0] = 0
        for line in A:
            for j, x in enumerate(line):
                left = row[j - 1] if j else float('inf')
                row[j] = x + min(row[j], left)
        return row[-1]
```
Time and space: O(M x N) time, O(N) space
**Other ways this can be asked**
- Maximum path sum in a grid.
- Dungeon princess.

## P: Min Sum Path in Triangle
level: easy
tags: book, scaler, dsa, python
Go from the top of the triangle to the bottom, each step to one of the two numbers below. Find the smallest sum.

- Input: a triangle as a list of rows.
- Output: the smallest sum.

**Sample input**
```text
[[2], [3, 4], [6, 5, 7], [4, 1, 8, 3]]
```
**Sample output**
```text
11
```
### Solution
```python
class Solution:
    def minimumTotal(self, A):
        best = list(A[-1])
        for row in reversed(A[:-1]):
            best = [x + min(best[i], best[i + 1]) for i, x in enumerate(row)]
        return best[0]
```
Time and space: O(cells) time, O(rows) space
**Other ways this can be asked**
- Maximum path sum in a triangle.
- Minimum falling path sum.

## P: Intersecting Chords in a Circle
level: easy
tags: book, scaler, dsa, python
Count the ways to draw A chords on 2A points so that no two cross, modulo 10^9+7.

- Input: a number A.
- Output: the number of ways.

**Sample input**
```text
2
```
**Sample output**
```text
2
```
### Solution
```python
class Solution:
    def chordCnt(self, A):
        ways = [1] + [0] * A
        for n in range(1, A + 1):
            ways[n] = sum(ways[i] * ways[n - 1 - i] for i in range(n)) % 1000000007
        return ways[A]
```
Time and space: O(A²) time
**Other ways this can be asked**
- Count valid bracket strings.
