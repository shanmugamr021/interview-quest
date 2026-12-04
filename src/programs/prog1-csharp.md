# C# programs (with Python)
order: 10

## P: Check whether a string is a palindrome
level: easy
tags: string, two-pointers
Return true if a string reads the same forwards and backwards, ignoring case and non-letters. Example: "A man, a plan, a canal: Panama" is true.
### Solution
**C#**

```csharp
static bool IsPalindrome(string s)
{
    int i = 0, j = s.Length - 1;
    while (i < j)
    {
        while (i < j && !char.IsLetterOrDigit(s[i])) i++;
        while (i < j && !char.IsLetterOrDigit(s[j])) j--;
        if (char.ToLowerInvariant(s[i]) != char.ToLowerInvariant(s[j])) return false;
        i++; j--;
    }
    return true;
}
```

**Python**

```python
def is_palindrome(s):
    i, j = 0, len(s) - 1
    while i < j:
        while i < j and not s[i].isalnum(): i += 1
        while i < j and not s[j].isalnum(): j -= 1
        if s[i].lower() != s[j].lower():
            return False
        i, j = i + 1, j - 1
    return True

# short version
def is_palindrome_short(s):
    clean = [c.lower() for c in s if c.isalnum()]
    return clean == clean[::-1]
```
Two pointers move inward and skip punctuation. Time O(n), extra space O(1). Follow-up: why not reverse the string and compare? It works but allocates a new string.

## P: Reverse a string without using Array.Reverse
level: easy
tags: string
Reverse "hello" to "olleh" without library reverse methods.
### Solution
**C#**

```csharp
static string Reverse(string s)
{
    char[] chars = s.ToCharArray();
    for (int i = 0, j = chars.Length - 1; i < j; i++, j--)
        (chars[i], chars[j]) = (chars[j], chars[i]);
    return new string(chars);
}
```

**Python**

```python
def reverse(s):
    chars = list(s)
    i, j = 0, len(chars) - 1
    while i < j:
        chars[i], chars[j] = chars[j], chars[i]
        i, j = i + 1, j - 1
    return "".join(chars)

# idiomatic
"hello"[::-1]
```
Swap from both ends. O(n) time. Strings are immutable, so a char array is needed. Do not build the result with `+=` in a loop: that is O(n²).

## P: Reverse the words in a sentence
level: easy
tags: string
Turn "I love C#" into "C# love I".
### Solution
**C#**

```csharp
static string ReverseWords(string s) =>
    string.Join(' ', s.Split(' ', StringSplitOptions.RemoveEmptyEntries).Reverse());
```

**Python**

```python
def reverse_words(s):
    return " ".join(reversed(s.split()))
```
Split on spaces, reverse the words and join. To reverse the letters inside each word instead, reverse every word separately.

## P: Check if two strings are anagrams
level: easy
tags: string, dictionary
"listen" and "silent" are anagrams. Return true or false.
### Solution
**C#**

```csharp
static bool AreAnagrams(string a, string b)
{
    if (a.Length != b.Length) return false;
    var counts = new Dictionary<char, int>();
    foreach (char c in a.ToLower()) counts[c] = counts.GetValueOrDefault(c) + 1;
    foreach (char c in b.ToLower())
    {
        if (!counts.TryGetValue(c, out int n) || n == 0) return false;
        counts[c] = n - 1;
    }
    return true;
}
```

**Python**

```python
from collections import Counter

def are_anagrams(a, b):
    return len(a) == len(b) and Counter(a) == Counter(b)
```
Count letters of the first string and subtract for the second. O(n). The simple alternative is to sort both and compare, which is O(n log n).

## P: Print FizzBuzz from 1 to 100
level: easy
tags: loop
Print Fizz for multiples of 3, Buzz for multiples of 5, FizzBuzz for both, else the number.
### Solution
**C#**

```csharp
for (int i = 1; i <= 100; i++)
{
    string s = (i % 15 == 0) ? "FizzBuzz" : (i % 3 == 0) ? "Fizz" : (i % 5 == 0) ? "Buzz" : i.ToString();
    Console.WriteLine(s);
}
```

**Python**

```python
for i in range(1, 101):
    if i % 15 == 0: print("FizzBuzz")
    elif i % 3 == 0: print("Fizz")
    elif i % 5 == 0: print("Buzz")
    else: print(i)
```
Check 15 first, otherwise the Fizz or Buzz branch would catch it.

## P: Generate the Fibonacci series
level: easy
tags: loop, recursion
Print the first n Fibonacci numbers.
### Solution
**C#**

```csharp
static IEnumerable<long> Fibonacci(int n)
{
    long a = 0, b = 1;
    for (int i = 0; i < n; i++)
    {
        yield return a;
        (a, b) = (b, a + b);
    }
}
```

**Python**

```python
def fibonacci(n):
    a, b = 0, 1
    for _ in range(n):
        yield a
        a, b = b, a + b

print(list(fibonacci(10)))
```
Iterative, O(n) time and O(1) space. Plain recursion is O(2ⁿ) unless you memoise it.

## P: Check if a number is prime
level: easy
tags: math
Return true if n is prime.
### Solution
**C#**

