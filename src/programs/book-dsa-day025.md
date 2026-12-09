# DSA (Scaler)
order: 21
part: Day 25: Strings and matrices

## P: Simple Reverse
level: easy
tags: book, scaler, dsa, python
Return the string reversed.

- Input: a string.
- Output: the reversed string.

**Sample input**
```text
'scaler'
```
**Sample output**
```text
'relacs'
```
### Solution
```python
class Solution:
    def solve(self, A):
        return A[::-1]
```
**Other ways this can be asked**
- Reverse in place on a list of characters.
- Reverse only the vowels.

## P: Reverse the String
level: easy
tags: book, scaler, dsa, python
Reverse the order of the words. Remove extra spaces.

- Input: a sentence.
- Output: the words in reverse order.

**Sample input**
```text
' the sky is blue '
```
**Sample output**
```text
'blue is sky the'
```
### Solution
```python
class Solution:
    def solve(self, A):
        return " ".join(A.split()[::-1])
```
**Other ways this can be asked**
- Do it without split().
- Rotate the words by k positions.

## P: Length of longest consecutive ones
level: easy
tags: book, scaler, dsa, python
In a string of 0s and 1s you may swap one 0 with one 1, at most once. Find the longest run of 1s you can get.

- Input: a binary string.
- Output: the longest run of 1s after at most one swap.

**Sample input**
```text
'111000'
```
**Sample output**
```text
3
```
### Solution
```python
class Solution:
    def solve(self, A):
        total = A.count('1')
        n = len(A)
        if total == n:
            return n
        left = [0] * n
        run = 0
        for i in range(n):
            left[i] = run
            run = run + 1 if A[i] == '1' else 0
        best = run = 0
        for i in range(n - 1, -1, -1):
            if A[i] == '0':
                joined = left[i] + run
                best = max(best, joined + 1 if total > joined else joined)
                run = 0
            else:
                run += 1
        return best
```
**Other ways this can be asked**
- You may flip one 0 instead of swapping.
- You may flip at most k zeros.

## P: Rotate Matrix
level: easy
tags: book, scaler, dsa, python
Rotate an N × N matrix 90 degrees clockwise, inside the same matrix.

- Input: a square matrix.
- Output: the matrix turned 90 degrees clockwise.

**Sample input**
```text
[[1, 2], [3, 4]]
```
**Sample output**
```text
[[3, 1], [4, 2]]
```
### Solution
```python
class Solution:
    def solve(self, A):
        n = len(A)
        for i in range(n):
            for j in range(i + 1, n):
                A[i][j], A[j][i] = A[j][i], A[i][j]
        for row in A:
            row.reverse()
        return A
```
**Other ways this can be asked**
- Rotate anticlockwise.
- Rotate by 180 degrees. N/3 Repeat Number [Google, Microsoft, Amazon,

## P: Apple]
level: easy
tags: book, scaler, dsa, python
Find a value that occurs more than N/3 times, in O(n) time and O(1) extra space, without changing the array. Return -1 if there is none.

- Input: a read-only array.
- Output: a qualifying value or -1.

**Sample input**
```text
[1, 2, 3, 1, 1]
```
**Sample output**
```text
1
```
### Solution
```python
class Solution:
    def repeatedNumber(self, A):
        a = b = None
        ca = cb = 0
        for x in A:
            if x == a:
                ca += 1
            elif x == b:
                cb += 1
            elif ca == 0:
                a, ca = x, 1
            elif cb == 0:
                b, cb = x, 1
            else:
                ca -= 1
                cb -= 1
        for cand in (a, b):
            if cand is not None and sum(1 for x in A if x == cand) > len(A) // 3:
                return cand
        return -1
```
**Other ways this can be asked**
- "Majority element": more than N/2 times.
- Return all values appearing more than N/k times.

## P: Colorful Number
level: easy
tags: book, scaler, dsa, python
Take every group of consecutive digits and multiply its digits. The number is "colorful" if all these products are different. Return 1 or 0.

- Input: a number A.
- Output: 1 or 0.

**Sample input**
```text
23
```
**Sample output**
```text
1
```
### Solution
```python
class Solution:
    def colorful(self, A):
        digits = [int(c) for c in str(A)]
        seen = set()
        for i in range(len(digits)):
            product = 1
            for j in range(i, len(digits)):
                product *= digits[j]
                if product in seen:
                    return 0
                seen.add(product)
        return 1
```
**Other ways this can be asked**
- Are all subarray sums of an array distinct?
- Find all colorful numbers below 1000. Check anagrams [Amazon, Microsoft, Google,

## P: Meta]
level: easy
tags: book, scaler, dsa, python
Return 1 if the letters of A can be rearranged to make B, else 0.

- Input: two strings of equal length.
- Output: 1 or 0.

**Sample input**
```text
'secure'
'rescue'
```
**Sample output**
```text
1
```
### Solution
```python
from collections import Counter
class Solution:
    def solve(self, A, B):
        return 1 if Counter(A) == Counter(B) else 0
```
**Other ways this can be asked**
- Group anagrams in a list (Day 69).
