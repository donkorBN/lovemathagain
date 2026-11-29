# Column addition with carrying

When numbers get too big to add in your head, you line them up in columns and add one place at a time.

## The idea

1. Write the numbers one under the other, **lining up the ones** (and so the tens, hundreds…).
2. Add the **ones** column first.
3. If a column adds to 10 or more, write the ones digit below and **carry** the tens digit to the top of the next column on the left.
4. Move left, adding the carried digit in with that column.

### Why carrying works

Ten ones make one ten. Ten tens make one hundred. When a column overflows, you are just swapping ten of one thing for one of the next size up.

### Example: 478 + 356

```
    1 1          ← carried digits
    4 7 8
  + 3 5 6
  -------
    8 3 4
```

- Ones: $8 + 6 = 14$. Write **4**, carry 1 ten.
- Tens: $7 + 5 + 1 = 13$. Write **3**, carry 1 hundred.
- Hundreds: $4 + 3 + 1 = 8$. Write **8**.

So $478 + 356 = 834$.

## Worked examples

**Example 1.** $2\,639 + 1\,485$

```
    1 1 1
    2 6 3 9
  + 1 4 8 5
  ---------
    4 1 2 4
```

Ones: 9 + 5 = 14 (write 4, carry 1). Tens: 3 + 8 + 1 = 12 (write 2, carry 1). Hundreds: 6 + 4 + 1 = 11 (write 1, carry 1). Thousands: 2 + 1 + 1 = 4. **4 124**

**Example 2.** $705 + 98$ — numbers of different lengths

```
      1
    7 0 5
  +   9 8
  -------
    8 0 3
```

Line up the ones, not the left edges. Ones: 5 + 8 = 13 (write 3, carry 1). Tens: 0 + 9 + 1 = 10 (write 0, carry 1). Hundreds: 7 + 1 = 8. **803**

**Check your answer** by estimating: 705 + 98 is about 700 + 100 = 800. 803 is close, so it is believable.

## Practice

1. 356 + 231
2. 487 + 245
3. 669 + 254
4. 1 508 + 2 694
5. 3 867 + 4 555
6. 609 + 97
7. 25 380 + 17 946
8. 999 + 1
9. 458 + 307 + 125
10. A shop sold 1 286 bags of rice in March and 1 917 in April. How many altogether?

## Answers

1. 587
2. 732
3. 923
4. 4202
5. 8422
6. 706
7. 43326
8. 1000
9. 890
10. 3 203 bags
