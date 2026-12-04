# Data structures and algorithms (C# and Python)
order: 14

## P: Longest substring without repeating characters
level: medium
tags: sliding-window, string, dictionary
Given "abcabcbb", return 3 ("abc").
### Solution
**C#**

```csharp
static int LongestUnique(string s)
{
    var last = new Dictionary<char, int>();
    int best = 0, start = 0;
    for (int i = 0; i < s.Length; i++)
    {
        if (last.TryGetValue(s[i], out int seen) && seen >= start) start = seen + 1;
        last[s[i]] = i;
        best = Math.Max(best, i - start + 1);
    }
    return best;
}
```

**Python**

```python
def longest_unique(s):
    last, best, start = {}, 0, 0
    for i, ch in enumerate(s):
        if ch in last and last[ch] >= start:
            start = last[ch] + 1
        last[ch] = i
        best = max(best, i - start + 1)
    return best
```
Sliding window: the window `[start, i]` never holds a repeat. When a character repeats inside the window, move `start` past its last position. O(n) time.

## P: Maximum subarray sum (Kadane's algorithm)
level: medium
tags: array, dynamic-programming
Given [-2,1,-3,4,-1,2,1,-5,4], return 6 (subarray [4,-1,2,1]).
### Solution
**C#**

```csharp
static int MaxSubArray(int[] a)
{
    int current = a[0], best = a[0];
    for (int i = 1; i < a.Length; i++)
    {
        current = Math.Max(a[i], current + a[i]);
        best = Math.Max(best, current);
    }
    return best;
}
```

**Python**

```python
def max_sub_array(a):
    current = best = a[0]
    for x in a[1:]:
        current = max(x, current + x)
        best = max(best, current)
    return best
```
At each element, either extend the previous subarray or start fresh. O(n) time, O(1) space.

## P: Merge overlapping intervals
level: medium
tags: array, sorting
Merge [[1,3],[2,6],[8,10],[15,18]] into [[1,6],[8,10],[15,18]].
### Solution
**C#**

```csharp
static List<int[]> Merge(int[][] intervals)
{
    var result = new List<int[]>();
    foreach (var cur in intervals.OrderBy(x => x[0]))
    {
        if (result.Count > 0 && cur[0] <= result[^1][1])
            result[^1][1] = Math.Max(result[^1][1], cur[1]);
        else
            result.Add(new[] { cur[0], cur[1] });
    }
    return result;
}
```

**Python**

```python
def merge(intervals):
    result = []
    for start, end in sorted(intervals):
        if result and start <= result[-1][1]:
            result[-1][1] = max(result[-1][1], end)
        else:
            result.append([start, end])
    return result
```
Sort by start, then extend the last interval while they overlap. O(n log n) for the sort.

## P: Reverse a singly linked list
level: easy
tags: linked-list, pointers
Reverse 1→2→3→4 into 4→3→2→1.
### Solution
**C#**

```csharp
class Node { public int Val; public Node? Next; public Node(int v) => Val = v; }

static Node? Reverse(Node? head)
{
    Node? prev = null;
    while (head != null)
    {
        var next = head.Next;
        head.Next = prev;
        prev = head;
        head = next;
    }
    return prev;
}
```

**Python**

```python
class Node:
    def __init__(self, val, next=None):
        self.val, self.next = val, next

def reverse(head):
    prev = None
    while head:
        head.next, prev, head = prev, head, head.next
    return prev
```
Walk the list and point each node back to the previous one. O(n) time, O(1) space.

## P: Detect a cycle in a linked list
level: easy
tags: linked-list, two-pointers
Return true if following Next ever loops.
### Solution
**C#**

```csharp
static bool HasCycle(Node? head)
{
    Node? slow = head, fast = head;
    while (fast?.Next != null)
    {
        slow = slow!.Next;
        fast = fast.Next.Next;
        if (slow == fast) return true;
    }
    return false;
}
```

**Python**

```python
def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
        if slow is fast:
            return True
    return False
```
Floyd's tortoise and hare: the fast pointer moves two steps, the slow one step. If there is a cycle they meet. O(n) time, O(1) space.

## P: Find the middle of a linked list
level: easy
tags: linked-list, two-pointers
Return the middle node in one pass.
### Solution
**C#**

```csharp
static Node? Middle(Node? head)
{
    Node? slow = head, fast = head;
    while (fast?.Next != null) { slow = slow!.Next; fast = fast.Next.Next; }
    return slow;
}
```

