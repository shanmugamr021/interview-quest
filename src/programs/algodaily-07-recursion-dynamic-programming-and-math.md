# DSA (AlgoDaily)
order: 28
part: Recursion, dynamic programming and math

## P: Max Product of Three
level: medium
tags: algodaily, dsa, python, array, math
Find the largest product you can make from any three numbers in an array. Values can be negative.

*Same topic as the AlgoDaily book, page 579. Written fresh here, not copied.*

### Solution
```python
def max_product_of_three(nums):
    a = sorted(nums)
    return max(a[-1] * a[-2] * a[-3], a[0] * a[1] * a[-1])

print(max_product_of_three([-10, -10, 5, 2]))  # 500
```
Two candidates: the three biggest, or the two most negative times the biggest. Sorting is O(n log n). One pass tracking five values gives O(n).

## P: Shortest Palindrome
level: hard
tags: algodaily, dsa, python, string
Add characters only at the front of a string to make it a palindrome. Return the shortest result.

*Same topic as the AlgoDaily book, page 583. Written fresh here, not copied.*

### Solution
```python
def shortest_palindrome(s):
    t = s + "#" + s[::-1]
    fail = [0] * len(t)
    for i in range(1, len(t)):
        k = fail[i - 1]
        while k and t[i] != t[k]:
            k = fail[k - 1]
        if t[i] == t[k]:
            k += 1
        fail[i] = k
    return s[fail[-1]:][::-1] + s

print(shortest_palindrome("aacecaaa"))  # aaacecaaa
```
Find the longest palindromic prefix, then mirror the rest in front. The KMP failure table of s + '#' + reverse(s) gives that prefix length in O(n). Brute force checking each prefix is O(n^2) and fine to say first.

## P: Subsets Summing to Zero
level: medium
tags: algodaily, dsa, python, backtracking
Count the non-empty subsets of an array whose values add up to 0.

*Same topic as the AlgoDaily book, page 655. Written fresh here, not copied.*

### Solution
```python
def zero_sum_subsets(nums):
    count = 0
    def go(i, total, taken):
        nonlocal count
        if i == len(nums):
            if taken and total == 0:
                count += 1
            return
        go(i + 1, total + nums[i], True)
        go(i + 1, total, taken)
    go(0, 0, False)
    return count

print(zero_sum_subsets([1, -1, 2, -2]))  # 3
```
Each value is either in or out, so 2^n branches. A dictionary of sum to count gives a faster pass when the values are small.

## P: Sum of Perfect Squares
level: medium
tags: algodaily, dsa, python, dp, math
Find the fewest perfect squares that add up to n.

*Same topic as the AlgoDaily book, page 661. Written fresh here, not copied.*

### Solution
```python
def num_squares(n):
    dp = [0] + [float("inf")] * n
    for i in range(1, n + 1):
        j = 1
        while j * j <= i:
            dp[i] = min(dp[i], dp[i - j * j] + 1)
            j += 1
    return dp[n]

print(num_squares(12))  # 3  (4 + 4 + 4)
```
dp[i] is the best answer for i. Try subtracting each square. O(n * sqrt(n)). Lagrange's theorem says the answer is never above 4.

## P: Split Set to Equal Subsets
level: medium
tags: algodaily, dsa, python, dp, subset sum
Decide whether an array can be split into two groups with the same sum.

*Same topic as the AlgoDaily book, page 214. Written fresh here, not copied.*

### Solution
```python
def can_partition(nums):
    total = sum(nums)
    if total % 2:
        return False
    target = total // 2
    dp = {0}
    for x in nums:
        dp |= {s + x for s in dp if s + x <= target}
    return target in dp

print(can_partition([1, 5, 11, 5]))  # True
```
Reduce it to subset sum with target total / 2. An odd total is an instant no. O(n * target).

## P: Longest Increasing Subsequence
level: medium
tags: algodaily, dsa, python, dp, binary search
Return the length of the longest strictly increasing subsequence.

*Same topic as the AlgoDaily book, page 707. Written fresh here, not copied.*

### Solution
```python
from bisect import bisect_left

def lis(nums):
    tails = []
    for x in nums:
        i = bisect_left(tails, x)
        if i == len(tails):
            tails.append(x)
        else:
            tails[i] = x
    return len(tails)

print(lis([10, 9, 2, 5, 3, 7, 101, 18]))  # 4
```
tails[k] is the smallest tail of any increasing subsequence of length k + 1. Binary search keeps it O(n log n). The plain DP is O(n^2) and easier to explain first.

## P: Find Deletion Distance
level: medium
tags: algodaily, dsa, python, dp, string
The deletion distance of two strings is the fewest characters you must delete, from either string, to make them equal.

