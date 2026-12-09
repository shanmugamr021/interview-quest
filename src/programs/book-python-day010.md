# Python (Scaler)
order: 20
part: Day 10: Tuples and strings

## P: Low to High - II
level: easy
tags: book, scaler, python
Return the uppercase form of a lowercase string.

- Input: a string.
- Output: the string in upper case.

**Sample input**
```text
'hello'
```
**Sample output**
```text
'HELLO'
```
### Solution
```python
class Solution:
    def solve(self, S):
        return S.upper()
```

## P: Reverse the word - II
level: easy
tags: book, scaler, python
Return the string reversed, so scaler becomes relacs.

- Input: a string.
- Output: the string reversed.

**Sample input**
```text
'scaler'
```
**Sample output**
```text
'relacs'
```
### Solution
```python
class Solution:
    def solve(self, S):
        return S[::-1]
```

## P: Get the index
level: easy
tags: book, scaler, python
Return the index of elem in tuple tup, or -1 if it is not there.

- Input: a tuple and an element.
- Output: its index, or -1.

**Sample input**
```text
(10, 20, 30)
20
```
**Sample output**
```text
1
```
### Solution
```python
def get_index(tup, elem):
    for i, x in enumerate(tup):
        if x == elem:
            return i
    return -1
```

## P: Divide the tuple
level: easy
tags: book, scaler, python
Split a tuple into the elements at odd positions and at even positions, counting positions from 1. Print them as Odd: (...) and Even: (...).

- Input: a tuple.
- Output: two printed lines: odd positions, then even positions.

**Sample input**
```text
(1, 2, 3, 4)
```
**Sample output**
```text
Odd: (1, 3)
Even: (2, 4)
```
### Solution
**Idea:** position 1 is index 0, so odd positions are tup[0::2].
```python
def divide(tup):
    print("Odd:", tup[0::2])
    print("Even:", tup[1::2])
```

## P: String Manipulation
level: easy
tags: book, scaler, python
Write modify(s): if s has fewer than 3 characters, leave it. Otherwise add "ing" to the end, but if it already ends with "ing", add "ly" instead.

- Input: a string.
- Output: the modified string.

**Sample input**
```text
'play'
```
**Sample output**
```text
'playing'
```
### Solution
```python
def modify(s):
    if len(s) < 3:
        return s
    if s.endswith("ing"):
        return s + "ly"
    return s + "ing"
```

## P: Characters Swap
level: easy
tags: book, scaler, python
Swap the first two characters of s1 and s2, then return both strings joined by a space.

- Input: two strings.
- Output: one string with a space in the middle.

**Sample input**
```text
'abc'
'xyz'
```
**Sample output**
```text
'xyc abz'
```
### Solution
```python
def swap_chars(s1, s2):
    return s2[:2] + s1[2:] + " " + s1[:2] + s2[2:]
```

## P: Vowels vs Consonants - II
level: easy
tags: book, scaler, python
A has lowercase letters. Return [number of vowels, number of consonants].

- Input: a lowercase string A.
- Output: [vowels, consonants].

**Sample input**
```text
'scaler'
```
**Sample output**
```text
[2, 4]
```
### Solution
```python
class Solution:
    def solve(self, A):
        vowels = sum(1 for c in A if c in "aeiou")
```
