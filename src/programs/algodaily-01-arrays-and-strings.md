# DSA (AlgoDaily)
order: 22
part: 1. Arrays and strings

## P: Fizz Buzz
level: easy
tags: algodaily, dsa, python, array, loop
Return the numbers 1 to n as strings. Use "Fizz" for multiples of 3, "Buzz" for multiples of 5 and "FizzBuzz" for both.

*Same topic as the AlgoDaily book, page 126. Written fresh here, not copied.*

### Solution
```python
def fizz_buzz(n):
    out = []
    for i in range(1, n + 1):
        s = ("Fizz" if i % 3 == 0 else "") + ("Buzz" if i % 5 == 0 else "")
        out.append(s or str(i))
    return out

print(fizz_buzz(5))  # ['1', '2', 'Fizz', '4', 'Buzz']
```
Build the word from the two checks and fall back to the number. Check the both-case first or let the two parts join. O(n).

## P: Array Intersection
level: easy
tags: algodaily, dsa, python, array, set
Given two arrays, return the values that appear in both, each value once.

*Same topic as the AlgoDaily book, page 123. Written fresh here, not copied.*

### Solution
```python
def intersection(a, b):
    return sorted(set(a) & set(b))

print(intersection([1, 2, 2, 3], [2, 2, 3, 4]))  # [2, 3]
```
Sets give O(1) membership, so the whole job is O(n + m). If both arrays are sorted you can use two pointers with O(1) extra space.

## P: Reverse Only Alphabetical
level: easy
tags: algodaily, dsa, python, string, two pointers
Reverse only the letters of a string and keep every other character where it is. Example: `a-bC-dEf` becomes `f-Ed-Cba`.

*Same topic as the AlgoDaily book, page 130. Written fresh here, not copied.*

### Solution
```python
def reverse_letters(s):
    chars = list(s)
    i, j = 0, len(chars) - 1
    while i < j:
        if not chars[i].isalpha():
            i += 1
        elif not chars[j].isalpha():
            j -= 1
        else:
            chars[i], chars[j] = chars[j], chars[i]
            i += 1
            j -= 1
    return "".join(chars)

print(reverse_letters("a-bC-dEf"))  # f-Ed-Cba
```
Two pointers from both ends. Skip a pointer that is on a non-letter, swap when both are on letters. O(n).

## P: Is An Anagram
level: easy
tags: algodaily, dsa, python, string, hash
Check whether two strings are anagrams: the same letters with the same counts in any order.

*Same topic as the AlgoDaily book, page 134. Written fresh here, not copied.*

### Solution
```python
from collections import Counter

def is_anagram(a, b):
    return Counter(a) == Counter(b)

print(is_anagram("listen", "silent"))  # True
```
Compare letter counts. O(n). Sorting both strings also works in O(n log n). Ask whether case and spaces matter.

## P: Validate Palindrome
level: easy
tags: algodaily, dsa, python, string, two pointers
Return true if a string reads the same both ways after ignoring case and anything that is not a letter or digit.

*Same topic as the AlgoDaily book, page 136. Written fresh here, not copied.*

### Solution
```python
def is_palindrome(s):
    i, j = 0, len(s) - 1
    while i < j:
        if not s[i].isalnum():
            i += 1
        elif not s[j].isalnum():
            j -= 1
        elif s[i].lower() != s[j].lower():
            return False
        else:
            i += 1
            j -= 1
    return True

print(is_palindrome("A man, a plan, a canal: Panama"))  # True
```
Two pointers moving inward, skipping characters that do not count. O(n) time, O(1) space, no cleaned copy needed.

## P: Majority Element
level: easy
tags: algodaily, dsa, python, array, voting
An array has an element that appears more than n/2 times. Find it in O(n) time and O(1) space.

*Same topic as the AlgoDaily book, page 142. Written fresh here, not copied.*

### Solution
```python
def majority(nums):
    cand, count = None, 0
    for x in nums:
        if count == 0:
            cand = x
        count += 1 if x == cand else -1
    return cand

print(majority([2, 2, 1, 1, 2, 2, 3]))  # 2
```
Boyer-Moore voting: a majority element cannot be cancelled out by all the others, so it is the survivor. A hash map also works but uses O(n) space.

## P: Sum Digits Until One
level: easy
tags: algodaily, dsa, python, math
Keep adding the digits of a number until a single digit is left. Return it.

*Same topic as the AlgoDaily book, page 148. Written fresh here, not copied.*

