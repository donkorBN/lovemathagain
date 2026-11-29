import type { Module } from "@/lib/course/types";

export const algebra: Module = {
  id: "algebra",
  title: "Introduction to Algebra",
  description: "Letters for numbers, expressions, and solving equations with a balance.",
  colour: "#C2255C",
  soft: "#FFE8EF",
  glyph: "x",
  lessons: [
    {
      id: "variables", title: "Letters for numbers", blurb: "What x really means.",
      concepts: ["expressions"], skills: ["evaluate"],
      cards: [
        { type: "discover", title: "The mystery box", body: "I'm thinking of a number. I double it and add 3, and I get 11.\n\nYou probably found it already: **4**. Algebra is just a tidy way to write puzzles like this." },
        { type: "explain", title: "A variable is a box for a number", body: "A **variable** is a letter standing for a number we don't know yet, or one that can change. We usually use $x$, $y$ or $n$.\n\nTwo writing rules:\n- $3x$ means $3 \\times x$ (we leave out the $\\times$)\n- $x + x + x = 3x$\n\nThe puzzle above becomes $2x + 3 = 11$." },
        { type: "example", title: "Substituting", problem: "Work out $4x + 7$ when $x = 5$.", steps: ["Replace $x$ with $5$: $4 \\times 5 + 7$.", "Multiply first (BODMAS): $20 + 7$.", "Answer: $27$."] },
        { type: "question", q: { kind: "numeric", concept: "expressions", prompt: "If $n = 6$, what is $3n$?", answer: 18, mistakes: [{ value: 36, why: "$3n$ means $3 \\times n$, not the digits 3 and 6 side by side." }, { value: 9, why: "$3n$ means $3 \\times n$, not $3 + n$." }], explain: "$3n = 3 \\times 6 = 18$." } },
        { type: "practice", skill: "evaluate", count: 4, level: 1 },
        { type: "question", q: { kind: "match", concept: "expressions", prompt: "Match each phrase to its expression.", pairs: [["a number plus 5", "$x + 5$"], ["5 times a number", "$5x$"], ["a number minus 5", "$x - 5$"], ["a number divided by 5", "$\\frac{x}{5}$"]], explain: "Read each phrase literally, replacing \"a number\" with $x$." } },
        { type: "continue", body: "Next: solving equations, using the idea of a balance." },
      ],
    },
    {
      id: "balance", title: "Equations are balances", blurb: "Whatever you do to one side, do to the other.",
      concepts: ["equations"], skills: ["solve-one-step"],
      cards: [
        { type: "discover", title: "Keep it level", body: "An equation says two things are **equal**, like a balanced scale. $x + 3 = 7$ means: a mystery amount plus 3 weighs the same as 7." },
        { type: "explore", title: "Solve it on the scale", body: "Take 3 off **both** sides and the scale stays balanced, leaving $x$ alone. Press *Next step*.", widget: { kind: "balance", left: "x + 3", right: "7", steps: [{ op: "Take $3$ from **both** sides.", left: "x", right: "4" }] } },
        { type: "explain", title: "Undo it", body: "To get $x$ alone, **undo** what's been done to it, doing the same to both sides:\n\n- $x + 3 = 7$ → subtract 3 → $x = 4$\n- $x - 2 = 9$ → add 2 → $x = 11$\n- $5x = 30$ → divide by 5 → $x = 6$\n\nAlways check by putting your answer back in: $4 + 3 = 7$ ✓" },
        { type: "question", q: { kind: "numeric", concept: "equations", prompt: "Solve: $x + 8 = 15$", answer: 7, mistakes: [{ value: 23, why: "To undo $+8$, subtract 8 from both sides." }], explain: "$x = 15 - 8 = 7$. Check: $7 + 8 = 15$ ✓" } },
        { type: "practice", skill: "solve-one-step", count: 5, level: 1 },
        { type: "continue", body: "Next: equations that need two steps to undo." },
      ],
    },
    {
      id: "two-step", title: "Two-step equations", blurb: "Undo in reverse order.",
      concepts: ["equations"], skills: ["solve-two-step"],
      cards: [
        { type: "discover", title: "Back to the mystery number", body: "Double a number, add 3, get 11: $2x + 3 = 11$. Two things were done to $x$, so it takes two steps to undo." },
        { type: "explore", title: "Two steps on the scale", body: "First undo the $+3$, then undo the $\\times 2$.", widget: { kind: "balance", left: "2x + 3", right: "11", steps: [{ op: "Take $3$ from both sides.", left: "2x", right: "8" }, { op: "Divide both sides by $2$.", left: "x", right: "4" }] } },
        { type: "explain", title: "Like taking off shoes and socks", body: "You put socks on, then shoes. To undo, you take **shoes off first**.\n\nIn $2x + 3$, $x$ was multiplied by 2, then 3 was added. So undo the adding first, then the multiplying." },
        { type: "question", q: { kind: "numeric", concept: "equations", prompt: "Solve: $3x + 5 = 26$", hint: "Subtract 5 first, then divide by 3.", answer: 7, explain: "$3x = 21$, so $x = 7$. Check: $3 \\times 7 + 5 = 26$ ✓" } },
        { type: "practice", skill: "solve-two-step", count: 5, level: 1 },
        { type: "apply", title: "Taxi fare", body: "A taxi charges GH₵ 10 to start plus GH₵ 4 per km. Your fare was GH₵ 38.", q: { kind: "numeric", concept: "equations", prompt: "How many km did you travel? ($4x + 10 = 38$)", answer: 7, unit: "km", explain: "$4x = 28$, $x = 7$ km." } },
        { type: "continue", body: "You've finished the foundations. From here the path opens up: algebra and functions, geometry, and on towards calculus. More lessons are on the way." },
      ],
    },
  ],
  upcoming: ["Expressions and like terms", "Inequalities", "Coordinates and graphs"],
};
