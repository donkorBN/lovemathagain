# Long multiplication: larger numbers

The method doesn't change for bigger numbers. You just get one more line for each digit in the bottom number.

## The idea

For a 3-digit bottom number, you multiply by the ones, tens and hundreds, then add three lines.

$$
365 \times 247 = 365 \times 7 + 365 \times 40 + 365 \times 200
$$

```
          3 6 5
      ×   2 4 7
      ---------
        2 5 5 5     ← 365 × 7
      1 4 6 0 0     ← 365 × 40   (one 0 first)
      7 3 0 0 0     ← 365 × 200  (two 0s first)
      ---------
      9 0 1 5 5
```

- Line 1: one zero-free multiplication by the ones digit.
- Line 2: write **one 0**, then multiply by the tens digit.
- Line 3: write **two 0s**, then multiply by the hundreds digit.
- Add all the lines.

So $365 \times 247 = 90\,155$.

### Keep it tidy

- Put the number with **more digits on top** — fewer lines to add.
- Line up columns on squared paper.
- Estimate first, so you know roughly what to expect: $400 \times 200 = 80\,000$, and 90 155 is in the right range.

### Zeros in the middle

If the bottom number has a 0, like 305, the tens line would be all zeros — you can skip it. Just remember the hundreds line still gets two 0s.

## Worked examples

**Example 1.** $428 \times 136$

$428 \times 6 = 2\,568$. $428 \times 30 = 12\,840$. $428 \times 100 = 42\,800$.
$2\,568 + 12\,840 + 42\,800 =$ **58 208**.

**Example 2.** $1\,234 \times 56$

$1\,234 \times 6 = 7\,404$. $1\,234 \times 50 = 61\,700$. Total **69 104**.

**Example 3.** $512 \times 305$

$512 \times 5 = 2\,560$. Tens digit is 0 — skip. $512 \times 300 = 153\,600$. Total **156 160**.

## Practice

1. 123 × 45
2. 256 × 32
3. 408 × 27
4. 315 × 124
5. 672 × 253
6. 905 × 406
7. 2 345 × 67
8. 1 111 × 111
9. There are 365 days in a year. How many days are in 125 years (ignore leap years)?
10. A factory makes 1 250 bottles an hour for 168 hours. How many bottles is that?

## Answers

1. 5535
2. 8192
3. 11016
4. 39060
5. 170016
6. 367430
7. 157115
8. 123321
9. 45 625 days
10. 210 000 bottles
