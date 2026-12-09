# DSA (Scaler)
order: 21
part: Day 35: Bit manipulation

## P: Number of 1 Bits
level: easy
tags: book, scaler, dsa, python
Count the 1s in the binary form of A (11 is 1011, so the answer is 3). In simple words: Write the number in binary and count how many 1s it has.

- Input: a number A.
- Output: the count of 1 bits.

**Sample input**
```text
11
```
**Sample output**
```text
3
```
### Solution
```python
class Solution:
    def numSetBits(self, A):
        count = 0
        while A:
            A &= A - 1
            count += 1
        return count
```
Time and space: O(number of bits) time, O(1) space
**Other ways this can be asked**
- "Hamming weight."
- Count the bits that differ between two numbers.

## P: Single Number
level: easy
tags: book, scaler, dsa, python
Every number appears twice except one. Find it.

- Input: an array where every value appears twice except one.
- Output: the value that appears once.

**Sample input**
```text
[4, 1, 2, 1, 2]
```
**Sample output**
```text
4
```
### Solution
```python
class Solution:
    def singleNumber(self, A):
        result = 0
        for x in A:
            result ^= x
        return result
```
Time and space: O(n) time, O(1) space
**Other ways this can be asked**
- Find the missing number from 0..N using XOR.
- Find the extra character added to a string.

## P: Set Bit
level: medium
tags: book, scaler, dsa, python
Start with 0, turn on bit A and bit B (bit 0 is the rightmost), and return the number. A = 3, B = 5 gives 40. In simple words: Build a number that has 1s only at positions A and B.

- Input: bit positions A and B.
- Output: the number.

**Sample input**
```text
3
5
```
**Sample output**
```text
40
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        return (1 << A) | (1 << B)
```
Time and space: O(1) time and space
**Other ways this can be asked**
- Set the A-th bit of a given number.
- Build a number from a list of bit positions.

## P: Toggle i-th bit
level: easy
tags: book, scaler, dsa, python
Flip bit B of A: 1 becomes 0 and 0 becomes 1.

- Input: a number A and a bit position B.
- Output: A with that bit flipped.

**Sample input**
```text
4
1
```
**Sample output**
```text
6
```
### Solution
XOR = 6  0100 0010 0110
```python
class Solution:
    def solve(self, A, B):
        return A ^ (1 << B)
```
Time and space: O(1) time and space
**Other ways this can be asked**
- Check whether the bit is set.
- Toggle all bits.

## P: Unset i-th bit
level: easy
tags: book, scaler, dsa, python
Make bit B of A equal to 0.

- Input: a number A and a bit position B.
- Output: A with that bit turned off.

**Sample input**
```text
5
2
```
**Sample output**
```text
1
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        return A & ~(1 << B)
```
Time and space: O(1) time and space
**Other ways this can be asked**
- Turn off the lowest set bit.
- Check if a number is a power of two.

## P: Single Number III
level: easy
tags: book, scaler, dsa, python
Two numbers appear once and all others twice. Return those two in ascending order.

- Input: an array where two values appear once and the rest twice.
- Output: the two values, smaller first.

**Sample input**
```text
[1, 2, 3, 1, 2, 4]
```
**Sample output**
```text
[3, 4]
```
### Solution
```python
class Solution:
    def solve(self, A):
        x=0
        for v in A:
            x ^= v
        bit = x & -x
        a=0
        for v in A:
            if v & bit:
                a ^= v
        return sorted([a, x ^ a])
```
Time and space: O(n) time, O(1) space
**Other ways this can be asked**
- Find the missing and the repeated number.
- Find two odd-occurring numbers.

## P: Find nth Magic Number
level: easy
tags: book, scaler, dsa, python
A magic number is a power of 5 or a sum of different powers of 5: 5, 25, 30, 125, ... Return the A-th one.

- Input: a number A.
- Output: the A-th magic number.

**Sample input**
```text
3
```
**Sample output**
```text
30
```
### Solution
```python
class Solution:
    def solve(self, A):
        power, result = 5, 0
        while A:
            if A & 1:
                result += power
            A >>= 1
            power *= 5
        return result
```
**Other ways this can be asked**
- Use powers of 3 instead of 5.
- Check whether a number is magic.

## P: Help From Sam
level: easy
tags: book, scaler, dsa, python
A score starts at 0. You can double it for free, or add 1 with help. Reach exactly A using the fewest helps.

- Input: the target score A.
- Output: the minimum helps.

**Sample input**
```text
5
```
**Sample output**
```text
2
```
### Solution
```python
class Solution:
    def solve(self, A):
        count = 0
        while A:
            count += A & 1
            A >>= 1
        return count
```
**Other ways this can be asked**
- "Number of 1 bits."
- Minimum operations to reach A with doubling and +1.

## P: Unset x bits from right
level: easy
tags: book, scaler, dsa, python
Turn off the B rightmost bits of A.

- Input: numbers A and B.
- Output: A with its B lowest bits cleared.

**Sample input**
```text
93
4
```
**Sample output**
```text
80
```
### Solution
```python
class Solution:
    def solve(self, A, B):
        return (A >> B) << B
```
**Other ways this can be asked**
- Set the B lowest bits instead.
