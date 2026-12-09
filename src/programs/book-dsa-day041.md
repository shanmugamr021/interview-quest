# DSA (Scaler)
order: 21
part: Day 41: Hashing problems

## P: First Non Repeating Element
level: easy
tags: book, scaler, dsa, python
Return the first element that appears only once, or -1.

- Input: an array A.
- Output: the first value that appears only once, or -1.

**Sample input**
```text
[1, 2, 1, 3]
```
**Sample output**
```text
2
```
### Solution
```python
from collections import Counter
class Solution:
    def solve(self, A):
        count = Counter(A)
        for x in A:
            if count[x] == 1:
                return x
        return -1
```
Time and space: O(n) time and space
**Other ways this can be asked**
- First unique character in a string.
- First repeating element.

## P: Sub-array with 0 sum
level: easy
tags: book, scaler, dsa, python
Is there a non-empty subarray with sum 0? Return 1 or 0.

- Input: an array A.
- Output: 1 if some subarray adds to 0, else 0.

**Sample input**
```text
[4, 2, -2, 5]
```
**Sample output**
```text
1
```
### Solution
```python
class Solution:
    def solve(self, A):
        seen = {0}
        total = 0
        for x in A:
            total += x
            if total in seen:
                return 1
            seen.add(total)
        return 0
```
Time and space: O(n) time and space
**Other ways this can be asked**
- Count them.
- Find the longest one.

## P: Subarray Sum Equals K
level: easy
tags: book, scaler, dsa, python
Count the subarrays with sum B.

- Input: array A and target B.
- Output: how many subarrays add to B.

**Sample input**
```text
[1, 1, 1]
2
```
**Sample output**
```text
2
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        seen = {0: 1}
        total = answer = 0
        for x in A:
            total += x
            answer += seen.get(total - B, 0)
            seen[total] = seen.get(total, 0) + 1
        return answer
```
Dry run for [1,0,1], B = 1: totals 1, 1, 2 add 1, 1 and 2 matches, so the answer is 4.
Time and space: O(n) time and space
**Other ways this can be asked**
- Longest subarray with sum K.
- Count subarrays with sum divisible by K.

## P: Longest Consecutive Sequence
level: easy
tags: book, scaler, dsa, python
Find the length of the longest run of consecutive values, in any order in the array.

- Input: an unsorted array.
- Output: the length of the longest run of consecutive values.

**Sample input**
```text
[100, 4, 200, 1, 3, 2]
```
**Sample output**
```text
4
```
### Solution
```python
class Solution:
    def longestConsecutive(self, A):
        values = set(A)
        best = 0
        for x in values:
            if x - 1 not in values:
                y=x
                while y in values:
                    y += 1
                best = max(best, y - x)
        return best
```
Time and space: O(n) time and space
**Other ways this can be asked**
- Return the sequence itself.
- Longest consecutive path in a tree.

## P: Longest Substring Without Repeat
level: easy
tags: book, scaler, dsa, python
Find the length of the longest substring with all characters different.

- Input: a string.
- Output: the length of the longest part with no repeated character.

**Sample input**
```text
'abcabcbb'
```
**Sample output**
```text
3
```
### Solution
```python
class Solution:
    def lengthOfLongestSubstring(self, A):
        last = {}
        left = best = 0
        for i, c in enumerate(A):
            if c in last and last[c] >= left:
                left = last[c] + 1
            last[c] = i
            best = max(best, i - left + 1)
        return best
```
Time and space: O(n) time
**Other ways this can be asked**
- Return the substring.
- At most two distinct characters allowed.

## P: Distinct Numbers in Window
level: easy
tags: book, scaler, dsa, python
For every window of size B, report how many different numbers it holds. If B > N, return an empty list.

- Input: array A and window size B.
- Output: the distinct count per window.

**Sample input**
```text
[1, 2, 1, 3, 4, 3]
3
```
**Sample output**
```text
[2, 3, 3, 2]
```
### Solution
```python
class Solution:
    def dNums(self, A, B):
        if B > len(A):
            return []
        count, result = {}, []
        for i, x in enumerate(A):
            count[x] = count.get(x, 0) + 1
            if i >= B:
                old = A[i - B]
                count[old] -= 1
                if count[old] == 0:
                    del count[old]
            if i >= B - 1:
                result.append(len(count))
        return result
```
**Other ways this can be asked**
- Maximum of each window.
- Longest substring with at most k distinct characters.

## P: Subarray with given sum
level: easy
tags: book, scaler, dsa, python
All numbers are positive. Return the first subarray whose sum is B, or [-1].

- Input: positive array A and target B.
- Output: the subarray or [-1].

**Sample input**
```text
[1, 2, 3, 4, 5]
5
```
**Sample output**
```text
[2, 3]
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        left = total = 0
        for right, x in enumerate(A):
            total += x
            while total > B and left <= right:
                total -= A[left]
                left += 1
            if total == B and left <= right:
                return A[left:right + 1]
        return [-1]
```
**Other ways this can be asked**
- Numbers may be negative: use prefix sums with a hash map.
- Shortest subarray with sum at least B.

## P: Count Subarray Zero Sum
level: easy
tags: book, scaler, dsa, python
Count the subarrays whose sum is 0, modulo 10^9+7.

- Input: an array A.
- Output: the number of zero-sum subarrays.

**Sample input**
```text
[1, -1, -2, 2]
```
**Sample output**
```text
3
```
### Solution
```python
class Solution:
    def solve(self, A):
        seen = {0: 1}
        total = count = 0
        for x in A:
            total += x
            count += seen.get(total, 0)
            seen[total] = seen.get(total, 0) + 1
        return count % 1000000007
```
**Other ways this can be asked**
- Count subarrays with sum K.