```csharp
static bool IsPrime(int n)
{
    if (n < 2) return false;
    if (n % 2 == 0) return n == 2;
    for (int i = 3; (long)i * i <= n; i += 2)
        if (n % i == 0) return false;
    return true;
}
```

**Python**

```python
def is_prime(n):
    if n < 2:
        return False
    if n % 2 == 0:
        return n == 2
    i = 3
    while i * i <= n:
        if n % i == 0:
            return False
        i += 2
    return True
```
Only test divisors up to the square root, skipping even numbers. O(√n).

## P: Factorial using a loop and recursion
level: easy
tags: recursion
Compute n!.
### Solution
**C#**

```csharp
static long FactorialLoop(int n) { long r = 1; for (int i = 2; i <= n; i++) r *= i; return r; }
static long FactorialRec(int n) => n <= 1 ? 1 : n * FactorialRec(n - 1);
```

**Python**

```python
def factorial_loop(n):
    r = 1
    for i in range(2, n + 1):
        r *= i
    return r

def factorial_rec(n):
    return 1 if n <= 1 else n * factorial_rec(n - 1)

# Python ints never overflow. Built-in: math.factorial(n)
```
Both are O(n). Long overflows after 20!, so use BigInteger for larger values. Recursion costs stack space.

## P: Count the frequency of each character
level: easy
tags: string, dictionary
For "banana" print a:3, b:1, n:2.
### Solution
**C#**

```csharp
var freq = "banana".GroupBy(c => c)
                   .ToDictionary(g => g.Key, g => g.Count());
foreach (var (ch, n) in freq) Console.WriteLine($"{ch}:{n}");
```

**Python**

```python
from collections import Counter

for ch, n in Counter("banana").items():
    print(f"{ch}:{n}")
```
A Dictionary<char,int> with a manual loop does the same job and is faster for big input.

## P: Find duplicate elements in an array
level: easy
tags: array, hashset
Return the values that appear more than once in { 1, 2, 3, 2, 4, 3 }.
### Solution
**C#**

```csharp
static IEnumerable<int> Duplicates(int[] a)
{
    var seen = new HashSet<int>();
    var dup = new HashSet<int>();
    foreach (int x in a) if (!seen.Add(x)) dup.Add(x);
    return dup;
}
// LINQ version
var d = a.GroupBy(x => x).Where(g => g.Count() > 1).Select(g => g.Key);
```

**Python**

```python
def duplicates(a):
    seen, dup = set(), set()
    for x in a:
        if x in seen:
            dup.add(x)
        seen.add(x)
    return dup

# Counter version
from collections import Counter
[x for x, c in Counter(a).items() if c > 1]
```
HashSet.Add returns false when the item already exists. O(n) time and space.

## P: Find the second largest number in an array
level: easy
tags: array
Return the second largest distinct value without sorting.
### Solution
**C#**

```csharp
static int? SecondLargest(int[] a)
{
    int? first = null, second = null;
    foreach (int x in a)
    {
        if (first == null || x > first) { second = first; first = x; }
        else if (x != first && (second == null || x > second)) second = x;
    }
    return second;
}
```

**Python**

```python
def second_largest(a):
    first = second = None
    for x in a:
        if first is None or x > first:
            first, second = x, first
        elif x != first and (second is None or x > second):
            second = x
    return second
```
One pass, O(n), O(1) space. Sorting is simpler but costs O(n log n).

## P: Swap two numbers without a temporary variable
level: easy
tags: math
Swap a and b.
### Solution
**C#**

```csharp
a = a + b;
b = a - b;
a = a - b;
// modern C#
(a, b) = (b, a);
```

**Python**

```python
a, b = b, a        # tuple swap, the Pythonic way

# arithmetic version
a = a + b
b = a - b
a = a - b
```
The arithmetic version can overflow. Tuple swap is clearest. An XOR swap also works for integers.

## P: Find the missing number in 1 to n
level: easy
tags: array, math
An array has the numbers 1..n with one missing. Find it.
### Solution
**C#**

```csharp
static int Missing(int[] a, int n)
{
    int expected = n * (n + 1) / 2;
    return expected - a.Sum();
}
```

**Python**

```python
def missing(a, n):
    return n * (n + 1) // 2 - sum(a)
```
Sum of 1..n minus the actual sum. O(n) time, O(1) space.

## P: Rotate an array by k positions
level: medium
tags: array
Rotate { 1,2,3,4,5 } right by 2 to get { 4,5,1,2,3 }.
### Solution
**C#**

```csharp
static void Rotate(int[] a, int k)
{
    k %= a.Length;
    Array.Reverse(a);
    Array.Reverse(a, 0, k);
    Array.Reverse(a, k, a.Length - k);
}
```

**Python**

```python
def rotate(a, k):
    k %= len(a)
    a[:] = a[-k:] + a[:-k]   # right rotation, slices make a copy

# in place with three reversals, O(1) extra space
def rotate_in_place(a, k):
    def rev(i, j):
        while i < j:
            a[i], a[j] = a[j], a[i]
            i, j = i + 1, j - 1
    n = len(a); k %= n
    rev(0, n - 1); rev(0, k - 1); rev(k, n - 1)
```
Reverse everything, then reverse the first k items and the rest. O(n) time, O(1) space.

