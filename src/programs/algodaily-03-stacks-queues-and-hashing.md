# DSA (AlgoDaily)
order: 24
part: 3. Stacks, queues and hashing

## P: Next Greater Element in a Circular Array
level: medium
tags: algodaily, dsa, python, stack, array
For each value in a circular array, find the next larger value when walking forward and wrapping around. Use -1 when none exists.

*Same topic as the AlgoDaily book, page 230. Written fresh here, not copied.*

### Solution
```python
def next_greater_circular(nums):
    n = len(nums)
    out = [-1] * n
    stack = []  # indexes whose answer is still unknown
    for i in range(2 * n):
        x = nums[i % n]
        while stack and nums[stack[-1]] < x:
            out[stack.pop()] = x
        if i < n:
            stack.append(i)
    return out

print(next_greater_circular([1, 2, 1]))  # [2, -1, 2]
```
A monotonic stack over the array twice, which simulates the wrap-around. Each index is pushed and popped once, so O(n).

## P: Find Duplicate Words
level: easy
tags: algodaily, dsa, python, string, hash
Given a sentence, return the words that appear more than once, ignoring case.

*Same topic as the AlgoDaily book, page 235. Written fresh here, not copied.*

### Solution
```python
from collections import Counter

def duplicate_words(sentence):
    words = sentence.lower().split()
    count = Counter(words)
    seen, out = set(), []
    for w in words:
        if count[w] > 1 and w not in seen:
            seen.add(w)
            out.append(w)
    return out

print(duplicate_words("the cat and The dog and a cat"))  # ['the', 'cat', 'and']
```
Count words, then report repeated ones in first-seen order. O(n). Ask about punctuation before you code.

## P: K Largest Elements
level: medium
tags: algodaily, dsa, python, heap, array
Return the k largest values of an array.

*Same topic as the AlgoDaily book, page 238. Written fresh here, not copied.*

### Solution
```python
import heapq

def k_largest(nums, k):
    heap = []  # min-heap holding the k largest seen so far
    for x in nums:
        if len(heap) < k:
            heapq.heappush(heap, x)
        elif x > heap[0]:
            heapq.heapreplace(heap, x)
    return sorted(heap, reverse=True)

print(k_largest([3, 1, 5, 12, 2, 11], 3))  # [12, 11, 5]
```
Keep a min-heap of size k. The root is the smallest of the best k, so anything bigger replaces it. O(n log k), better than sorting when k is small.

## P: Implement a Hash Map
level: medium
tags: algodaily, dsa, python, design, hash
Build a hash map with put, get and remove without using the built-in dict.

*Same topic as the AlgoDaily book, page 242. Written fresh here, not copied.*

### Solution
```python
class HashMap:
    def __init__(self, size=16):
        self.buckets = [[] for _ in range(size)]

    def _bucket(self, key):
        return self.buckets[hash(key) % len(self.buckets)]

    def put(self, key, value):
        b = self._bucket(key)
        for i, (k, _) in enumerate(b):
            if k == key:
                b[i] = (key, value)
                return
        b.append((key, value))

    def get(self, key, default=None):
        for k, v in self._bucket(key):
            if k == key:
                return v
        return default

    def remove(self, key):
        b = self._bucket(key)
        for i, (k, _) in enumerate(b):
            if k == key:
                del b[i]
                return True
        return False

m = HashMap()
m.put("a", 1); m.put("b", 2); m.put("a", 3)
print(m.get("a"), m.get("z"), m.remove("b"))  # 3 None True
```
Array of buckets with chaining. Average O(1) per operation. Mention resizing when the load factor grows past about 0.75.

## P: LRU Cache
level: hard
tags: algodaily, dsa, python, design, hash, linked list
Design a cache with a fixed capacity. get and put must both be O(1). When it is full, evict the least recently used key.

*Same topic as the AlgoDaily book, page 725. Written fresh here, not copied.*

### Solution
```python
from collections import OrderedDict

class LRUCache:
    def __init__(self, capacity):
        self.cap = capacity
        self.data = OrderedDict()

    def get(self, key):
        if key not in self.data:
            return -1
        self.data.move_to_end(key)
        return self.data[key]

    def put(self, key, value):
        if key in self.data:
            self.data.move_to_end(key)
        self.data[key] = value
        if len(self.data) > self.cap:
            self.data.popitem(last=False)

c = LRUCache(2)
c.put(1, 1); c.put(2, 2); c.get(1); c.put(3, 3)
print(c.get(2), c.get(1))  # -1 1
```
A hash map for lookup plus a recency order. OrderedDict gives both. If asked to build it by hand, use a hash map to nodes of a doubly linked list.