**Python**

```python
def middle(head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
    return slow
```
When the fast pointer reaches the end, the slow pointer is in the middle.

## P: Merge two sorted arrays
level: easy
tags: array, two-pointers
Merge [1,3,5] and [2,4,6] into [1,2,3,4,5,6].
### Solution
**C#**

```csharp
static int[] MergeSorted(int[] a, int[] b)
{
    var r = new int[a.Length + b.Length];
    int i = 0, j = 0, k = 0;
    while (i < a.Length && j < b.Length) r[k++] = a[i] <= b[j] ? a[i++] : b[j++];
    while (i < a.Length) r[k++] = a[i++];
    while (j < b.Length) r[k++] = b[j++];
    return r;
}
```

**Python**

```python
def merge_sorted(a, b):
    r, i, j = [], 0, 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            r.append(a[i]); i += 1
        else:
            r.append(b[j]); j += 1
    return r + a[i:] + b[j:]
```
Two pointers, always take the smaller head. O(n + m). This is the merge step of merge sort.

## P: Implement an LRU cache
level: hard
tags: design, dictionary, linked-list
Design a cache with Get and Put in O(1) that evicts the least recently used item when full.
### Solution
**C#**

```csharp
public class LruCache<TKey, TValue> where TKey : notnull
{
    private readonly int _capacity;
    private readonly Dictionary<TKey, LinkedListNode<(TKey Key, TValue Value)>> _map = new();
    private readonly LinkedList<(TKey Key, TValue Value)> _order = new();

    public LruCache(int capacity) => _capacity = capacity;

    public bool TryGet(TKey key, out TValue value)
    {
        if (_map.TryGetValue(key, out var node))
        {
            _order.Remove(node);
            _order.AddFirst(node);          // mark as most recent
            value = node.Value.Value;
            return true;
        }
        value = default!;
        return false;
    }

    public void Put(TKey key, TValue value)
    {
        if (_map.TryGetValue(key, out var existing)) _order.Remove(existing);
        else if (_map.Count == _capacity)
        {
            _map.Remove(_order.Last!.Value.Key); // evict least recent
            _order.RemoveLast();
        }
        _map[key] = _order.AddFirst((key, value));
    }
}
```

**Python**

```python
from collections import OrderedDict

class LRUCache:
    def __init__(self, capacity):
        self.capacity = capacity
        self.data = OrderedDict()

    def get(self, key, default=None):
        if key not in self.data:
            return default
        self.data.move_to_end(key)          # mark as most recent
        return self.data[key]

    def put(self, key, value):
        if key in self.data:
            self.data.move_to_end(key)
        self.data[key] = value
        if len(self.data) > self.capacity:
            self.data.popitem(last=False)   # evict least recent
```
The dictionary finds a node in O(1). The linked list keeps recency order and moves or removes nodes in O(1). Follow-up: add a lock or use `ConcurrentDictionary` plus locking for thread safety.

## P: Top K frequent elements
level: medium
tags: dictionary, heap, priority-queue
Given [1,1,1,2,2,3] and k = 2, return [1,2].
### Solution
**C#**

```csharp
static int[] TopK(int[] nums, int k)
{
    var counts = nums.GroupBy(n => n).ToDictionary(g => g.Key, g => g.Count());
    var heap = new PriorityQueue<int, int>();          // min-heap by count
    foreach (var (num, count) in counts)
    {
        heap.Enqueue(num, count);
        if (heap.Count > k) heap.Dequeue();            // drop the least frequent
    }
    var result = new int[heap.Count];
    for (int i = result.Length - 1; i >= 0; i--) result[i] = heap.Dequeue();
    return result;
}
```

**Python**

```python
import heapq
from collections import Counter

def top_k(nums, k):
    counts = Counter(nums)
    return heapq.nlargest(k, counts, key=counts.get)   # O(n log k)
```
Count with a dictionary, keep a min-heap of size k. O(n log k). The LINQ one-liner `counts.OrderByDescending(x => x.Value).Take(k)` is O(n log n) but fine in interviews if you mention it.

## P: Group anagrams
level: medium
tags: string, dictionary
Group ["eat","tea","tan","ate","nat","bat"] into [["eat","tea","ate"],["tan","nat"],["bat"]].
### Solution
**C#**

```csharp
static IEnumerable<List<string>> GroupAnagrams(string[] words) =>
    words.GroupBy(w => new string(w.OrderBy(c => c).ToArray()))
         .Select(g => g.ToList());
```

