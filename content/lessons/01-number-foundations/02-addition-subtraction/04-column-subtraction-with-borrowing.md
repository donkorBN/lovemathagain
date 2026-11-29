# Column subtraction with borrowing

When the top digit is smaller than the bottom digit, you can't take away — so you borrow from the next column.

## The idea

1. Line up the numbers, bigger one on top, ones under ones.
2. Start with the **ones** column. Subtract bottom from top.
3. If the top digit is too small, **borrow**: take 1 from the next column to the left (cross it out and write one less), and add 10 to the digit you're working on.
4. Move left and repeat.

Borrowing (also called **exchanging** or **regrouping**) is carrying in reverse: you break one ten into ten ones.

### Example: 534 − 278

```
    4 12 14       ← after borrowing
    5  3  4
  − 2  7  8
  ---------
    2  5  6
```

- Ones: 4 − 8 can't be done. Borrow from the tens: 3 tens becomes 2, and the 4 becomes 14. $14 - 8 = 6$.
- Tens: 2 − 7 can't be done. Borrow from the hundreds: 5 becomes 4, and the 2 becomes 12. $12 - 7 = 5$.
- Hundreds: $4 - 2 = 2$.

So $534 - 278 = 256$.

**Check by adding:** $256 + 278 = 534$. ✓ Always check subtraction with addition.

### Borrowing across zeros

$500 - 163$: the ones digit is 0 and so is the tens. You have to go to the hundreds first.

```
    4 9 10
    5 0  0
  − 1 6  3
  --------
    3 3  7
```

Borrow 1 hundred: 5 becomes 4, the tens become 10. Now borrow 1 ten: 10 becomes 9, the ones become 10. Then $10 - 3 = 7$, $9 - 6 = 3$, $4 - 1 = 3$. **337**

## Worked examples

**Example 1.** $8\,412 - 3\,675$

Ones: 2 − 5, borrow → 12 − 5 = 7. Tens: 0 − 7, borrow → 10 − 7 = 3. Hundreds: 3 − 6, borrow → 13 − 6 = 7. Thousands: 7 − 3 = 4. **4 737**

Check: 4 737 + 3 675 = 8 412 ✓

**Example 2.** $3\,000 - 1\,248$

Borrow across all the zeros: 3 000 becomes 2 | 9 | 9 | 10. Then 10 − 8 = 2, 9 − 4 = 5, 9 − 2 = 7, 2 − 1 = 1. **1 752**

## Practice

1. 86 − 39
2. 452 − 127
3. 723 − 458
4. 900 − 356
5. 6 205 − 2 918
6. 4 000 − 1 789
7. 10 000 − 4 321
8. 7 031 − 2 467
9. 52 816 − 38 927
10. A water tank holds 5 000 litres. 2 765 litres are used. How much is left?

## Answers

1. 47
2. 325
3. 265
4. 544
5. 3287
6. 2211
7. 5679
8. 4564
9. 13889
10. 2 235 litres
