# Highest common factor (HCF)

The HCF of two numbers is the biggest number that divides both of them exactly. It's how you simplify fractions in one step, and how you split things into the largest equal groups.

## The idea

The **highest common factor** (HCF) — also called the **greatest common divisor** (GCD) — is the largest number that is a factor of every number in the list.

### Method 1: List the factors

HCF of 24 and 36:

- Factors of 24: 1, 2, 3, 4, 6, 8, **12**, 24
- Factors of 36: 1, 2, 3, 4, 6, 9, **12**, 18, 36

Common factors: 1, 2, 3, 4, 6, 12. The highest is **12**.

Fine for small numbers. For bigger ones, use primes.

### Method 2: Prime factors

1. Write each number as a product of primes.
2. Pick out the primes they **share**, using the **lower** power of each.
3. Multiply them.

$$
24 = 2^3 \times 3 \qquad 36 = 2^2 \times 3^2
$$

Shared primes: 2 (lowest power $2^2$) and 3 (lowest power $3^1$).
$\text{HCF} = 2^2 \times 3 = 12$ ✓

### Method 3: Repeated subtraction (Euclid's method)

The HCF of two numbers also divides their difference. Keep replacing the larger number with the difference:

HCF(36, 24) = HCF(24, 12) = HCF(12, 12) = **12**.

### Special cases

- If two numbers share no prime factors, their HCF is 1 (e.g. 8 and 15).
- If one number divides the other, the smaller number is the HCF: HCF(7, 21) = 7.

## Worked examples

**Example 1.** HCF of 18 and 30.

Factors of 18: 1, 2, 3, 6, 9, 18. Factors of 30: 1, 2, 3, 5, 6, 10, 15, 30. **HCF = 6**.

**Example 2.** HCF of 84 and 126.

$84 = 2^2 \times 3 \times 7$. $126 = 2 \times 3^2 \times 7$.
Shared, lowest powers: $2 \times 3 \times 7 =$ **42**.

**Example 3.** HCF of 60, 90 and 150.

$60 = 2^2 \times 3 \times 5$, $90 = 2 \times 3^2 \times 5$, $150 = 2 \times 3 \times 5^2$.
Shared by all three: $2 \times 3 \times 5 =$ **30**.

## Practice

1. HCF of 12 and 18
2. HCF of 20 and 35
3. HCF of 16 and 40
4. HCF of 9 and 28
5. HCF of 48 and 72
6. HCF of 56 and 98
7. HCF of 90 and 225
8. HCF of 24, 36 and 60
9. HCF of 13 and 39
10. HCF of 144 and 180

## Answers

1. 6
2. 5
3. 8
4. 1
5. 24
6. 14
7. 45
8. 12
9. 13
10. 36