**Python**

```python
from collections import defaultdict

def group_anagrams(words):
    groups = defaultdict(list)
    for w in words:
        groups["".join(sorted(w))].append(w)
    return list(groups.values())
```
Anagrams share the same sorted letters, so that is the group key. O(n · k log k) for n words of length k.

## P: Valid parentheses with several bracket types
level: easy
tags: stack
"({[]})" is valid, "([)]" is not.
### Solution
**C#**

```csharp
static bool IsValid(string s)
{
    var pairs = new Dictionary<char, char> { [')'] = '(', [']'] = '[', ['}'] = '{' };
    var stack = new Stack<char>();
    foreach (var c in s)
    {
        if (pairs.ContainsValue(c)) stack.Push(c);
        else if (pairs.TryGetValue(c, out var open))
        {
            if (stack.Count == 0 || stack.Pop() != open) return false;
        }
    }
    return stack.Count == 0;
}
```

**Python**

```python
def is_valid(s):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for c in s:
        if c in pairs.values():
            stack.append(c)
        elif c in pairs:
            if not stack or stack.pop() != pairs[c]:
                return False
    return not stack
```
Push openers, and each closer must match the latest opener. O(n).

## P: Binary tree traversals (in-order, pre-order, level-order)
level: medium
tags: tree, recursion, bfs
Print the values of a binary tree in different orders.
### Solution
**C#**

```csharp
class TreeNode { public int Val; public TreeNode? Left, Right; public TreeNode(int v) => Val = v; }

static void InOrder(TreeNode? n, List<int> outList)
{
    if (n == null) return;
    InOrder(n.Left, outList); outList.Add(n.Val); InOrder(n.Right, outList);
}

static List<List<int>> LevelOrder(TreeNode? root)
{
    var levels = new List<List<int>>();
    if (root == null) return levels;
    var q = new Queue<TreeNode>(); q.Enqueue(root);
    while (q.Count > 0)
    {
        var level = new List<int>();
        for (int i = q.Count; i > 0; i--)
        {
            var n = q.Dequeue(); level.Add(n.Val);
            if (n.Left != null) q.Enqueue(n.Left);
            if (n.Right != null) q.Enqueue(n.Right);
        }
        levels.Add(level);
    }
    return levels;
}
```

**Python**

```python
from collections import deque

class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right

def in_order(n, out):
    if not n:
        return
    in_order(n.left, out); out.append(n.val); in_order(n.right, out)

def level_order(root):
    levels, q = [], deque([root] if root else [])
    while q:
        level = []
        for _ in range(len(q)):
            n = q.popleft()
            level.append(n.val)
            if n.left: q.append(n.left)
            if n.right: q.append(n.right)
        levels.append(level)
    return levels
```
In-order on a binary search tree gives sorted values. Level-order uses a queue (BFS). Pre-order (node, left, right) is used to copy or serialise a tree.

## P: Maximum depth of a binary tree
level: easy
tags: tree, recursion
Return the number of nodes on the longest root-to-leaf path.
### Solution
**C#**

```csharp
static int MaxDepth(TreeNode? n) => n == null ? 0 : 1 + Math.Max(MaxDepth(n.Left), MaxDepth(n.Right));
```

**Python**

```python
def max_depth(n):
    return 0 if n is None else 1 + max(max_depth(n.left), max_depth(n.right))
```
O(n) time, O(h) stack for tree height h.

## P: Validate a binary search tree
level: medium
tags: tree, recursion
Every node must be greater than all values in its left subtree and smaller than all in its right.
### Solution
**C#**

```csharp
static bool IsBst(TreeNode? n, long min = long.MinValue, long max = long.MaxValue)
{
    if (n == null) return true;
    if (n.Val <= min || n.Val >= max) return false;
    return IsBst(n.Left, min, n.Val) && IsBst(n.Right, n.Val, max);
}
```

**Python**

```python
def is_bst(n, lo=float("-inf"), hi=float("inf")):
    if n is None:
        return True
    if not lo < n.val < hi:
        return False
    return is_bst(n.left, lo, n.val) and is_bst(n.right, n.val, hi)
```
Pass the allowed range down. Checking only the direct children is the classic wrong answer.

## P: Count islands in a grid
level: medium
tags: graph, dfs, matrix
In a grid of '1' (land) and '0' (water), count connected land groups (up, down, left, right).
### Solution
**C#**

