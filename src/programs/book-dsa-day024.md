# DSA (Scaler)
order: 21
part: Day 24: Strings

## P: Toggle Case
level: easy
tags: book, scaler, dsa, python
Change small letters to capitals and capitals to small letters.

- Input: a string of letters.
- Output: every letter's case swapped.

**Sample input**
```text
'HeLLo'
```
**Sample output**
```text
'hEllO'
```
### Solution
```python
class Solution:
    def solve(self, A):
        return A.swapcase()
```
**Other ways this can be asked**
- Do it with ASCII values (add or subtract 32).
- Use XOR with 32.

## P: String operations
level: easy
tags: book, scaler, dsa, python
Join the string with itself, delete all capital letters, then replace every vowel (a, e, i, o, u) with #.

- Input: a lowercase and uppercase string.
- Output: the string doubled, capitals removed, vowels turned to #.

**Sample input**
```text
'aeiOUz'
```
**Sample output**
```text
'###z###z'
```
### Solution
```python
class Solution:
    def solve(self, A):
        return "".join('#' if c in 'aeiou' else c
            for c in A + A if not c.isupper())
```
**Other ways this can be asked**
- Remove vowels from a string.
- Duplicate a string and remove capitals.

## P: Longest Palindromic Substring
level: medium
tags: book, scaler, dsa, python
A palindrome reads the same backwards. Return the longest palindromic substring; if two have equal length, return the earlier one.

- Input: a string.
- Output: the longest part that reads the same backwards.

**Sample input**
```text
'aaaabaaa'
```
**Sample output**
```text
'aaabaaa'
```
### Solution
```python
class Solution:
    def longestPalindrome(self, A):
        best_start, best_len = 0, 1
        n = len(A)
        for c in range(n):
            for l, r in ((c, c), (c, c + 1)):
                while l >= 0 and r < n and A[l] == A[r]:
                    l -= 1
                    r += 1
                length = r - l - 1
                if length > best_len or (length == best_len and l + 1 < best_start):
                    best_start, best_len = l + 1, length
        return A[best_start:best_start + best_len]
```
Dry run for "abba": the centre between the two b's matches b = b, then a = a, so the
```python
length is 4.
```
**Other ways this can be asked**
- Count all palindromic substrings.
- Longest palindromic subsequence (DP). Longest Common Prefix [Google, Amazon, Adobe,

## P: Oracle]
level: easy
tags: book, scaler, dsa, python
Return the longest beginning that all the strings share.

- Input: a list of strings.
- Output: the common prefix.

**Sample input**
```text
['abab', 'ab', 'abcd']
```
**Sample output**
```text
'ab'
```
### Solution
```python
class Solution:
    def longestCommonPrefix(self, A):
        low, high = min(A), max(A)
        i=0
        while i < len(low) and low[i] == high[i]:
            i += 1
        return low[:i]
```
**Other ways this can be asked**
- Find the longest common suffix.
- Solve it with a trie. Amazing Subarrays [Expedia Group, Facebook,

## P: Dunzo]
level: easy
tags: book, scaler, dsa, python
Count the substrings that start with a vowel (either case). Return the count modulo 10003.

- Input: a string.
- Output: the count modulo 10003.

**Sample input**
```text
'ABEC'
```
**Sample output**
```text
6
```
### Solution
```python
class Solution:
    def solve(self, A):
        n = len(A)
        return sum(n - i for i, c in enumerate(A) if c in "aeiouAEIOU") % 10003
```
**Other ways this can be asked**
- Count substrings that end with a vowel.
- Count substrings that start and end with a vowel. Count Occurrences [TCS, Wipro, Infosys,

## P: Cognizant]
level: easy
tags: book, scaler, dsa, python
Count how many times "bob" appears in A. Overlaps count.

- Input: a string A.
- Output: the number of matches.

**Sample input**
```text
'bobob'
```
**Sample output**
```text
2
```
### Solution
```python
class Solution:
    def solve(self, A):
        return sum(1 for i in range(len(A) - 2) if A[i:i + 3] == "bob")
```
**Other ways this can be asked**
- Count any given pattern.
- Count only non-overlapping matches.

## P: Isalnum() [TCS, Wipro, Infosys, Cognizant]
level: easy
tags: book, scaler, dsa, python
Return 1 if every character in the list is a letter or a digit, else 0.

- Input: a list of characters.
- Output: 1 or 0.

**Sample input**
```text
['S', 'c', '#', '2']
```
**Sample output**
```text
0
```
### Solution
```python
class Solution:
    def solve(self, A):
        return 1 if all(c.isalnum() for c in A) else 0
```
**Other ways this can be asked**
- Check that all characters are letters.
