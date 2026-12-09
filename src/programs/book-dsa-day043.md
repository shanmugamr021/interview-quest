# DSA (Scaler)
order: 21
part: Day 43: Sorting problems

## P: Partition Index
level: medium
tags: book, scaler, dsa, python
Use the last element as pivot. Put smaller values on its left and bigger ones on its right, changing A itself, and return the pivot's final index. All values are different.

- Input: an array.
- Output: the array partitioned around the pivot.

**Sample input**
```text
[5, 2, 7, 1, 6]
```
**Sample output**
```text
3
```
### Solution
```python
class Solution:
    def solve(self, A):
        pivot = A[-1]
        place = 0
        for i in range(len(A) - 1):
            if A[i] < pivot:
                A[i], A[place] = A[place], A[i]
                place += 1
        A[place], A[-1] = A[-1], A[place]
        return place
```
Time and space: O(n) time, O(1) space
**Other ways this can be asked**
- Quickselect for the k-th smallest.
- Three way partition.

## P: Quick Sort
level: easy
tags: book, scaler, dsa, python
Sort the array with quick sort.

- Input: an array.
- Output: the sorted array.

**Sample input**
```text
[4, 10, 2, 8]
```
**Sample output**
```text
[2, 4, 8, 10]
```
### Solution
```python
import random
class Solution:
    def solve(self, A):
        if len(A) <= 1:
            return list(A)
        p = random.choice(A)
        return (self.solve([x for x in A if x < p])
                + [x for x in A if x == p]
                + self.solve([x for x in A if x > p]))
```
This version is easy to read but uses extra lists. In an interview, mention the in-place
partition above.
Time and space: O(n log n) average, O(n²) worst
**Other ways this can be asked**
- Why choose a random pivot?
- Compare with merge sort.

## P: Factors sort
level: easy
tags: book, scaler, dsa, python
Sort numbers by how many factors they have. If equal, the smaller number comes first.

- Input: an array.
- Output: sorted by number of factors, then by value.

**Sample input**
```text
[6, 8, 9]
```
**Sample output**
```text
[9, 6, 8]
```
### Solution
```python
def factors(n):
    count = 0
    i=1
    while i * i <= n:
        if n % i == 0:
            count += 1 if i * i == n else 2
        i += 1
    return count
class Solution:
    def solve(self, A):
        return sorted(A, key=lambda x: (factors(x), x))
```
Time and space: O(n × sqrt(max)) time
**Other ways this can be asked**
- Sort by digit sum.
- Sort by frequency.

## P: Largest Number
level: easy
tags: book, scaler, dsa, python
Arrange the numbers to form the biggest possible number, returned as a string.

- Input: an array of non-negative integers.
- Output: the largest number formed by joining them, as a string.

**Sample input**
```text
[3, 30, 34, 5, 9]
```
**Sample output**
```text
'9534330'
```
### Solution
```python
from functools import cmp_to_key
class Solution:
    def largestNumber(self, A):
        words = sorted(map(str, A),
            key=cmp_to_key(lambda x, y: -1 if x + y > y + x else 1))
        result = "".join(words)
        return "0" if result[0] == "0" else result
```
Time and space: O(n log n) comparisons
**Other ways this can be asked**
- Smallest number from the pieces.
- Explain why comparing a+b with b+a works.

## P: Wave Array
level: easy
tags: book, scaler, dsa, python
Arrange the array so that a1 >= a2 <= a3 >= a4 ... and return the smallest such arrangement.

- Input: an array A.
- Output: the wave arrangement.

**Sample input**
```text
[1, 2, 3, 4]
```
**Sample output**
```text
[2, 1, 4, 3]
```
### Solution
```python
class Solution:
    def wave(self, A):
        A = sorted(A)
        for i in range(0, len(A) - 1, 2):
            A[i], A[i + 1] = A[i + 1], A[i]
        return A
```
**Other ways this can be asked**
- Wave starting with a1 <= a2.
- Do it in O(n) without sorting (any valid wave).

## P: B Closest Points to Origin
level: easy
tags: book, scaler, dsa, python
Points [x, y] are given (restaurants around you). Return the B points closest to (0, 0).

- Input: a list of points and the number B.
- Output: the B nearest points.

**Sample input**
```text
[[1, 3], [-2, 2]]
1
```
**Sample output**
```text
[[-2, 2]]
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        return sorted(A, key=lambda p: p[0] * p[0] + p[1] * p[1])[:B]
```
**Other ways this can be asked**
- Use a max heap of size B (O(n log B)).
- Closest points to another given location.

## P: Tens Digit Sorting
level: easy
tags: book, scaler, dsa, python
Sort numbers by their tens digit (0 if there is none). If two share a tens digit, the bigger number comes first. Use a comparator.

- Input: an array A.
- Output: the sorted array.

**Sample input**
```text
[15, 11, 7, 19]
```
**Sample output**
```text
[7, 19, 15, 11]
```
### Solution
```python
class Solution:
    def solve(self, A):
        return sorted(A, key=lambda x: (abs(x) // 10 % 10, -x))
```
**Other ways this can be asked**
- Sort by the last digit.
- Sort by digit sum, then by value.

## P: Sort 01
level: easy
tags: book, scaler, dsa, python
Sort an array of 0s and 1s without using a sort function.

- Input: an array of 0s and 1s.
- Output: the sorted array.

**Sample input**
```text
[0, 0, 1, 0, 1, 1, 0]
```
**Sample output**
```text
[0, 0, 0, 0, 1, 1, 1]
```
### Solution
```python
class Solution:
    def solve(self, A):
        zeros = A.count(0)
        return [0] * zeros + [1] * (len(A) - zeros)
```
**Other ways this can be asked**
- Sort 0s, 1s and 2s (Dutch flag).
