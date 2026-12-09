# DSA (Scaler)
order: 21
part: Day 57: Primes and combinatorics

## P: Find All Primes
level: easy
tags: book, scaler, dsa, python
List all primes from 1 to A.

- Input: a number A.
- Output: all primes up to A.

**Sample input**
```text
12
```
**Sample output**
```text
[2, 3, 5, 7, 11]
```
### Solution
```python
class Solution:
    def solve(self, A):
        is_prime = [True] * (A + 1)
        primes = []
        for i in range(2, A + 1):
            if is_prime[i]:
                primes.append(i)
                for j in range(i * i, A + 1, i):
                    is_prime[j] = False
        return primes
```
Time and space: O(A log log A) time
**Other ways this can be asked**
- Count the primes below A.
- Sieve of Eratosthenes.

## P: Prime Sum
level: easy
tags: book, scaler, dsa, python
A is an even number above 2. Return two primes that add up to A, with the first as small as possible.

- Input: an even number A.
- Output: two primes [p, q] with p + q = A.

**Sample input**
```text
10
```
**Sample output**
```text
[3, 7]
```
### Solution
```python
class Solution:
    def primesum(self, A):
        is_prime = [True] * (A + 1)
        is_prime[0] = is_prime[1] = False
        for i in range(2, int(A ** 0.5) + 1):
            if is_prime[i]:
                is_prime[i * i::i] = [False] * len(range(i * i, A + 1, i))
        for a in range(2, A):
            if is_prime[a] and is_prime[A - a]:
                return [a, A - a]
```
Time and space: O(A log log A) time
**Other ways this can be asked**
- Goldbach's conjecture check.
- Count all prime pairs with sum A.

## P: Compute nCr % m
level: medium
tags: book, scaler, dsa, python
Return the number of ways to choose B items from A items, modulo C. C need not be prime.

- Input: A (n), B (r), C (m).
- Output: C(A, B) mod C.

**Sample input**
```text
5
2
13
```
**Sample output**
```text
10
```
### Solution
```python
class Solution:
    def solve(self, A, B, C):
        row = [1] + [0] * B
        for n in range(1, A + 1):
            for r in range(min(n, B), 0, -1):
                row[r] = (row[r] + row[r - 1]) % C
        return row[B] % C
```
Dry run for 5C2: the row [1, n, nC2] goes [1,1,0], [1,2,1], [1,3,3], [1,4,6], [1,5,10]. Answer
```python
10.
```
Time and space: O(A x B) time
**Other ways this can be asked**
- Pascal triangle value modulo m.
- Use Fermat's theorem when m is prime.

## P: Number of Digit One
level: easy
tags: book, scaler, dsa, python
Count how many times the digit 1 appears in all numbers from 0 to A.

- Input: a number A.
- Output: the count of digit 1.

**Sample input**
```text
11
```
**Sample output**
```text
4
```
### Solution
```python
class Solution:
    def solve(self, A):
        total, place = 0, 1
        while place <= A:
            high, rest = divmod(A, place * 10)
            total += high * place + min(max(rest - place + 1, 0), place)
            place *= 10
        return total
```
Time and space: O(log A) time
**Other ways this can be asked**
- Count how often digit k appears.
- Count numbers containing at least one 1.

## P: Consecutive Numbers Sum
level: easy
tags: book, scaler, dsa, python
In how many ways can A be written as a sum of consecutive positive integers (A alone counts)?

- Input: a number A.
- Output: the number of ways.

**Sample input**
```text
15
```
**Sample output**
```text
4
```
### Solution
```python
class Solution:
    def solve(self, A):
        ways, k = 0, 1
        while k * (k + 1) // 2 <= A:
            if (A - k * (k - 1) // 2) % k == 0:
                ways += 1
            k += 1
        return ways
```
Time and space: O(sqrt A) time
**Other ways this can be asked**
- List the sequences themselves.