### Solution
```python
def digital_root(n):
    if n == 0:
        return 0
    return 1 + (n - 1) % 9

print(digital_root(38))  # 2  (38 -> 11 -> 2)
```
Digital root. A loop is fine in an interview. The O(1) formula is `1 + (n - 1) % 9` for n > 0.

## P: Detect Substring in String
level: easy
tags: algodaily, dsa, python, string
Return the index where a needle first appears inside a haystack, or -1 if it does not.

*Same topic as the AlgoDaily book, page 150. Written fresh here, not copied.*

### Solution
```python
def find_substring(hay, needle):
    n, m = len(hay), len(needle)
    for i in range(n - m + 1):
        if hay[i:i + m] == needle:
            return i
    return -1

print(find_substring("hello world", "wor"))  # 6
```
Brute force is O(n*m) and is the answer to give first. Mention KMP, which reaches O(n + m) by never moving back in the haystack.

## P: Find First Non-Repeating Character
level: easy
tags: algodaily, dsa, python, string, hash
Return the first character of a string that appears only once, or None.

*Same topic as the AlgoDaily book, page 154. Written fresh here, not copied.*

### Solution
```python
from collections import Counter

def first_unique(s):
    count = Counter(s)
    for ch in s:
        if count[ch] == 1:
            return ch
    return None

print(first_unique("swiss"))  # w
```
Two passes: count, then scan in the original order. O(n) time, O(k) space for k distinct characters.

## P: Remove Duplicates From Array
level: easy
tags: algodaily, dsa, python, array, two pointers
Remove duplicates from a sorted array in place. Return the new length.

*Same topic as the AlgoDaily book, page 170. Written fresh here, not copied.*

### Solution
```python
def remove_duplicates(nums):
    if not nums:
        return 0
    write = 1
    for read in range(1, len(nums)):
        if nums[read] != nums[write - 1]:
            nums[write] = nums[read]
            write += 1
    return write

a = [1, 1, 2, 2, 3]
n = remove_duplicates(a)
print(n, a[:n])  # 3 [1, 2, 3]
```
A read pointer scans, a write pointer marks where the next unique value goes. O(n) time, O(1) space.

## P: Zeros to the End
level: easy
tags: algodaily, dsa, python, array, two pointers
Move every 0 to the end of an array in place and keep the order of the other values.

*Same topic as the AlgoDaily book, page 226. Written fresh here, not copied.*

### Solution
```python
def move_zeros(nums):
    write = 0
    for read in range(len(nums)):
        if nums[read] != 0:
            nums[write], nums[read] = nums[read], nums[write]
            write += 1
    return nums

print(move_zeros([0, 1, 0, 3, 12]))  # [1, 3, 12, 0, 0]
```
Same read and write pointer idea as removing duplicates. Swapping keeps it one pass with O(1) space.

## P: Is A Subsequence
level: easy
tags: algodaily, dsa, python, string, two pointers
Check whether string s can be made from string t by deleting some characters without reordering the rest.

*Same topic as the AlgoDaily book, page 195. Written fresh here, not copied.*

### Solution
```python
def is_subsequence(s, t):
    i = 0
    for ch in t:
        if i < len(s) and s[i] == ch:
            i += 1
    return i == len(s)

print(is_subsequence("ace", "abcde"))  # True
```
Walk t once and advance in s on every match. O(len(t)).

## P: Product Except Self
level: medium
tags: algodaily, dsa, python, array, prefix
Return an array where each position holds the product of all the other values. Do not use division.

*Same topic as the AlgoDaily book, page 191. Written fresh here, not copied.*

### Solution
```python
def product_except_self(nums):
    n = len(nums)
    out = [1] * n
    left = 1
    for i in range(n):
        out[i] = left
        left *= nums[i]
    right = 1
    for i in range(n - 1, -1, -1):
        out[i] *= right
        right *= nums[i]
    return out

print(product_except_self([1, 2, 3, 4]))  # [24, 12, 8, 6]
```
Prefix product from the left, then multiply by the suffix product from the right. O(n) time, O(1) extra space besides the answer.

## P: Find the Missing Number
level: easy
tags: algodaily, dsa, python, array, math, xor
An array holds the numbers 0 to n with exactly one missing. Find it.

*Same topic as the AlgoDaily book, page 160. Written fresh here, not copied.*

### Solution
```python
def missing_number(nums):
    n = len(nums)
    return n * (n + 1) // 2 - sum(nums)

print(missing_number([3, 0, 1]))  # 2
```
Expected sum minus actual sum. XOR of all indexes and values also works and cannot overflow in languages with fixed integers. O(n).
