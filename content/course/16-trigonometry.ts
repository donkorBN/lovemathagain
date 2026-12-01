import type { Module } from "@/lib/course/types";
import { trigTriangle } from "@/lib/course/figures";

export const trigonometry: Module = {
  id: "trigonometry",
  title: "Trigonometry",
  description: "Sin, cos and tan: finding sides and angles in right-angled triangles, and exact values.",
  colour: "#0C8599",
  soft: "#E3F7FA",
  glyph: "sin",
  lessons: [
    {
      id: "sohcahtoa", title: "Sin, cos and tan", blurb: "Three ratios that link angles and sides.",
      concepts: ["trig-ratios"], skills: ["trig-ratio"],
      cards: [
        { type: "discover", title: "How tall is that tree?", body: "Stand 20 m from a tree and look up at its top: your eyes tilt up $35°$. Without climbing it, you can work out it's about 14 m tall.\n\nPythagoras needs two sides. **Trigonometry** links sides with **angles**." },
        { type: "explain", title: "Name the sides", body: "Pick an angle $\\theta$ (\"theta\") in a right-angled triangle. Then:\n\n- **Hypotenuse**: the longest side, opposite the right angle.\n- **Opposite**: the side facing $\\theta$.\n- **Adjacent**: the side next to $\\theta$ that isn't the hypotenuse.\n\nChange the angle you're looking from, and opposite and adjacent swap." },
        { type: "explore", title: "From θ's point of view", body: "Here the opposite side is 3, the adjacent is 4, and the hypotenuse is 5.", widget: trigTriangle(36.87, "base", "3 (opp)", "4 (adj)", "5 (hyp)") },
        { type: "explain", title: "SOH CAH TOA", body: "For a given angle, the ratios between sides are always the same, however big the triangle:\n\n$$\\sin\\theta = \\frac{\\text{opposite}}{\\text{hypotenuse}} \\qquad \\cos\\theta = \\frac{\\text{adjacent}}{\\text{hypotenuse}} \\qquad \\tan\\theta = \\frac{\\text{opposite}}{\\text{adjacent}}$$\n\nRemember it as **SOH CAH TOA**.\n\nIn the 3-4-5 triangle: $\\sin\\theta = \\frac{3}{5}$, $\\cos\\theta = \\frac{4}{5}$, $\\tan\\theta = \\frac{3}{4}$." },
        { type: "question", q: { kind: "mcq", concept: "trig-ratios", prompt: "Which side is **opposite** the angle $\\theta$?", widget: trigTriangle(30, "top", "A", "B", "C"), options: [{ text: "A", correct: true }, { text: "B", why: "B touches $\\theta$: it's adjacent." }, { text: "C", why: "C is across from the right angle: it's the hypotenuse." }], explain: "A is the side across from $\\theta$, not touching it." } },
        { type: "practice", skill: "trig-ratio", count: 5, level: 1 },
        { type: "continue", body: "Next: using these ratios to find a missing side." },
      ],
    },
    {
      id: "trig-sides", title: "Finding a side", blurb: "Choose the ratio, then rearrange.",
      concepts: ["trig-sides"], skills: ["trig-side"],
      cards: [
        { type: "explain", title: "The method", body: "- Label the sides from the angle: opp, adj, hyp.\n- Tick the side you **know** and the side you **want**.\n- Pick the ratio that uses exactly those two (SOH CAH TOA).\n- Write the equation and solve.\n\nUse a calculator in **degree** mode. Check: $\\sin 30° = 0.5$." },
        { type: "example", title: "The tree", problem: "You stand 20 m from a tree. The angle up to the top is $35°$. How tall is it?", steps: ["Know: adjacent (20). Want: opposite (height). That's **TOA**.", "$\\tan 35° = \\frac{h}{20}$", "$h = 20 \\tan 35° \\approx 20 \\times 0.700 = 14.0$ m."] },
        { type: "question", q: { kind: "numeric", concept: "trig-sides", prompt: "Find $x$, to 1 decimal place.", widget: trigTriangle(40, "base", "x", "", "10"), answer: 6.4, tolerance: 0.051, unit: "cm", mistakes: [{ value: 7.7, why: "$x$ is opposite the angle, so use $\\sin$, not $\\cos$." }], explain: "Know hyp, want opp: SOH. $x = 10 \\sin 40° \\approx 6.4$ cm." } },
        { type: "practice", skill: "trig-side", count: 5, level: 1 },
        { type: "explain", title: "When x is on the bottom", body: "If the unknown is the hypotenuse (or any side on the bottom of the fraction), you'll divide:\n\n$$\\cos 50° = \\frac{8}{x} \\quad\\Rightarrow\\quad x = \\frac{8}{\\cos 50°} \\approx 12.4$$\n\nSanity check: the hypotenuse must come out **longer** than the other sides." },
        { type: "practice", skill: "trig-side", count: 4, level: 2 },
        { type: "continue", body: "Next: working backwards to find an angle." },
      ],
    },
    {
      id: "trig-angles", title: "Finding an angle", blurb: "Inverse sin, cos and tan.",
      concepts: ["trig-angles"], skills: ["trig-angle"],
      cards: [
        { type: "discover", title: "A ramp", body: "A wheelchair ramp rises 1 m over a horizontal distance of 12 m. Is it gentle enough? Building rules often ask for a slope of under about $5°$.\n\nYou know two sides and want the angle." },
        { type: "explain", title: "Inverse functions", body: "$\\sin^{-1}$, $\\cos^{-1}$ and $\\tan^{-1}$ work backwards: from a ratio to an angle.\n\nRamp: opposite 1, adjacent 12, so $\\tan\\theta = \\frac{1}{12}$ and\n\n$$\\theta = \\tan^{-1}\\left(\\frac{1}{12}\\right) \\approx 4.8°$$\n\nJust under $5°$: it passes. On a calculator, $\\tan^{-1}$ is usually **SHIFT** then **tan**." },
        { type: "question", q: { kind: "numeric", concept: "trig-angles", prompt: "Find $\\theta$, to 1 decimal place.", widget: trigTriangle(36.87, "base", "6", "8", ""), answer: 36.9, tolerance: 0.051, unit: "°", mistakes: [{ value: 53.1, why: "6 is opposite $\\theta$ and 8 is adjacent: $\\tan\\theta = \\frac{6}{8}$." }], explain: "$\\tan\\theta = \\frac{6}{8}$, $\\theta = \\tan^{-1}(0.75) \\approx 36.9°$." } },
        { type: "practice", skill: "trig-angle", count: 5, level: 2 },
        { type: "continue", body: "Next: a few angles have exact values worth knowing by heart." },
      ],
    },
    {
      id: "exact-values", title: "Exact values", blurb: "30°, 45° and 60° without a calculator.",
      concepts: ["exact-trig"], skills: ["trig-exact"],
      cards: [
        { type: "discover", title: "Two special triangles", body: "Cut a square of side 1 along its diagonal: you get angles of $45°$, and the diagonal is $\\sqrt{2}$.\n\nCut an equilateral triangle of side 2 in half: you get $30°$ and $60°$, sides 1 and 2, and a height of $\\sqrt{3}$." },
        { type: "explain", title: "The table", body: "$$\\def\\arraystretch{2.2}\\begin{array}{c|ccc} & 30° & 45° & 60° \\\\ \\hline \\sin & \\dfrac{1}{2} & \\dfrac{\\sqrt{2}}{2} & \\dfrac{\\sqrt{3}}{2} \\\\ \\cos & \\dfrac{\\sqrt{3}}{2} & \\dfrac{\\sqrt{2}}{2} & \\dfrac{1}{2} \\\\ \\tan & \\dfrac{1}{\\sqrt{3}} & 1 & \\sqrt{3} \\end{array}$$\n\nNotice $\\sin 30° = \\cos 60°$. In general $\\sin\\theta = \\cos(90° - \\theta)$." },
        { type: "question", q: { kind: "mcq", concept: "exact-trig", prompt: "What is $\\tan 45°$?", options: [{ text: "$1$", correct: true }, { text: "$\\frac{\\sqrt{2}}{2}$", why: "That's $\\sin 45°$ and $\\cos 45°$." }, { text: "$\\sqrt{3}$", why: "That's $\\tan 60°$." }], explain: "In the half-square, opposite and adjacent are both 1: $\\tan 45° = \\frac{1}{1} = 1$." } },
        { type: "practice", skill: "trig-exact", count: 6, level: 2 },
        { type: "continue", body: "Next module: functions, the idea at the centre of calculus." },
      ],
    },
  ],
};
