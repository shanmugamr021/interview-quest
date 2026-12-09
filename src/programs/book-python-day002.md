# Python (Scaler)
order: 20
part: Day 2: Python basics and data types

## P: Concatenate Two Numbers
level: easy
tags: book, scaler, python
You are given two numbers, A and B. Write B directly after A and print the result. This is joining, not adding. Each number is between 1 and 10,000.

- Input: two lines: A, then B.
- Output: one line: the digits of A followed by the digits of B.

**Sample input**
```text
16
2
```
**Sample output**
```text
162
```
### Solution
**Idea:** input() returns text, and + joins two pieces of text.
```python
a = input()
b = input()
print(a + b)
```

## P: Total Bills Value
level: easy
tags: book, scaler, python
You received several bills, all of the same value. Find the total money. Both numbers are between 1 and 100.

- Input: two lines: the value of one bill, then how many bills.
- Output: one number: the total money.

**Sample input**
```text
12
10
```
**Sample output**
```text
120
```
### Solution
**Idea:** total = value × count.
```python
value = int(input())
count = int(input())
print(value * count)
```

## P: Number of bills
level: medium
tags: book, scaler, python
You have a total budget and the value of one bill. How many whole bills fit inside the budget? The budget is 1 to 10,000 and may have decimals; the bill value is 1 to 100.

- Input: two lines: the budget (may have decimals), then the value of one bill.
- Output: one whole number: how many full bills fit.

**Sample input**
```text
126.3
5
```
**Sample output**
```text
25
```
### Solution
**Idea:** divide, then drop the decimal part with int().
```python
budget = float(input())
bill = int(input())
print(int(budget / bill))
```

## P: Calculate Currency Change
level: easy
tags: book, scaler, python
Rahul has some savings and spends part of them on a currency exchange. How much is left? Savings are 1 to 1,000, and he never spends more than he has.

- Input: two lines: savings, then amount spent.
- Output: one number: what is left.

**Sample input**
```text
116
12
```
**Sample output**
```text
104
```
### Solution
**Idea:** left = savings - spent.
```python
savings = int(input())
spent = int(input())
print(savings - spent)
```

## P: Total Elapsed Cooking Time
level: easy
tags: book, scaler, python
Read the number of layers N and the baking minutes M. Each layer takes 2 minutes to prepare. Print the total time.

- Input: two lines: N (layers), then M (minutes in the oven).
- Output: one number: total minutes spent.

**Sample input**
```text
3
20
```
**Sample output**
```text
26
```
### Solution
```python
layers = int(input())
baked = int(input())
print(2 * layers + baked)
```

## P: Preparation Time
level: easy
tags: book, scaler, python
Each layer takes 2 minutes. Read the number of layers and print the preparation time.

- Input: one line: N, the number of layers.
- Output: one number: minutes to prepare them.

**Sample input**
```text
2
```
**Sample output**
```text
4
```
### Solution
```python
print(2 * int(input()))
```

## P: Remaining Bake Time
level: easy
tags: book, scaler, python
The dish needs 40 minutes. Read the minutes already baked and print the minutes left.

- Input: one line: minutes already baked.
- Output: one number: minutes still needed.

**Sample input**
```text
30
```
**Sample output**
```text
10
```
### Solution
```python
print(40 - int(input()))
```

## P: Print A B C D E
level: easy
tags: book, scaler, python
Print the letters A to E, one per line.

- Input: none.
- Output: five lines: A, B, C, D, E.

**Sample input**
```text
(nothing)
```
**Sample output**
```text
A
B
C
D
E
```
### Solution
```python
for ch in "ABCDE":
    print(ch)
```

## P: Hello Name
level: easy
tags: book, scaler, python
Read a name and print "Hello" followed by it.

- Input: one line: a name.
- Output: the word Hello, a space, then the name.

**Sample input**
```text
Ram
```
**Sample output**
```text
Hello Ram
```
### Solution
```python
print("Hello", input())
```

## P: A says Hi to B
level: easy
tags: book, scaler, python
Read two names and print "A says Hi to B".

- Input: two lines: name A, then name B.
- Output: A says Hi to B

**Sample input**
```text
Ram
Shyam
```
**Sample output**
```text
Ram says Hi to Shyam
```
### Solution
```python
a = input()
b = input()
```
