# DSA (Scaler)
order: 21
part: Day 16: Arrays

## P: Good Pair
level: easy
tags: book, scaler, dsa, python
Return 1 if two different positions of A add up to B, else 0.

- Input: a list A and a target B.
- Output: 1 if two different positions add up to B, else 0.

**Sample input**
```text
[1, 2, 3, 4]
7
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
        for x in A:
            if B - x in seen:
                return 1
            seen.add(x)
        return 0
```
**Other ways this can be asked**
- "Two Sum": return the two positions.
- Count all such pairs.

## ~P: Max Min of an Array
level: easy
tags: book, scaler, dsa, python
Return the largest element plus the smallest element.

- Input: a list A.
- Output: the largest plus the smallest element.

**Sample input**
```text
[-2, 1, -4, 5, 3]
```
**Sample output**
```text
1
```
### Solution
```python
class Solution:
    def solve(self, A):
        return max(A) + min(A)
```
**Other ways this can be asked**
- Return both values separately.
- Use as few comparisons as possible.

## P: Reverse in a range
level: easy
tags: book, scaler, dsa, python
Reverse the elements from index B to index C (both included).

- Input: a list A and positions B and C.
- Output: the list with that part reversed.

**Sample input**
```text
[1, 2, 3, 4]
2
3
```
**Sample output**
```text
[1, 2, 4, 3]
```
### Solution
```python
class Solution:
    def solve(self, A, B, C):
        while B < C:
            A[B], A[C] = A[C], A[B]
            B += 1
            C -= 1
        return A
```
**Other ways this can be asked**
- Reverse the whole array in place.
- Reverse in groups of k.

## P: Array Rotation
level: easy
tags: book, scaler, dsa, python
Rotate A to the right B times. B can be up to 10⁹.

- Input: a list A and the number of rotations B.
- Output: the rotated list.

**Sample input**
```text
[1, 2, 3, 4]
2
```
**Sample output**
```text
[3, 4, 1, 2]
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        k = B % len(A)
        return A[-k:] + A[:-k] if k else A
```
**Other ways this can be asked**
- Rotate to the left instead.
- Is one array a rotation of another?

## P: Count of elements
level: easy
tags: book, scaler, dsa, python
Count the elements that have at least one element greater than themselves.

- Input: an array A.
- Output: how many elements have a bigger element somewhere.

**Sample input**
```text
[5, 5, 3]
```
**Sample output**
```text
1
```
### Solution
```python
class Solution:
    def solve(self, A):
        return len(A) - A.count(max(A))
```
**Other ways this can be asked**
- Count elements that have at least one smaller element.
- Count elements with at least two bigger elements.

## P: Time to equality
level: easy
tags: book, scaler, dsa, python
In one second you can add 1 to one element. How many seconds until all elements are equal?

- Input: an array A.
- Output: the number of seconds.

**Sample input**
```text
[2, 4, 1, 3, 2]
```
**Sample output**
```text
8
```
### Solution
```python
class Solution:
    def solve(self, A):
        top = max(A)
        return sum(top - x for x in A)
```
**Other ways this can be asked**
- You may add or subtract 1: move everyone to the median.
