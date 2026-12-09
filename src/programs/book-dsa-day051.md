# DSA (Scaler)
order: 21
part: Day 51: Stack problems

## P: Double Character Trouble
level: easy
tags: book, scaler, dsa, python
Repeatedly delete the first pair of equal neighbouring letters until none is left. Return what remains.

- Input: a string.
- Output: the string after removing equal neighbouring pairs repeatedly.

**Sample input**
```text
'abccbc'
```
**Sample output**
```text
'ac'
```
### Solution
```python
class Solution:
    def solve(self, A):
        stack = []
        for c in A:
            if stack and stack[-1] == c:
                stack.pop()
            else:
                stack.append(c)
        return "".join(stack)
```
Time and space: O(n) time and space
**Other ways this can be asked**
- Remove k adjacent duplicates.
- Process backspace characters.

## P: MAX and MIN
level: easy
tags: book, scaler, dsa, python
The value of a subarray is its maximum minus its minimum. Return the sum of the values of all subarrays, modulo 10^9+7.

- Input: an array.
- Output: the sum of (max - min) over all subarrays, modulo 10^9+7.

**Sample input**
```text
[4, 7, 3, 8]
```
**Sample output**
```text
26
```
### Solution
```python
class Solution:
    def solve(self, A):
        def total(sign):
            n = len(A)
            stack = []
            result = 0
            for i in range(n + 1):
                while stack and (i == n or sign * A[stack[-1]] <= sign * A[i]):
                    j = stack.pop()
                    left = stack[-1] if stack else -1
                    result += A[j] * (j - left) * (i - j)
                stack.append(i)
            return result
        return (total(1) - total(-1)) % 1000000007
```
total(1) is the sum of all subarray maximums and total(-1) the sum of all minimums.
Time and space: O(n) time and space
**Other ways this can be asked**
- Sum of subarray minimums.
- Sum of subarray ranges.

## P: Largest Rectangle in Histogram
level: medium
tags: book, scaler, dsa, python
Bars of width 1 have heights A. Find the area of the biggest rectangle that fits inside them.

- Input: bar heights.
- Output: the largest rectangle area.

**Sample input**
```text
[2, 1, 5, 6, 2, 3]
```
**Sample output**
```text
10
```
### Solution
```python
class Solution:
    def largestRectangleArea(self, A):
        stack = []
        best = 0
        for i, h in enumerate(list(A) + [0]):
            while stack and A[stack[-1]] >= h:
                height = A[stack.pop()]
                left = stack[-1] if stack else -1
                best = max(best, height * (i - left - 1))
            stack.append(i)
        return best
```
Dry run: when the bar of height 2 (index 4) arrives, 6 gives 6 × 1 and then 5 gives 5 × 2 =
```python
10.
```
Time and space: O(n) time and space
**Other ways this can be asked**
- Maximal rectangle in a binary matrix.
- Largest area under a skyline.

## P: Max Rectangle in Binary Matrix
level: easy
tags: book, scaler, dsa, python
Find the area of the largest rectangle made only of 1s.

- Input: a binary matrix.
- Output: the largest area.

**Sample input**
```text
[[1, 1, 1], [0, 1, 1], [1, 0, 0]]
```
**Sample output**
```text
4
```
### Solution
```python
class Solution:
    def maximalRectangle(self, A):
        heights = [0] * len(A[0])
        best = 0
        for row in A:
            heights = [h + 1 if x else 0 for h, x in zip(heights, row)]
            stack = []
            for i, h in enumerate(heights + [0]):
                while stack and heights[stack[-1]] >= h:
                    top = stack.pop()
                    width = i - stack[-1] - 1 if stack else i
                    best = max(best, heights[top] * width)
                stack.append(i)
        return best
```
**Other ways this can be asked**
- Largest square of 1s (DP).
- Largest rectangle in a histogram (Day 51).

## P: Check two bracket expressions
level: easy
tags: book, scaler, dsa, python
Expressions use single letters, +, - and brackets. Return 1 if both mean the same.

- Input: two expression strings.
- Output: 1 or 0.

**Sample input**
```text
'-(a+b+c)'
'-a-b-c'
```
**Sample output**
```text
1
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        def signs(s):
            result, stack, sign = {}, [1], 1
            for c in s:
                if c == "+":
                    sign = 1
                elif c == "-":
                    sign = -1
                elif c == "(":
                    stack.append(stack[-1] * sign)
                    sign = 1
                elif c == ")":
                    stack.pop()
                else:
                    result[c] = stack[-1] * sign
                    sign = 1
            return result
        return 1 if signs(A) == signs(B) else 0
```
**Other ways this can be asked**
- Simplify an expression by removing brackets.
- Evaluate an expression with + - and brackets.

## P: Sort stack using another stack
level: easy
tags: book, scaler, dsa, python
Sort the values using only stack operations, and return them in ascending order.

- Input: the stack as an array.
- Output: the sorted array.

**Sample input**
```text
[5, 17, 100, 11]
```
**Sample output**
```text
[5, 11, 17, 100]
```
### Solution
```python
class Solution:
    def solve(self, A):
        source, ordered = A[:], []
        while source:
            x = source.pop()
            while ordered and ordered[-1] > x:
                source.append(ordered.pop())
            ordered.append(x)
        return ordered
```
**Other ways this can be asked**
- Sort a stack using recursion.
