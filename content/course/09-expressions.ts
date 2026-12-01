import type { Module } from "@/lib/course/types";

export const expressions: Module = {
  id: "expressions",
  title: "Expressions & Equations",
  description: "Like terms, expanding brackets, unknowns on both sides and inequalities.",
  colour: "#C92A2A",
  soft: "#FFECEC",
  glyph: "=",
  lessons: [
    {
      id: "like-terms", title: "Like terms", blurb: "Collect the x's with the x's.",
      concepts: ["like-terms"], skills: ["like-terms"],
      cards: [
        { type: "discover", title: "Fruit salad", body: "3 mangoes + 2 oranges + 4 mangoes is 7 mangoes + 2 oranges. You can't turn them into 9 \"mango-oranges\".\n\nAlgebra works the same: $3m + 2r + 4m = 7m + 2r$." },
        { type: "explain", title: "Like terms", body: "**Like terms** have exactly the same letters: $3x$ and $5x$ are like terms; $3x$ and $5y$ are not.\n\nTo simplify, add or subtract the numbers in front of like terms:\n\n$$4x + 3y - x + 2y = 3x + 5y$$\n\nThe sign in front of a term belongs to it: in $4x - x$, the $x$ is being subtracted.\n\n$x^2$ and $x$ are **not** like terms either." },
        { type: "question", q: { kind: "mcq", concept: "like-terms", prompt: "Simplify $5a + 2b + 3a$", options: [{ text: "$8a + 2b$", correct: true }, { text: "$10ab$", why: "$a$ and $b$ terms are unlike: they can't merge." }, { text: "$8a^2 + 2b$", why: "Adding like terms doesn't change the letter: $5a + 3a = 8a$." }], explain: "$5a + 3a = 8a$; the $2b$ stays as it is." } },
        { type: "practice", skill: "like-terms", count: 5, level: 1 },
        { type: "question", q: { kind: "mcq", concept: "like-terms", prompt: "Simplify $7x - 2y - 3x + 5y$", options: [{ text: "$4x + 3y$", correct: true }, { text: "$10x + 7y$", why: "The minus signs belong to the terms after them: subtract $3x$ and $2y$." }, { text: "$4x - 3y$", why: "$-2y + 5y = +3y$." }], explain: "$7x - 3x = 4x$, and $-2y + 5y = 3y$." } },
        { type: "practice", skill: "like-terms", count: 3, level: 3 },
        { type: "continue", body: "Next: expanding brackets." },
      ],
    },
    {
      id: "expanding-brackets", title: "Expanding brackets", blurb: "Multiply everything inside.",
      concepts: ["brackets"], skills: ["expand"],
      cards: [
        { type: "discover", title: "Two ways to count", body: "3 bags, each with $x$ oranges and 2 mangoes. That's $3(x + 2)$ pieces of fruit.\n\nOr count oranges and mangoes separately: $3x + 6$. Same fruit, two ways of writing it." },
        { type: "explain", title: "Multiply every term", body: "The number outside multiplies **every** term inside:\n\n$$4(x + 3) = 4 \\times x + 4 \\times 3 = 4x + 12$$\n\nWatch the signs: $5(2x - 1) = 10x - 5$, and $-2(x + 4) = -2x - 8$.\n\nThe most common mistake is forgetting the second term: $4(x + 3)$ is **not** $4x + 3$." },
        { type: "example", problem: "Expand $3(2x - 5)$.", steps: ["$3 \\times 2x = 6x$.", "$3 \\times (-5) = -15$.", "Answer: $6x - 15$."] },
        { type: "question", q: { kind: "mcq", concept: "brackets", prompt: "Expand $6(x + 4)$", options: [{ text: "$6x + 24$", correct: true }, { text: "$6x + 4$", why: "Multiply the 4 by 6 as well." }, { text: "$x + 24$", why: "Multiply the $x$ by 6 too." }], explain: "$6 \\times x = 6x$, $6 \\times 4 = 24$." } },
        { type: "practice", skill: "expand", count: 5, level: 2 },
        { type: "question", q: { kind: "mcq", concept: "brackets", prompt: "Expand $-3(x - 2)$", options: [{ text: "$-3x + 6$", correct: true }, { text: "$-3x - 6$", why: "$-3 \\times (-2) = +6$: same signs give a positive." }, { text: "$3x + 6$", why: "$-3 \\times x = -3x$." }], explain: "$-3 \\times x = -3x$; $-3 \\times (-2) = +6$." } },
        { type: "practice", skill: "expand", count: 3, level: 3 },
        { type: "continue", body: "Next: equations with $x$ on both sides." },
      ],
    },
    {
      id: "both-sides", title: "Unknowns on both sides", blurb: "Gather the x's on one side.",
      concepts: ["equations"], skills: ["solve-both-sides"],
      cards: [
        { type: "discover", title: "Two phone plans", body: "Plan A: GH₵ 5 per day plus GH₵ 2. Plan B: GH₵ 3 per day plus GH₵ 10. After how many days do they cost the same?\n\n$$5x + 2 = 3x + 10$$\n\nNow there's an $x$ on both sides." },
        { type: "explore", title: "On the balance", body: "First remove $3x$ from both sides. Then solve as before.", widget: { kind: "balance", left: "5x + 2", right: "3x + 10", steps: [{ op: "Take $3x$ from both sides.", left: "2x + 2", right: "10" }, { op: "Take $2$ from both sides.", left: "2x", right: "8" }, { op: "Divide both sides by $2$.", left: "x", right: "4" }] } },
        { type: "explain", title: "The method", body: "- Subtract the **smaller** $x$ term from both sides, so the $x$'s end up on one side.\n- Then it's a two-step equation: undo the adding, then the multiplying.\n- Check by substituting: $5(4) + 2 = 22$ and $3(4) + 10 = 22$ ✓\n\nIf there are brackets, expand them first." },
        { type: "question", q: { kind: "numeric", concept: "equations", prompt: "Solve: $7x - 4 = 3x + 12$", answer: 4, mistakes: [{ value: 0.8, why: "Subtract $3x$ from both sides, don't add it." }], hint: "Subtract $3x$ first.", explain: "$4x - 4 = 12$, $4x = 16$, $x = 4$." } },
        { type: "practice", skill: "solve-both-sides", count: 5, level: 1 },
        { type: "question", q: { kind: "numeric", concept: "equations", prompt: "Solve: $2(x + 5) = x + 14$", answer: 4, mistakes: [{ value: 9, why: "Expand fully: $2(x + 5) = 2x + 10$, not $2x + 5$." }], hint: "Expand the bracket first.", explain: "$2x + 10 = x + 14$. Subtract $x$: $x + 10 = 14$, so $x = 4$." } },
        { type: "practice", skill: "solve-both-sides", count: 3, level: 3 },
        { type: "continue", body: "Next: inequalities, when the answer is a range instead of one number." },
      ],
    },
    {
      id: "inequalities", title: "Inequalities", blurb: "Solve for a whole range of answers.",
      concepts: ["inequalities"], skills: ["inequality"],
      cards: [
        { type: "discover", title: "How many can I buy?", body: "Books cost GH₵ 15 each and you have GH₵ 100. You can buy any number of books $x$ where\n\n$$15x \\le 100$$\n\nThe answer isn't one number. It's a range: up to 6 books." },
        { type: "explain", title: "The symbols", body: "- $x < 5$: $x$ is less than 5\n- $x \\le 5$: less than **or equal to** 5\n- $x > 5$: greater than 5\n- $x \\ge 5$: greater than or equal to 5\n\nSolve them exactly like equations: do the same to both sides.\n\n**One new rule:** if you multiply or divide by a **negative** number, flip the sign. ($2 < 3$, but $-2 > -3$.)" },
        { type: "explore", title: "x ≥ 2 on a number line", body: "Every number from 2 upwards works: 2, 2.5, 3, 100… On a number line, mark 2 and shade everything to its right.", widget: { kind: "numberline", min: -3, max: 8, step: 1, points: [2] } },
        { type: "question", q: { kind: "mcq", concept: "inequalities", prompt: "Solve $3x + 4 < 19$", options: [{ text: "$x < 5$", correct: true }, { text: "$x > 5$", why: "Dividing by a **positive** 3 doesn't flip the sign." }, { text: "$x < 7.67$", why: "Subtract 4 (don't add it) before dividing by 3." }], explain: "$3x < 15$, so $x < 5$." } },
        { type: "practice", skill: "inequality", count: 4, level: 2 },
        { type: "question", q: { kind: "mcq", concept: "inequalities", prompt: "Solve $-2x \\ge 8$", options: [{ text: "$x \\le -4$", correct: true }, { text: "$x \\ge -4$", why: "Dividing by $-2$ (a negative) flips the sign." }, { text: "$x \\ge 4$", why: "$8 \\div (-2) = -4$, and the sign flips." }], explain: "Divide by $-2$ and flip: $x \\le -4$. Check $x = -5$: $-2 \\times -5 = 10 \\ge 8$ ✓" } },
        { type: "practice", skill: "inequality", count: 3, level: 3 },
        { type: "continue", body: "Next module: coordinates and graphs, where algebra becomes pictures." },
      ],
    },
  ],
};
