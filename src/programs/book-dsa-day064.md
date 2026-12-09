# DSA (Scaler)
order: 21
part: Day 64: AI coding challenges

## P: custom-sorting
level: medium
tags: book, scaler, dsa, python
These three Scaler tasks are interactive "AI Coding Challenges": you get existing code, fix bugs, add features and make it faster, step by step. The task text appears only after pressing Start Coding, which I did not do, so it is not copied here.
### Solution
How to prepare: revise these three tools before you start.
count[x] = count.get(x, 0) + 1
```python
a = [1, 4, 6, 9]
i = bisect_left(a, 6)
found = i < len(a) and a[i] == 6
words = ["bb", "a", "ccc"]
words.sort(key=lambda w: (len(w), w))
```
**Other ways this can be asked**
- Fix a bug in given code, then add a feature.
