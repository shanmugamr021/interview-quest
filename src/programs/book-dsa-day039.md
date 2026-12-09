# DSA (Scaler)
order: 21
part: Day 39: Modular arithmetic

## P: Greatest Common Divisor
level: easy
tags: book, scaler, dsa, python
Return the largest number that divides both A and B, without library functions.

- Input: numbers A and B.
- Output: their GCD.

**Sample input**
```text
24
36
```
**Sample output**
```text
12
```
### Solution
```python
class Solution:
    def gcd(self, A, B):
        while B:
            A, B = B, A % B
        return A
```
Time and space: O(log min(A, B)) time
**Other ways this can be asked**
- Find the LCM.
- GCD of a whole array.

## P: Implement Power Function
level: easy
tags: book, scaler, dsa, python
Return (A^B) % C, never negative.

- Input: numbers A, B and modulus C.
- Output: A^B mod C, never negative.

**Sample input**
```text
2
3
3
```
**Sample output**
```text
2
```
### Solution
```python
class Solution:
    def Mod(self, A, B, C):
        result = 1 % C
        A %= C
        while B:
            if B & 1:
                result = result * A % C
            A=A*A%C
            B >>= 1
        return result
```
Time and space: O(log B) time
**Other ways this can be asked**
- "pow(x, n)".
- Find a modular inverse with Fermat's theorem.

## P: Pair Sum divisible by M
level: easy
tags: book, scaler, dsa, python
Count the pairs whose sum is divisible by B, modulo 10^9+7.

- Input: array A and number B.
- Output: the number of pairs whose sum is divisible by B, modulo 10^9+7.

**Sample input**
```text
[1, 2, 3, 4, 5]
2
```
**Sample output**
```text
4
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        seen = {}
        total = 0
        for x in A:
            r=x%B
            total += seen.get((B - r) % B, 0)
            seen[r] = seen.get(r, 0) + 1
        return total % 1000000007
```
Time and space: O(n + B) time, O(B) space
**Other ways this can be asked**
- Pairs of song lengths divisible by 60.
- Pairs whose difference is divisible by B.

## P: Divisor game
level: easy
tags: book, scaler, dsa, python
How many numbers up to A are divisible by both B and C?

- Input: numbers A, B, C.
- Output: the count of special integers.

**Sample input**
```text
12
3
2
```
**Sample output**
```text
2
```
### Solution
```python
from math import gcd
class Solution:
    def solve(self, A, B, C):
        return A // (B * C // gcd(B, C))
```
**Other ways this can be asked**
- Count numbers divisible by B or C.
- "Ugly number III."

## P: Largest Coprime Divisor
level: easy
tags: book, scaler, dsa, python
Find the largest divisor X of A that shares no factor with B.

- Input: numbers A and B.
- Output: the largest coprime divisor.

**Sample input**
```text
30
12
```
**Sample output**
```text
5
```
### Solution
```python
from math import gcd
class Solution:
    def cpFact(self, A, B):
        g = gcd(A, B)
        while g > 1:
            A //= g
            g = gcd(A, B)
        return A
```
**Other ways this can be asked**
- Are two numbers coprime?
- Count numbers up to N coprime with N.

## P: Mod Sum
level: easy
tags: book, scaler, dsa, python
Add A[i] % A[j] over every pair (i, j), modulo 10^9+7. Values are at most 1000.

- Input: an array A.
- Output: the sum of all A[i] % A[j].

**Sample input**
```text
[1, 2, 3]
```
**Sample output**
```text
5
```
### Solution
```python
from collections import Counter
class Solution:
    def solve(self, A):
        count = Counter(A)
        total = 0
        for x, cx in count.items():
            for y, cy in count.items():
                total += (x % y) * cx * cy
        return total % 1000000007
```
**Other ways this can be asked**
- Sum of A[i] // A[j] over all pairs.
- Count pairs with (A[i] + A[j]) divisible by M.

## P: A, B and Modulo
level: easy
tags: book, scaler, dsa, python
Find the largest M with A % M == B % M.

- Input: numbers A and B.
- Output: the largest M.

**Sample input**
```text
5
10
```
**Sample output**
```text
5
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        return abs(A - B)
```
**Other ways this can be asked**
- Largest M leaving the same remainder for a whole array: GCD of differences.
- Smallest M greater than 1.

## P: Delete one
level: easy
tags: book, scaler, dsa, python
Remove exactly one element so that the GCD of the rest is as large as possible.

- Input: an array A.
- Output: the maximum GCD after one removal.

**Sample input**
```text
[12, 15, 18]
```
**Sample output**
```text
6
```
### Solution
```python
from math import gcd
class Solution:
    def solve(self, A):
        n = len(A)
        left = [0] * (n + 1)
        right = [0] * (n + 1)
        for i in range(n):
            left[i + 1] = gcd(left[i], A[i])
        for i in range(n - 1, -1, -1):
            right[i] = gcd(right[i + 1], A[i])
        return max(gcd(left[i], right[i + 1]) for i in range(n))
```
**Other ways this can be asked**
- Product of array except self.
