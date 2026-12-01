import type { Lesson, Module } from "@/lib/course/types";
import { journeyGraph } from "@/lib/course/figures";

// Phase 3 lessons that fill out the curriculum. Placement on the path: content/course/placement.ts.
const L: Lesson[] = [
  /* ---------- Expressions ---------- */
  {
    id: "substitution-expressions", title: "Substitution", blurb: "Swap letters for numbers, carefully.",
    concepts: ["expressions"], skills: ["substitute"],
    cards: [
      { type: "discover", title: "Formulas are machines", body: "The area of a rectangle is $A = lw$. Put in $l = 7$ and $w = 4$ and out comes 28. Every physics formula works like this: substitute the values, then calculate." },
      { type: "explain", title: "Brackets around negatives", body: "Replace each letter with its value **in brackets**, then follow BODMAS.\n\nIf $a = -3$ and $b = 5$:\n\n- $2a + b = 2(-3) + 5 = -1$\n- $a^2 = (-3)^2 = 9$ (not $-9$)\n- $4a^2 = 4 \\times 9 = 36$ (square first, then multiply)\n- $ab - b = (-3)(5) - 5 = -20$" },
      { type: "question", q: { kind: "numeric", concept: "expressions", prompt: "If $x = -2$, find $3x^2 - x$.", answer: 14, mistakes: [{ value: -10, why: "$(-2)^2 = 4$, so $3x^2 = 12$. And $-x = -(-2) = +2$." }, { value: 10, why: "$-x = -(-2) = +2$." }], explain: "$3 \\times 4 - (-2) = 12 + 2 = 14$." } },
      { type: "practice", skill: "substitute", count: 3, level: 1 },
      { type: "practice", skill: "substitute", count: 4, level: 2 },
    ],
  },
  {
    id: "expressions-from-words", title: "Writing expressions from words", blurb: "Turn sentences into algebra.",
    concepts: ["expressions"], skills: ["words-to-expr"],
    cards: [
      { type: "explain", title: "Translating", body: "- *more than, increased by, plus* → $+$\n- *less than, decreased by, minus* → $-$ (careful: \"5 less than $n$\" is $n - 5$, the order flips)\n- *times, product, of* → $\\times$\n- *divided by, shared, per* → $\\div$ or a fraction\n- *the total doubled* → brackets: $2(n + 3)$, not $2n + 3$\n\nRead the whole phrase first, then decide what happens to the number first." },
      { type: "practice", skill: "words-to-expr", count: 6, level: 2 },
    ],
  },
  /* ---------- Linear equations ---------- */
  {
    id: "equations-with-brackets", title: "Equations with brackets", blurb: "Expand or divide first.",
    concepts: ["equations"], skills: ["solve-brackets"],
    cards: [
      { type: "explain", title: "Two routes", body: "$$3(x - 2) = 15$$\n\n- **Expand**: $3x - 6 = 15$, $3x = 21$, $x = 7$.\n- **Divide first**: $x - 2 = 5$, $x = 7$. (Only works neatly if the number divides.)\n\nWith brackets on both sides, expand both, then collect the $x$ terms: $2(x + 4) = x + 13$ → $2x + 8 = x + 13$ → $x = 5$." },
      { type: "question", q: { kind: "numeric", concept: "equations", prompt: "Solve: $4(x + 3) = 2(x + 11)$", answer: 5, mistakes: [{ value: 2.5, why: "Expand both sides fully: $4x + 12 = 2x + 22$." }], explain: "$4x + 12 = 2x + 22$, $2x = 10$, $x = 5$." } },
      { type: "practice", skill: "solve-brackets", count: 4, level: 1 },
      { type: "practice", skill: "solve-brackets", count: 3, level: 3 },
    ],
  },
  {
    id: "equations-with-fractions", title: "Equations with fractions", blurb: "Multiply the fractions away.",
    concepts: ["equations"], skills: ["solve-fractions"],
    cards: [
      { type: "explain", title: "Clear the denominators", body: "Multiply **every term** on both sides by the denominator (or the LCM of all of them):\n\n$$\\frac{x + 1}{3} = 4 \;\\Rightarrow\; x + 1 = 12 \;\\Rightarrow\; x = 11$$\n\n$$\\frac{x}{2} + \\frac{x}{3} = 10 \;\\xrightarrow{\\times 6}\; 3x + 2x = 60 \;\\Rightarrow\; x = 12$$\n\nThe common mistake is multiplying only one term." },
      { type: "practice", skill: "solve-fractions", count: 3, level: 1 },
      { type: "practice", skill: "solve-fractions", count: 2, level: 2 },
      { type: "practice", skill: "solve-fractions", count: 2, level: 3 },
    ],
  },
  {
    id: "forming-equations", title: "Forming equations from word problems", blurb: "Let x be the thing you don't know.",
    concepts: ["equations"], skills: ["form-equation"],
    cards: [
      { type: "explain", title: "Four steps", body: "- **Name** the unknown: \"Let $w$ be the width in cm.\"\n- **Write** everything else in terms of it: length $= w + 5$.\n- **Form** an equation from the fact you're given: $2w + 2(w + 5) = 50$.\n- **Solve**, then answer the actual question, with units, and check it in the story." },
      { type: "practice", skill: "form-equation", count: 6, level: 2 },
    ],
  },
  {
    id: "rearranging-formulas", title: "Rearranging formulas", blurb: "Change the subject.",
    concepts: ["equations"], skills: ["rearrange"],
    cards: [
      { type: "discover", title: "The same formula, three ways", body: "$v = u + at$ gives final speed. Rearranged, it gives the acceleration: $a = \\frac{v - u}{t}$. Physicists rearrange formulas constantly. It's solving an equation with letters instead of numbers." },
      { type: "explain", title: "Undo in reverse", body: "To make $a$ the subject of $v = u + at$:\n\n- $a$ was multiplied by $t$, then $u$ was added.\n- Undo in reverse: subtract $u$, then divide by $t$.\n\n$$v - u = at \;\\Rightarrow\; a = \\frac{v - u}{t}$$\n\nSquares are undone with square roots: from $A = \\pi r^2$, $r = \\sqrt{\\frac{A}{\\pi}}$." },
      { type: "practice", skill: "rearrange", count: 4, level: 1 },
      { type: "practice", skill: "rearrange", count: 3, level: 2 },
    ],
  },
  /* ---------- Inequalities ---------- */
  {
    id: "inequality-symbols", title: "Inequality symbols and number lines", blurb: "<, >, ≤ and ≥.",
    concepts: ["inequalities"], skills: ["ineq-integers"],
    cards: [
      { type: "explain", title: "Four symbols", body: "- $x < 3$: less than 3 (3 not included)\n- $x \\le 3$: less than **or equal to** 3\n- $x > 3$, $x \\ge 3$: greater than (or equal to)\n\nOn a number line: an **open circle** at 3 for $<$ or $>$, a **filled circle** for $\\le$ or $\\ge$, then an arrow in the direction of the solutions.\n\n$-2 < x \\le 3$ means $x$ is between $-2$ and 3, including 3 but not $-2$." },
      { type: "explore", title: "x ≥ −1", body: "A filled dot at $-1$, and everything to its right.", widget: { kind: "numberline", min: -5, max: 5, step: 1, points: [-1], jumps: [{ from: -1, by: 6 }] } },
      { type: "practice", skill: "ineq-integers", count: 5, level: 2 },
    ],
  },
  {
    id: "compound-inequalities", title: "Compound inequalities", blurb: "Two inequalities at once.",
    concepts: ["inequalities"], skills: ["compound-ineq"],
    cards: [
      { type: "explain", title: "Treat all three parts the same", body: "$$-1 < 2x + 3 \\le 9$$\n\nWhatever you do, do it to **all three** parts:\n\n- Subtract 3: $-4 < 2x \\le 6$\n- Divide by 2: $-2 < x \\le 3$\n\nAnd as always, dividing by a negative flips **both** signs." },
      { type: "practice", skill: "compound-ineq", count: 5, level: 2 },
    ],
  },
  {
    id: "inequality-word-problems", title: "Inequality word problems", blurb: "At most, at least.",
    concepts: ["inequalities"], skills: ["ineq-word"],
    cards: [
      { type: "explain", title: "Words to symbols", body: "- *at most, no more than, up to* → $\\le$\n- *at least, no less than, minimum* → $\\ge$\n\nThen think about rounding. \"Greatest number of books you can afford\" rounds **down**. \"Fewest tasks needed to pass\" rounds **up**." },
      { type: "practice", skill: "ineq-word", count: 6, level: 2 },
    ],
  },
  /* ---------- Coordinates & straight lines ---------- */
  {
    id: "graphing-lines", title: "Graphing linear equations", blurb: "From equation to line, and back.",
    concepts: ["straight-lines"], skills: ["graph-to-equation"],
    cards: [
      { type: "explain", title: "Reading a line", body: "To match a line to its equation $y = mx + c$:\n\n- Where does it cross the $y$-axis? That's $c$.\n- Go 1 to the right: how far up (or down) does it go? That's $m$.\n\nTo draw $y = mx + c$, plot $(0, c)$, then step 1 across and $m$ up, and repeat." },
      { type: "practice", skill: "graph-to-equation", count: 6, level: 2 },
    ],
  },
  {
    id: "intercepts", title: "Intercepts", blurb: "Where a line meets the axes.",
    concepts: ["straight-lines"], skills: ["intercepts"],
    cards: [
      { type: "explain", title: "Set the other to zero", body: "- The **$y$-intercept** is where $x = 0$.\n- The **$x$-intercept** is where $y = 0$.\n\nFor $2x + 3y = 12$: when $y = 0$, $x = 6$; when $x = 0$, $y = 4$. Plot $(6, 0)$ and $(0, 4)$ and join them: the quickest way to draw a line in this form." },
      { type: "explore", title: "2x + 3y = 12", body: "Crosses the axes at $(6, 0)$ and $(0, 4)$.", widget: { kind: "grid", range: 7, points: [{ x: 6, y: 0, label: "(6, 0)" }, { x: 0, y: 4, label: "(0, 4)" }], lines: [{ m: -2 / 3, c: 4 }] } },
      { type: "practice", skill: "intercepts", count: 5, level: 2 },
    ],
  },
  {
    id: "line-through-two-points", title: "The line through two points", blurb: "Gradient, then intercept.",
    concepts: ["straight-lines"], skills: ["line-through-points"],
    cards: [
      { type: "explain", title: "Two steps", body: "Through $(1, 5)$ and $(3, 11)$:\n\n- **Gradient**: $m = \\frac{11 - 5}{3 - 1} = 3$.\n- **Intercept**: substitute one point into $y = 3x + c$: $5 = 3(1) + c$, so $c = 2$.\n\n$$y = 3x + 2$$\n\nCheck with the other point: $3(3) + 2 = 11$ ✓" },
      { type: "practice", skill: "line-through-points", count: 5, level: 2 },
    ],
  },
  {
    id: "parallel-perpendicular", title: "Parallel and perpendicular lines", blurb: "Same gradient; negative reciprocal.",
    concepts: ["gradient"], skills: ["perpendicular"],
    cards: [
      { type: "explain", title: "Two rules", body: "- **Parallel** lines have the **same** gradient.\n- **Perpendicular** lines (at right angles) have gradients that **multiply to $-1$**: flip and change sign.\n\nPerpendicular to gradient 2 is $-\\frac{1}{2}$. Perpendicular to $-\\frac{3}{4}$ is $\\frac{4}{3}$." },
      { type: "explore", title: "At right angles", body: "$y = 2x$ and $y = -\\frac{1}{2}x + 3$ cross at exactly $90°$.", widget: { kind: "grid", range: 6, lines: [{ m: 2, c: 0, label: "gradient 2" }, { m: -0.5, c: 3, label: "gradient −½" }] } },
      { type: "practice", skill: "perpendicular", count: 6, level: 2 },
    ],
  },
  {
    id: "distance-time-graphs", title: "Distance–time graphs", blurb: "Gradient is speed.",
    concepts: ["gradient"], skills: ["distance-time"],
    cards: [
      { type: "explain", title: "Reading the story", body: "On a distance–time graph:\n\n- The **gradient** is the **speed**. Steeper = faster.\n- A **flat** line means stopped.\n- A line sloping **down** means coming back.\n\nAverage speed for the whole trip is total distance ÷ total time, stops included." },
      { type: "explore", title: "A journey", body: "60 km in the first hour (60 km/h), a 30-minute stop, then 40 km more in an hour (40 km/h).", widget: journeyGraph([[0, 0], [1, 60], [1.5, 60], [2.5, 100]], "time (h)", "distance (km)", 2.5, 100) },
      { type: "practice", skill: "distance-time", count: 6, level: 2 },
    ],
  },
  {
    id: "velocity-time-graphs", title: "Velocity–time graphs", blurb: "Gradient is acceleration; area is distance.",
    concepts: ["gradient"], skills: ["velocity-time"],
    cards: [
      { type: "explain", title: "Two things to read", body: "On a velocity–time graph:\n\n- The **gradient** is the **acceleration** (m/s²).\n- The **area under** the graph is the **distance** travelled.\n\nThat second fact is your first taste of integration, which you'll meet properly in calculus." },
      { type: "explore", title: "Speeding up, then steady", body: "0 to 20 m/s in 4 s: acceleration 5 m/s². Area: triangle $\\frac{1}{2} \\times 4 \\times 20 = 40$ m, plus rectangle $6 \\times 20 = 120$ m. Total 160 m.", widget: journeyGraph([[0, 0], [4, 20], [10, 20]], "time (s)", "velocity (m/s)", 10, 20) },
      { type: "practice", skill: "velocity-time", count: 3, level: 1 },
      { type: "practice", skill: "velocity-time", count: 3, level: 2 },
    ],
  },
  /* ---------- Polynomials & factorising ---------- */
  {
    id: "polynomial-vocabulary", title: "Polynomial vocabulary", blurb: "Terms, degree, coefficients.",
    concepts: ["polynomials"], skills: ["poly-vocab"],
    cards: [
      { type: "explain", title: "The words", body: "A **polynomial** is a sum of terms like $3x^4$, $-x^2$, $7x$, $5$, with whole-number powers.\n\nFor $4x^3 - 2x^2 + x - 9$:\n\n- **Degree**: the highest power, 3 (a **cubic**). Degree 2 is a **quadratic**, degree 1 **linear**.\n- **Leading coefficient**: the number on the highest power, 4.\n- **Constant term**: the number on its own, $-9$.\n\nWrite polynomials in **descending** powers." },
      { type: "practice", skill: "poly-vocab", count: 6, level: 2 },
    ],
  },
  {
    id: "adding-polynomials", title: "Adding and subtracting polynomials", blurb: "Collect like terms.",
    concepts: ["polynomials"], skills: ["poly-add"],
    cards: [
      { type: "explain", title: "Like terms, with care", body: "Add or subtract matching powers: $x^2$ with $x^2$, $x$ with $x$, numbers with numbers.\n\nSubtracting a bracket changes **every** sign inside it:\n\n$$(5x^2 + 3x - 1) - (2x^2 - x + 4) = 5x^2 + 3x - 1 - 2x^2 + x - 4 = 3x^2 + 4x - 5$$" },
      { type: "practice", skill: "poly-add", count: 6, level: 2 },
    ],
  },
  {
    id: "special-products", title: "Special products", blurb: "Perfect squares and the difference of two squares.",
    concepts: ["quadratics"], skills: ["special-product"],
    cards: [
      { type: "explain", title: "Three patterns", body: "$$(a + b)^2 = a^2 + 2ab + b^2$$\n$$(a - b)^2 = a^2 - 2ab + b^2$$\n$$(a + b)(a - b) = a^2 - b^2$$\n\nThe classic mistake: $(x + 5)^2 \\ne x^2 + 25$. You need the middle term: $x^2 + 10x + 25$.\n\nMental trick from the third: $31 \\times 29 = (30 + 1)(30 - 1) = 900 - 1 = 899$." },
      { type: "practice", skill: "special-product", count: 4, level: 1 },
      { type: "practice", skill: "special-product", count: 3, level: 2 },
    ],
  },
  {
    id: "longer-polynomials", title: "Multiplying longer polynomials", blurb: "Every term times every term.",
    concepts: ["polynomials"], skills: ["expand-cubic"],
    cards: [
      { type: "explain", title: "Systematically", body: "$(x + 2)(x^2 - 3x + 4)$: multiply $x$ by each term, then $2$ by each term, then collect:\n\n$$x^3 - 3x^2 + 4x + 2x^2 - 6x + 8 = x^3 - x^2 - 2x + 8$$\n\nA 2-term × 3-term product has 6 pieces before collecting. Count them to make sure none are missing." },
      { type: "practice", skill: "expand-cubic", count: 5, level: 2 },
    ],
  },
  {
    id: "factorising-ax2", title: "Factorising ax² + bx + c", blurb: "When there's a number in front of x².",
    concepts: ["factorising"], skills: ["factorise-ax2"],
    cards: [
      { type: "explain", title: "Splitting the middle term", body: "$2x^2 + 7x + 3$:\n\n- Multiply $a \\times c = 2 \\times 3 = 6$.\n- Find two numbers that multiply to 6 and add to 7: **6 and 1**.\n- Split the middle: $2x^2 + 6x + x + 3$.\n- Factorise in pairs: $2x(x + 3) + 1(x + 3) = (2x + 1)(x + 3)$.\n\nAlways check by expanding." },
      { type: "practice", skill: "factorise-ax2", count: 5, level: 2 },
    ],
  },
  {
    id: "difference-of-squares", title: "Factorising a difference of two squares", blurb: "a² − b² = (a + b)(a − b).",
    concepts: ["factorising"], skills: ["factorise-dots"],
    cards: [
      { type: "explain", title: "Spot it", body: "Two perfect squares with a **minus** between them:\n\n$$x^2 - 49 = (x + 7)(x - 7)$$\n$$9x^2 - 16 = (3x + 4)(3x - 4)$$\n\nA **sum** of squares, like $x^2 + 49$, doesn't factorise this way." },
      { type: "practice", skill: "factorise-dots", count: 3, level: 1 },
      { type: "practice", skill: "factorise-dots", count: 3, level: 2 },
    ],
  },
  {
    id: "algebraic-fractions", title: "Simplifying algebraic fractions", blurb: "Factorise, then cancel factors.",
    concepts: ["factorising"], skills: ["algebraic-fraction"],
    cards: [
      { type: "explain", title: "Only cancel factors", body: "$$\\frac{x^2 + 5x + 6}{x + 2} = \\frac{(x + 2)(x + 3)}{x + 2} = x + 3$$\n\nYou can cancel a **whole bracket** that multiplies the top and the bottom. You can't cancel single terms: $\\frac{x + 3}{x}$ is **not** $3$." },
      { type: "practice", skill: "algebraic-fraction", count: 5, level: 2 },
    ],
  },
  /* ---------- Quadratic equations ---------- */
  {
    id: "square-root-method", title: "The square root method", blurb: "Don't forget ±.",
    concepts: ["quadratics"], skills: ["sqrt-method"],
    cards: [
      { type: "explain", title: "Plus or minus", body: "When the equation is \"something squared = number\", take the square root of both sides, **including the negative root**:\n\n$$x^2 = 25 \\Rightarrow x = \\pm 5$$\n$$(x - 3)^2 = 16 \\Rightarrow x - 3 = \\pm 4 \\Rightarrow x = 7 \\text{ or } x = -1$$" },
      { type: "practice", skill: "sqrt-method", count: 3, level: 1 },
      { type: "practice", skill: "sqrt-method", count: 3, level: 2 },
    ],
  },
  {
    id: "completing-the-square", title: "Completing the square", blurb: "Rewrite as (x + p)² + q.",
    concepts: ["quadratics"], skills: ["complete-square"],
    cards: [
      { type: "explain", title: "Halve the middle", body: "$$x^2 + 6x + 11$$\n\n- Halve the $x$ coefficient: $3$. Write $(x + 3)^2$.\n- $(x + 3)^2 = x^2 + 6x + 9$: that's 2 short of 11.\n- So $x^2 + 6x + 11 = (x + 3)^2 + 2$.\n\nThis form shows the turning point instantly, $(-3, 2)$, and it's how the quadratic formula is proved." },
      { type: "practice", skill: "complete-square", count: 5, level: 2 },
    ],
  },
  {
    id: "quadratic-formula", title: "The quadratic formula", blurb: "Solves every quadratic.",
    concepts: ["quadratics"], skills: ["quadratic-formula"],
    cards: [
      { type: "explain", title: "The formula", body: "For $ax^2 + bx + c = 0$:\n\n$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$\n\nIt works even when factorising doesn't. Write down $a$, $b$ and $c$ first, **with their signs**, and use brackets on the calculator.\n\n$x^2 + 3x - 5 = 0$: $a = 1$, $b = 3$, $c = -5$. $x = \\frac{-3 \\pm \\sqrt{29}}{2}$, so $x \\approx 1.19$ or $x \\approx -4.19$." },
      { type: "practice", skill: "quadratic-formula", count: 3, level: 1 },
      { type: "practice", skill: "quadratic-formula", count: 2, level: 2 },
    ],
  },
  {
    id: "the-discriminant", title: "The discriminant", blurb: "How many solutions, before you solve.",
    concepts: ["quadratics"], skills: ["discriminant"],
    cards: [
      { type: "explain", title: "b² − 4ac", body: "The part under the square root, $b^2 - 4ac$, is the **discriminant**:\n\n- **Positive**: two solutions (the parabola crosses the $x$-axis twice).\n- **Zero**: one repeated solution (it just touches).\n- **Negative**: no real solutions (it misses the axis). You can't square-root a negative… until complex numbers in Phase 5." },
      { type: "practice", skill: "discriminant", count: 6, level: 2 },
    ],
  },
  {
    id: "graphing-parabolas", title: "Graphing parabolas", blurb: "Roots, intercept and turning point.",
    concepts: ["quadratics"], skills: ["turning-point"],
    cards: [
      { type: "explain", title: "Four features", body: "For $y = ax^2 + bx + c$:\n\n- **Shape**: U if $a > 0$, ∩ if $a < 0$.\n- **$y$-intercept**: $(0, c)$.\n- **Roots**: solve $ax^2 + bx + c = 0$.\n- **Turning point**: halfway between the roots, at $x = -\\frac{b}{2a}$. It's symmetric about that line." },
      { type: "explore", title: "y = x² − 2x − 3", body: "Crosses at $x = -1$ and $x = 3$, $y$-intercept $-3$, turning point at $x = 1$ (halfway), $(1, -4)$.", widget: { kind: "grid", range: 6, points: [{ x: -1, y: 0 }, { x: 3, y: 0 }, { x: 1, y: -4, label: "(1, −4)" }], curves: [{ a: 1, b: -2, c: -3 }] } },
      { type: "practice", skill: "turning-point", count: 4, level: 2 },
    ],
  },
  {
    id: "vertex-form", title: "Vertex form and turning points", blurb: "y = (x − h)² + k.",
    concepts: ["quadratics"], skills: ["turning-point", "complete-square"],
    cards: [
      { type: "explain", title: "Read it off", body: "$y = (x - h)^2 + k$ has its turning point at $(h, k)$.\n\n- $y = (x - 2)^2 + 5$: turning point $(2, 5)$.\n- $y = (x + 3)^2 - 1$: turning point $(-3, -1)$. (The sign in the bracket flips.)\n\nWhy? $(x - h)^2$ is never negative, so the smallest $y$ is $k$, when $x = h$." },
      { type: "practice", skill: "turning-point", count: 4, level: 2 },
      { type: "practice", skill: "complete-square", count: 2, level: 2 },
    ],
  },
  {
    id: "projectiles", title: "Quadratic word problems: projectiles", blurb: "Throw it, and the maths is a parabola.",
    concepts: ["quadratics"], skills: ["projectile"],
    cards: [
      { type: "discover", title: "Gravity makes parabolas", body: "Anything thrown moves along a parabola. Near the Earth, height after $t$ seconds is about $h = ut - 5t^2$, where $u$ is the launch speed upwards. (The 5 is half of $g \\approx 10$ m/s².)" },
      { type: "explain", title: "Three questions", body: "For $h = 20t - 5t^2$:\n\n- **When does it land?** Solve $h = 0$: $5t(4 - t) = 0$, so $t = 4$ s (and $t = 0$, the throw).\n- **When is it highest?** Halfway between the roots: $t = 2$ s.\n- **How high?** $h = 20(2) - 5(4) = 20$ m.\n\nReject answers that make no sense, like negative times." },
      { type: "practice", skill: "projectile", count: 5, level: 2 },
    ],
  },
  /* ---------- Functions: first look ---------- */
  {
    id: "what-is-a-function", title: "What a function is", blurb: "One input, exactly one output.",
    concepts: ["functions"], skills: ["is-function"],
    cards: [
      { type: "explain", title: "The rule", body: "A **function** is a rule that gives **exactly one output** for each input.\n\n- \"Each student's birthday\": a function (each student has one birthday).\n- \"Each birthday's student\": not a function (a date can belong to several students).\n\nTwo inputs sharing an output is fine. One input with two outputs isn't." },
      { type: "practice", skill: "is-function", count: 6, level: 2 },
    ],
  },
  {
    id: "domain-and-range", title: "Domain and range", blurb: "What goes in, what comes out.",
    concepts: ["functions"], skills: ["domain-range"],
    cards: [
      { type: "explain", title: "Allowed inputs, possible outputs", body: "- The **domain** is the set of inputs a function accepts.\n- The **range** is the set of outputs it can produce.\n\nTwo things shrink a domain: you **can't divide by zero**, and you **can't square-root a negative**.\n\n$f(x) = \\frac{1}{x - 2}$: domain all $x$ except 2.\n$g(x) = \\sqrt{x + 3}$: domain $x \\ge -3$.\n$h(x) = x^2 + 1$: range $h(x) \\ge 1$." },
      { type: "practice", skill: "domain-range", count: 6, level: 2 },
    ],
  },
  {
    id: "interpreting-functions", title: "Evaluating and interpreting functions", blurb: "What does f(5) mean here?",
    concepts: ["functions"], skills: ["interpret-function"],
    cards: [
      { type: "explain", title: "Functions model things", body: "$C(h) = 50 + 20h$ might be a plumber's charge for $h$ hours.\n\n- $C(3) = 110$: three hours costs GH₵ 110.\n- Solving $C(h) = 150$ gives $h = 5$: a GH₵ 150 bill means 5 hours.\n- The 50 is a fixed call-out fee; the 20 is the hourly rate (the gradient)." },
      { type: "practice", skill: "interpret-function", count: 6, level: 2 },
    ],
  },
  /* ---------- Surds ---------- */
  {
    id: "simplifying-surds", title: "Simplifying surds", blurb: "Pull out the square factors.",
    concepts: ["surds"], skills: ["surd-simplify"],
    cards: [
      { type: "discover", title: "Exact, not rounded", body: "$\\sqrt{2} = 1.41421356\\ldots$ never ends. Writing $\\sqrt{2}$ keeps it **exact**. Roots like this are called **surds**, and engineers and physicists keep answers in surd form until the very end." },
      { type: "explain", title: "√(ab) = √a √b", body: "Split off the **biggest square factor**:\n\n$$\\sqrt{72} = \\sqrt{36 \\times 2} = 6\\sqrt{2}$$\n\nSquares to look for: 4, 9, 16, 25, 36, 49, 64, 81, 100." },
      { type: "practice", skill: "surd-simplify", count: 3, level: 1 },
      { type: "practice", skill: "surd-simplify", count: 3, level: 2 },
    ],
  },
  {
    id: "surd-arithmetic", title: "Adding and multiplying surds", blurb: "Like terms, and √a × √a = a.",
    concepts: ["surds"], skills: ["surd-arith"],
    cards: [
      { type: "explain", title: "Rules", body: "- **Add** like surds like like terms: $3\\sqrt{5} + 2\\sqrt{5} = 5\\sqrt{5}$. ($\\sqrt{2} + \\sqrt{3}$ doesn't simplify.)\n- **Multiply**: $\\sqrt{a} \\times \\sqrt{b} = \\sqrt{ab}$, and $\\sqrt{a} \\times \\sqrt{a} = a$.\n- **Brackets** expand as usual: $(2 + \\sqrt{3})^2 = 4 + 4\\sqrt{3} + 3 = 7 + 4\\sqrt{3}$." },
      { type: "practice", skill: "surd-arith", count: 6, level: 2 },
    ],
  },
  {
    id: "rationalising", title: "Rationalising the denominator", blurb: "No roots on the bottom.",
    concepts: ["surds"], skills: ["rationalise"],
    cards: [
      { type: "explain", title: "Multiply by √b over √b", body: "It's conventional not to leave a surd in the denominator. Multiply top and bottom by it:\n\n$$\\frac{6}{\\sqrt{3}} = \\frac{6\\sqrt{3}}{3} = 2\\sqrt{3}$$\n\nYou're multiplying by $\\frac{\\sqrt{3}}{\\sqrt{3}} = 1$, so the value doesn't change. (For $\\frac{1}{2 + \\sqrt{3}}$, multiply by $2 - \\sqrt{3}$: the difference of two squares clears the root.)" },
      { type: "practice", skill: "rationalise", count: 5, level: 2 },
    ],
  },
  {
    id: "square-root-equations", title: "Equations with square roots", blurb: "Square both sides, then check.",
    concepts: ["surds"], skills: ["sqrt-equation"],
    cards: [
      { type: "explain", title: "Square, solve, check", body: "$$\\sqrt{2x + 1} = 5 \;\\Rightarrow\; 2x + 1 = 25 \;\\Rightarrow\; x = 12$$\n\nAlways **check** in the original equation. Squaring can create false solutions: $\\sqrt{x} = -3$ squares to $x = 9$, but $\\sqrt{9} = 3$, not $-3$." },
      { type: "practice", skill: "sqrt-equation", count: 5, level: 2 },
    ],
  },
];

export const p3: Module = { id: "p3-algebra", title: "Phase 3 lessons", description: "", colour: "#C2255C", soft: "#FFE8EF", glyph: "x", lessons: L };
