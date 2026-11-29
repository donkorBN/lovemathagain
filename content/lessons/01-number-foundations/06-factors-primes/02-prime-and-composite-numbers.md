# Prime and composite numbers

Primes are the building blocks of every whole number, the way atoms are the building blocks of matter.

## The idea

- A **prime number** has **exactly two** factors: 1 and itself. Examples: 2, 3, 5, 7, 11, 13.
- A **composite number** has **more than two** factors. Examples: 4 (1, 2, 4), 9 (1, 3, 9), 12.
- **1 is neither** prime nor composite. It has only one factor.

The primes up to 50:

> 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47

Learn the ones up to 30 by heart.

**2 is the only even prime.** Every other even number can be divided by 2, so it has at least three factors.

### The Sieve of Eratosthenes

A 2 000-year-old way to find all primes up to 100:

1. Write the numbers 1 to 100 in a grid. Cross out 1.
2. Circle 2, then cross out every multiple of 2 after it (4, 6, 8, …).
3. Circle the next number not crossed out (3). Cross out its multiples.
4. Repeat with 5, then 7.
5. Everything left uncrossed is prime.

You only need to sieve with 2, 3, 5 and 7, because $11 \times 11 = 121$ is already past 100.

### Testing whether a number is prime

Try dividing by the primes 2, 3, 5, 7, 11, … **until the prime squared is bigger than your number**. If none of them divide it, it's prime.

## Worked examples

**Example 1.** Is 51 prime?

Digit sum 5 + 1 = 6, divisible by 3. $51 = 3 \times 17$. **Composite.**

**Example 2.** Is 89 prime?

Test 2 (odd — no), 3 (digit sum 17 — no), 5 (doesn't end in 0/5 — no), 7 ($7 \times 12 = 84$, $7 \times 13 = 91$ — no). Next prime is 11, and $11 \times 11 = 121 > 89$, so stop. **Prime.**

**Example 3.** Is 91 prime?

It looks prime, but $91 = 7 \times 13$. **Composite.** Always test 7!

## Practice

1. Write all the primes between 1 and 20.
2. Is 27 prime or composite?
3. Is 31 prime or composite?
4. Is 57 prime or composite?
5. Is 97 prime or composite?
6. Is 1 prime? Explain.
7. Write the primes between 50 and 70.
8. What is the smallest prime greater than 100?
9. Two primes add to 20. Find all the possible pairs.
10. Explain why every even number greater than 2 is composite.

## Answers

1. 2, 3, 5, 7, 11, 13, 17, 19
2. Composite (3 × 9)
3. Prime
4. Composite (3 × 19)
5. Prime
6. No. A prime has exactly two factors; 1 has only one.
7. 53, 59, 61, 67
8. 101
9. 3 + 17, 7 + 13
10. It can be divided by 1, by 2 and by itself, so it has at least three factors.
