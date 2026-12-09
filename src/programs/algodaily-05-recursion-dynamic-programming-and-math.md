# DSA (AlgoDaily)
order: 26
part: 5. Recursion, dynamic programming and math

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
