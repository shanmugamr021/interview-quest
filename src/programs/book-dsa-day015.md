# DSA (Scaler)
order: 21
part: Day 15: Time complexity

## P: Count Factors - 2
level: easy
tags: book, scaler, dsa, python
Count the numbers that divide A with no remainder. A can be up to 10⁹. In simple words: A factor of A divides it with no remainder. Count them.

- Input: one number A.
- Output: the number of factors.

**Sample input**
```text
36
```
**Sample output**
```text
9
```
### Solution
```text
N = 36 1 36 2 18 3 12 4 9 6
factors come in pairs, so stop at √36 = 6
```
Brute force, O(A): test every number from 1 to A. Too slow for 10⁹.
Hard way, O(√A): factors come in pairs (i, A // i).
```python
class Solution:
    def solve(self, A):
        count = 0
        i=1
        while i * i <= A:
            if A % i == 0:
                count += 1 if i * i == A else 2
            i += 1
        return count
```
Dry run for A = 10: i = 1 gives pair (1, 10), count 2. i = 2 gives (2, 5), count 4. i = 3 does
not divide. 4 × 4 > 10, so stop.
**Other ways this can be asked**
- Is A prime? (exactly 2 factors)