## P: Check for an Armstrong number
level: easy
tags: math
153 is an Armstrong number because 1³ + 5³ + 3³ = 153.
### Solution
**C#**

```csharp
static bool IsArmstrong(int n)
{
    int digits = n.ToString().Length, sum = 0, t = n;
    while (t > 0) { sum += (int)Math.Pow(t % 10, digits); t /= 10; }
    return sum == n;
}
```

**Python**

```python
def is_armstrong(n):
    digits = str(n)
    return n == sum(int(d) ** len(digits) for d in digits)
```
Each digit is raised to the number of digits and summed.

## P: Find the first non-repeating character
level: medium
tags: string, dictionary
In "swiss" the answer is 'w'.
### Solution
**C#**

```csharp
static char? FirstUnique(string s)
{
    var counts = s.GroupBy(c => c).ToDictionary(g => g.Key, g => g.Count());
    foreach (char c in s) if (counts[c] == 1) return c;
    return null;
}
```

**Python**

```python
from collections import Counter

def first_unique(s):
    counts = Counter(s)
    for c in s:
        if counts[c] == 1:
            return c
    return None
```
Count first, then scan in the original order. O(n).

## P: Remove duplicates from a list while keeping order
level: easy
tags: list, linq
{ 3,1,3,2,1 } becomes { 3,1,2 }.
### Solution
**C#**

```csharp
var result = list.Distinct().ToList();
// manual
var seen = new HashSet<int>();
var r = list.Where(x => seen.Add(x)).ToList();
```

**Python**

```python
result = list(dict.fromkeys(items))   # dicts keep insertion order

# manual
seen, result = set(), []
for x in items:
    if x not in seen:
        seen.add(x)
        result.append(x)
```
Distinct keeps first occurrences in order.

## P: Two Sum: find indices of two numbers adding to a target
level: medium
tags: array, dictionary
Given { 2,7,11,15 } and target 9, return indices 0 and 1.
### Solution
**C#**

```csharp
static (int, int)? TwoSum(int[] a, int target)
{
    var index = new Dictionary<int, int>();
    for (int i = 0; i < a.Length; i++)
    {
        if (index.TryGetValue(target - a[i], out int j)) return (j, i);
        index[a[i]] = i;
    }
    return null;
}
```

**Python**

```python
def two_sum(a, target):
    index = {}
    for i, x in enumerate(a):
        if target - x in index:
            return index[target - x], i
        index[x] = i
    return None
```
Store each value's index and look up the complement. O(n) instead of the O(n²) double loop.

## P: Binary search on a sorted array
level: medium
tags: search
Return the index of a value, or -1.
### Solution
**C#**

```csharp
static int BinarySearch(int[] a, int target)
{
    int lo = 0, hi = a.Length - 1;
    while (lo <= hi)
    {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == target) return mid;
        if (a[mid] < target) lo = mid + 1; else hi = mid - 1;
    }
    return -1;
}
```

**Python**

```python
def binary_search(a, target):
    lo, hi = 0, len(a) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if a[mid] == target:
            return mid
        if a[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1

# standard library: bisect.bisect_left(a, target)
```
O(log n). Use `lo + (hi - lo) / 2` to avoid overflow.

## P: Check balanced brackets
level: medium
tags: stack, string
"{[()]}" is balanced, "{[(])}" is not.
### Solution
**C#**

```csharp
static bool Balanced(string s)
{
    var stack = new Stack<char>();
    var pairs = new Dictionary<char, char> { [')'] = '(', [']'] = '[', ['}'] = '{' };
    foreach (char c in s)
    {
        if (pairs.ContainsValue(c)) stack.Push(c);
        else if (pairs.TryGetValue(c, out char open))
            if (stack.Count == 0 || stack.Pop() != open) return false;
    }
    return stack.Count == 0;
}
```

**Python**

```python
def is_balanced(s):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for c in s:
        if c in "([{":
            stack.append(c)
        elif c in pairs:
            if not stack or stack.pop() != pairs[c]:
                return False
    return not stack
```
Push openers and match them with closers. O(n).

## P: Thread-safe singleton
level: medium
tags: pattern, threading
Write a singleton that is safe to use from many threads.
### Solution
```csharp
public sealed class Config
{
    private static readonly Lazy<Config> _instance = new(() => new Config());
    public static Config Instance => _instance.Value;
    private Config() { }
}
```
Lazy<T> is thread-safe by default and creates the object on first use. A static readonly field also works.

## P: Run tasks in parallel and wait for all
level: medium
tags: async, tasks
Call three async methods at the same time and combine the results.
### Solution
```csharp
var t1 = GetUserAsync(id);
var t2 = GetOrdersAsync(id);
var t3 = GetPricesAsync();
await Task.WhenAll(t1, t2, t3);
var result = (t1.Result, t2.Result, t3.Result);   // already complete, no blocking
```
Start every task before awaiting. Awaiting one by one makes them run in sequence. Task.WhenAll throws the first exception but keeps all in the task's AggregateException.
