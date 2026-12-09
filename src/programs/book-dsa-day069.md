# DSA (Scaler)
order: 21
part: Day 69: Hashing design

## P: Longest Subarray Zero Sum
level: easy
tags: book, scaler, dsa, python
Find the length of the longest subarray with sum 0.

- Input: an array A.
- Output: the longest length.

**Sample input**
```text
[1, -2, 1, 2]
```
**Sample output**
```text
3
```
### Solution
```python
class Solution:
    def solve(self, A):
        first = {0: -1}
        total = best = 0
        for i, x in enumerate(A):
            total += x
            if total in first:
                best = max(best, i - first[total])
            else:
                first[total] = i
        return best
```
Time and space: O(n) time and space
**Other ways this can be asked**
- Longest subarray with sum K.
- Equal number of 0s and 1s.

## ~P: Group Anagrams 1
level: easy
tags: book, scaler, dsa, python
Put words made of the same letters into the same group.

- Input: a list of words.
- Output: the groups.

**Sample input**
```text
['cat', 'dog', 'god', 'tca']
```
**Sample output**
```text
[['cat', 'tca'], ['dog', 'god']]
```
### Solution
```python
class Solution:
    def solve(self, A):
        groups = {}
        for word in A:
            groups.setdefault("".join(sorted(word)), []).append(word)
        return list(groups.values())
```
Time and space: O(total letters x log) time
**Other ways this can be asked**
- Count the anagram groups.
- Are two strings anagrams?

## P: Custom Hashmap (Chaining)
level: medium
tags: book, scaler, dsa, python
Build a hash map without using dictionaries: put, get, remove (returns the old value or -1) and size. Start with 4 buckets, use index = abs(key) % buckets, and double the buckets when elements / buckets is more than 2.

- Input: put, get, remove and size calls.
- Output: the returned values.

**Sample input**
```text
put(1, 10), put(5, 50), get(1), remove(5), size(), get(5)
```
**Sample output**
```text
[10, 50, 1, -1]
```
### Solution
**Idea:** each bucket is a small chain of [key, value] pairs. A Python list stands in for the chain
```python
index = abs(key) % 4
```
here; an interviewer may ask for real linked nodes.
```text
class CustomHashMap:
       def __init__(self):
               self.buckets = [[] for _ in range(4)]
               self.count = 0
       def _chain(self, key):
               return self.buckets[abs(key) % len(self.buckets)]
       def put(self, key, value):
               for pair in self._chain(key):
                      if pair[0] == key:
                             pair[1] = value
                             return
               self._chain(key).append([key, value])
               self.count += 1
               if self.count > 2 * len(self.buckets):
                      old = self.buckets
                      self.buckets = [[] for _ in range(2 * len(old))]
                      for chain in old:
                             for k, v in chain:
                                     self._chain(k).append([k, v])
       def get(self, key):
               for k, v in self._chain(key):
                      if k == key:
                             return v
               return -1
       def remove(self, key):
               chain = self._chain(key)
               for i, (k, v) in enumerate(chain):
                      if k == key:
                             chain.pop(i)
                        self.count -= 1
                        return v
          return -1
   def size(self):
          return self.count
```
Time and space: O(1) average per operation
**Other ways this can be asked**
- Design a HashSet.
- Open addressing instead of chaining.

## P: Count Subarrays
level: easy
tags: book, scaler, dsa, python
Count the subarrays whose elements are all different, modulo 10^9+7.

- Input: an array A.
- Output: the number of subarrays with unique elements.

**Sample input**
```text
[1, 1, 3]
```
**Sample output**
```text
4
```
### Solution
```python
class Solution:
    def solve(self, A):
        last = {}
        left = total = 0
        for i, x in enumerate(A):
            if x in last and last[x] >= left:
                left = last[x] + 1
            last[x] = i
            total += i - left + 1
        return total % 1000000007
```
Time and space: O(n) time and space
**Other ways this can be asked**
- Longest subarray with unique elements.
- Count substrings without repeating characters.

## P: Sort Array in given Order
level: easy
tags: book, scaler, dsa, python
Sort A so that values listed in B come first in B's order; the rest follow in increasing order.

- Input: arrays A and B.
- Output: A sorted in B's order.

**Sample input**
```text
[1, 2, 3, 4, 5, 4]
[5, 4, 2]
```
**Sample output**
```text
[5, 4, 4, 2, 1, 3]
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        rank = {v: i for i, v in enumerate(B)}
        return sorted(A, key=lambda x: (rank.get(x, len(B)), x))
```
Time and space: O(n log n) time
**Other ways this can be asked**
- "Relative sort array."
