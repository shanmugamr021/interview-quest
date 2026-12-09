# DSA (Scaler)
order: 21
part: Day 30: Interview problems (partly repeated on Day 34)

## P: Rain Water Trapped
level: easy
tags: book, scaler, dsa, python
A holds bar heights, each bar 1 unit wide. How much rain water stays between the bars?

- Input: a list of bar heights.
- Output: the units of water held.

**Sample input**
```text
[0, 1, 0, 2]
```
**Sample output**
```text
1
```
### Solution
```python
class Solution:
    def trap(self, A):
        l, r = 0, len(A) - 1
        left_max = right_max = water = 0
        while l <= r:
            if left_max <= right_max:
                left_max = max(left_max, A[l])
                water += left_max - A[l]
                l += 1
            else:
                right_max = max(right_max, A[r])
                water += right_max - A[r]
                r -= 1
        return water
```
**Other ways this can be asked**
- Solve with two pointers in O(1) space.
- "Container with most water" (Day 60).

## P: Next Permutation
level: easy
tags: book, scaler, dsa, python
Rearrange the numbers into the next bigger arrangement. If none exists, sort them ascending. Do it in place.

- Input: a list of numbers.
- Output: the next arrangement in dictionary order.

**Sample input**
```text
[1, 2, 3]
```
**Sample output**
```text
[1, 3, 2]
```
### Solution
```python
class Solution:
    def nextPermutation(self, A):
        i = len(A) - 2
        while i >= 0 and A[i] >= A[i + 1]:
            i -= 1
        if i >= 0:
            j = len(A) - 1
            while A[j] <= A[i]:
                j -= 1
            A[i], A[j] = A[j], A[i]
        A[i + 1:] = A[i + 1:][::-1]
        return A
```
**Other ways this can be asked**
- Next greater number with the same digits.
- Find the previous permutation.

## P: Spiral Order Matrix II
level: easy
tags: book, scaler, dsa, python
Fill an A × A matrix with 1 to A² in clockwise spiral order.

- Input: a number A.
- Output: an A × A matrix filled 1..A² in a spiral.

**Sample input**
```text
3
```
**Sample output**
```text
[[1, 2, 3], [8, 9, 4], [7, 6, 5]]
```
### Solution
**Idea:** walk forward, and turn right when the next cell is outside or already filled.
A = 3: follow 1 to 9 1           2  3 8           9  4 7           6  5
```python
class Solution:
    def generateMatrix(self, A):
        M = [[0] * A for _ in range(A)]
        i, j, di, dj = 0, 0, 0, 1
        for v in range(1, A * A + 1):
            M[i][j] = v
            ni, nj = i + di, j + dj
            if not (0 <= ni < A and 0 <= nj < A) or M[ni][nj]:
                di, dj = dj, -di
                ni, nj = i + di, j + dj
            i, j = ni, nj
        return M
```
**Other ways this can be asked**
- Fill the spiral anticlockwise.
- Read a matrix in spiral order.

## P: Add One To Number
level: easy
tags: book, scaler, dsa, python
A non-negative number is given as a list of digits, most significant first. Add 1 and return the digits. Remove any leading zeros.

- Input: a list of digits.
- Output: the digits after adding 1.

**Sample input**
```text
[1, 2, 9]
```
**Sample output**
```text
[1, 3, 0]
```
### Solution
```python
class Solution:
    def plusOne(self, A):
        digits = A[:]
        i = len(digits) - 1
        while i >= 0 and digits[i] == 9:
            digits[i] = 0
            i -= 1
        if i < 0:
            digits = [1] + digits
        else:
            digits[i] += 1
        k=0
        while k < len(digits) - 1 and digits[k] == 0:
            k += 1
        return digits[k:]
```
**Other ways this can be asked**
- Add two numbers given as digit lists.
