import type { Module } from "@/lib/course/types";

export const simultaneous: Module = {
  id: "simultaneous",
  title: "Simultaneous Equations",
  description: "Two equations, two unknowns: solve by graph, elimination and substitution.",
  colour: "#5F3DC4",
  soft: "#EFEBFF",
  glyph: "{ }",
  lessons: [
    {
      id: "two-equations", title: "Two equations at once", blurb: "Where two lines cross.",
      concepts: ["simultaneous"], skills: ["sim-graph"],
      cards: [
        { type: "discover", title: "A market puzzle", body: "2 mangoes and 1 pineapple cost GH₵ 13. 1 mango and 1 pineapple cost GH₵ 9.\n\nOne equation alone can't tell you the prices. Two together can: the extra mango in the first costs $13 - 9 = 4$ cedis, so a pineapple is 5.\n\nThat's a pair of **simultaneous equations**: both true at the same time." },
        { type: "explain", title: "One answer fits both", body: "An equation like $x + y = 9$ has endless solutions: $(1, 8)$, $(4, 5)$, $(6, 3)$… Plot them and you get a straight line.\n\nA second equation is a second line. The solution to **both** is the one point on both lines: **where they cross**." },
        { type: "explore", title: "Two lines, one crossing", body: "$y = x + 1$ (blue) and $y = -x + 5$ (orange) cross at $(2, 3)$. Check: $3 = 2 + 1$ ✓ and $3 = -2 + 5$ ✓", widget: { kind: "grid", range: 6, points: [{ x: 2, y: 3, label: "(2, 3)" }], lines: [{ m: 1, c: 1, label: "y = x + 1" }, { m: -1, c: 5, label: "y = −x + 5" }] } },
        { type: "question", q: { kind: "mcq", concept: "simultaneous", prompt: "Does $x = 3$, $y = 4$ solve both $x + y = 7$ and $2x - y = 2$?", options: [{ text: "Yes", correct: true }, { text: "No", why: "Substitute: $3 + 4 = 7$ ✓ and $6 - 4 = 2$ ✓. Both work." }], explain: "$3 + 4 = 7$ ✓ and $2 \\times 3 - 4 = 2$ ✓. It fits both, so it's the solution." } },
        { type: "practice", skill: "sim-graph", count: 4, level: 1 },
        { type: "explain", title: "When lines never meet", body: "Parallel lines (same gradient) never cross, so equations like $y = 2x + 1$ and $y = 2x + 4$ have **no solution**. Graphs show you why." },
        { type: "continue", body: "Graphs are great for seeing the answer, but slow and sometimes inexact. Next: solving exactly with algebra." },
      ],
    },
    {
      id: "elimination", title: "Elimination", blurb: "Add or subtract to make a letter vanish.",
      concepts: ["simultaneous"], skills: ["sim-solve"],
      cards: [
        { type: "discover", title: "Back to the market", body: "$$2m + p = 13$$\n$$m + p = 9$$\n\nSubtract the second from the first. The $p$'s cancel: $m = 4$. Then $4 + p = 9$, so $p = 5$.\n\nThat's **elimination**: get rid of one letter, solve for the other." },
        { type: "explain", title: "Same → subtract, opposite → add", body: "Look at the coefficients (numbers in front) of one letter:\n\n- **Same sign**, same number: **subtract** the equations.\n- **Opposite signs**, same number: **add** them.\n\n$$3x + 2y = 16$$\n$$x - 2y = 0$$\n\n$+2y$ and $-2y$: add. $4x = 16$, $x = 4$. Then $4 - 2y = 0$, so $y = 2$." },
        { type: "question", q: { kind: "numeric", concept: "simultaneous", prompt: "Solve. What is $x$?\n\n$$4x + y = 14$$\n$$2x + y = 8$$", answer: 3, mistakes: [{ value: 2, why: "That's $y$." }, { value: 11, why: "Subtract the equations (the $y$'s are the same): $2x = 6$." }], explain: "Subtract: $2x = 6$, so $x = 3$. Then $12 + y = 14$, $y = 2$." } },
        { type: "practice", skill: "sim-solve", count: 5, level: 1 },
        { type: "explain", title: "When nothing matches", body: "$$2x + 3y = 13$$\n$$5x - y = 7$$\n\nNo letter matches yet. **Multiply** the second equation by 3: $15x - 3y = 21$. Now the $y$'s are $+3y$ and $-3y$: add.\n\n$17x = 34$, so $x = 2$, and then $y = 3$." },
        { type: "practice", skill: "sim-solve", count: 3, level: 2 },
        { type: "continue", body: "Next: substitution, best when one equation already says $y = \\ldots$" },
      ],
    },
    {
      id: "substitution", title: "Substitution", blurb: "Swap y for what it equals.",
      concepts: ["simultaneous"], skills: ["sim-substitute"],
      cards: [
        { type: "discover", title: "Already halfway there", body: "$$y = 2x$$\n$$x + y = 12$$\n\nThe first equation tells you exactly what $y$ is. Put $2x$ in its place: $x + 2x = 12$, so $3x = 12$ and $x = 4$. Then $y = 8$." },
        { type: "explain", title: "The method", body: "- Rearrange one equation into $y = \\ldots$ (or $x = \\ldots$) if it isn't already.\n- **Substitute** that into the other equation, using brackets.\n- Solve for the one letter left.\n- Put it back to find the other.\n\nBrackets matter: substituting $y = x - 3$ into $2x - y = 5$ gives $2x - (x - 3) = 5$, and the minus applies to both terms." },
        { type: "question", q: { kind: "numeric", concept: "simultaneous", prompt: "Solve. What is $x$?\n\n$$y = x + 2$$\n$$3x + y = 18$$", answer: 4, mistakes: [{ value: 6, why: "That's $y$." }], explain: "$3x + (x + 2) = 18$, $4x = 16$, $x = 4$, $y = 6$." } },
        { type: "practice", skill: "sim-substitute", count: 5, level: 1 },
        { type: "practice", skill: "sim-substitute", count: 2, level: 2 },
        { type: "continue", body: "Next: setting up simultaneous equations from real problems." },
      ],
    },
    {
      id: "simultaneous-problems", title: "Word problems", blurb: "Two facts, two letters.",
      concepts: ["simultaneous"], skills: ["sim-solve", "sim-substitute"],
      cards: [
        { type: "explain", title: "From words to equations", body: "- Pick a letter for each unknown, and say what it means: \"let $a$ = price of an adult ticket\".\n- Turn each fact into an equation.\n- Solve, then answer the question in words, with units.\n\nCheck your answer against the **original** words, not just your equations." },
        { type: "example", title: "Tickets", problem: "3 adult and 2 child tickets cost GH₵ 80. 1 adult and 2 child tickets cost GH₵ 40. Find each price.", steps: ["Let $a$ = adult price, $c$ = child price.", "$3a + 2c = 80$ and $a + 2c = 40$.", "Subtract: $2a = 40$, so $a = 20$.", "$20 + 2c = 40$, so $c = 10$.", "Adult GH₵ 20, child GH₵ 10. Check: $60 + 20 = 80$ ✓"] },
        { type: "apply", title: "Two numbers", body: "Two numbers add up to 25. Their difference is 7.", q: { kind: "numeric", concept: "simultaneous", prompt: "What is the larger number?", answer: 16, mistakes: [{ value: 9, why: "That's the smaller one." }], explain: "$x + y = 25$, $x - y = 7$. Add: $2x = 32$, $x = 16$, $y = 9$." } },
        { type: "apply", title: "Exercise books", body: "4 pens and 3 books cost GH₵ 37. 2 pens and 5 books cost GH₵ 43.", q: { kind: "numeric", concept: "simultaneous", prompt: "How much is one book?", answer: 7, unit: "GH₵", mistakes: [{ value: 4, why: "That's a pen." }], explain: "Double the second equation: $4p + 10b = 86$. Subtract the first: $7b = 49$, so $b = 7$. Then $4p + 21 = 37$, $p = 4$. Check: $8 + 35 = 43$ ✓" } },
        { type: "practice", skill: "sim-solve", count: 4, level: 2 },
        { type: "continue", body: "Next module: factorising and quadratics." },
      ],
    },
  ],
};
