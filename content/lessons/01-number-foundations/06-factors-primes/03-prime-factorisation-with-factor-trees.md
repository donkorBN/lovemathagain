# Prime factorisation with factor trees

Every whole number bigger than 1 can be written as a product of primes in exactly one way. Finding that product is called **prime factorisation**.

## The idea

$$
60 = 2 \times 2 \times 3 \times 5
$$

No matter how you start, you always end up with the same primes. This fact is so important it's called the **Fundamental Theorem of Arithmetic**.

### Method 1: Factor tree

1. Write the number at the top.
2. Split it into **any** two factors (not 1 and itself).
3. Keep splitting each branch until every branch ends in a prime. Circle the primes.
4. Multiply all the circled primes together.

```
          60
         /  \
        6    10
       / \   / \
     (2)(3)(2)(5)
```

$60 = 2 \times 2 \times 3 \times 5$

Start differently — say $60 = 4 \times 15$ — and you still get 2, 2, 3, 5.

### Method 2: Repeated division

Divide by the smallest prime that goes in, and keep going:

```
2 | 60
2 | 30
3 | 15
5 |  5
  |  1
```

Read the primes down the left: $2 \times 2 \times 3 \times 5$.

### Index form

Repeated primes are written with powers: $2 \times 2 \times 3 \times 5 = 2^2 \times 3 \times 5$.
Write the primes in order from smallest to largest.

## Worked examples

**Example 1.** Write 72 as a product of primes.

$72 = 8 \times 9 = (2 \times 2 \times 2) \times (3 \times 3)$.
$72 = 2 \times 2 \times 2 \times 3 \times 3 =$ **$2^3 \times 3^2$**

**Example 2.** Prime factorise 315.

Ends in 5: $315 = 5 \times 63 = 5 \times 7 \times 9 = 5 \times 7 \times 3 \times 3$.
$315 =$ **$3^2 \times 5 \times 7$**

**Example 3.** Which number has prime factorisation $2^2 \times 3 \times 7$?

$4 \times 3 \times 7 =$ **84**.

## Practice

Write each as a product of primes in index form.

1. 18
2. 28
3. 45
4. 64
5. 100
6. 132
7. 210
8. 360

9. Which number is $2^3 \times 5^2$?
10. Explain how you can tell from its prime factorisation that 36 is a square number.

## Answers

1. 2 × 3²
2. 2² × 7
3. 3² × 5
4. 2⁶
5. 2² × 5²
6. 2² × 3 × 11
7. 2 × 3 × 5 × 7
8. 2³ × 3² × 5
9. 200
10. 36 = 2² × 3². Every power is even, so the primes can be split into two equal groups: 36 = (2 × 3) × (2 × 3) = 6 × 6.
