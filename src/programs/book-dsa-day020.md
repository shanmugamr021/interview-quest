# DSA (Scaler)
order: 21
part: Day 20: Subarrays and sliding window

## P: Maximum Subarray Easy
level: easy
tags: book, scaler, dsa, python
C is an array of positive numbers of size A. Find the biggest subarray sum that is not more than B (0 if none).

- Input: size A, limit B, and the array C.
- Output: the largest subarray sum that does not exceed B.

**Sample input**
```text
5
12
[2, 1, 3, 4, 5]
```
**Sample output**
```text
12
```
### Solution
```python
class Solution:
    def maxSubarray(self, A, B, C):
        left = total = best = 0
        for right in range(A):
            total += C[right]
            while total > B:
                total -= C[left]
                left += 1
            best = max(best, total)
        return best
```
**Other ways this can be asked**
- Find the longest subarray with sum at most B.
- Without any limit (Kadane, Day 28).

## P: Subarray with given sum and length
level: easy
tags: book, scaler, dsa, python
Return 1 if some subarray of length B has sum C, else 0.

- Input: a list A, length B, sum C.
- Output: 1 if such a subarray exists, else 0.

**Sample input**
```text
[4, 3, 2, 6, 1]
3
11
```
**Sample output**
```text
1
```
### Solution
```python
class Solution:
    def solve(self, A, B, C):
        window = sum(A[:B])
        if window == C:
            return 1
        for i in range(B, len(A)):
            window += A[i] - A[i - B]
            if window == C:
                return 1
        return 0
```
**Other ways this can be asked**
- Return its starting index.
- Any length, with a given sum (Day 41).

## P: Maximum subarray sum of fixed length
level: easy
tags: book, scaler, dsa, python
Return the biggest sum among all subarrays of length B.

- Input: a list A and length B.
- Output: the largest sum of B neighbours.

**Sample input**
```text
[3, 4, -2, 5, 1]
3
```
**Sample output**
```text
7
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        window = best = sum(A[:B])
        for i in range(B, len(A)):
            window += A[i] - A[i - B]
            best = max(best, window)
        return best
```
Dry run: window 13, then 13 + 8 - 6 = 15, then 15 + 2 - 7 = 10. Best is 15.
**Other ways this can be asked**
- Maximum average of size k.
- Maximum of every window of size k.

## P: Sum of All Subarrays
level: easy
tags: book, scaler, dsa, python
Add up the sums of every subarray.

- Input: a list A.
- Output: the total of the sums of all subarrays.

**Sample input**
```text
[1, 2, 3]
```
**Sample output**
```text
20
```
### Solution
**Idea:** element i appears in (i + 1) × (n - i) subarrays. O(n).
times = (i+1) × (n-i); total = 3 + 8 + 9 = 20
```python
class Solution:
    def subarraySum(self, A):
        n = len(A)
        return sum(x * (i + 1) * (n - i) for i, x in enumerate(A))
```
**Other ways this can be asked**
- Sum of XORs of all subarrays.
- How many subarrays contain index i? (i+1) × (n-i) Good Subarrays Easy [Facebook, Google, Amazon,

## P: Microsoft]
level: easy
tags: book, scaler, dsa, python
A subarray is good if its length is even and its sum is less than B, or its length is odd and its sum is more than B. Count the good subarrays.

- Input: array A and number B.
- Output: the count of good subarrays.

**Sample input**
```text
[1, 2, 3, 4, 5]
4
```
**Sample output**
```text
6
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        count = 0
        for i in range(len(A)):
            total = 0
            for j in range(i, len(A)):
                total += A[j]
                length = j - i + 1
                if (length % 2 == 0 and total < B) or (length % 2 == 1 and total > B):
                    count += 1
        return count
```
**Other ways this can be asked**
- Count subarrays with an even sum.
- Count subarrays of odd length only. Counting Subarrays Easy [Facebook, Google,

## P: Amazon, Microsoft]
level: easy
tags: book, scaler, dsa, python
All numbers are non-negative. Count the subarrays whose sum is less than B.

- Input: array A and number B.
- Output: the count of subarrays with sum < B.

**Sample input**
```text
[2, 5, 6]
10
```
**Sample output**
```text
4
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        left = total = count = 0
        for right, x in enumerate(A):
            total += x
            while left <= right and total >= B:
                total -= A[left]
                left += 1
            count += right - left + 1
        return count
```
**Other ways this can be asked**
- Find the longest subarray with sum at most B.
- Count subarrays whose product is less than B.

## P: Subarray with least average [Amazon, Google]
level: easy
tags: book, scaler, dsa, python
Among all subarrays of length B, return the starting index of the one with the smallest average.

- Input: array A and window size B.
- Output: the starting index.

**Sample input**
```text
[3, 7, 90, 20, 10, 50, 40]
3
```
**Sample output**
```text
3
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        current = sum(A[:B])
        best, start = current, 0
        for i in range(B, len(A)):
            current += A[i] - A[i - B]
            if current < best:
                best, start = current, i - B + 1
        return start
```
**Other ways this can be asked**
- Find the maximum average subarray of size B.
- Return the average itself. Minimum Swaps [Intuit, Thoughtworks, EPAM

## P: Systems]
level: easy
tags: book, scaler, dsa, python
Bring all numbers that are at most B next to each other. Any two elements may be swapped. Find the fewest swaps.

- Input: array A and number B.
- Output: the minimum number of swaps.

**Sample input**
```text
[1, 12, 10, 3, 14, 10, 5]
8
```
**Sample output**
```text
2
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        k = sum(1 for x in A if x <= B)
        bad = sum(1 for x in A[:k] if x > B)
        best = bad
        for i in range(k, len(A)):
            bad += (A[i] > B) - (A[i - k] > B)
            best = min(best, bad)
        return best
```
**Other ways this can be asked**
- Group all the 1s of a binary array together.
