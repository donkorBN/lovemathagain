# Long division II (2-digit divisors)

Dividing by a 2-digit number uses exactly the same D-M-S-B cycle. The only new skill is estimating how many times the divisor fits.

## The idea

**Example: $8\,736 \div 24$**

24 doesn't go into 8, so start with 87.

```
          3 6 4
       ┌────────
    24 │ 8 7 3 6
       − 7 2
         ───
         1 5 3
       − 1 4 4
         ─────
             9 6
           − 9 6
             ───
               0
```

- **24 into 87?** Estimate: 24 is about 20 (or 25). $87 \div 25 \approx 3$. Try 3: $3 \times 24 = 72$. $87 - 72 = 15$ (less than 24 ✓). Bring down 3 → 153.
- **24 into 153?** $153 \div 25 \approx 6$. $6 \times 24 = 144$. $153 - 144 = 9$. Bring down 6 → 96.
- **24 into 96?** $4 \times 24 = 96$. Left 0.

$8\,736 \div 24 = 364$.

### Making the estimate easier

Before you start, **write out the first few multiples** of the divisor down the side of your page:

| 24 × 1 | 24 × 2 | 24 × 3 | 24 × 4 | 24 × 5 | 24 × 6 | 24 × 7 | 24 × 8 | 24 × 9 |
|---|---|---|---|---|---|---|---|---|
| 24 | 48 | 72 | 96 | 120 | 144 | 168 | 192 | 216 |

Now each "divide" step is just finding the biggest multiple that fits. This list takes a minute to write and saves you from guessing.

### If your guess was wrong

- If $\text{guess} \times \text{divisor}$ is **bigger** than the number, your guess was too big. Go down 1.
- If after subtracting the result is **bigger than the divisor**, your guess was too small. Go up 1.

## Worked examples

**Example 1.** $975 \div 15$

Multiples of 15: 15, 30, 45, 60, 75, 90, 105…
15 into 97 → 6 (90), left 7. Bring down 5 → 75 → 5 (75), left 0. **65**

**Example 2.** $5\,000 \div 32$

32 into 50 → 1 (32), left 18. Bring down 0 → 180 → 5 (160), left 20. Bring down 0 → 200 → 6 (192), left 8.

**156 r 8**. Check: $156 \times 32 + 8 = 4\,992 + 8 = 5\,000$ ✓

## Practice

1. 336 ÷ 12
2. 544 ÷ 17
3. 925 ÷ 25
4. 1 728 ÷ 36
5. 3 404 ÷ 23
6. 6 912 ÷ 48
7. 7 650 ÷ 45
8. 9 408 ÷ 56
9. 4 000 ÷ 64 (give the remainder)
10. 12 345 ÷ 15

## Answers

1. 28
2. 32
3. 37
4. 48
5. 148
6. 144
7. 170
8. 168
9. 62 r 32
10. 823
