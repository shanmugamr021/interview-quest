# DSA (Scaler)
order: 21
part: Day 61: Backtracking

## P: Generate Subsets
level: easy
tags: book, scaler, dsa, python
Return every subset of a set of different numbers, in sorted (lexicographic) order.

- Input: distinct numbers A.
- Output: all subsets in sorted order.

**Sample input**
```text
[1, 2, 3]
```
**Sample output**
```text
[[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]]
```
### Solution
```python
class Solution:
    def subsets(self, A):
        A = sorted(A)
        result = []
        def go(start, current):
            result.append(current[:])
            for i in range(start, len(A)):
                current.append(A[i])
                go(i + 1, current)
                current.pop()
        go(0, [])
        return result
```
Time and space: O(n x 2^n) time
**Other ways this can be asked**
- Subsets when values repeat.
- Generate them with bit masks.

## P: Permutations
level: easy
tags: book, scaler, dsa, python
Return every ordering of the numbers, without library functions.

- Input: distinct numbers A.
- Output: all orderings.

**Sample input**
```text
[1, 2, 3]
```
**Sample output**
```text
[[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]
```
### Solution
```python
class Solution:
    def permute(self, A):
        result = []
        used = [False] * len(A)
        def go(current):
            if len(current) == len(A):
                result.append(current[:])
                return
            for i in range(len(A)):
                if not used[i]:
                    used[i] = True
                    current.append(A[i])
                    go(current)
                    current.pop()
                    used[i] = False
        go([])
        return result
```
Time and space: O(n x n!) time
**Other ways this can be asked**
- Permutations with duplicates.
- Next permutation.

## P: Generate all Parentheses II
level: easy
tags: book, scaler, dsa, python
Return all valid strings made of A pairs of brackets.

- Input: number of pairs A.
- Output: all valid strings.

**Sample input**
```text
2
```
**Sample output**
```text
['(())', '()()']
```
### Solution
**Idea:** you may add ( while some remain, and ) only if it has a partner.
```text
A=2
                              (
           ((                                    ()
     (())                                   ()(
```
```python
class Solution:
    def generateParenthesis(self, A):
        result = []
        def go(s, opened, closed):
            if len(s) == 2 * A:
                result.append(s)
                return
            if opened < A:
                go(s + "(", opened + 1, closed)
            if closed < opened:
                go(s + ")", opened, closed + 1)
        go("", 0, 0)
        return result
```
Time and space: O(Catalan(A) x A) time
**Other ways this can be asked**
- Count the valid strings.
- Check whether a string is balanced.

## P: Letter Phone
level: easy
tags: book, scaler, dsa, python
Given a string of digits, list all letter strings it can mean on a phone keypad (0 stays 0, 1 stays 1), in sorted order.

- Input: a string of digits.
- Output: all combinations, sorted.

**Sample input**
```text
'23'
```
**Sample output**
```text
['ad', 'ae', 'af', 'bd', 'be', 'bf', 'cd', 'ce', 'cf']
```
### Solution
```python
class Solution:
    def letterCombinations(self, A):
        keys = {"0": "0", "1": "1", "2": "abc", "3": "def", "4": "ghi",
                "5": "jkl", "6": "mno", "7": "pqrs", "8": "tuv", "9": "wxyz"}
        result = [""]
        for d in A:
            result = [prefix + c for prefix in result for c in keys[d]]
        return result
```
Time and space: O(4^n) time
**Other ways this can be asked**
- T9 dictionary lookup.
- Generate all combinations of given letter groups.

## P: Kth Symbol - Easy
level: easy
tags: book, scaler, dsa, python
Row 1 is 0. Each next row replaces 0 by 01 and 1 by 10. Return the symbol at index B (from 0) in row A.

- Input: row A and index B.
- Output: 0 or 1.

**Sample input**
```text
4
4
```
**Sample output**
```text
1
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        if B == 0:
            return 0
        return self.solve(A - 1, B // 2) ^ (B & 1)
```
Time and space: O(A) time
**Other ways this can be asked**
- Generate the whole row.
