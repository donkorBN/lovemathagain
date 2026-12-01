import type { Module } from "@/lib/course/types";

export const exponentials: Module = {
  id: "exponentials",
  title: "Exponentials & Logarithms",
  description: "Exponential growth and decay, logarithms, their laws, and solving exponential equations.",
  colour: "#AE3EC9",
  soft: "#F8E8FC",
  glyph: "log",
  lessons: [
    {
      id: "exponential-growth", title: "Exponential growth", blurb: "Multiply, again and again.",
      concepts: ["exponentials"], skills: ["exp-growth"],
      cards: [
        { type: "discover", title: "The chessboard", body: "Put 1 grain of rice on the first square of a chessboard, 2 on the second, 4 on the third, doubling each time.\n\nBy square 64 there would be $2^{63}$ grains: about $9 \\times 10^{18}$. That's more rice than the world has ever grown. That's **exponential growth**." },
        { type: "explain", title: "Linear vs exponential", body: "- **Linear** growth **adds** the same amount each step: 5, 10, 15, 20…\n- **Exponential** growth **multiplies** by the same amount each step: 5, 10, 20, 40…\n\n$$y = a \\times b^x$$\n\n$a$ is the starting amount and $b$ the multiplier per step. If $b > 1$ it grows; if $0 < b < 1$ it **decays** (shrinks), like a radioactive sample losing half every hour." },
        { type: "explore", title: "y = 2ˣ vs y = 2x", body: "The straight line grows steadily. The exponential starts slowly, then overtakes it and keeps accelerating.", widget: { kind: "grid", range: 6, lines: [{ m: 2, c: 0, label: "y = 2x" }], curves: [{ expBase: 2, label: "y = 2ˣ" }] } },
        { type: "question", q: { kind: "numeric", concept: "exponentials", prompt: "GH₵ 100 doubles every 5 years. How much is it after 15 years?", answer: 800, unit: "GH₵", mistakes: [{ value: 600, why: "Three doublings multiply: $100 \\times 2 \\times 2 \\times 2$." }, { value: 400, why: "15 years is **three** lots of 5 years." }], explain: "15 years = 3 doublings: $100 \\times 2^3 = 800$." } },
        { type: "practice", skill: "exp-growth", count: 5, level: 2 },
        { type: "continue", body: "Next: logarithms, the tool for asking \"how many steps?\"" },
      ],
    },
    {
      id: "logarithms", title: "Logarithms", blurb: "What power?",
      concepts: ["logarithms"], skills: ["log-eval"],
      cards: [
        { type: "discover", title: "Asking backwards", body: "$2^5 = 32$. Now ask it backwards: **2 to what power gives 32?** The answer, 5, is the **logarithm**.\n\n$$\\log_2 32 = 5$$" },
        { type: "explain", title: "Two ways to say the same thing", body: "$$b^x = y \\quad\\Longleftrightarrow\\quad \\log_b y = x$$\n\n$b$ is the **base**. A logarithm is just a power.\n\n- $\\log_{10} 1000 = 3$ because $10^3 = 1000$\n- $\\log_3 81 = 4$ because $3^4 = 81$\n- $\\log_5 1 = 0$ because $5^0 = 1$\n- $\\log_2 \\frac{1}{8} = -3$ because $2^{-3} = \\frac{1}{8}$\n\nOn a calculator, **log** means base 10. Scientists also use $\\ln$, base $e \\approx 2.718$." },
        { type: "explore", title: "y = log₂ x", body: "The log graph is the exponential graph reflected in the line $y = x$, because they undo each other. It only exists for $x > 0$.", widget: { kind: "grid", range: 6, lines: [{ m: 1, c: 0, label: "y = x" }], curves: [{ logBase: 2, label: "y = log₂ x" }, { expBase: 2, label: "y = 2ˣ" }] } },
        { type: "question", q: { kind: "numeric", concept: "logarithms", prompt: "Work out $\\log_2 64$", answer: 6, mistakes: [{ value: 32, why: "A logarithm asks \"what power?\". $2^6 = 64$." }], explain: "$2^6 = 64$, so $\\log_2 64 = 6$." } },
        { type: "practice", skill: "log-eval", count: 5, level: 1 },
        { type: "practice", skill: "log-eval", count: 3, level: 3 },
        { type: "continue", body: "Next: the laws of logarithms." },
      ],
    },
    {
      id: "log-laws", title: "Laws of logarithms", blurb: "Logs turn multiplying into adding.",
      concepts: ["log-laws"], skills: ["log-law"],
      cards: [
        { type: "discover", title: "Before calculators", body: "For 350 years, scientists and navigators multiplied huge numbers by **adding** their logarithms, using printed log tables and slide rules. It works because of the laws of logs, which come straight from the laws of exponents." },
        { type: "explain", title: "Three laws", body: "For any base:\n\n$$\\log a + \\log b = \\log ab$$\n$$\\log a - \\log b = \\log \\frac{a}{b}$$\n$$n \\log a = \\log a^n$$\n\nWhy? Logs are powers, and when you multiply powers you add them: $10^2 \\times 10^3 = 10^5$.\n\nThere's no law for $\\log(a + b)$. It doesn't simplify." },
        { type: "question", q: { kind: "mcq", concept: "log-laws", prompt: "Write as a single logarithm: $\\log 4 + \\log 5$", options: [{ text: "$\\log 20$", correct: true }, { text: "$\\log 9$", why: "Adding logs **multiplies** the numbers inside." }, { text: "$\\log 4 \\times \\log 5$", why: "$\\log a + \\log b = \\log ab$." }], explain: "$\\log 4 + \\log 5 = \\log (4 \\times 5) = \\log 20$." } },
        { type: "practice", skill: "log-law", count: 6, level: 2 },
        { type: "continue", body: "Next: using logs to solve equations where $x$ is a power." },
      ],
    },
    {
      id: "exponential-equations", title: "Solving exponential equations", blurb: "Bring the power down.",
      concepts: ["logarithms"], skills: ["exp-solve"],
      cards: [
        { type: "discover", title: "How long?", body: "Savings of GH₵ 1 000 grow 10% a year. When will they reach GH₵ 2 000?\n\n$$1000 \\times 1.1^n = 2000 \\quad\\Rightarrow\\quad 1.1^n = 2$$\n\nThe unknown is a **power**. Logs bring it down." },
        { type: "explain", title: "Two methods", body: "**Same base:** write both sides as powers of the same number. $3^x = 81 = 3^4$, so $x = 4$.\n\n**Use logs:** take the log of both sides, then use $\\log a^n = n \\log a$:\n\n$$1.1^n = 2 \;\\Rightarrow\; n \\log 1.1 = \\log 2 \;\\Rightarrow\; n = \\frac{\\log 2}{\\log 1.1} \\approx 7.27$$\n\nSo the savings double in just over 7 years." },
        { type: "question", q: { kind: "numeric", concept: "logarithms", prompt: "Solve $2^{x} = 128$", answer: 7, mistakes: [{ value: 64, why: "Write 128 as a power of 2." }], explain: "$128 = 2^7$, so $x = 7$." } },
        { type: "practice", skill: "exp-solve", count: 4, level: 2 },
        { type: "practice", skill: "exp-solve", count: 3, level: 3 },
        { type: "continue", body: "You've reached the end of the path for now: from counting to logarithms. Coming next: sequences and series, vectors, and the first steps of calculus." },
      ],
    },
  ],
  upcoming: ["Sequences and series", "Vectors", "Introduction to calculus"],
};
