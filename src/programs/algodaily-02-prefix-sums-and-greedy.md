# DSA (AlgoDaily)
order: 23
part: Prefix sums and greedy

## P: Contiguous Subarray Sum
level: medium
tags: algodaily, dsa, python, array, prefix sum, hash
Return true if some contiguous subarray of length at least 2 has a sum that is a multiple of k.

*Same topic as the AlgoDaily book, page 175. Written fresh here, not copied.*

### Solution
```python
def check_subarray_sum(nums, k):
    seen = {0: -1}
    total = 0
    for i, x in enumerate(nums):
        total += x
        r = total % k if k else total
        if r in seen:
            if i - seen[r] >= 2:
                return True
        else:
            seen[r] = i
    return False

print(check_subarray_sum([23, 2, 4, 6, 7], 6))  # True
```
Two prefix sums with the same remainder mean the part between them is a multiple of k. Store the first index of each remainder. O(n).

## P: Stock Buy and Sell Optimization
level: easy
tags: algodaily, dsa, python, array, greedy
Given daily prices, find the best profit from one buy followed by one later sell.

*Same topic as the AlgoDaily book, page 203. Written fresh here, not copied.*

### Solution
```python
def max_profit(prices):
    best, low = 0, float("inf")
    for p in prices:
        low = min(low, p)
        best = max(best, p - low)
    return best

print(max_profit([7, 1, 5, 3, 6, 4]))  # 5
```
Track the lowest price so far and the best profit if you sold today. One pass, O(n).

## P: Max of Min Pairs
level: easy
tags: algodaily, dsa, python, array, sorting
Split an array of 2n numbers (negatives allowed) into n pairs so that the sum of the smaller number in each pair is as large as possible.

*Same topic as the AlgoDaily book, page 157. Written fresh here, not copied.*

### Solution
```python
def pair_sum_max(nums):
    return sum(sorted(nums)[::2])

print(pair_sum_max([3, 4, 2, 5]))  # 6
```
Sort, then pair neighbours so no large value is wasted as a partner of a small one. Add the values at even positions. O(n log n).

## P: Treats Distribution
level: easy
tags: algodaily, dsa, python, array, set
An even-length array holds snack types. Split it equally between two kids. Return the most different types the sister can get.

*Same topic as the AlgoDaily book, page 180. Written fresh here, not copied.*

### Solution
```python
def treats(snacks):
    return min(len(set(snacks)), len(snacks) // 2)

print(treats([2, 2, 3, 3, 4, 4]))  # 3
```
She gets half the items, so she can never have more types than n/2, and never more than the types that exist. Answer is the smaller of the two. O(n).

## P: Lamps and Houses
level: medium
tags: algodaily, dsa, python, binary search, greedy
Houses and lamps sit at positions on a line. Find the smallest radius so every house is within that distance of some lamp.

*Same topic as the AlgoDaily book, page 683. Written fresh here, not copied.*

### Solution
```python
from bisect import bisect_left

def min_radius(houses, lamps):
    lamps = sorted(lamps)
    worst = 0
    for h in houses:
        i = bisect_left(lamps, h)
        best = float("inf")
        if i < len(lamps):
            best = min(best, lamps[i] - h)
        if i > 0:
            best = min(best, h - lamps[i - 1])
        worst = max(worst, best)
    return worst

print(min_radius([1, 3, 4], [0, 2]))  # 2
```
For each house, binary search the nearest lamp on each side. The answer is the largest of those nearest distances. O((h + l) log l).

## P: How Out of Order
level: medium
tags: algodaily, dsa, python, merge sort, divide and conquer
Count the pairs (i, j) with i < j where a[i] > a[j]. Beat O(n^2).

*Same topic as the AlgoDaily book, page 209. Written fresh here, not copied.*

### Solution
```python
def inversions(a):
    def sort(xs):
        if len(xs) < 2:
            return xs, 0
        mid = len(xs) // 2
        left, x = sort(xs[:mid])
        right, y = sort(xs[mid:])
        merged, i, j, cross = [], 0, 0, 0
        while i < len(left) and j < len(right):
            if left[i] <= right[j]:
                merged.append(left[i]); i += 1
            else:
                merged.append(right[j]); j += 1
                cross += len(left) - i
        merged += left[i:] + right[j:]
        return merged, x + y + cross
    return sort(a)[1]

print(inversions([5, 4, 3, 2, 1]), inversions([2, 1, 4, 3, 5]))  # 10 2
```
Merge sort. When a right value jumps ahead of the remaining left values, it forms an inversion with every one of them. O(n log n).

## P: Targets and Vicinities
level: easy
tags: algodaily, dsa, python, string, hash
Compare a secret digit string with a guess. A target is the right digit in the right place. A vicinity is a right digit in the wrong place. Return text like `1T2V`.

*Same topic as the AlgoDaily book, page 256. Written fresh here, not copied.*

### Solution
```python
from collections import Counter

def targets_vicinities(actual, guess):
    t = sum(a == g for a, g in zip(actual, guess))
    rest_a = Counter(a for a, g in zip(actual, guess) if a != g)
    rest_g = Counter(g for a, g in zip(actual, guess) if a != g)
    v = sum((rest_a & rest_g).values())
    return f"{t}T{v}V"

print(targets_vicinities("345", "135"), targets_vicinities("45624", "24325"))  # 1T1V 1T2V
```
Count exact matches first. For the leftovers, count digits both sides share, each digit used once (Counter intersection). O(n).

## P: Pick A Sign
level: medium
tags: algodaily, dsa, python, dp, backtracking
Put a + or - in front of every number so the total equals a target. Count how many sign choices work.

*Same topic as the AlgoDaily book, page 262. Written fresh here, not copied.*

### Solution
```python
from collections import defaultdict

def ways_to_target(nums, target):
    ways = {0: 1}
    for x in nums:
        nxt = defaultdict(int)
        for s, c in ways.items():
            nxt[s + x] += c
            nxt[s - x] += c
        ways = nxt
    return ways.get(target, 0)

print(ways_to_target([2, 1, 3, 2], 4))  # 2
```
Track how many ways reach each running total. Each number splits every total into total + x and total - x. Reachable totals are bounded by the array sum.
