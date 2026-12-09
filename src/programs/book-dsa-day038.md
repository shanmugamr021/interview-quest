# DSA (Scaler)
order: 21
part: Day 38: Recursion

## P: Tower of Hanoi
level: medium
tags: book, scaler, dsa, python
Move A disks from tower 1 to tower 3, one at a time, never putting a bigger disk on a smaller one. Return every move as [disk, from, to]. Disk 1 is the smallest.

- Input: the number of disks A.
- Output: the list of moves [disk, from, to].

**Sample input**
```text
2
```
**Sample output**
```text
[[1, 1, 2], [2, 1, 3], [1, 2, 3]]
```
### Solution
```python
class Solution:
    def towerOfHanoi(self, A):
        moves = []
        def solve(n, src, dst, spare):
            if n == 0:
                return
            solve(n - 1, src, spare, dst)
            moves.append([n, src, dst])
            solve(n - 1, spare, dst, src)
        solve(A, 1, 3, 2)
        return moves
```
Dry run for A = 2: [1,1,2], [2,1,3], [1,2,3]. Total moves are always 2^A - 1.
Time and space: O(2^A) time
**Other ways this can be asked**
- How many moves are needed? 2^A - 1.
- What is the k-th move?

## P: All Indices Of Array
level: easy
tags: book, scaler, dsa, python
Return, in order, every index where B appears in A.

- Input: array A and value B.
- Output: every index where B occurs.

**Sample input**
```text
[1, 2, 3, 2]
2
```
**Sample output**
```text
[1, 3]
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        return [i for i, x in enumerate(A) if x == B]
```
Time and space: O(n) time, O(n) space
**Other ways this can be asked**
- Return the first and last index.
- Count the occurrences.

## P: Fast Power
level: easy
tags: book, scaler, dsa, python
Compute A to the power B quickly.

- Input: numbers A and B.
- Output: A to the power B.

**Sample input**
```text
2
10
```
**Sample output**
```text
1024
```
### Solution
```python
def fast_power(A, B):
    if B == 0:
        return 1
    half = fast_power(A, B // 2)
    return half * half * (A if B % 2 else 1)
```
Dry run for 2^10: it needs 2^5, which needs 2^2, then 2^1, then 2^0: only 5 calls.
Time and space: O(log B) time
**Other ways this can be asked**
- Compute it modulo M.
- Handle a negative exponent.

## P: Is magic?
level: easy
tags: book, scaler, dsa, python
Keep adding the digits until one digit remains. Return 1 if it is 1, else 0.

- Input: a number A.
- Output: 1 or 0.

**Sample input**
```text
83557
```
**Sample output**
```text
1
```
### Solution
```python
class Solution:
    def solve(self, A):
        if A < 10:
            return 1 if A == 1 else 0
        return self.solve(sum(int(c) for c in str(A)))
```
**Other ways this can be asked**
- "Add digits" until one digit remains.
- "Happy number": sum the squares of the digits.

## P: Check Palindrome using Recursion
level: easy
tags: book, scaler, dsa, python
Return 1 if the string is a palindrome, else 0, using recursion.

- Input: a string A.
- Output: 1 or 0.

**Sample input**
```text
'naman'
```
**Sample output**
```text
1
```
### Solution
```python
def check(s, i, j):
    if i >= j:
        return 1
    if s[i] != s[j]:
        return 0
    return check(s, i + 1, j - 1)
class Solution:
    def solve(self, A):
        return check(A, 0, len(A) - 1)
```
**Other ways this can be asked**
- Reverse a string recursively.
- Ignore spaces and capitals.

## P: Max of an Array Using Recursion
level: easy
tags: book, scaler, dsa, python
Return the largest element using recursion.

- Input: an array A.
- Output: the largest element.

**Sample input**
```text
[12, 10, 3, 4, 5]
```
**Sample output**
```text
12
```
### Solution
```python
def largest(A, i):
    if i == len(A) - 1:
        return A[i]
    return max(A[i], largest(A, i + 1))
class Solution:
    def getMax(self, A):
        return largest(A, 0)
```
**Other ways this can be asked**
- Find the minimum recursively.
- Sum the array recursively.

## P: First Index using Recursion
level: easy
tags: book, scaler, dsa, python
Return the first index where B appears, or -1, using recursion.

- Input: array A and value B.
- Output: the first index or -1.

**Sample input**
```text
[-3, 5, 6, 2]
6
```
**Sample output**
```text
2
```
### Solution
```python
def first(A, B, i):
    if i == len(A):
        return -1
    if A[i] == B:
        return i
    return first(A, B, i + 1)
class Solution:
    def solve(self, A, B):
        return first(A, B, 0)
```
**Other ways this can be asked**
- Find all indices.
- Binary search recursively.

## P: Last Index using Recursion
level: easy
tags: book, scaler, dsa, python
Return the last index where B appears, or -1, using recursion.

- Input: array A and value B.
- Output: the last index or -1.

**Sample input**
```text
[6, 5, 6, 2]
6
```
**Sample output**
```text
2
```
### Solution
```python
def last(A, B, i):
    if i < 0:
        return -1
    if A[i] == B:
        return i
    return last(A, B, i - 1)
class Solution:
    def solve(self, A, B):
        return last(A, B, len(A) - 1)
```
**Other ways this can be asked**
- Count the occurrences recursively.