```csharp
static int CountIslands(char[][] g)
{
    int count = 0;
    for (int r = 0; r < g.Length; r++)
        for (int c = 0; c < g[0].Length; c++)
            if (g[r][c] == '1') { count++; Sink(g, r, c); }
    return count;
}

static void Sink(char[][] g, int r, int c)
{
    if (r < 0 || c < 0 || r >= g.Length || c >= g[0].Length || g[r][c] != '1') return;
    g[r][c] = '0';
    Sink(g, r + 1, c); Sink(g, r - 1, c); Sink(g, r, c + 1); Sink(g, r, c - 1);
}
```

**Python**

```python
def count_islands(g):
    rows, cols = len(g), len(g[0])

    def sink(r, c):
        if r < 0 or c < 0 or r >= rows or c >= cols or g[r][c] != "1":
            return
        g[r][c] = "0"
        sink(r + 1, c); sink(r - 1, c); sink(r, c + 1); sink(r, c - 1)

    count = 0
    for r in range(rows):
        for c in range(cols):
            if g[r][c] == "1":
                count += 1
                sink(r, c)
    return count
```
Each land cell starts a DFS that marks the whole island visited. O(rows · cols). Use an explicit stack or BFS for very large grids to avoid stack overflow.

## P: Climbing stairs (dynamic programming)
level: easy
tags: dynamic-programming
You can climb 1 or 2 steps. How many ways to reach step n?
### Solution
**C#**

```csharp
static int ClimbStairs(int n)
{
    int a = 1, b = 1;                   // ways to reach step 0 and 1
    for (int i = 2; i <= n; i++) (a, b) = (b, a + b);
    return b;
}
```

**Python**

```python
def climb_stairs(n):
    a, b = 1, 1
    for _ in range(2, n + 1):
        a, b = b, a + b
    return b
```
Ways(n) = Ways(n-1) + Ways(n-2), a Fibonacci sequence. O(n) time, O(1) space. Mention that naive recursion is O(2^n) and memoisation fixes it.

## P: Coin change: fewest coins
level: medium
tags: dynamic-programming
Coins [1,2,5], amount 11 → 3 (5+5+1). Return -1 if impossible.
### Solution
**C#**

```csharp
static int CoinChange(int[] coins, int amount)
{
    var dp = Enumerable.Repeat(amount + 1, amount + 1).ToArray();
    dp[0] = 0;
    for (int a = 1; a <= amount; a++)
        foreach (var coin in coins)
            if (coin <= a) dp[a] = Math.Min(dp[a], dp[a - coin] + 1);
    return dp[amount] > amount ? -1 : dp[amount];
}
```

**Python**

```python
def coin_change(coins, amount):
    dp = [amount + 1] * (amount + 1)
    dp[0] = 0
    for a in range(1, amount + 1):
        for coin in coins:
            if coin <= a:
                dp[a] = min(dp[a], dp[a - coin] + 1)
    return -1 if dp[amount] > amount else dp[amount]
```
`dp[a]` is the fewest coins for amount a. O(amount · coins). Greedy fails for coin sets like [1,3,4] and amount 6.

## P: Product of array except self
level: medium
tags: array, prefix
For [1,2,3,4] return [24,12,8,6] without using division.
### Solution
**C#**

```csharp
static int[] ProductExceptSelf(int[] a)
{
    var r = new int[a.Length];
    r[0] = 1;
    for (int i = 1; i < a.Length; i++) r[i] = r[i - 1] * a[i - 1];   // product of the left side
    int right = 1;
    for (int i = a.Length - 1; i >= 0; i--) { r[i] *= right; right *= a[i]; }
    return r;
}
```

**Python**

```python
def product_except_self(a):
    r = [1] * len(a)
    for i in range(1, len(a)):
        r[i] = r[i - 1] * a[i - 1]          # product of the left side
    right = 1
    for i in range(len(a) - 1, -1, -1):
        r[i] *= right
        right *= a[i]
    return r
```
Multiply prefix products from the left by suffix products from the right. O(n) time, O(1) extra space besides the output.

## P: Move zeros to the end keeping order
level: easy
tags: array, two-pointers
[0,1,0,3,12] → [1,3,12,0,0] in place.
### Solution
**C#**

```csharp
static void MoveZeros(int[] a)
{
    int write = 0;
    foreach (var x in a) if (x != 0) a[write++] = x;
    while (write < a.Length) a[write++] = 0;
}
```

**Python**

