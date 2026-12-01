import type { Lesson, Module } from "@/lib/course/types";

// Phase 5 lessons that fill out the curriculum. Placement on the path: content/course/placement.ts.
const L: Lesson[] = [
  /* ---------- Functions in depth ---------- */
  {
    id: "graph-shifts", title: "Graph transformations: shifts", blurb: "Move a graph without redrawing it.",
    concepts: ["function-graphs"], skills: ["graph-shift"],
    cards: [
      { type: "explain", title: "Inside and outside", body: "- $y = f(x) + b$: shifts **up** by $b$ (outside the function: does what it says).\n- $y = f(x - a)$: shifts **right** by $a$ (inside: does the opposite of what it looks like).\n\nTogether, $y = f(x - a) + b$ is a translation by $\\begin{pmatrix} a \\\\ b \\end{pmatrix}$.\n\n$y = (x + 3)^2$ is $y = x^2$ moved 3 **left**: it's zero when $x = -3$." },
      { type: "explore", title: "y = x² and y = (x − 2)² + 1", body: "Orange is blue moved 2 right and 1 up.", widget: { kind: "grid", range: 6, curves: [{ a: 1, label: "y = x²" }, { a: 1, b: -4, c: 5, label: "y = (x − 2)² + 1" }] } },
      { type: "practice", skill: "graph-shift", count: 6, level: 2 },
    ],
  },
  {
    id: "graph-stretches", title: "Graph transformations: stretches and reflections", blurb: "Scale and flip.",
    concepts: ["function-graphs"], skills: ["graph-stretch"],
    cards: [
      { type: "explain", title: "Four more", body: "- $y = kf(x)$: vertical stretch, factor $k$.\n- $y = f(kx)$: horizontal stretch, factor $\\frac{1}{k}$ (inside: the opposite again).\n- $y = -f(x)$: reflection in the $x$-axis.\n- $y = f(-x)$: reflection in the $y$-axis.\n\nThese matter for waves later: $y = 3\\sin(2x)$ is the sine wave stretched to height 3 and squeezed to repeat twice as fast." },
      { type: "explore", title: "y = x² and y = −½x² + 4", body: "Flipped, squashed vertically, then moved up.", widget: { kind: "grid", range: 6, curves: [{ a: 1 }, { a: -0.5, c: 4 }] } },
      { type: "practice", skill: "graph-stretch", count: 6, level: 2 },
    ],
  },
  {
    id: "piecewise-functions", title: "Piecewise functions", blurb: "Different rules for different inputs.",
    concepts: ["functions"], skills: ["piecewise"],
    cards: [
      { type: "explain", title: "Rules with conditions", body: "A **piecewise** function uses different formulas on different parts of its domain:\n\n$$f(x) = \\begin{cases} 2x + 1 & x < 0 \\\\ x^2 & x \\ge 0 \\end{cases}$$\n\nTo evaluate, first decide which rule applies, then use only that one. $f(-3) = -5$ and $f(3) = 9$.\n\nReal examples: tax bands, phone data charges, $|x|$." },
      { type: "practice", skill: "piecewise", count: 6, level: 2 },
    ],
  },
  {
    id: "even-odd-functions", title: "Even and odd functions", blurb: "Mirror or spin.",
    concepts: ["functions"], skills: ["even-odd-func"],
    cards: [
      { type: "explain", title: "Test with −x", body: "- **Even**: $f(-x) = f(x)$. The graph is symmetric in the $y$-axis. Examples: $x^2$, $x^4$, $\\cos x$, $|x|$.\n- **Odd**: $f(-x) = -f(x)$. The graph has 180° rotational symmetry about the origin. Examples: $x$, $x^3$, $\\sin x$, $\\frac{1}{x}$.\n- Most functions are **neither**: $x^2 + x$.\n\nIn physics this saves work: integrating an odd function from $-a$ to $a$ always gives 0." },
      { type: "practice", skill: "even-odd-func", count: 6, level: 2 },
    ],
  },
  /* ---------- Polynomials II ---------- */
  {
    id: "polynomial-graphs", title: "Polynomial graphs and end behaviour", blurb: "The leading term wins.",
    concepts: ["polynomials"], skills: ["end-behaviour"],
    cards: [
      { type: "explain", title: "Ends and bends", body: "For huge $|x|$, the **leading term** dominates everything else.\n\n- Even degree, positive leading coefficient: both ends up (∪-like).\n- Even degree, negative: both ends down.\n- Odd degree, positive: down on the left, up on the right.\n- Odd degree, negative: up on the left, down on the right.\n\nA degree-$n$ polynomial crosses the $x$-axis at most $n$ times and has at most $n - 1$ turning points." },
      { type: "explore", title: "A cubic", body: "$y = 0.2x^3 - 2x$: odd degree, positive: starts low, ends high, with two bends.", widget: { kind: "grid", range: 6, curves: [{ cubic: 0.2, b: -2 }] } },
      { type: "practice", skill: "end-behaviour", count: 6, level: 2 },
    ],
  },
  {
    id: "polynomial-division", title: "Polynomial long division", blurb: "Division, with algebra.",
    concepts: ["polynomials"], skills: ["poly-divide"],
    cards: [
      { type: "explain", title: "Same steps as numbers", body: "Divide $x^3 + 2x^2 - 5x - 6$ by $(x + 1)$:\n\n- $x^3 \\div x = x^2$. Multiply: $x^3 + x^2$. Subtract: $x^2 - 5x$.\n- $x^2 \\div x = x$. Multiply: $x^2 + x$. Subtract: $-6x - 6$.\n- $-6x \\div x = -6$. Multiply: $-6x - 6$. Subtract: 0.\n\nQuotient $x^2 + x - 6$, remainder 0. Divide, multiply, subtract, bring down: exactly like long division of numbers." },
      { type: "practice", skill: "poly-divide", count: 4, level: 1 },
      { type: "practice", skill: "poly-divide", count: 2, level: 3 },
    ],
  },
  {
    id: "remainder-factor-theorems", title: "Remainder and factor theorems", blurb: "Divide without dividing.",
    concepts: ["polynomials"], skills: ["remainder-theorem"],
    cards: [
      { type: "explain", title: "Just substitute", body: "**Remainder theorem:** dividing $f(x)$ by $(x - a)$ leaves remainder $f(a)$.\n\n**Factor theorem:** if $f(a) = 0$, then $(x - a)$ is a factor.\n\n$f(x) = x^3 - 6x^2 + 11x - 6$: $f(1) = 1 - 6 + 11 - 6 = 0$, so $(x - 1)$ is a factor. To find roots, try small whole numbers that divide the constant term." },
      { type: "practice", skill: "remainder-theorem", count: 6, level: 2 },
    ],
  },
  {
    id: "solving-cubics", title: "Solving cubic equations", blurb: "Find one root, divide, factorise.",
    concepts: ["polynomials"], skills: ["solve-cubic"],
    cards: [
      { type: "explain", title: "Three steps", body: "- **Find a root** with the factor theorem: try $\\pm 1, \\pm 2, \\pm 3, \\ldots$ (divisors of the constant).\n- **Divide** by that factor to get a quadratic.\n- **Solve the quadratic** by factorising or the formula.\n\n$x^3 - 7x - 6 = 0$: $f(-1) = 0$, so $(x + 1)(x^2 - x - 6) = (x + 1)(x - 3)(x + 2)$. Roots: $-2, -1, 3$." },
      { type: "practice", skill: "solve-cubic", count: 5, level: 2 },
    ],
  },
  {
    id: "rational-functions", title: "Rational functions and asymptotes", blurb: "Lines a graph approaches but never reaches.",
    concepts: ["functions"], skills: ["asymptotes"],
    cards: [
      { type: "explain", title: "Two kinds", body: "For $y = \\frac{ax + b}{x - c}$:\n\n- **Vertical asymptote** where the bottom is zero: $x = c$. The graph shoots to $\\pm\\infty$.\n- **Horizontal asymptote** as $x \\to \\pm\\infty$: the $x$ terms dominate, so $y \\to \\frac{ax}{x} = a$.\n\n$y = \\frac{2x + 1}{x - 3}$: asymptotes $x = 3$ and $y = 2$." },
      { type: "explore", title: "y = 3/x + 1", body: "Vertical asymptote $x = 0$, horizontal asymptote $y = 1$.", widget: { kind: "grid", range: 6, curves: [{ recip: 3, c: 1 }], lines: [{ m: 0, c: 1 }] } },
      { type: "practice", skill: "asymptotes", count: 6, level: 2 },
    ],
  },
  /* ---------- Exponentials & logarithms ---------- */
  {
    id: "exponential-decay", title: "Exponential decay and radioactivity", blurb: "Halving, again and again.",
    concepts: ["exponentials"], skills: ["half-life"],
    cards: [
      { type: "explain", title: "Half-life", body: "A radioactive sample loses **half** its atoms every **half-life**. After $n$ half-lives:\n\n$$N = N_0 \\left(\\frac{1}{2}\\right)^n$$\n\nCarbon-14 has a half-life of about 5 730 years: that's how carbon dating works.\n\nAny percentage decrease is exponential decay: losing 20% a year multiplies by 0.8 each year." },
      { type: "explore", title: "Decay curve", body: "$y = 4 \\times 0.5^x$: halving with every step. It approaches 0 but never reaches it.", widget: { kind: "grid", range: 6, curves: [{ expBase: 0.5, expCoef: 4 }] } },
      { type: "practice", skill: "half-life", count: 4, level: 1 },
      { type: "practice", skill: "half-life", count: 2, level: 3 },
    ],
  },
  {
    id: "the-number-e", title: "The number e", blurb: "Nature's growth constant.",
    concepts: ["exponentials"], skills: ["number-e"],
    cards: [
      { type: "discover", title: "Compounding faster and faster", body: "GH₵ 1 at 100% interest for a year gives GH₵ 2. Compound twice a year: $(1.5)^2 = 2.25$. Monthly: $2.613$. Daily: $2.7146$. Every instant: **2.71828…**\n\nThat limit is $e$, as fundamental as $\\pi$." },
      { type: "explain", title: "Why e matters", body: "$e^x$ is the only function that is its own gradient: the slope of $y = e^x$ at any point equals its height. That makes it the natural language of growth and decay.\n\n**Continuous growth:** $A = Pe^{rt}$. Radioactive decay, cooling, charging capacitors, population models: all use $e$." },
      { type: "practice", skill: "number-e", count: 3, level: 1 },
      { type: "practice", skill: "number-e", count: 3, level: 2 },
    ],
  },
  {
    id: "natural-log", title: "The natural logarithm, ln", blurb: "log base e.",
    concepts: ["logarithms"], skills: ["ln-solve"],
    cards: [
      { type: "explain", title: "ln undoes e", body: "$\\ln x$ means $\\log_e x$. It undoes $e^x$:\n\n$$\\ln(e^x) = x \\qquad e^{\\ln x} = x$$\n\nSo to solve $e^{2x} = 30$: take $\\ln$ of both sides, $2x = \\ln 30$, $x = \\frac{\\ln 30}{2} \\approx 1.70$.\n\nAll the log laws work for $\\ln$ too, and $\\ln 1 = 0$, $\\ln e = 1$." },
      { type: "practice", skill: "ln-solve", count: 4, level: 2 },
      { type: "practice", skill: "ln-solve", count: 2, level: 3 },
    ],
  },
  {
    id: "log-scales", title: "Log scales: decibels, pH, earthquakes", blurb: "Taming enormous ranges.",
    concepts: ["logarithms"], skills: ["log-scales"],
    cards: [
      { type: "explain", title: "Each step multiplies", body: "When values span huge ranges, scientists use **log scales**: each step up multiplies by a fixed amount.\n\n- **Decibels**: +10 dB = 10× the sound intensity. A rock concert (110 dB) is $10^{8}$ times more intense than a whisper (30 dB).\n- **pH** $= -\\log_{10}[\\text{H}^+]$: each pH unit is 10× the acidity.\n- **Richter scale**: each magnitude is 10× the ground shaking." },
      { type: "practice", skill: "log-scales", count: 6, level: 2 },
    ],
  },
  /* ---------- Sequences & series ---------- */
  {
    id: "sequences-notation", title: "Sequences and notation", blurb: "uₙ: the nth term.",
    concepts: ["sequences"], skills: ["seq-term"],
    cards: [
      { type: "explain", title: "Two ways to describe", body: "A **sequence** is an ordered list: $u_1, u_2, u_3, \\ldots$\n\n- **Position formula**: $u_n = 3n + 1$ gives any term directly: $u_{10} = 31$.\n- **Recurrence**: $u_{n+1} = 2u_n + 1$ with $u_1 = 1$ builds each term from the last: $1, 3, 7, 15, \\ldots$\n\nRecurrences are how computers simulate everything from populations to planets." },
      { type: "practice", skill: "seq-term", count: 3, level: 1 },
      { type: "practice", skill: "seq-term", count: 3, level: 2 },
    ],
  },
  {
    id: "arithmetic-sequences", title: "Arithmetic sequences", blurb: "Add the same each time.",
    concepts: ["sequences"], skills: ["arith-seq"],
    cards: [
      { type: "explain", title: "a + (n − 1)d", body: "An **arithmetic sequence** adds a common difference $d$ each time: $5, 8, 11, 14, \\ldots$ ($d = 3$).\n\n$$u_n = a + (n - 1)d$$\n\nThe 50th term: $5 + 49 \\times 3 = 152$.\n\nFor the $n$th-term formula, $dn$ plus an adjustment: $3n + 2$." },
      { type: "practice", skill: "arith-seq", count: 6, level: 2 },
    ],
  },
  {
    id: "arithmetic-series", title: "Arithmetic series", blurb: "Gauss's trick.",
    concepts: ["series"], skills: ["arith-sum"],
    cards: [
      { type: "discover", title: "1 + 2 + … + 100", body: "Young Gauss reportedly added 1 to 100 instantly: pair the first and last (1 + 100), the second and second-last (2 + 99)… 50 pairs of 101: **5 050**." },
      { type: "explain", title: "The formula", body: "The sum of the first $n$ terms of an arithmetic sequence:\n\n$$S_n = \\frac{n}{2}(a + l) = \\frac{n}{2}[2a + (n - 1)d]$$\n\nIt's the average of the first and last terms, times the number of terms." },
      { type: "practice", skill: "arith-sum", count: 6, level: 2 },
    ],
  },
  {
    id: "geometric-sequences", title: "Geometric sequences", blurb: "Multiply the same each time.",
    concepts: ["sequences"], skills: ["geo-seq"],
    cards: [
      { type: "explain", title: "arⁿ⁻¹", body: "A **geometric sequence** multiplies by a common ratio $r$: $3, 6, 12, 24, \\ldots$ ($r = 2$).\n\n$$u_n = ar^{n-1}$$\n\nFind $r$ by dividing any term by the one before. A negative $r$ alternates signs; $0 < r < 1$ shrinks towards zero.\n\nThis is compound interest and exponential growth, one step at a time." },
      { type: "practice", skill: "geo-seq", count: 6, level: 2 },
    ],
  },
  {
    id: "geometric-series", title: "Geometric series", blurb: "Adding a geometric sequence.",
    concepts: ["series"], skills: ["geo-sum"],
    cards: [
      { type: "explain", title: "The formula", body: "$$S_n = \\frac{a(r^n - 1)}{r - 1}$$\n\nWhy: write $S = a + ar + \\ldots + ar^{n-1}$, multiply by $r$, subtract: almost everything cancels, leaving $S(r - 1) = a(r^n - 1)$.\n\nThe chessboard rice: $1 + 2 + 4 + \\ldots + 2^{63} = 2^{64} - 1$ grains." },
      { type: "practice", skill: "geo-sum", count: 5, level: 2 },
    ],
  },
  {
    id: "infinite-geometric-series", title: "Infinite geometric series", blurb: "Adding forever, and getting a finite answer.",
    concepts: ["series"], skills: ["geo-infinite"],
    cards: [
      { type: "discover", title: "Zeno's paradox", body: "To cross a room you first go halfway, then half of what's left, and so on: $\\frac{1}{2} + \\frac{1}{4} + \\frac{1}{8} + \\ldots$ Infinitely many steps, yet you arrive. The sum is exactly **1**." },
      { type: "explain", title: "When |r| < 1", body: "If $-1 < r < 1$, $r^n \\to 0$, and the series converges:\n\n$$S_\\infty = \\frac{a}{1 - r}$$\n\n$8 + 4 + 2 + 1 + \\ldots = \\frac{8}{1 - \\frac{1}{2}} = 16$.\n\nIf $|r| \\ge 1$, the sum grows without limit (diverges). This is the first taste of the limits behind calculus." },
      { type: "practice", skill: "geo-infinite", count: 4, level: 2 },
      { type: "practice", skill: "geo-infinite", count: 2, level: 3 },
    ],
  },
  {
    id: "sigma-notation", title: "Sigma notation", blurb: "A compact way to write sums.",
    concepts: ["series"], skills: ["sigma"],
    cards: [
      { type: "explain", title: "Σ means add", body: "$$\\sum_{k=1}^{5} (2k + 1) = 3 + 5 + 7 + 9 + 11 = 35$$\n\n- $\\Sigma$ (capital sigma) means sum.\n- $k = 1$ at the bottom is where to start; 5 at the top is where to stop.\n- Substitute each value of $k$ and add.\n\nYou'll see $\\Sigma$ everywhere in physics and statistics." },
      { type: "practice", skill: "sigma", count: 5, level: 2 },
    ],
  },
  {
    id: "binomial-expansion", title: "Binomial expansion", blurb: "(a + b)ⁿ without multiplying it out.",
    concepts: ["series"], skills: ["binomial"],
    cards: [
      { type: "explain", title: "Pascal's triangle", body: "The coefficients of $(1 + x)^n$ are row $n$ of **Pascal's triangle**, where each number is the sum of the two above:\n\n$$\\begin{array}{c} 1 \\\\ 1 \\quad 1 \\\\ 1 \\quad 2 \\quad 1 \\\\ 1 \\quad 3 \\quad 3 \\quad 1 \\\\ 1 \\quad 4 \\quad 6 \\quad 4 \\quad 1 \\end{array}$$\n\nIn general the $x^k$ term of $(1 + bx)^n$ is $\\binom{n}{k}(bx)^k$, where $\\binom{n}{k} = \\frac{n!}{k!(n - k)!}$.\n\n$(1 + 2x)^4$: the $x^2$ term is $6 \\times (2x)^2 = 24x^2$." },
      { type: "practice", skill: "binomial", count: 3, level: 1 },
      { type: "practice", skill: "binomial", count: 3, level: 2 },
    ],
  },
  {
    id: "proof-by-induction", title: "Proof by induction", blurb: "Dominoes for infinitely many cases.",
    concepts: ["reasoning"], skills: ["induction"],
    cards: [
      { type: "explain", title: "Base case and inductive step", body: "To prove a statement $P(n)$ for every whole number $n \\ge 1$:\n\n- **Base case**: show $P(1)$ is true.\n- **Inductive step**: assume $P(k)$ is true, and use it to show $P(k + 1)$ is true.\n\nThen $P(1)$ gives $P(2)$, which gives $P(3)$… like a line of dominoes.\n\n**Example:** $1 + 2 + \\ldots + n = \\frac{n(n + 1)}{2}$. Base: $1 = \\frac{1 \\cdot 2}{2}$ ✓. Step: add $(k + 1)$ to $\\frac{k(k+1)}{2}$ to get $\\frac{(k+1)(k+2)}{2}$ ✓" },
      { type: "practice", skill: "induction", count: 4, level: 2 },
    ],
  },
  /* ---------- Complex numbers ---------- */
  {
    id: "imaginary-unit", title: "The imaginary unit i", blurb: "√−1, and why it's real enough.",
    concepts: ["complex"], skills: ["complex-i"],
    cards: [
      { type: "discover", title: "A missing number", body: "$x^2 = -1$ has no real solution: every real number squared is positive or zero. So mathematicians invented one: $i$, with $i^2 = -1$.\n\nIt sounds like a trick, but $i$ is essential in electrical engineering (AC circuits), signal processing and quantum mechanics." },
      { type: "explain", title: "Powers of i", body: "$\\sqrt{-9} = 3i$, $\\sqrt{-25} = 5i$.\n\nPowers cycle every 4: $i^1 = i$, $i^2 = -1$, $i^3 = -i$, $i^4 = 1$, then repeat. So $i^{23} = i^{3} = -i$ (23 leaves remainder 3 on division by 4).\n\nA **complex number** is $a + bi$: real part $a$, imaginary part $b$." },
      { type: "practice", skill: "complex-i", count: 6, level: 2 },
    ],
  },
  {
    id: "complex-arithmetic", title: "Adding and multiplying complex numbers", blurb: "Algebra, with i² = −1.",
    concepts: ["complex"], skills: ["complex-arith"],
    cards: [
      { type: "explain", title: "Treat i like x, then use i² = −1", body: "- **Add**: real with real, imaginary with imaginary. $(3 + 2i) + (1 - 5i) = 4 - 3i$.\n- **Multiply**: expand like brackets, then replace $i^2$ with $-1$.\n\n$$(2 + 3i)(1 + 4i) = 2 + 8i + 3i + 12i^2 = 2 + 11i - 12 = -10 + 11i$$" },
      { type: "practice", skill: "complex-arith", count: 3, level: 1 },
      { type: "practice", skill: "complex-arith", count: 3, level: 2 },
    ],
  },
  {
    id: "conjugates-division", title: "Conjugates and division", blurb: "Make the bottom real.",
    concepts: ["complex"], skills: ["complex-divide"],
    cards: [
      { type: "explain", title: "The conjugate", body: "The **conjugate** of $z = a + bi$ is $\\bar{z} = a - bi$. Their product is real:\n\n$$(a + bi)(a - bi) = a^2 + b^2$$\n\nTo divide, multiply top and bottom by the conjugate of the bottom, just like rationalising a surd:\n\n$$\\frac{5 + 5i}{1 + 2i} \\times \\frac{1 - 2i}{1 - 2i} = \\frac{15 - 5i}{5} = 3 - i$$" },
      { type: "practice", skill: "complex-divide", count: 5, level: 2 },
    ],
  },
  {
    id: "argand-diagram", title: "The Argand diagram", blurb: "Complex numbers as points.",
    concepts: ["complex"], skills: ["argand"],
    cards: [
      { type: "explain", title: "A plane of numbers", body: "Plot $a + bi$ as the point $(a, b)$: the real part across, the imaginary part up. This is the **Argand diagram**, or complex plane.\n\nAdding complex numbers is adding vectors. Multiplying by $i$ rotates a point $90°$ anticlockwise about 0. That link between complex numbers and rotation is why they're so useful in physics." },
      { type: "explore", title: "Three points", body: "$3 + 2i$, $-2 + i$ and $-1 - 3i$.", widget: { kind: "grid", range: 5, points: [{ x: 3, y: 2, label: "3 + 2i" }, { x: -2, y: 1, label: "−2 + i" }, { x: -1, y: -3, label: "−1 − 3i" }] } },
      { type: "practice", skill: "argand", count: 5, level: 2 },
    ],
  },
  {
    id: "modulus-argument", title: "Modulus and argument", blurb: "Distance and angle.",
    concepts: ["complex"], skills: ["mod-arg"],
    cards: [
      { type: "explain", title: "Polar description", body: "- **Modulus** $|z|$: the distance from 0. $|a + bi| = \\sqrt{a^2 + b^2}$.\n- **Argument** $\\arg z$: the angle from the positive real axis, usually between $-180°$ and $180°$.\n\n$z = 1 + i$: modulus $\\sqrt{2}$, argument $45°$.\n\nCheck the quadrant: $\\tan^{-1}$ alone can't tell $1 + i$ from $-1 - i$. Sketch it first." },
      { type: "practice", skill: "mod-arg", count: 3, level: 1 },
      { type: "practice", skill: "mod-arg", count: 3, level: 3 },
    ],
  },
];

export const p5: Module = { id: "p5-functions", title: "Phase 5 lessons", description: "", colour: "#E8590C", soft: "#FFF0E3", glyph: "f(x)", lessons: L };