*Same topic as the AlgoDaily book, page 504. Written fresh here, not copied.*

### Solution
```python
def deletion_distance(a, b):
    m, n = len(a), len(b)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m):
        for j in range(n):
            if a[i] == b[j]:
                dp[i + 1][j + 1] = dp[i][j] + 1
            else:
                dp[i + 1][j + 1] = max(dp[i][j + 1], dp[i + 1][j])
    return m + n - 2 * dp[m][n]

print(deletion_distance("rag", "flag"))  # 3
```
What is left after deleting is a common subsequence, so keep the longest one. Distance is m + n - 2 * LCS. O(m * n).

## P: String Breakdown
level: medium
tags: algodaily, dsa, python, dp, string
Check whether a string can be cut into words that all come from a dictionary.

*Same topic as the AlgoDaily book, page 638. Written fresh here, not copied.*

### Solution
```python
def can_break(s, words):
    words = set(words)
    dp = [True] + [False] * len(s)
    for i in range(1, len(s) + 1):
        for j in range(i):
            if dp[j] and s[j:i] in words:
                dp[i] = True
                break
    return dp[len(s)]

print(can_break("applecomputer", ["apple", "computer"]), can_break("applepie", ["apple"]))  # True False
```
dp[i] says the first i letters can be split. It is true if some earlier true point is followed by a dictionary word. O(n^2) with set lookups.

## P: Length of String Compression
level: easy
tags: algodaily, dsa, python, string, two pointers
Compress a string by writing each letter followed by its run length, for example `sstttrrrr` becomes `s2t3r4`. Return only the length of the result, using O(1) extra space.

*Same topic as the AlgoDaily book, page 625. Written fresh here, not copied.*

### Solution
```python
def compressed_length(s):
    total, i = 0, 0
    while i < len(s):
        j = i
        while j < len(s) and s[j] == s[i]:
            j += 1
        total += 1 + len(str(j - i))
        i = j
    return total

print(compressed_length("sstttrrrr"))  # 6
```
Walk the runs. Each run costs 1 letter plus the number of digits in its count. O(n) time, O(1) space, and you never build the string.

## P: Nth Smallest Number in a Stream
level: medium
tags: algodaily, dsa, python, heap, stream
Numbers arrive one at a time. After each one, report the k-th smallest number seen so far.

*Same topic as the AlgoDaily book, page 641. Written fresh here, not copied.*

### Solution
```python
import heapq

class KthSmallest:
    def __init__(self, k):
        self.k = k
        self.heap = []  # max-heap (negated) of the k smallest

    def add(self, x):
        heapq.heappush(self.heap, -x)
        if len(self.heap) > self.k:
            heapq.heappop(self.heap)
        return -self.heap[0] if len(self.heap) == self.k else None

s = KthSmallest(2)
print([s.add(x) for x in [5, 3, 8, 1, 4]])  # [None, 5, 5, 3, 3]
```
Keep a max-heap of size k. Its top is the k-th smallest. Each number costs O(log k).

## P: Matrix Operations
level: easy
tags: algodaily, dsa, python, matrix, math
Start with an m by n grid of zeros. Each operation (r, c) adds 1 to every cell in the top-left r rows by c columns. Return how many cells end with the highest value.

*Same topic as the AlgoDaily book, page 653. Written fresh here, not copied.*

### Solution
```python
def max_count(m, n, ops):
    for r, c in ops:
        m, n = min(m, r), min(n, c)
    return m * n

print(max_count(3, 4, [(2, 2), (3, 3)]))  # 4
```
Every operation covers the top-left corner, so the most-incremented cells are the overlap of all rectangles. That is the smallest r times the smallest c. O(ops), no grid needed.

## P: Path Finding in a Maze
level: medium
tags: algodaily, dsa, python, backtracking, grid
Find whether a path exists from the top-left to the bottom-right of a grid, moving only through open cells (0). Walls are 1.

*Same topic as the AlgoDaily book, page 553. Written fresh here, not copied.*

### Solution
```python
def has_path(grid):
    rows, cols = len(grid), len(grid[0])
    if grid[0][0] or grid[-1][-1]:
        return False
    seen = {(0, 0)}
    stack = [(0, 0)]
    while stack:
        r, c = stack.pop()
        if (r, c) == (rows - 1, cols - 1):
            return True
        for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 0 and (nr, nc) not in seen:
                seen.add((nr, nc))
                stack.append((nr, nc))
    return False

print(has_path([[0, 0, 1], [1, 0, 0], [1, 1, 0]]), has_path([[0, 1], [1, 0]]))  # True False
```
A plain search with a visited set. Backtracking without the set can loop forever. O(cells).
