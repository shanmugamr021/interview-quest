# DSA (Scaler)
order: 21
part: Day 50: Stacks

## P: Balanced Paranthesis
level: easy
tags: book, scaler, dsa, python
The string has only ( ) [ ] { }. Return 1 if every bracket is closed in the right order, else 0.

- Input: a string of brackets.
- Output: 1 if balanced, else 0.

**Sample input**
```text
'{([])}'
```
**Sample output**
```text
1
```
### Solution
```python
class Solution:
    def solve(self, A):
        pairs = {')': '(', ']': '[', '}': '{'}
        stack = []
        for c in A:
            if c in pairs:
                if not stack or stack.pop() != pairs[c]:
                    return 0
            else:
                stack.append(c)
        return 0 if stack else 1
```
Time and space: O(n) time and space
**Other ways this can be asked**
- Longest valid parentheses.
- Minimum insertions to balance.

## P: Passing game
level: medium
tags: book, scaler, dsa, python
Player B has the ball. Then come A passes in array C. A number is a forward pass to that player id. A 0 is a back pass to whoever gave the ball to the current holder. Who has the ball at the end?

- Input: the number of passes A, the first player B, and the passes C.
- Output: who holds the ball at the end.

**Sample input**
```text
10
23
[86, 63, 60, 0, 47, 0, 99, 9, 0, 0]
```
**Sample output**
```text
63
```
### Solution
```python
class Solution:
    def solve(self, A, B, C):
        stack = [B]
        for x in C:
            if x == 0:
                stack.pop()
            else:
                stack.append(x)
        return stack[-1]
```
Time and space: O(A) time and space
**Other ways this can be asked**
- Browser back button.
- Undo in an editor.

## P: Evaluate Expression
level: easy
tags: book, scaler, dsa, python
A is an expression in Reverse Polish Notation, where the operator comes after its two numbers. Return its value.

- Input: a postfix expression as a list of tokens.
- Output: its value.

**Sample input**
```text
['2', '1', '+', '3', '*']
```
**Sample output**
```text
9
```
### Solution
```python
class Solution:
    def evalRPN(self, A):
        stack = []
        for t in A:
            if t in ('+', '-', '*', '/'):
                b = stack.pop()
                a = stack.pop()
                if t == '+':
                    stack.append(a + b)
                elif t == '-':
                    stack.append(a - b)
                elif t == '*':
                    stack.append(a * b)
                else:
                    q = abs(a) // abs(b)
                    stack.append(q if (a >= 0) == (b > 0) else -q)
            else:
                stack.append(int(t))
        return stack[-1]
```
Time and space: O(n) time and space
**Other ways this can be asked**
- Evaluate an infix expression.
- Build a calculator with brackets.

## P: Nearest Smaller Element
level: easy
tags: book, scaler, dsa, python
For every element, find the closest element on its left that is smaller. Use -1 if there is none.

- Input: an array.
- Output: for each element, the closest smaller one on its left, or -1.

**Sample input**
```text
[4, 5, 2, 10, 8]
```
**Sample output**
```text
[-1, 4, -1, 2, 2]
```
### Solution
```python
class Solution:
    def prevSmaller(self, A):
        stack = []
        result = []
        for x in A:
            while stack and stack[-1] >= x:
                stack.pop()
            result.append(stack[-1] if stack else -1)
            stack.append(x)
        return result
```
Time and space: O(n) time and space
**Other ways this can be asked**
- Next greater element.
- Stock span problem.

## P: Min Stack
level: easy
tags: book, scaler, dsa, python
Build a stack with push, pop, top and getMin, all O(1). On an empty stack, getMin and top return -1 and pop does nothing.

- Input: a sequence of operations.
- Output: the values returned by top and getMin.

**Sample input**
```text
push(5), push(2), push(7), getMin(), pop(), pop(), top(), getMin()
```
**Sample output**
```text
[2, 5, 5]
```
### Solution
```python
class MinStack:
    def __init__(self):
        self.items = []
    def push(self, x):
        low = x if not self.items else min(x, self.items[-1][1])
        self.items.append((x, low))
    def pop(self):
        if self.items:
            self.items.pop()
    def top(self):
        return self.items[-1][0] if self.items else -1
    def getMin(self):
        return self.items[-1][1] if self.items else -1
```
**Other ways this can be asked**
- Max stack.
- Do it with O(1) extra space using encoding.

## P: Next Greater
level: easy
tags: book, scaler, dsa, python
For every element, give the first greater element to its right, or -1.

- Input: an array A.
- Output: the next greater element of each.

**Sample input**
```text
[4, 5, 2, 10]
```
**Sample output**
```text
[5, 10, 10, -1]
```
### Solution
```python
class Solution:
    def nextGreater(self, A):
        stack, result = [], [-1] * len(A)
        for i in range(len(A) - 1, -1, -1):
            while stack and stack[-1] <= A[i]:
                stack.pop()
            if stack:
                result[i] = stack[-1]
            stack.append(A[i])
        return result
```
**Other ways this can be asked**
- "Daily temperatures": days until warmer.
- The array is circular.

## P: Redundant Braces
level: easy
tags: book, scaler, dsa, python
Return 1 if the expression has a pair of brackets that adds nothing, else 0.

- Input: an expression string.
- Output: 1 or 0.

**Sample input**
```text
'((a+b))'
```
**Sample output**
```text
1
```
### Solution
```python
class Solution:
    def braces(self, A):
        stack = []
        for c in A:
            if c in "(+-*/":
                stack.append(c)
            elif c == ")":
                operators = 0
                while stack[-1] != "(":
                    stack.pop()
                    operators += 1
                stack.pop()
                if operators == 0:
                    return 1
        return 0
```
**Other ways this can be asked**
- Count the redundant pairs.
- Remove them and return the clean expression.

## P: Infix to Postfix
level: easy
tags: book, scaler, dsa, python
Convert an expression like a+b into postfix like ab+. ^ binds strongest, then * and /, then + and -.

- Input: an infix expression.
- Output: the postfix expression.

**Sample input**
```text
'a+b*c'
```
**Sample output**
```text
'abc*+'
```
### Solution
```python
class Solution:
    def solve(self, A):
        rank = {"+": 1, "-": 1, "*": 2, "/": 2, "^": 3}
        out, stack = [], []
        for c in A:
            if c.isalpha():
                out.append(c)
            elif c == "(":
                stack.append(c)
            elif c == ")":
                while stack[-1] != "(":
                    out.append(stack.pop())
                stack.pop()
            else:
                while stack and stack[-1] != "(" and (
                        rank[stack[-1]] > rank[c] or (rank[stack[-1]] == rank[c] and c != "^")):
                    out.append(stack.pop())
                stack.append(c)
        while stack:
            out.append(stack.pop())
        return "".join(out)
```
**Other ways this can be asked**
- Convert to prefix.
