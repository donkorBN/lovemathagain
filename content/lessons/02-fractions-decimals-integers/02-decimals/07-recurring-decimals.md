# Recurring decimals

Try $1 \div 3$ on a calculator: $0.3333333…$ The 3s never stop. Decimals like this are called **recurring**.

## The idea

### Terminating vs recurring

- A **terminating** decimal stops: $\frac{1}{4} = 0.25$.
- A **recurring** decimal repeats forever: $\frac{1}{3} = 0.333\ldots$, $\frac{1}{11} = 0.090909\ldots$

### Dot notation

Put a dot over the digit that repeats, or over the first and last digits of a repeating block.

- $0.333\ldots = 0.\dot{3}$
- $0.1666\ldots = 0.1\dot{6}$ (only the 6 repeats)
- $0.090909\ldots = 0.\dot{0}\dot{9}$
- $0.142857142857\ldots = 0.\dot{1}4285\dot{7}$

Some books use a bar instead: $0.\overline{09}$.

### Which fractions terminate?

Simplify the fraction, then look at the denominator's prime factors.

> If the only prime factors are **2 and 5**, it terminates. Anything else (3, 7, 11…) makes it recur.

That's because $10 = 2 \times 5$. You can only turn the denominator into 10, 100, 1000… if it's built from 2s and 5s.

- $\frac{3}{40}$: $40 = 2^3 \times 5$ → terminates ($0.075$)
- $\frac{5}{12}$: $12 = 2^2 \times 3$ → recurs ($0.41\dot{6}$)

### Turning a recurring decimal into a fraction

Use algebra (you'll meet this properly in Phase 3, but here's the trick).

Let $x = 0.\dot{4}$. Then $10x = 4.\dot{4}$. Subtract: $10x - x = 4$, so $9x = 4$ and $x = \frac{4}{9}$.

For two repeating digits multiply by 100: $x = 0.\dot{2}\dot{7}$, $100x = 27.\dot{2}\dot{7}$, $99x = 27$, $x = \frac{27}{99} = \frac{3}{11}$.

## Worked examples

**Example 1.** Write $\frac{2}{3}$ as a recurring decimal.

$2 \div 3 = 0.666\ldots = 0.\dot{6}$.

**Example 2.** Does $\frac{7}{20}$ terminate?

$20 = 2^2 \times 5$. Yes: $0.35$.

**Example 3.** Write $0.\dot{5}$ as a fraction.

$x = 0.\dot{5}$, $10x = 5.\dot{5}$, $9x = 5$, $x = \frac{5}{9}$.

## Practice

1. Write $\frac{1}{9}$ as a recurring decimal.
2. Write $\frac{5}{6}$ as a recurring decimal.
3. Write $\frac{4}{11}$ as a recurring decimal.
4. Write $0.252525\ldots$ in dot notation.
5. Does $\frac{3}{16}$ terminate or recur?
6. Does $\frac{2}{15}$ terminate or recur?
7. Does $\frac{9}{30}$ terminate or recur? (Simplify first!)
8. Write $0.\dot{7}$ as a fraction.
9. Write $0.\dot{3}\dot{6}$ as a fraction in simplest form.
10. Explain why $\frac{1}{7}$ can't be written as a terminating decimal.

## Answers

1. $0.\dot{1}$
2. $0.8\dot{3}$
3. $0.\dot{3}\dot{6}$
4. $0.\dot{2}\dot{5}$
5. Terminates ($16 = 2^4$; $0.1875$)
6. Recurs ($15 = 3 \times 5$; $0.1\dot{3}$)
7. Terminates ($\frac{9}{30} = \frac{3}{10} = 0.3$)
8. $\frac{7}{9}$
9. $\frac{36}{99} = \frac{4}{11}$
10. 7 is a prime other than 2 or 5, so no power of 10 is a multiple of 7
