# DSA (Scaler)
order: 21
part: Day 40: Hashing

## P: Count distinct elements
level: easy
tags: book, scaler, dsa, python
How many different values are in the array?

- Input: an array A.
- Output: how many different values it has.

**Sample input**
```text
[3, 4, 3, 6, 6]
```
**Sample output**
```text
3
```
### Solution
```python
class Solution:
    def solve(self, A):
        return len(set(A))
```
Time and space: O(n) time and space
**Other ways this can be asked**
- Does the array contain duplicates?
- Distinct count in every window (Day 41).

## P: Frequency of element query
level: easy
tags: book, scaler, dsa, python
For every value in B, return how many times it appears in A.

- Input: array A and a list of query values B.
- Output: the frequency of each queried value.

**Sample input**
```text
[1, 2, 1, 1]
[1, 2, 5]
```
**Sample output**
```text
[3, 1, 0]
```
### Solution
```python
from collections import Counter
class Solution:
    def solve(self, A, B):
        count = Counter(A)
        return [count[x] for x in B]
```
Time and space: O(n + q) time
**Other ways this can be asked**
- Most frequent element.
- Frequency inside a range of positions.

## P: Check Pair Sum
level: easy
tags: book, scaler, dsa, python
Is there a pair at different positions in B that adds to A? Return 1 or 0. Note that A is the target here.

- Input: the target A and the array B.
- Output: 1 if a pair adds to A, else 0.

**Sample input**
```text
8
[3, 5, 1]
```
**Sample output**
```text
1
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        seen = set()
        for x in B:
            if A - x in seen:
                return 1
            seen.add(x)
        return 0
```
Time and space: O(n) time and space
**Other ways this can be asked**
- "Two Sum."
- The array is sorted: use two pointers.

## P: Count Pair Sum
level: easy
tags: book, scaler, dsa, python
Count the pairs that add to B, counting (i, j) and (j, i) once, modulo 10^9+7.

- Input: array A and target B.
- Output: the number of pairs i < j with A[i] + A[j] = B.

**Sample input**
```text
[2, 5, 2, 5]
7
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
            total += seen.get(B - x, 0)
            seen[x] = seen.get(x, 0) + 1
        return total % 1000000007
```
Time and space: O(n) time and space
**Other ways this can be asked**
- Count pairs with a given difference.
- Count triplets with a given sum.

## P: Common Elements
level: easy
tags: book, scaler, dsa, python
Return the elements common to both arrays. An element appears as often as it appears in both.

- Input: arrays A and B.
- Output: the common elements.

**Sample input**
```text
[1, 2, 2, 1]
[2, 3, 1, 2]
```
**Sample output**
```text
[1, 2, 2]
```
### Solution
```python
from collections import Counter
class Solution:
    def solve(self, A, B):
        return list((Counter(A) & Counter(B)).elements())
```
**Other ways this can be asked**
- Each common value only once ("intersection").
- Elements in A but not in B.

## P: Count unique elements
level: easy
tags: book, scaler, dsa, python
Count the values that appear exactly once.

- Input: an array A.
- Output: the count of values appearing once.

**Sample input**
```text
[3, 4, 3, 6, 6]
```
**Sample output**
```text
1
```
### Solution
```python
from collections import Counter
class Solution:
    def solve(self, A):
        return sum(1 for c in Counter(A).values() if c == 1)
```
**Other ways this can be asked**
- Count the distinct values.
- First unique value.

## P: Count Pair Difference
level: easy
tags: book, scaler, dsa, python
Count the ordered pairs (i, j), i ≠ j, with A[i] - A[j] = B, modulo 10^9+7.

- Input: array A and difference B.
- Output: the number of pairs.

**Sample input**
```text
[1, 2, 1, 2]
1
```
**Sample output**
```text
4
```
### Solution
```python
seen = {}
count = 0
for x in A:
    count += seen.get(x + B, 0)
    count += seen.get(x - B, 0)
    seen[x] = seen.get(x, 0) + 1
return count % 1000000007
```
**Other ways this can be asked**
- Count pairs with |A[i] - A[j]| = B.
