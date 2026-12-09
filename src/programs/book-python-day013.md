# Python (Scaler)
order: 20
part: Day 13: Dictionaries

## P: Frequency of Characters
level: easy
tags: book, scaler, python
Return a dictionary that maps each character of a string to how many times it appears.

- Input: a string.
- Output: how often each character appears.

**Sample input**
```text
'hello'
```
**Sample output**
```text
{'h': 1, 'e': 1, 'l': 2, 'o': 1}
```
### Solution
```python
def frequency(s):
    freq = {}
    for ch in s:
        freq[ch] = freq.get(ch, 0) + 1
    return freq
```

## P: Sum of Values
level: easy
tags: book, scaler, python
Line 1 holds the keys and line 2 holds their integer values. Print the sum of the values.

- Input: the keys on one line, the values on the next.
- Output: the sum of the values.

**Sample input**
```text
abc
123
```
**Sample output**
```text
6
```
### Solution
```python
keys = input().split()
values = map(int, input().split())
d = dict(zip(keys, values))
print(sum(d.values()))
```

## P: Adding Common Keys
level: medium
tags: book, scaler, python
Two dictionaries are given as four lines: keys and values of the first, then keys and values of the second. Build a dictionary holding only the keys present in both, with their values added.

- Input: four lines: keys 1, values 1, keys 2, values 2.
- Output: a dictionary of the common keys.

**Sample input**
```text
ab
12
bc
51
```
**Sample output**
```text
{'b': 7}
```
### Solution
```python
keys1 = input().split()
vals1 = map(int, input().split())
keys2 = input().split()
vals2 = map(int, input().split())
d1 = dict(zip(keys1, vals1))
d2 = dict(zip(keys2, vals2))
print({k: d1[k] + d2[k] for k in d1 if k in d2})
```

## P: Length of unique words
level: easy
tags: book, scaler, python
Given two sentences, count the different words in each one, then add the two counts.

- Input: two sentences.
- Output: one number.

**Sample input**
```text
'a b a'
'c c'
```
**Sample output**
```text
3
```
### Solution
```python
def unique_words(s1, s2):
    return len(set(s1.split())) + len(set(s2.split()))
```
