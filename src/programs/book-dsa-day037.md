# DSA (Scaler)
order: 21
part: Day 37: Recursion basics

## P: Find Factorial
level: easy
tags: book, scaler, dsa, python
Return A! (1 × 2 × ... × A) using recursion. 0! is 1.

- Input: a number A.
- Output: A!

**Sample input**
```text
4
```
**Sample output**
```text
24
```
### Solution
```python
class Solution:
    def solve(self, A):
        return 1 if A <= 1 else A * self.solve(A - 1)
```
Time and space: O(A) time, O(A) stack space
**Other ways this can be asked**
- Count the trailing zeros of A!.
- Do it with a loop.

## P: Find Fibonacci - II
level: easy
tags: book, scaler, dsa, python
Return the A-th number of 0, 1, 1, 2, 3, 5, ... (F0 = 0, F1 = 1).

- Input: a number A.
- Output: the A-th Fibonacci number.

**Sample input**
```text
4
```
**Sample output**
```text
3
```
### Solution
```python
class Solution:
    def findAthFibonacci(self, A):
        if A < 2:
            return A
        return self.findAthFibonacci(A - 1) + self.findAthFibonacci(A - 2)
```
Time and space: plain recursion is O(2^A)
**Other ways this can be asked**
- Make it O(A) with memo (Day 75).
- Count ways to climb stairs.

## P: Print 1 to A
level: easy
tags: book, scaler, dsa, python
Print 1 to A on one line using recursion, then a new line.

- Input: a number A.
- Output: 1 to A, printed.

**Sample input**
```text
4
```
**Sample output**
```text
1234
```
### Solution
```python
import sys
sys.setrecursionlimit(20000)
def show(n):
    if n == 0:
        return
    show(n - 1)
    print(n, end=" ")
class Solution:
    def solve(self, A):
        show(A)
        print()
```
Time and space: O(A) time, O(A) stack space
**Other ways this can be asked**
- Print A to 1.
- Print only the even numbers recursively.

## P: Print Array using Recursion
level: easy
tags: book, scaler, dsa, python
Print the array elements on one line without any loop. Keep the function signature given on Scaler.

- Input: an array and a start index.
- Output: every element, printed in order.

**Sample input**
```text
[5, 7, 9]
0
```
**Sample output**
```text
579
```
### Solution
i = 0next call
```python
def print_from(A, i):
    if i == len(A):
        print()
        return
    print(A[i], end=" ")
    print_from(A, i + 1)
```
Time and space: O(n) time, O(n) stack space
**Other ways this can be asked**
- Print the array backwards recursively.
- Sum the array recursively.

## P: Sum of Digits!
level: easy
tags: book, scaler, dsa, python
Add the digits of A using recursion.

- Input: a number A.
- Output: the digit sum.

**Sample input**
```text
46
```
**Sample output**
```text
10
```
### Solution
```python
class Solution:
    def solve(self, A):
        if A < 10:
            return A
        return A % 10 + self.solve(A // 10)
```
**Other ways this can be asked**
- Count the digits recursively.
- Repeat until one digit remains (digital root).

## P: Print A to 1 function
level: easy
tags: book, scaler, dsa, python
Print A down to 1 on one line using recursion, then a new line.

- Input: a number A.
- Output: A down to 1.

**Sample input**
```text
5
```
**Sample output**
```text
54321
```
### Solution
```python
def down(A):
    if A == 0:
        print()
        return
    print(A, end=" ")
    down(A - 1)
```
**Other ways this can be asked**
- Print 1 to A recursively.
- What changes if print comes after the recursive call?

## P: Decreasing Increasing in one Function
level: easy
tags: book, scaler, dsa, python
Print N down to 1 and then 1 up to N, with one recursive function and no loops.

- Input: a number N.
- Output: N..1 then 1..N.

**Sample input**
```text
4
```
**Sample output**
```text
43211234
```
### Solution
```python
def dec_then_inc(n):
    if n == 0:
        return
    print(n, end=" ")
    dec_then_inc(n - 1)
    print(n, end=" ")
```
**Other ways this can be asked**
- Print only odd numbers going down and even going up.
