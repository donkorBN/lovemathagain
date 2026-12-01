import type { Module } from "@/lib/course/types";

export const graphs: Module = {
  id: "graphs",
  title: "Coordinates & Graphs",
  description: "The coordinate plane, plotting lines from equations, gradient and y = mx + c.",
  colour: "#1971C2",
  soft: "#E6F1FC",
  glyph: "↗",
  lessons: [
    {
      id: "coordinates", title: "Coordinates", blurb: "Every point has an address.",
      concepts: ["coordinates"], skills: ["coordinates"],
      cards: [
        { type: "discover", title: "An address for a point", body: "Two number lines crossing at 0 make a grid. Any point on it can be found with two numbers: how far **across**, then how far **up**.\n\nThat pair is the point's **coordinates**, written $(x, y)$." },
        { type: "explore", title: "Four points", body: "A is $(3, 2)$: 3 right, 2 up. B is $(-4, 1)$: 4 left, 1 up. C is $(-2, -3)$. D is $(5, -4)$.", widget: { kind: "grid", range: 6, points: [{ x: 3, y: 2, label: "A" }, { x: -4, y: 1, label: "B" }, { x: -2, y: -3, label: "C" }, { x: 5, y: -4, label: "D" }] } },
        { type: "explain", title: "Across, then up", body: "- The horizontal axis is the **$x$-axis**; the vertical one is the **$y$-axis**.\n- They cross at the **origin**, $(0, 0)$.\n- **$x$ comes first.** \"Along the corridor, then up the stairs.\"\n- Left of the $y$-axis, $x$ is negative. Below the $x$-axis, $y$ is negative." },
        { type: "question", q: { kind: "mcq", concept: "coordinates", prompt: "Which point is $(-2, 5)$?", widget: { kind: "grid", range: 6, points: [{ x: -2, y: 5, label: "P" }, { x: 5, y: -2, label: "Q" }, { x: 2, y: 5, label: "R" }] }, options: [{ text: "P", correct: true }, { text: "Q", why: "Q is $(5, -2)$: the numbers are swapped. $x$ comes first." }, { text: "R", why: "R is $(2, 5)$. $x = -2$ means 2 to the **left**." }], explain: "2 left, 5 up: P." } },
        { type: "practice", skill: "coordinates", count: 5, level: 2 },
        { type: "continue", body: "Next: turning an equation into a line." },
      ],
    },
    {
      id: "plotting-lines", title: "Lines from equations", blurb: "An equation is a rule for points.",
      concepts: ["straight-lines"], skills: ["rule-value"],
      cards: [
        { type: "discover", title: "A rule makes a line", body: "Take the rule $y = 2x + 1$. Pick some $x$ values and work out $y$:\n\n- $x = 0$: $y = 1$\n- $x = 1$: $y = 3$\n- $x = 2$: $y = 5$\n\nPlot $(0, 1)$, $(1, 3)$, $(2, 5)$ and they line up perfectly." },
        { type: "explore", title: "y = 2x + 1", body: "Every point on this line obeys the rule. Try $x = -2$: $y = 2(-2) + 1 = -3$. There it is.", widget: { kind: "grid", range: 6, points: [{ x: -2, y: -3 }, { x: 0, y: 1 }, { x: 1, y: 3 }, { x: 2, y: 5 }], lines: [{ m: 2, c: 1, label: "y = 2x + 1" }] } },
        { type: "explain", title: "Table of values", body: "To draw a line from its equation:\n\n- Choose 3 or 4 values of $x$ (like $-1, 0, 1, 2$).\n- Substitute each into the rule to get $y$.\n- Plot the points and join them with a ruler.\n\nIf one point doesn't line up, you've made an arithmetic slip." },
        { type: "question", q: { kind: "numeric", concept: "straight-lines", prompt: "On $y = 3x - 2$, what is $y$ when $x = 4$?", answer: 10, mistakes: [{ value: 5, why: "$3x$ means $3 \\times x$." }], explain: "$y = 3 \\times 4 - 2 = 10$." } },
        { type: "practice", skill: "rule-value", count: 5, level: 1 },
        { type: "question", q: { kind: "mcq", concept: "straight-lines", prompt: "Which point is on the line $y = x + 3$?", options: [{ text: "$(2, 5)$", correct: true }, { text: "$(5, 2)$", why: "Check: $x = 5$ gives $y = 8$, not 2." }, { text: "$(3, 0)$", why: "Check: $x = 3$ gives $y = 6$." }], explain: "$x = 2$: $y = 2 + 3 = 5$ ✓" } },
        { type: "practice", skill: "rule-value", count: 3, level: 3 },
        { type: "continue", body: "Next: gradient, how steep a line is." },
      ],
    },
    {
      id: "gradient", title: "Gradient", blurb: "Up how much, for each step across?",
      concepts: ["gradient"], skills: ["gradient"],
      cards: [
        { type: "discover", title: "Steepness", body: "A road sign says 10%: for every 100 m forward, the road climbs 10 m. That's its **gradient**.\n\nIn maths, the gradient of a line is how much it goes **up** for each 1 you go **across**." },
        { type: "explain", title: "Rise over run", body: "$$\\text{gradient} = \\frac{\\text{change in } y}{\\text{change in } x} = \\frac{\\text{rise}}{\\text{run}}$$\n\nThrough $(1, 2)$ and $(3, 8)$: rise $= 8 - 2 = 6$, run $= 3 - 1 = 2$, gradient $= 3$.\n\n- Uphill (left to right): **positive**\n- Downhill: **negative**\n- Flat: **zero**" },
        { type: "explore", title: "Two lines", body: "Blue goes up 2 for every 1 across: gradient 2. Orange goes **down** 1 for every 1 across: gradient $-1$.", widget: { kind: "grid", range: 6, lines: [{ m: 2, c: 0, label: "gradient 2" }, { m: -1, c: 3, label: "gradient −1" }] } },
        { type: "question", q: { kind: "numeric", concept: "gradient", prompt: "Find the gradient of the line through $(0, 1)$ and $(2, 7)$.", answer: 3, mistakes: [{ value: 0.33, why: "Rise (change in $y$) goes on top." }, { value: 6, why: "Divide the rise (6) by the run (2)." }], explain: "$\\frac{7 - 1}{2 - 0} = \\frac{6}{2} = 3$." } },
        { type: "practice", skill: "gradient", count: 5, level: 2 },
        { type: "apply", title: "Physics preview", body: "On a distance–time graph, the gradient is the **speed**. A runner covers 400 m in 50 s at a steady pace.", q: { kind: "numeric", concept: "gradient", prompt: "What's the gradient of her line, in m/s?", answer: 8, unit: "m/s", mistakes: [{ value: 0.125, why: "Change in distance (up) over change in time (across)." }], explain: "$\\frac{400}{50} = 8$ m/s." } },
        { type: "continue", body: "Next: reading a line's gradient straight from its equation." },
      ],
    },
    {
      id: "y-mx-c", title: "y = mx + c", blurb: "Every straight line in one equation.",
      concepts: ["straight-lines", "gradient"], skills: ["line-mc", "gradient"],
      cards: [
        { type: "discover", title: "Two numbers describe a line", body: "Every straight line (except vertical ones) can be written as\n\n$$y = mx + c$$\n\n$m$ says how steep it is. $c$ says where it crosses the $y$-axis." },
        { type: "explore", title: "Play with m and c", body: "Drag the sliders. Watch what $m$ does to the steepness, and how $c$ slides the line up and down. The orange dot is where it crosses the $y$-axis: $(0, c)$.", widget: { kind: "grid", range: 6, explore: true } },
        { type: "explain", title: "Reading the equation", body: "- $m$, the number multiplying $x$, is the **gradient**.\n- $c$, the number on its own, is the **$y$-intercept**.\n\n$y = 3x - 2$: gradient 3, crosses at $(0, -2)$.\n$y = 5 - x$: gradient $-1$, crosses at $(0, 5)$.\n\nParallel lines have the **same gradient**." },
        { type: "question", q: { kind: "numeric", concept: "straight-lines", prompt: "What is the gradient of $y = 7 - 4x$?", answer: -4, mistakes: [{ value: 7, why: "That's the $y$-intercept. The gradient multiplies $x$." }, { value: 4, why: "Include the sign: it's $-4x$." }], explain: "The $x$ term is $-4x$, so $m = -4$." } },
        { type: "practice", skill: "line-mc", count: 5, level: 2 },
        { type: "question", q: { kind: "mcq", concept: "straight-lines", prompt: "Which line is parallel to $y = 2x + 5$?", options: [{ text: "$y = 2x - 3$", correct: true }, { text: "$y = 5x + 2$", why: "Parallel lines have the same gradient: this one's is 5." }, { text: "$y = -2x + 5$", why: "Gradient $-2$ slopes the other way." }], explain: "Same gradient (2), different intercept." } },
        { type: "continue", body: "Next module: measurement and shape: units, area, circles and volume." },
      ],
    },
  ],
};
