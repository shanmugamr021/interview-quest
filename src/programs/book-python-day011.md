# Python (Scaler)
order: 20
part: Day 11: Strings

## P: First Occurrence
level: easy
tags: book, scaler, python
Given a string A and an ASCII code B, return the first index (from 0) of that character, or -1.

- Input: a string A and an ASCII code B.
- Output: the index of the first such character, or -1.

**Sample input**
```text
'aabbcc'
98
```
**Sample output**
```text
2
```
### Solution
**Idea:** chr(98) turns the code into 'b', and find returns -1 when missing.
```python
class Solution:
    def solve(self, A, B):
        return A.find(chr(B))
```

## P: Replace Character
level: easy
tags: book, scaler, python
Replace every character with ASCII code B by the character with code C.

- Input: a string A and the ASCII codes B and C.
- Output: the string with every character B replaced by C.

**Sample input**
```text
'aabbccbb'
98
100
```
**Sample output**
```text
'aaddccdd'
```
### Solution
```python
class Solution:
    def solve(self, A, B, C):
        return A.replace(chr(B), chr(C))
```

## P: Date formatting
level: easy
tags: book, scaler, python
A date is given as DD/MM/YYYY. Return it in two formats: MM/DD/YYYY and YYYY/MM/DD. Check on Scaler whether the answer is expected as two values or two lines.

- Input: a date written DD/MM/YYYY.
- Output: the date as MM/DD/YYYY and as YYYY/MM/DD.

**Sample input**
```text
'08/12/1998'
```
**Sample output**
```text
('12/08/1998', '1998/12/08')
```
### Solution
```python
def convert(date):
    d, m, y = date.strip('"').split("/")
    return f"{m}/{d}/{y}", f"{y}/{m}/{d}"
```

## P: No. of Alphabets & Digits
level: easy
tags: book, scaler, python
Count the letters and the digits in a sentence. Symbols and spaces are ignored.

- Input: a sentence.
- Output: the count of letters and of digits.

**Sample input**
```text
'Room 42'
```
**Sample output**
```text
(4, 2)
```
### Solution
```python
def count(sentence):
    letters = sum(ch.isalpha() for ch in sentence)
    digits = sum(ch.isdigit() for ch in sentence)
    return letters, digits
```

## P: Replacing Character
level: easy
tags: book, scaler, python
Take the first character of s. Replace every later occurrence of it with $. The first one stays.

- Input: a string s.
- Output: the changed string.

**Sample input**
```text
'restart'
```
**Sample output**
```text
'resta$t'
```
### Solution
```python
def replace_first_char(s):
    return s[0] + s[1:].replace(s[0], "$")
```

## P: Palindrome or not
level: easy
tags: book, scaler, python
Return True if the string reads the same backwards, else False.

- Input: a string.
- Output: True or False.

**Sample input**
```text
'level'
```
**Sample output**
```text
True
```
### Solution
def is_palindrome(s):
