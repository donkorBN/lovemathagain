import type { Module } from "@/lib/course/types";

const N = "/notes/01-number-foundations/06-factors-primes";

export const reasoning: Module = {
  id: "reasoning",
  title: "Mathematical Reasoning",
  description: "Patterns, factors, primes, and how to be sure something is always true.",
  colour: "#7048E8",
  soft: "#F0EAFF",
  glyph: "∴",
  lessons: [
    {
      id: "factors-multiples", title: "Factors and multiples", blurb: "What divides into what.",
      concepts: ["factors"], skills: ["factors"], notes: `${N}/01-factors-and-multiples/`,
      cards: [
        { type: "discover", title: "Arranging 12 chairs", body: "You can arrange 12 chairs in 1 row of 12, 2 rows of 6, or 3 rows of 4. You can't make equal rows of 5.\n\nThe numbers that work, 1, 2, 3, 4, 6 and 12, are the **factors** of 12.", widget: { kind: "array", rows: 3, cols: 4, interactive: true } },
        { type: "explain", title: "Factors come in pairs", body: "A **factor** divides into a number exactly. A **multiple** is in its times table.\n\nTo find all the factors of $36$, find the pairs that multiply to 36:\n\n$1 \\times 36$, $2 \\times 18$, $3 \\times 12$, $4 \\times 9$, $6 \\times 6$\n\nOnce the pairs meet in the middle ($6 \\times 6$), stop. Factors of 36: $1, 2, 3, 4, 6, 9, 12, 18, 36$." },
        { type: "question", q: { kind: "mcq", concept: "factors", prompt: "Is $8$ a factor of $100$?", options: [{ text: "No", correct: true }, { text: "Yes", why: "$100 \\div 8 = 12$ remainder $4$. Not exact." }], explain: "$8 \\times 12 = 96$ and $8 \\times 13 = 104$. 100 falls between, so 8 isn't a factor." } },
        { type: "practice", skill: "factors", count: 4, level: 1 },
        { type: "continue", body: "Next: the numbers with no factor pairs except 1 and themselves — the primes." },
      ],
    },
    {
      id: "primes", title: "Prime numbers", blurb: "The atoms of arithmetic.",
      concepts: ["primes"], skills: ["primes"], notes: `${N}/02-prime-and-composite-numbers/`,
      cards: [
        { type: "discover", title: "Numbers you can't split", body: "Try arranging 7 chairs in equal rows. Only 1 row of 7 works. Numbers like that are **prime**.\n\nEvery whole number above 1 is either prime or built by multiplying primes together. Primes are the atoms of arithmetic." },
        { type: "explain", title: "Exactly two factors", body: "A **prime** has exactly two factors: 1 and itself. $2, 3, 5, 7, 11, 13, \\dots$\n\nA **composite** number has more: $4, 6, 8, 9, \\dots$\n\n$1$ is neither: it has only one factor.\n\n$2$ is the only even prime. Every other even number divides by 2." },
        { type: "explore", title: "The Sieve of Eratosthenes", body: "A 2 000-year-old way to find every prime up to 100. Tap the highlighted number: it's prime, so keep it and cross out all its multiples. Repeat until only primes are left.", widget: { kind: "sieve", max: 100 }, caption: "You only need to sieve with 2, 3, 5 and 7, because 11 × 11 is already past 100." },
        { type: "question", q: { kind: "mcq", concept: "primes", prompt: "Is $91$ prime?", options: [{ text: "No: $91 = 7 \\times 13$", correct: true }, { text: "Yes", why: "It looks prime, but $7 \\times 13 = 91$. Always test 7." }], explain: "$91 = 7 \\times 13$. Composite." } },
        { type: "practice", skill: "primes", count: 3, level: 1 },
        { type: "practice", skill: "primes", count: 2, level: 2 },
        { type: "continue", body: "Next: what two numbers have in common — the HCF and LCM." },
      ],
    },
    {
      id: "hcf-lcm", title: "HCF and LCM", blurb: "Biggest shared factor, smallest shared multiple.",
      concepts: ["hcf-lcm"], skills: ["hcf", "lcm"], notes: `${N}/04-highest-common-factor-hcf/`,
      cards: [
        { type: "discover", title: "Two buses", body: "One bus leaves every 12 minutes, another every 18. They leave together at 8:00. When do they next leave together?\n\nYou need a number in **both** times tables." },
        { type: "explain", title: "Two ideas", body: "- **HCF** (highest common factor): the biggest number that divides both. HCF of 24 and 36 is **12**.\n- **LCM** (lowest common multiple): the smallest number both divide into. LCM of 12 and 18 is **36**.\n\nAsk: is the answer **smaller** than my numbers (sharing, cutting, grouping) → HCF. **Bigger** (things lining up again) → LCM.\n\nSo the buses meet again after 36 minutes, at **8:36**." },
        { type: "practice", skill: "hcf", count: 3, level: 1 },
        { type: "practice", skill: "lcm", count: 3, level: 1 },
        { type: "apply", title: "Tiling a floor", body: "A floor is 360 cm by 480 cm. You want the largest square tile that covers it exactly, with no cutting.", q: { kind: "mcq", concept: "hcf-lcm", prompt: "HCF or LCM?", options: [{ text: "HCF: 120 cm tiles", correct: true }, { text: "LCM: 1 440 cm tiles", why: "A tile can't be bigger than the floor. You need a number that divides both sides." }], explain: "Largest number dividing both 360 and 480: HCF $= 120$ cm. That's 3 tiles by 4." } },
        { type: "continue", body: "Next: how mathematicians are *sure* something is true for every number, not just the ones they tried." },
      ],
    },
    {
      id: "always-true", title: "Why it's always true", blurb: "Your first proof.",
      concepts: ["even-odd", "reasoning"], skills: ["even-odd", "parity"],
      cards: [
        { type: "discover", title: "Is it always?", body: "$3 + 5 = 8$. $7 + 9 = 16$. $11 + 13 = 24$.\n\nOdd plus odd keeps giving even. But there are infinitely many odd numbers. You can't test them all. How could you ever be **sure**?" },
        { type: "explain", title: "Think about pairs", body: "Picture an odd number as pairs of dots with **one left over**.\n\nAdd two odd numbers: you get all the pairs from both, plus two leftovers. And two leftovers make one more pair.\n\nNothing is left over, so the total is even. **Every time.** That's a **proof**: an argument that works for every case at once, not just the ones you tried.", widget: { kind: "dots", count: 8, groupSize: 2 } },
        { type: "explain", title: "Same idea, with algebra", body: "Any even number can be written $2n$ (some number of pairs). Any odd number is $2n + 1$.\n\n$$(2a + 1) + (2b + 1) = 2a + 2b + 2 = 2(a + b + 1)$$\n\nThat's 2 times something, so it's even. You'll use letters like this in the next module." },
        { type: "question", q: { kind: "mcq", concept: "reasoning", prompt: "Odd × odd is always…", options: [{ text: "Odd", correct: true }, { text: "Even", why: "Try a few: $3 \\times 5 = 15$, $7 \\times 9 = 63$. No even factor means no even product." }], explain: "There's no factor of 2 anywhere in an odd × odd, so the product can't be even." } },
        { type: "question", q: { kind: "mcq", concept: "reasoning", prompt: "Someone tests 10 examples and says \"so it's always true\". Is that a proof?", options: [{ text: "No: examples can't cover every case", correct: true }, { text: "Yes: 10 is plenty", why: "Some patterns hold for millions of cases and then fail. A proof has to work for all of them." }], explain: "Examples suggest; a proof convinces. One counterexample is enough to break a claim." } },
        { type: "practice", skill: "parity", count: 3, level: 1 },
        { type: "continue", body: "Module complete! Last module: **Introduction to algebra**, where letters stand for numbers." },
      ],
    },
  ],
};
