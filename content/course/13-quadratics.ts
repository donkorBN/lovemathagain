import type { Module } from "@/lib/course/types";

export const quadratics: Module = {
  id: "quadratics",
  title: "Factorising & Quadratics",
  description: "Common factors, double brackets, factorising and solving quadratic equations.",
  colour: "#D9480F",
  soft: "#FFF0E6",
  glyph: "x²+",
  lessons: [
    {
      id: "common-factors", title: "Common factors", blurb: "Expanding, run backwards.",
      concepts: ["factorising"], skills: ["factorise-common"],
      cards: [
        { type: "discover", title: "Undo the brackets", body: "You know how to expand: $3(x + 4) = 3x + 12$.\n\n**Factorising** runs it backwards: start with $3x + 12$, spot that 3 goes into both terms, and write $3(x + 4)$." },
        { type: "explain", title: "Take out the HCF", body: "- Find the **highest common factor** of every term, letters included.\n- Write it outside the bracket.\n- Inside, write what's left of each term after dividing.\n\n$$10x + 15 = 5(2x + 3)$$\n$$x^2 + 7x = x(x + 7)$$\n$$6x^2 - 9x = 3x(2x - 3)$$\n\nAlways check by expanding back." },
        { type: "question", q: { kind: "mcq", concept: "factorising", prompt: "Factorise fully: $12x + 18$", options: [{ text: "$6(2x + 3)$", correct: true }, { text: "$2(6x + 9)$", why: "Not fully: $6x + 9$ still has a common factor of 3." }, { text: "$6(2x + 18)$", why: "Divide **both** terms by 6." }], explain: "HCF of 12 and 18 is 6: $6(2x + 3)$." } },
        { type: "practice", skill: "factorise-common", count: 4, level: 1 },
        { type: "practice", skill: "factorise-common", count: 3, level: 2 },
        { type: "continue", body: "Next: multiplying two brackets together." },
      ],
    },
    {
      id: "double-brackets", title: "Double brackets", blurb: "Every term times every term.",
      concepts: ["quadratics"], skills: ["expand-double"],
      cards: [
        { type: "discover", title: "A bigger room", body: "A square room is $x$ metres long. Add 3 m to one side and 2 m to the other. The new area is $(x + 3)(x + 2)$.\n\nSplit the rectangle into four pieces: $x^2$, $3x$, $2x$ and $6$. Total: $x^2 + 5x + 6$." },
        { type: "explain", title: "The grid method", body: "Multiply **every** term in the first bracket by **every** term in the second:\n\n$$(x + 3)(x + 2) = x^2 + 2x + 3x + 6 = x^2 + 5x + 6$$\n\nNotice the pattern: the two numbers **add** to give the middle ($3 + 2 = 5$) and **multiply** to give the end ($3 \\times 2 = 6$).\n\nAn expression with $x^2$ as its highest power is called a **quadratic**." },
        { type: "example", problem: "Expand $(x - 4)(x + 1)$.", steps: ["$x \\times x = x^2$", "$x \\times 1 = x$ and $-4 \\times x = -4x$: together $-3x$.", "$-4 \\times 1 = -4$.", "Answer: $x^2 - 3x - 4$."] },
        { type: "question", q: { kind: "mcq", concept: "quadratics", prompt: "Expand $(x + 5)(x + 3)$", options: [{ text: "$x^2 + 8x + 15$", correct: true }, { text: "$x^2 + 15$", why: "You've missed the middle terms: $3x$ and $5x$." }, { text: "$x^2 + 15x + 8$", why: "The numbers add to give the $x$ term and multiply to give the last." }], explain: "$x^2 + 3x + 5x + 15 = x^2 + 8x + 15$." } },
        { type: "practice", skill: "expand-double", count: 4, level: 1 },
        { type: "explain", title: "Squaring a bracket", body: "$(x + 4)^2$ means $(x + 4)(x + 4) = x^2 + 8x + 16$.\n\nIt is **not** $x^2 + 16$. That's one of the most common mistakes in all of algebra." },
        { type: "practice", skill: "expand-double", count: 3, level: 3 },
        { type: "continue", body: "Next: factorising quadratics back into brackets." },
      ],
    },
    {
      id: "factorising-quadratics", title: "Factorising quadratics", blurb: "Multiply to the end, add to the middle.",
      concepts: ["factorising"], skills: ["factorise-quadratic"],
      cards: [
        { type: "discover", title: "A number puzzle", body: "Find two numbers that **multiply to 12** and **add to 7**.\n\n3 and 4. So $x^2 + 7x + 12 = (x + 3)(x + 4)$. Factorising a quadratic is exactly this puzzle." },
        { type: "explain", title: "The method", body: "For $x^2 + bx + c$, find two numbers that **multiply to $c$** and **add to $b$**.\n\n$x^2 - 2x - 15$: multiply to $-15$, add to $-2$. Try pairs: $3$ and $-5$ ✓. So $(x + 3)(x - 5)$.\n\nSign hints:\n- $c$ positive: both numbers have the same sign (the sign of $b$).\n- $c$ negative: one positive, one negative." },
        { type: "question", q: { kind: "mcq", concept: "factorising", prompt: "Factorise $x^2 + 9x + 20$", options: [{ text: "$(x + 4)(x + 5)$", correct: true }, { text: "$(x + 2)(x + 10)$", why: "These multiply to 20 but add to 12, not 9." }, { text: "$(x - 4)(x - 5)$", why: "That expands to $x^2 - 9x + 20$." }], explain: "$4 \\times 5 = 20$, $4 + 5 = 9$." } },
        { type: "practice", skill: "factorise-quadratic", count: 4, level: 1 },
        { type: "practice", skill: "factorise-quadratic", count: 4, level: 2 },
        { type: "explain", title: "Difference of two squares", body: "A special case with no middle term:\n\n$$x^2 - 25 = (x + 5)(x - 5)$$\n\nThe numbers multiply to $-25$ and add to $0$. In general $a^2 - b^2 = (a + b)(a - b)$." },
        { type: "continue", body: "Next: using factorising to solve quadratic equations." },
      ],
    },
    {
      id: "solving-quadratics", title: "Solving quadratics", blurb: "Zero times anything is zero.",
      concepts: ["quadratics"], skills: ["solve-quadratic"],
      cards: [
        { type: "discover", title: "Throw a ball", body: "The height of a thrown ball follows a curve called a **parabola**, described by a quadratic. Asking \"when does it hit the ground?\" means solving a quadratic **equation**: when is the height zero?" },
        { type: "explore", title: "y = x² − x − 6", body: "This parabola crosses the $x$-axis at $x = -2$ and $x = 3$. Those are the solutions of $x^2 - x - 6 = 0$.", widget: { kind: "grid", range: 7, points: [{ x: -2, y: 0, label: "−2" }, { x: 3, y: 0, label: "3" }], curves: [{ a: 1, b: -1, c: -6, label: "y = x² − x − 6" }] } },
        { type: "explain", title: "The zero rule", body: "If two things multiply to make **zero**, at least one of them must be zero.\n\n$$x^2 - x - 6 = 0$$\n$$(x + 2)(x - 3) = 0$$\n\nSo $x + 2 = 0$ or $x - 3 = 0$, giving $x = -2$ or $x = 3$.\n\nNotice the signs flip: the bracket $(x + 2)$ gives $x = -2$.\n\nA quadratic usually has **two** solutions. Rearrange to \"$= 0$\" before you factorise." },
        { type: "question", q: { kind: "mcq", concept: "quadratics", prompt: "Solve $(x - 7)(x + 1) = 0$", options: [{ text: "$x = 7$ or $x = -1$", correct: true }, { text: "$x = -7$ or $x = 1$", why: "If $x - 7 = 0$ then $x = 7$: the sign flips." }, { text: "$x = 7$ only", why: "Either bracket can be zero, so there are two solutions." }], explain: "$x - 7 = 0$ gives $x = 7$; $x + 1 = 0$ gives $x = -1$." } },
        { type: "practice", skill: "solve-quadratic", count: 5, level: 2 },
        { type: "apply", title: "A garden", body: "A rectangular garden is 3 m longer than it is wide, and its area is 40 m². So $x(x + 3) = 40$, which rearranges to $x^2 + 3x - 40 = 0$.", q: { kind: "numeric", concept: "quadratics", prompt: "How wide is the garden?", answer: 5, unit: "m", mistakes: [{ value: -8, why: "That solves the equation, but a width can't be negative. Reject it." }, { value: 8, why: "That's the length." }], explain: "$(x + 8)(x - 5) = 0$, so $x = 5$ or $x = -8$. A width can't be negative: 5 m." } },
        { type: "continue", body: "Next module: geometry, starting with angles." },
      ],
    },
  ],
};
