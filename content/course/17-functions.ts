import type { Module } from "@/lib/course/types";

export const functions: Module = {
  id: "functions",
  title: "Functions",
  description: "Function notation, inverses, composite functions and the shapes of common graphs.",
  colour: "#E8590C",
  soft: "#FFF0E3",
  glyph: "f(x)",
  lessons: [
    {
      id: "function-notation", title: "Function machines", blurb: "Input in, output out.",
      concepts: ["functions"], skills: ["func-eval"],
      cards: [
        { type: "discover", title: "A machine", body: "A mobile network charges GH₵ 2 per GB plus a GH₵ 5 fee. Put in the GB you use, and out comes the bill.\n\nThat's a **function**: a rule that turns every input into exactly one output. We write it as $f(x) = 2x + 5$." },
        { type: "explain", title: "Reading f(x)", body: "$f(x) = 2x + 5$ is read \"$f$ of $x$ equals $2x + 5$\".\n\n- $f$ is the function's name. ($g$ and $h$ are common too.)\n- $x$ is the input.\n- $f(3)$ means \"put 3 in\": $f(3) = 2 \\times 3 + 5 = 11$.\n\n$f(x)$ does **not** mean $f$ times $x$. The brackets hold the input." },
        { type: "question", q: { kind: "numeric", concept: "functions", prompt: "$f(x) = 4x - 3$. Find $f(5)$.", answer: 17, mistakes: [{ value: 6, why: "$4x$ means $4 \\times x$." }], explain: "$f(5) = 4 \\times 5 - 3 = 17$." } },
        { type: "practice", skill: "func-eval", count: 4, level: 1 },
        { type: "question", q: { kind: "numeric", concept: "functions", prompt: "$g(x) = x^2 + 1$. Find $g(-3)$.", answer: 10, mistakes: [{ value: -8, why: "$(-3)^2 = 9$: a negative squared is positive." }], explain: "$g(-3) = (-3)^2 + 1 = 9 + 1 = 10$." } },
        { type: "practice", skill: "func-eval", count: 4, level: 2 },
        { type: "continue", body: "Next: running a function backwards." },
      ],
    },
    {
      id: "inverse-functions", title: "Inverse functions", blurb: "Undo the machine.",
      concepts: ["inverse-functions"], skills: ["func-inverse"],
      cards: [
        { type: "discover", title: "Working backwards", body: "Your data bill came to GH₵ 21. How many GB did you use? Undo the machine: take off the 5, then divide by 2. 8 GB.\n\nThe machine that undoes $f$ is its **inverse**, written $f^{-1}$." },
        { type: "explain", title: "Finding the inverse", body: "$f$ does: multiply by 2, then add 5. $f^{-1}$ undoes it **in reverse order**: subtract 5, then divide by 2.\n\nAlgebraically: write $y = 2x + 5$, rearrange to $x = \\frac{y - 5}{2}$, then swap the letters:\n\n$$f^{-1}(x) = \\frac{x - 5}{2}$$\n\nCheck: $f(8) = 21$ and $f^{-1}(21) = 8$ ✓\n\nWatch out: $f^{-1}(x)$ is **not** $\\frac{1}{f(x)}$." },
        { type: "question", q: { kind: "numeric", concept: "inverse-functions", prompt: "$f(x) = 3x + 1$. Find $f^{-1}(16)$.", answer: 5, mistakes: [{ value: 49, why: "That's $f(16)$. The inverse asks: which input gives 16?" }], explain: "$(16 - 1) \\div 3 = 5$. Check: $f(5) = 16$ ✓" } },
        { type: "practice", skill: "func-inverse", count: 5, level: 2 },
        { type: "continue", body: "Next: putting one function inside another." },
      ],
    },
    {
      id: "composite-functions", title: "Composite functions", blurb: "One machine feeding another.",
      concepts: ["composite-functions"], skills: ["func-composite"],
      cards: [
        { type: "discover", title: "Two machines in a row", body: "A shop adds 10% to its cost price, then a delivery fee of GH₵ 20. Two functions, one after the other: the output of the first is the input of the second.\n\nThat's a **composite function**." },
        { type: "explain", title: "fg(x) means f(g(x))", body: "$fg(x)$ means: do $g$ **first**, then put the answer into $f$. Work from the inside out.\n\nWith $f(x) = x + 4$ and $g(x) = 3x$:\n\n- $fg(2) = f(g(2)) = f(6) = 10$\n- $gf(2) = g(f(2)) = g(6) = 18$\n\nOrder matters: $fg$ and $gf$ are usually different." },
        { type: "question", q: { kind: "numeric", concept: "composite-functions", prompt: "$f(x) = 2x$ and $g(x) = x - 5$. Find $fg(9)$.", answer: 8, mistakes: [{ value: 13, why: "$fg$ means do $g$ first: $g(9) = 4$, then $f(4)$." }], explain: "$g(9) = 4$, then $f(4) = 8$." } },
        { type: "practice", skill: "func-composite", count: 5, level: 2 },
        { type: "continue", body: "Next: the shapes that common functions make." },
      ],
    },
    {
      id: "graph-shapes", title: "Shapes of graphs", blurb: "Know a function by its curve.",
      concepts: ["function-graphs"], skills: ["func-shape"],
      cards: [
        { type: "discover", title: "Every function has a picture", body: "Plot all the points $(x, f(x))$ and you get the function's graph. A few families come up again and again in science, and each has its own shape." },
        { type: "explore", title: "Quadratic and cubic", body: "Blue: $y = x^2 - 3$, a U shape (a parabola). Orange: $y = 0.15x^3 - 1.2x$, an S shape with two bends.", widget: { kind: "grid", range: 6, curves: [{ a: 1, c: -3, label: "quadratic" }, { cubic: 0.15, b: -1.2, label: "cubic" }] } },
        { type: "explore", title: "Reciprocal", body: "$y = \\frac{4}{x}$ comes in two pieces. It gets closer and closer to the axes but never touches them, because you can't divide by 0.", widget: { kind: "grid", range: 6, curves: [{ recip: 4, label: "y = 4/x" }] } },
        { type: "explain", title: "The families", body: "- **Linear** $y = mx + c$: a straight line.\n- **Quadratic** $y = ax^2 + \\ldots$: a U (or ∩ if $a$ is negative).\n- **Cubic** $y = ax^3 + \\ldots$: an S shape.\n- **Reciprocal** $y = \\frac{k}{x}$: two curves in opposite corners.\n- **Exponential** $y = 2^x$: flat on the left, then shooting upwards." },
        { type: "practice", skill: "func-shape", count: 6, level: 2 },
        { type: "continue", body: "Next module: exponentials and logarithms." },
      ],
    },
  ],
};
