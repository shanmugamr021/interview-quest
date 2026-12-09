# DSA (Scaler)
order: 21
part: Day 60: Two pointers and ranking

## P: Excel Column Title
level: easy
tags: book, scaler, dsa, python
Turn a number into an Excel column name: 1 is A, 26 is Z, 27 is AA.

- Input: a number A.
- Output: the column name.

**Sample input**
```text
28
```
**Sample output**
```text
'AB'
```
### Solution
```python
class Solution:
    def convertToTitle(self, A):
        title = ""
        while A:
            A -= 1
            title = chr(ord('A') + A % 26) + title
            A //= 26
        return title
```
Time and space: O(log A) time
**Other ways this can be asked**
- Column name to number.
- Convert to base 26 without a zero digit.

## P: Container With Most Water
level: easy
tags: book, scaler, dsa, python
Vertical lines of height A[i] stand at positions i. Pick two; with the ground they hold water. Return the largest amount.

- Input: heights A.
- Output: the largest water amount.

**Sample input**
```text
[1, 5, 4, 3]
```
**Sample output**
```text
6
```
### Solution
```python
class Solution:
    def maxArea(self, A):
        l, r = 0, len(A) - 1
        best = 0
        while l < r:
            best = max(best, (r - l) * min(A[l], A[r]))
            if A[l] < A[r]:
                l += 1
            else:
                r -= 1
        return best
```
Time and space: O(n) time, O(1) space
**Other ways this can be asked**
- Trapping rain water.
- Largest rectangle in a histogram.

## P: Sorted Permutation Rank
level: easy
tags: book, scaler, dsa, python
All letters differ. If every arrangement of the string were sorted alphabetically, what position (from 1) would this one have? Answer modulo 1000003.

- Input: a string of different letters.
- Output: its rank modulo 1000003.

**Sample input**
```text
'acb'
```
**Sample output**
```text
2
```
### Solution
```python
class Solution:
    def findRank(self, A):
        M = 1000003
        n = len(A)
        fact = [1] * n
        for i in range(1, n):
            fact[i] = fact[i - 1] * i % M
        rank = 1
        for i in range(n):
            smaller = sum(1 for c in A[i + 1:] if c < A[i])
            rank = (rank + smaller * fact[n - 1 - i]) % M
        return rank
```
Time and space: O(n²) time
**Other ways this can be asked**
- Rank when letters repeat.
- Find the k-th permutation.

## P: Pairs with Given Difference
level: easy
tags: book, scaler, dsa, python
Count the distinct value pairs (x, y) in the array whose difference is B.

- Input: array A and difference B.
- Output: the number of distinct pairs.

**Sample input**
```text
[1, 5, 3, 4, 2]
3
```
**Sample output**
```text
2
```
### Solution
```python
from collections import Counter
class Solution:
    def solve(self, A, B):
        count = Counter(A)
        if B == 0:
            return sum(1 for v in count.values() if v > 1)
        return sum(1 for x in count if x + B in count)
```
Time and space: O(n) average time
**Other ways this can be asked**
- Count index pairs instead of value pairs.
- Is there any pair with difference B?

## P: Excel Column Number
level: easy
tags: book, scaler, dsa, python
Convert an Excel column title like AB into its number.

- Input: a title string.
- Output: the column number.

**Sample input**
```text
'AB'
```
**Sample output**
```text
28
```
### Solution
```python
class Solution:
    def titleToNumber(self, A):
        n=0
        for c in A:
            n = n * 26 + ord(c) - ord('A') + 1
        return n
```
Time and space: O(length) time
**Other ways this can be asked**
- Number back to title (Excel Column Title).
- Convert a base 7 string to a number.

## P: Array 3 Pointers
level: easy
tags: book, scaler, dsa, python
Pick one value from each of three sorted arrays so that the largest difference among the three is as small as possible.

- Input: three sorted arrays.
- Output: the smallest possible maximum difference.

**Sample input**
```text
[1, 4, 10]
[2, 15, 20]
[10, 12]
```
**Sample output**
```text
5
```
### Solution
```python
class Solution:
    def minimize(self, A, B, C):
        i=j=k=0
        best = float('inf')
        while i < len(A) and j < len(B) and k < len(C):
            x, y, z = A[i], B[j], C[k]
            low = min(x, y, z)
            best = min(best, max(x, y, z) - low)
            if x == low:
                i += 1
            elif y == low:
                j += 1
            else:
                k += 1
        return best
```
Time and space: O(n + m + k) time
**Other ways this can be asked**
- Smallest range covering k lists.
- Common elements of three sorted arrays.

## P: Max Continuous Series of 1s
level: easy
tags: book, scaler, dsa, python
You may turn at most B zeros into ones. Return the indices of the longest run of ones (earliest if tied).

- Input: binary array A and limit B.
- Output: the indices of the best run.

**Sample input**
```text
[1, 1, 0, 1, 1, 0, 0, 1, 1, 1]
1
```
**Sample output**
```text
[0, 1, 2, 3, 4]
```
### Solution
```python
class Solution:
    def maxone(self, A, B):
        left = zeros = 0
        start, length = 0, 0
        for right, x in enumerate(A):
            zeros += x == 0
            while zeros > B:
                zeros -= A[left] == 0
                left += 1
            if right - left + 1 > length:
                start, length = left, right - left + 1
        return list(range(start, start + length))
```
Time and space: O(n) time
**Other ways this can be asked**
- "Max consecutive ones III" (return the length).
