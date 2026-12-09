# DSA (Scaler)
order: 21
part: Day 42: Sorting

## ~P: Merge Two Sorted Arrays
level: easy
tags: book, scaler, dsa, python
Merge two sorted arrays into one sorted array in linear time, without library sort.

- Input: two sorted arrays.
- Output: one sorted array.

**Sample input**
```text
[1, 4, 5]
[2, 3]
```
**Sample output**
```text
[1, 2, 3, 4, 5]
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        i=j=0
        result = []
        while i < len(A) and j < len(B):
            if A[i] <= B[j]:
                result.append(A[i])
                i += 1
            else:
                result.append(B[j])
                j += 1
        return result + list(A[i:]) + list(B[j:])
```
Time and space: O(n + m) time and space
**Other ways this can be asked**
- Merge in place when the first has room at the end.
- Merge k sorted lists.

## P: Merge Sort
level: easy
tags: book, scaler, dsa, python
Sort the array with merge sort, O(n log n).

- Input: an array.
- Output: the sorted array.

**Sample input**
```text
[4, 1, 3, 2]
```
**Sample output**
```text
[1, 2, 3, 4]
```
### Solution
```python
class Solution:
    def solve(self, A):
        if len(A) <= 1:
            return list(A)
        mid = len(A) // 2
        L, R = self.solve(A[:mid]), self.solve(A[mid:])
        i=j=0
        out = []
        while i < len(L) and j < len(R):
            if L[i] <= R[j]:
                out.append(L[i])
                i += 1
            else:
                out.append(R[j])
                j += 1
        return out + L[i:] + R[j:]
```
Dry run for [3,7,1]: split into [3] and [7,1]; [7,1] becomes [1,7]; merging gives [1,3,7].
Time and space: O(n log n) time, O(n) space
**Other ways this can be asked**
- Sort a linked list (Day 65).
- Count inversions.

## P: Count Sort
level: easy
tags: book, scaler, dsa, python
Sort small positive integers by counting each value.

- Input: an array of small non-negative values.
- Output: the sorted array.

**Sample input**
```text
[3, 1, 3, 2]
```
**Sample output**
```text
[1, 2, 3, 3]
```
### Solution
```python
class Solution:
    def solve(self, A):
        count = [0] * (max(A) + 1)
        for x in A:
            count[x] += 1
        return [v for v, c in enumerate(count) for _ in range(c)]
```
Time and space: O(n + range) time and space
**Other ways this can be asked**
- Sort characters of a string.
- Why is it not used for huge ranges?

## P: Smallest Number
level: easy
tags: book, scaler, dsa, python
Arrange the digits to make the smallest number (leading zeros allowed), without library sort.

- Input: an array of digits.
- Output: the smallest number made from them, as the program returns it.

**Sample input**
```text
[6, 3, 4, 2, 7, 2, 1]
```
**Sample output**
```text
[1, 2, 2, 3, 4, 6, 7]
```
### Solution
```python
class Solution:
    def smallestNumber(self, A):
        count = [0] * 10
        for d in A:
            count[d] += 1
        return [d for d in range(10) for _ in range(count[d])]
```
Time and space: O(n log n) time
**Other ways this can be asked**
- Largest number from digits.
- Smallest number without a leading zero.

## P: Sort by Color
level: easy
tags: book, scaler, dsa, python
Sort an array of 0s, 1s and 2s without library sort.

- Input: an array of 0, 1 and 2.
- Output: the same array sorted.

**Sample input**
```text
[0, 1, 2, 0, 1, 2]
```
**Sample output**
```text
[0, 0, 1, 1, 2, 2]
```
### Solution
```python
class Solution:
    def sortColors(self, A):
        A = list(A)
        low, mid, high = 0, 0, len(A) - 1
        while mid <= high:
            if A[mid] == 0:
                A[low], A[mid] = A[mid], A[low]
                low += 1
                mid += 1
            elif A[mid] == 2:
                A[mid], A[high] = A[high], A[mid]
                high -= 1
            else:
                mid += 1
        return A
```
Time and space: O(n) time, O(1) space
**Other ways this can be asked**
- "Dutch national flag."
- Move all zeros to the end.

## P: Max Chunks To Make Sorted
level: easy
tags: book, scaler, dsa, python
A is a permutation of 0..N-1. Cut it into as many pieces as possible so that sorting each piece sorts the whole array.

- Input: a permutation of 0..N-1.
- Output: the maximum number of chunks.

**Sample input**
```text
[2, 0, 1, 3]
```
**Sample output**
```text
2
```
### Solution
```python
class Solution:
    def solve(self, A):
        top = chunks = 0
        for i, x in enumerate(A):
            top = max(top, x)
            if top == i:
                chunks += 1
        return chunks
```
**Other ways this can be asked**
- Duplicates are allowed ("Max Chunks II").
- Return the chunks themselves.

## P: Inversion count in an array
level: easy
tags: book, scaler, dsa, python
Count the pairs i < j with A[i] > A[j], modulo 10^9+7.

- Input: an array A.
- Output: the number of inversions.

**Sample input**
```text
[3, 4, 1, 2]
```
**Sample output**
```text
4
```
### Solution
```python
class Solution:
    def solve(self, A):
        def sort(a):
            if len(a) <= 1:
                return a, 0
            mid = len(a) // 2
            left, x = sort(a[:mid])
            right, y = sort(a[mid:])
            merged, i, j, count = [], 0, 0, x + y
            while i < len(left) and j < len(right):
                if left[i] <= right[j]:
                    merged.append(left[i])
                    i += 1
                else:
                    merged.append(right[j])
                    j += 1
                    count += len(left) - i
            return merged + left[i:] + right[j:], count
        return sort(A)[1] % 1000000007
```
**Other ways this can be asked**
- "How far is the array from sorted?"
- Count reverse pairs where A[i] > 2*A[j].

## P: Sort subarray with left and right index
level: easy
tags: book, scaler, dsa, python
Sort only the part of A from index B to C.

- Input: array A and indices B, C.
- Output: the array with that part sorted.

**Sample input**
```text
[59, 11, 8, 91, 49, 44, 8]
4
6
```
**Sample output**
```text
[59, 11, 8, 91, 8, 44, 49]
```
### Solution
```python
class Solution:
    def solve(self, A, B, C):
        return A[:B] + sorted(A[B:C + 1]) + A[C + 1:]
```
**Other ways this can be asked**
- Sort that part in descending order.
