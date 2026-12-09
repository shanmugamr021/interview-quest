# DSA (Scaler)
order: 21
part: Day 36: Bit manipulation problems

## P: Single Number II
level: easy
tags: book, scaler, dsa, python
Every number appears three times except one. Find it without extra memory.

- Input: an array where every value appears three times except one.
- Output: that value.

**Sample input**
```text
[2, 2, 3, 2]
```
**Sample output**
```text
3
```
### Solution
```python
class Solution:
    def singleNumber(self, A):
        result = 0
        for bit in range(32):
            ones = sum((x >> bit) & 1 for x in A)
            if ones % 3:
                result |= 1 << bit
        return result
```
Time and space: O(32 × n) time, O(1) space
**Other ways this can be asked**
- Every value appears k times except one.
- Solve it with two bit masks (ones and twos).

## P: Subarrays with OR 1
level: easy
tags: book, scaler, dsa, python
In a 0/1 array, count the subarrays whose OR is 1, meaning they contain at least one 1.

- Input: a 0/1 array.
- Output: the number of subarrays whose OR is 1.

**Sample input**
```text
[0, 0, 1, 1, 0]
```
**Sample output**
```text
11
```
### Solution
```python
class Solution:
    def solve(self, A):
        last = -1
        total = 0
        for i, x in enumerate(A):
            if x == 1:
                last = i
            total += last + 1
        return total
```
Time and space: O(n) time, O(1) space
**Other ways this can be asked**
- Count subarrays containing at least one 1.
- Count subarrays whose AND is 1.

## P: Finding Good Days
level: easy
tags: book, scaler, dsa, python
The food stash is 1 on day 1 and doubles daily. A cat gets that day's stash only on good days. It received A units in total. How many good days were there?

- Input: a number A.
- Output: the number of 1 bits in A.

**Sample input**
```text
5
```
**Sample output**
```text
2
```
### Solution
```python
class Solution:
    def solve(self, A):
        return bin(A).count('1')
```
Time and space: O(number of bits) time
**Other ways this can be asked**
- Fewest powers of two that add up to A.
- "Number of 1 bits."

## P: Min XOR value
level: easy
tags: book, scaler, dsa, python
Find the smallest XOR of any two elements.

- Input: an array A.
- Output: the minimum XOR of a pair.

**Sample input**
```text
[0, 2, 5, 7]
```
**Sample output**
```text
2
```
### Solution
```python
class Solution:
    def findMinXor(self, A):
        A = sorted(A)
        return min(A[i] ^ A[i + 1] for i in range(len(A) - 1))
```
**Other ways this can be asked**
- Maximum XOR of two numbers (use a trie).
- Minimum difference between any two elements.

## P: Strange Equality
level: easy
tags: book, scaler, dsa, python
X is the largest number below A, and Y the smallest above A, such that XOR with A equals the sum with A (no common 1 bits). Return X ^ Y.

- Input: a number A.
- Output: X XOR Y.

**Sample input**
```text
5
```
**Sample output**
```text
10
```
### Solution
```python
class Solution:
    def solve(self, A):
        y = 1 << A.bit_length()
        x = (y - 1) ^ A
        return x ^ y
```
**Other ways this can be asked**
- Find the complement of a number.
- Find the smallest power of two above A.

## P: SUBARRAY OR
level: easy
tags: book, scaler, dsa, python
Add up the bitwise OR of every subarray, modulo 10^9+7.

- Input: an array A.
- Output: the sum of all subarray ORs.

**Sample input**
```text
[1, 2, 3, 4, 5]
```
**Sample output**
```text
71
```
### Solution
```python
class Solution:
    def solve(self, A):
        total = 0
        for bit in range(31):
            last = -1
            count = 0
            for i, x in enumerate(A):
                if x >> bit & 1:
                    last = i
                count += last + 1
            total += count << bit
        return total % 1000000007
```
**Other ways this can be asked**
- Sum of all subarray ANDs.
