import type { Widget } from "@/lib/course/types";

export interface Section { heading?: string; body: string; widget?: Widget; custom?: "fibonacci" | "halves" | "compound" }
export interface Discovery { slug: string; title: string; teaser: string; minutes: number; colour: string; sections: Section[]; connects: { label: string; href: string }[] }

export const DISCOVERIES: Discovery[] = [
  {
    slug: "primes", title: "The mystery of prime numbers", teaser: "Simple to define, impossible to predict.", minutes: 5, colour: "#9b51e0",
    sections: [
      { body: "A prime is a whole number with exactly two factors: 1 and itself. $2, 3, 5, 7, 11, 13, \\dots$\n\nIt's one of the simplest definitions in mathematics. And yet some of the hardest unsolved problems in the world are about primes." },
      { heading: "Find them yourself", body: "Over 2 000 years ago, Eratosthenes found the primes by crossing out multiples. Try it.", widget: { kind: "sieve", max: 100 } },
      { heading: "They never run out", body: "Around 300 BC, Euclid proved there are **infinitely many** primes. His argument is beautiful: suppose you had a list of *all* the primes. Multiply them all together and add 1. That new number leaves a remainder of 1 when divided by every prime on your list, so either it's prime itself or it has a prime factor that wasn't on the list. Either way, the list wasn't complete." },
      { heading: "But where are they?", body: "Primes thin out as numbers get bigger, but not in any simple pattern. Sometimes two primes sit right next to each other, like $11$ and $13$, or $101$ and $103$. These are **twin primes**. Nobody knows whether there are infinitely many twin primes. It's been an open question for over a century.\n\nPrimes also keep your bank details safe: modern encryption relies on the fact that multiplying two huge primes is easy, but splitting the answer back into them is incredibly hard." },
    ],
    connects: [{ label: "Lesson: Prime numbers", href: "/lesson/primes/" }, { label: "Lesson: Factors and multiples", href: "/lesson/factors-multiples/" }],
  },
  {
    slug: "golden-ratio", title: "Rabbits, sunflowers and the golden ratio", teaser: "A sequence that keeps turning up in nature.", minutes: 5, colour: "#f5a524",
    sections: [
      { body: "Start with $1, 1$. Each new number is the sum of the two before it:\n\n$$1, 1, 2, 3, 5, 8, 13, 21, 34, 55, \\dots$$\n\nThese are the **Fibonacci numbers**, named after a 13th-century Italian mathematician who used them in a puzzle about breeding rabbits." },
      { heading: "Divide each by the one before", body: "Something strange happens when you divide each Fibonacci number by the one before it. Step through and watch.", custom: "fibonacci" },
      { heading: "The golden ratio", body: "The ratios close in on a number called the **golden ratio**, written $\\varphi$ (phi):\n\n$$\\varphi = \\frac{1 + \\sqrt{5}}{2} \\approx 1.618$$\n\nCount the spirals in a sunflower head or a pine cone and you'll often find two neighbouring Fibonacci numbers, like 34 and 55. Packing seeds at the golden angle leaves no gaps, so plants that grow this way use space as efficiently as possible." },
    ],
    connects: [{ label: "Lesson: Patterns and sequences", href: "/lesson/patterns/" }, { label: "Lesson: Decimals", href: "/lesson/decimals/" }],
  },
  {
    slug: "infinity", title: "Adding up forever", teaser: "Can infinitely many things add up to something small?", minutes: 4, colour: "#2f55e4",
    sections: [
      { body: "Walk halfway to a wall. Then half the remaining distance. Then half of what's left. You take infinitely many steps. Do you ever reach the wall?\n\nThe Greek philosopher Zeno thought this proved motion was impossible." },
      { heading: "Watch the halves fill up", body: "Each step adds half of what's left: $\\frac{1}{2} + \\frac{1}{4} + \\frac{1}{8} + \\dots$", custom: "halves" },
      { heading: "The answer is 1", body: "The gap gets smaller than any amount you can name, so mathematicians say the infinite sum **equals** exactly 1:\n\n$$\\frac{1}{2} + \\frac{1}{4} + \\frac{1}{8} + \\frac{1}{16} + \\dots = 1$$\n\nThis idea of a limit, getting as close as you like, is the heart of calculus. It's how mathematics tamed infinity." },
    ],
    connects: [{ label: "Lesson: What a fraction is", href: "/lesson/what-is-a-fraction/" }, { label: "Lesson: Equivalent fractions", href: "/lesson/equivalent-fractions/" }],
  },
  {
    slug: "money", title: "The mathematics of money", teaser: "Why starting to save early changes everything.", minutes: 4, colour: "#17a34a",
    sections: [
      { body: "Put GH₵ 1 000 in an account that pays 10% a year. After one year you have GH₵ 1 100. After two years you don't have 1 200: you have **1 210**, because the second year's 10% is paid on the 1 100, interest included.\n\nInterest on interest is called **compound interest**." },
      { heading: "Play with it", body: "Change the yearly rate and the number of years.", custom: "compound" },
      { heading: "The rule of 72", body: "A quick estimate: divide 72 by the yearly percentage to find roughly how many years it takes money to double. At 8%, about $72 \\div 8 = 9$ years. At 12%, about 6.\n\nThe same maths works against you on debt, which is why loans with high interest grow so fast." },
    ],
    connects: [{ label: "Lesson: Percentages", href: "/lesson/percentages/" }, { label: "Lesson: Multiplication", href: "/lesson/multiplication/" }],
  },
];
