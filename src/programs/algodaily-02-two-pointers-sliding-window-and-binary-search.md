# DSA (AlgoDaily)
order: 23
part: 2. Prefix sums and greedy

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