```python
def move_zeros(a):
    write = 0
    for x in a:
        if x != 0:
            a[write] = x; write += 1
    for i in range(write, len(a)):
        a[i] = 0
```
Copy non-zero values forward, then fill the rest with zeros. O(n).

## P: String compression
level: easy
tags: string, stringbuilder
"aabcccccaaa" → "a2b1c5a3". Return the original if the result is not shorter.
### Solution
**C#**

```csharp
static string Compress(string s)
{
    var sb = new StringBuilder();
    for (int i = 0; i < s.Length; )
    {
        int j = i;
        while (j < s.Length && s[j] == s[i]) j++;
        sb.Append(s[i]).Append(j - i);
        i = j;
    }
    return sb.Length < s.Length ? sb.ToString() : s;
}
```

**Python**

```python
from itertools import groupby

def compress(s):
    out = "".join(f"{ch}{len(list(g))}" for ch, g in groupby(s))
    return out if len(out) < len(s) else s
```
Count each run of equal characters. Use StringBuilder, not string concatenation in a loop.

## P: Producer-consumer with a bounded channel
level: hard
tags: concurrency, channels, async
One task produces work items and several workers process them, with back-pressure when the queue is full.
### Solution
**C#**

```csharp
var channel = Channel.CreateBounded<int>(new BoundedChannelOptions(100)
{
    FullMode = BoundedChannelFullMode.Wait
});

var producer = Task.Run(async () =>
{
    for (int i = 0; i < 1000; i++) await channel.Writer.WriteAsync(i);
    channel.Writer.Complete();
});

var consumers = Enumerable.Range(0, 4).Select(_ => Task.Run(async () =>
{
    await foreach (var item in channel.Reader.ReadAllAsync())
        await ProcessAsync(item);
})).ToArray();

await Task.WhenAll(consumers.Append(producer));
```

**Python**

```python
import asyncio

async def producer(q):
    for i in range(10):
        await q.put(i)                  # waits when the queue is full
    await q.put(None)                   # signal completion

async def consumer(q):
    while (item := await q.get()) is not None:
        print("got", item)

async def main():
    q = asyncio.Queue(maxsize=3)        # bounded: gives back-pressure
    await asyncio.gather(producer(q), consumer(q))

asyncio.run(main())
```
`System.Threading.Channels` gives an async, thread-safe queue. A bounded channel makes the producer wait when consumers fall behind. Older alternative: `BlockingCollection<T>`.

## P: Limit concurrency with SemaphoreSlim
level: medium
tags: concurrency, async, semaphore
Call an API for 500 ids but never more than 10 requests at the same time.
### Solution
**C#**

```csharp
var gate = new SemaphoreSlim(10);
var tasks = ids.Select(async id =>
{
    await gate.WaitAsync();
    try { return await client.GetFromJsonAsync<Item>($"items/{id}"); }
    finally { gate.Release(); }
});
var items = await Task.WhenAll(tasks);
```

**Python**

```python
import asyncio

async def run_all(urls, fetch, limit=5):
    sem = asyncio.Semaphore(limit)

    async def one(url):
        async with sem:                 # at most `limit` run at once
            return await fetch(url)

    return await asyncio.gather(*(one(u) for u in urls))
```
.NET 6+ alternative: `await Parallel.ForEachAsync(ids, new ParallelOptions { MaxDegreeOfParallelism = 10 }, async (id, ct) => ...)`. Always release in `finally`.

## P: Retry with exponential backoff
level: medium
tags: resilience, async
Retry a flaky call up to 3 times with growing delays.
### Solution
**C#**

```csharp
static async Task<T> RetryAsync<T>(Func<Task<T>> action, int maxAttempts = 3)
{
    for (int attempt = 1; ; attempt++)
    {
        try { return await action(); }
        catch (HttpRequestException) when (attempt < maxAttempts)
        {
            var delay = TimeSpan.FromMilliseconds(200 * Math.Pow(2, attempt - 1) + Random.Shared.Next(0, 100));
            await Task.Delay(delay);
        }
    }
}
```

**Python**

```python
import asyncio, random

async def retry(op, attempts=5, base=0.2):
    for attempt in range(attempts):
        try:
            return await op()
        except Exception:
            if attempt == attempts - 1:
                raise
            delay = base * 2 ** attempt
            await asyncio.sleep(delay + random.uniform(0, delay / 2))   # jitter
```
Backoff plus jitter avoids hammering a struggling service. Only retry transient errors and idempotent operations. In production use Polly or `AddStandardResilienceHandler`.
