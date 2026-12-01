import type { Lesson, Module } from "@/lib/course/types";
import { trigTriangle } from "@/lib/course/figures";

// Phase 6 lessons that fill out the curriculum. Placement on the path: content/course/placement.ts.
const L: Lesson[] = [
  /* ---------- Right-angled trigonometry ---------- */
  {
    id: "elevation-depression", title: "Angles of elevation and depression", blurb: "Looking up and looking down.",
    concepts: ["trig-sides"], skills: ["elevation"],
    cards: [
      { type: "explain", title: "Measured from the horizontal", body: "- **Angle of elevation**: looking **up** from the horizontal.\n- **Angle of depression**: looking **down** from the horizontal.\n\nThe angle of depression from A to B equals the angle of elevation from B to A: they're alternate angles between parallel horizontals.\n\nSketch the right-angled triangle, label opp/adj/hyp from the angle, and use SOH CAH TOA." },
      { type: "explore", title: "Measuring a tower", body: "Stand 30 m away; the top is at $40°$ elevation. Height $= 30\\tan 40° \\approx 25.2$ m.", widget: trigTriangle(40, "base", "h", "30 m", "") },
      { type: "practice", skill: "elevation", count: 3, level: 1 },
      { type: "practice", skill: "elevation", count: 3, level: 2 },
    ],
  },
  {
    id: "resolving-forces", title: "Resolving forces into components", blurb: "Split a force into across and up.",
    concepts: ["vectors"], skills: ["resolve-force"],
    cards: [
      { type: "explain", title: "F cos θ and F sin θ", body: "A force $F$ at angle $\\theta$ to the horizontal has:\n\n- horizontal component $F\\cos\\theta$ (next to the angle)\n- vertical component $F\\sin\\theta$ (opposite the angle)\n\nThis is the most-used trig in mechanics: resolve every force into components, add each direction separately, then recombine with Pythagoras." },
      { type: "explore", title: "50 N at 30°", body: "Horizontal $50\\cos 30° \\approx 43.3$ N; vertical $50\\sin 30° = 25$ N.", widget: trigTriangle(30, "base", "25 N", "43.3 N", "50 N") },
      { type: "practice", skill: "resolve-force", count: 6, level: 2 },
    ],
  },
  /* ---------- Trig functions ---------- */
  {
    id: "radians", title: "Radians", blurb: "The natural way to measure angles.",
    concepts: ["trig-graphs"], skills: ["radians"],
    cards: [
      { type: "discover", title: "Why not degrees?", body: "360 was chosen by the Babylonians. **Radians** come from the circle itself: one radian is the angle where the arc length equals the radius. A full turn is $2\\pi$ radians, because the circumference is $2\\pi r$.\n\nCalculus only works cleanly in radians: the gradient of $\\sin x$ is $\\cos x$ only when $x$ is in radians." },
      { type: "explain", title: "Converting", body: "$$180° = \\pi \\text{ radians}$$\n\n- Degrees → radians: $\\times \\frac{\\pi}{180}$. $60° = \\frac{\\pi}{3}$.\n- Radians → degrees: $\\times \\frac{180}{\\pi}$. $\\frac{3\\pi}{4} = 135°$.\n\nIn radians, arc length is $r\\theta$ and sector area is $\\frac{1}{2}r^2\\theta$." },
      { type: "practice", skill: "radians", count: 6, level: 2 },
    ],
  },
  {
    id: "unit-circle", title: "The unit circle", blurb: "Trig for any angle.",
    concepts: ["trig-graphs"], skills: ["unit-circle"],
    cards: [
      { type: "explain", title: "cos is x, sin is y", body: "On a circle of radius 1, the point at angle $\\theta$ (anticlockwise from the positive $x$-axis) is $(\\cos\\theta, \\sin\\theta)$. That defines sin and cos for **every** angle, not just acute ones.\n\n**CAST** tells you which are positive in each quadrant: **A**ll (0–90°), **S**in (90–180°), **T**an (180–270°), **C**os (270–360°).\n\nTo find $\\sin 210°$: reference angle $30°$, third quadrant (only tan positive), so $\\sin 210° = -\\frac{1}{2}$." },
      { type: "practice", skill: "unit-circle", count: 6, level: 2 },
    ],
  },
  {
    id: "sine-cosine-graphs", title: "Graphs of sine and cosine", blurb: "Waves that repeat every 360°.",
    concepts: ["trig-graphs"], skills: ["trig-graph"],
    cards: [
      { type: "explain", title: "The shapes", body: "Follow the point round the unit circle and plot its height: you get the **sine wave**. Its $x$-coordinate gives the **cosine wave**, the same shape shifted $90°$.\n\n- Both oscillate between $-1$ and $1$.\n- Both repeat every $360°$ ($2\\pi$): the **period**.\n- $\\sin 0 = 0$; $\\cos 0 = 1$." },
      { type: "explore", title: "y = sin x and y = cos x", body: "Blue is $\\sin x$, orange is $\\cos x$. ($x$ is in radians here: the waves repeat every $2\\pi \\approx 6.28$.)", widget: { kind: "grid", range: 7, curves: [{ trig: "sin", label: "sin x" }, { trig: "cos", label: "cos x" }] } },
      { type: "practice", skill: "trig-graph", count: 5, level: 1 },
    ],
  },
  {
    id: "tangent-graph", title: "The graph of tan", blurb: "Repeating every 180°, with asymptotes.",
    concepts: ["trig-graphs"], skills: ["tan-graph"],
    cards: [
      { type: "explain", title: "sin over cos", body: "$\\tan x = \\frac{\\sin x}{\\cos x}$. Wherever $\\cos x = 0$ ($90°, 270°, \\ldots$) it's undefined, and the graph has **vertical asymptotes**.\n\n- Period $180°$ ($\\pi$).\n- Range: all real numbers.\n- $\\tan 0 = 0$, $\\tan 45° = 1$." },
      { type: "explore", title: "y = tan x", body: "Branches that climb from $-\\infty$ to $+\\infty$, repeating every $\\pi$.", widget: { kind: "grid", range: 6, curves: [{ trig: "tan" }] } },
      { type: "practice", skill: "tan-graph", count: 4, level: 2 },
    ],
  },
  {
    id: "amplitude-period-phase", title: "Amplitude, period and phase shift", blurb: "Shaping a wave.",
    concepts: ["trig-graphs"], skills: ["trig-graph"],
    cards: [
      { type: "explain", title: "y = A sin(Bx + C) + D", body: "- **Amplitude** $|A|$: height above the centre line.\n- **Period** $\\frac{360°}{B}$ (or $\\frac{2\\pi}{B}$): how long one cycle takes.\n- **Phase shift**: $C$ slides the wave sideways.\n- **Vertical shift** $D$: moves the centre line.\n\n$y = 3\\sin 2x + 1$: amplitude 3, period $180°$, oscillates between $-2$ and $4$." },
      { type: "explore", title: "y = 3 sin 2x", body: "Taller (amplitude 3) and twice as fast (period $\\pi$) as $\\sin x$.", widget: { kind: "grid", range: 7, curves: [{ trig: "sin", label: "sin x" }, { trig: "sin", amp: 3, freq: 2, label: "3 sin 2x" }] } },
      { type: "practice", skill: "trig-graph", count: 6, level: 3 },
    ],
  },
  {
    id: "modelling-waves", title: "Modelling waves and oscillations", blurb: "Tides, springs and sound.",
    concepts: ["trig-graphs"], skills: ["wave-model"],
    cards: [
      { type: "explain", title: "Anything that repeats", body: "Tides, sound, alternating current, a mass on a spring, the length of the day through the year: all follow sine waves.\n\n$h = 2\\sin(30t°) + 5$ models a tide:\n\n- centre line 5 m, amplitude 2 m, so between 3 m and 7 m\n- period $\\frac{360}{30} = 12$ hours between high tides\n\nIn physics: $x = A\\sin(\\omega t)$, where $\\omega$ is the angular frequency." },
      { type: "practice", skill: "wave-model", count: 6, level: 2 },
    ],
  },
  {
    id: "inverse-trig-functions", title: "Inverse trig functions", blurb: "One answer, chosen carefully.",
    concepts: ["trig-angles"], skills: ["inverse-trig"],
    cards: [
      { type: "explain", title: "Principal values", body: "$\\sin x = \\frac{1}{2}$ has infinitely many solutions ($30°, 150°, 390°, \\ldots$). To make $\\sin^{-1}$ a function, it returns just one, the **principal value**:\n\n- $\\sin^{-1}$ and $\\tan^{-1}$: between $-90°$ and $90°$\n- $\\cos^{-1}$: between $0°$ and $180°$\n\nSo $\\sin^{-1}\\left(-\\frac{1}{2}\\right) = -30°$, but $\\cos^{-1}\\left(-\\frac{1}{2}\\right) = 120°$." },
      { type: "practice", skill: "inverse-trig", count: 3, level: 1 },
      { type: "practice", skill: "inverse-trig", count: 3, level: 2 },
    ],
  },
  /* ---------- Trig rules & identities ---------- */
  {
    id: "sine-rule", title: "The sine rule", blurb: "For triangles without a right angle.",
    concepts: ["trig-sides"], skills: ["sine-rule"],
    cards: [
      { type: "explain", title: "a/sin A = b/sin B = c/sin C", body: "In **any** triangle, label sides $a, b, c$ opposite angles $A, B, C$:\n\n$$\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C}$$\n\nUse it when you know a side and its opposite angle, plus one more side or angle.\n\nFinding an angle can be ambiguous: $\\sin x$ is the same for $x$ and $180° - x$, so sometimes two triangles fit." },
      { type: "practice", skill: "sine-rule", count: 5, level: 2 },
    ],
  },
  {
    id: "cosine-rule", title: "The cosine rule", blurb: "Pythagoras for every triangle.",
    concepts: ["trig-sides"], skills: ["cosine-rule"],
    cards: [
      { type: "explain", title: "a² = b² + c² − 2bc cos A", body: "Use the cosine rule when you know:\n\n- two sides and the angle **between** them (find the third side), or\n- all three sides (find an angle).\n\n$$a^2 = b^2 + c^2 - 2bc\\cos A$$\n\nWhen $A = 90°$, $\\cos A = 0$ and it becomes Pythagoras. Rearranged for angles: $\\cos A = \\frac{b^2 + c^2 - a^2}{2bc}$." },
      { type: "practice", skill: "cosine-rule", count: 3, level: 2 },
      { type: "practice", skill: "cosine-rule", count: 2, level: 3 },
    ],
  },
  {
    id: "triangle-area-trig", title: "Area = ½ab sin C", blurb: "Area without the height.",
    concepts: ["trig-sides"], skills: ["triangle-area-sin"],
    cards: [
      { type: "explain", title: "Two sides and the angle between", body: "$$\\text{Area} = \\frac{1}{2}ab\\sin C$$\n\nIt's $\\frac{1}{2} \\times$ base $\\times$ height, with the height worked out as $b\\sin C$.\n\nThe angle must be the one **between** the two sides you use." },
      { type: "practice", skill: "triangle-area-sin", count: 5, level: 2 },
    ],
  },
  {
    id: "pythagorean-identity", title: "sin²x + cos²x = 1", blurb: "Pythagoras on the unit circle.",
    concepts: ["trig-identities"], skills: ["pyth-identity"],
    cards: [
      { type: "explain", title: "The key identity", body: "On the unit circle the point $(\\cos x, \\sin x)$ is 1 from the centre, so by Pythagoras:\n\n$$\\sin^2 x + \\cos^2 x = 1$$\n\nAlso $\\tan x = \\frac{\\sin x}{\\cos x}$.\n\nIf $\\sin\\theta = \\frac{3}{5}$ and $\\theta$ is acute: $\\cos^2\\theta = 1 - \\frac{9}{25} = \\frac{16}{25}$, so $\\cos\\theta = \\frac{4}{5}$ and $\\tan\\theta = \\frac{3}{4}$." },
      { type: "practice", skill: "pyth-identity", count: 6, level: 2 },
    ],
  },
  {
    id: "compound-angles", title: "Compound angle formulas", blurb: "sin(A + B) isn't sin A + sin B.",
    concepts: ["trig-identities"], skills: ["compound-angle"],
    cards: [
      { type: "explain", title: "The four formulas", body: "$$\\sin(A \\pm B) = \\sin A\\cos B \\pm \\cos A\\sin B$$\n$$\\cos(A \\pm B) = \\cos A\\cos B \\mp \\sin A\\sin B$$\n\n(Note the sign flips for cos.)\n\nThey give exact values for angles like $75° = 45° + 30°$:\n\n$$\\sin 75° = \\frac{\\sqrt{2}}{2} \\cdot \\frac{\\sqrt{3}}{2} + \\frac{\\sqrt{2}}{2} \\cdot \\frac{1}{2} = \\frac{\\sqrt{6} + \\sqrt{2}}{4}$$" },
      { type: "practice", skill: "compound-angle", count: 3, level: 1 },
      { type: "practice", skill: "compound-angle", count: 3, level: 2 },
    ],
  },
  {
    id: "double-angles", title: "Double angle formulas", blurb: "Set A = B.",
    concepts: ["trig-identities"], skills: ["double-angle"],
    cards: [
      { type: "explain", title: "Three versions of cos 2x", body: "Put $A = B = x$ into the compound formulas:\n\n$$\\sin 2x = 2\\sin x\\cos x$$\n$$\\cos 2x = \\cos^2 x - \\sin^2 x = 2\\cos^2 x - 1 = 1 - 2\\sin^2 x$$\n\nThe last two forms are essential in calculus for integrating $\\sin^2 x$ and $\\cos^2 x$." },
      { type: "practice", skill: "double-angle", count: 6, level: 2 },
    ],
  },
  {
    id: "solving-trig-equations", title: "Solving trig equations", blurb: "Find every solution in the range.",
    concepts: ["trig-angles"], skills: ["solve-trig-eq"],
    cards: [
      { type: "explain", title: "Calculator, then symmetry", body: "To solve $\\sin x = 0.5$ for $0° \\le x < 360°$:\n\n- Calculator: $x = \\sin^{-1}(0.5) = 30°$.\n- The sine graph is symmetric about $90°$, so the other solution is $180° - 30° = 150°$.\n\nRules of thumb: $\\sin$: $x$ and $180° - x$. $\\cos$: $x$ and $360° - x$. $\\tan$: $x$ and $x + 180°$.\n\nRearrange first if needed: $2\\sin x - 1 = 0$ means $\\sin x = \\frac{1}{2}$." },
      { type: "practice", skill: "solve-trig-eq", count: 6, level: 2 },
    ],
  },
  {
    id: "proving-identities", title: "Proving identities", blurb: "Work one side until it matches the other.",
    concepts: ["trig-identities"], skills: ["trig-proof-step"],
    cards: [
      { type: "explain", title: "Strategy", body: "To prove an identity, start from the **more complicated side** and transform it into the other. Don't work on both sides at once.\n\nTools:\n- Write everything in $\\sin$ and $\\cos$.\n- Use $\\sin^2 + \\cos^2 = 1$.\n- Use double angle formulas.\n- Combine fractions; factorise (difference of two squares is common).\n\n$\\cos^4 x - \\sin^4 x = (\\cos^2 x + \\sin^2 x)(\\cos^2 x - \\sin^2 x) = 1 \\cdot \\cos 2x$." },
      { type: "practice", skill: "trig-proof-step", count: 6, level: 2 },
    ],
  },
  {
    id: "r-sin-form", title: "R sin(x + α): combining waves", blurb: "Two waves make one.",
    concepts: ["trig-identities"], skills: ["r-sin-form"],
    cards: [
      { type: "explain", title: "Adding sine and cosine", body: "Any $a\\sin x + b\\cos x$ is a single wave:\n\n$$a\\sin x + b\\cos x = R\\sin(x + \\alpha)$$\n\nwhere $R = \\sqrt{a^2 + b^2}$ and $\\tan\\alpha = \\frac{b}{a}$.\n\n$3\\sin x + 4\\cos x = 5\\sin(x + 53.1°)$: a wave of amplitude 5, so its maximum is 5. That's how physicists add two oscillations with different phases." },
      { type: "explore", title: "3 sin x + 4 cos x", body: "Blue and orange add to the green wave: amplitude 5.", widget: { kind: "grid", range: 7, curves: [{ trig: "sin", amp: 3 }, { trig: "cos", amp: 4 }, { trig: "sin", amp: 5, phase: 0.9273 }] } },
      { type: "practice", skill: "r-sin-form", count: 3, level: 2 },
      { type: "practice", skill: "r-sin-form", count: 2, level: 3 },
    ],
  },
  /* ---------- Polar form ---------- */
  {
    id: "polar-coordinates", title: "Polar coordinates", blurb: "Distance and angle instead of x and y.",
    concepts: ["polar"], skills: ["polar-coords"],
    cards: [
      { type: "explain", title: "(r, θ)", body: "A point can be described by its distance from the origin $r$ and its angle $\\theta$:\n\n- Polar → Cartesian: $x = r\\cos\\theta$, $y = r\\sin\\theta$.\n- Cartesian → polar: $r = \\sqrt{x^2 + y^2}$, $\\tan\\theta = \\frac{y}{x}$ (check the quadrant).\n\nCircles and spirals have simple polar equations: $r = 3$ is a circle; $r = \\theta$ is a spiral. Radar and navigation use polar coordinates." },
      { type: "practice", skill: "polar-coords", count: 6, level: 2 },
    ],
  },
  {
    id: "complex-polar-form", title: "Complex numbers in polar form", blurb: "r(cos θ + i sin θ).",
    concepts: ["complex"], skills: ["complex-polar"],
    cards: [
      { type: "explain", title: "Modulus and argument again", body: "A complex number with modulus $r$ and argument $\\theta$ can be written\n\n$$z = r(\\cos\\theta + i\\sin\\theta)$$\n\nThe payoff: **multiplying** multiplies the moduli and **adds** the arguments. $i = 1(\\cos 90° + i\\sin 90°)$, so multiplying by $i$ rotates by $90°$." },
      { type: "practice", skill: "complex-polar", count: 5, level: 2 },
    ],
  },
  {
    id: "eulers-formula", title: "Euler's formula", blurb: "e^{iθ} = cos θ + i sin θ.",
    concepts: ["complex"], skills: ["euler"],
    cards: [
      { type: "discover", title: "The most beautiful equation", body: "Put $\\theta = \\pi$ into Euler's formula and you get\n\n$$e^{i\\pi} + 1 = 0$$\n\nlinking the five most important numbers in mathematics: $0$, $1$, $\\pi$, $e$ and $i$." },
      { type: "explain", title: "Exponentials that rotate", body: "$$e^{i\\theta} = \\cos\\theta + i\\sin\\theta$$\n\n$e^{i\\theta}$ is the point at angle $\\theta$ on the unit circle. So any complex number is $z = re^{i\\theta}$, and multiplying becomes adding exponents.\n\nThis is how engineers handle AC circuits and how quantum mechanics writes waves." },
      { type: "practice", skill: "euler", count: 5, level: 2 },
    ],
  },
  {
    id: "de-moivres-theorem", title: "De Moivre's theorem", blurb: "Powers of complex numbers made easy.",
    concepts: ["complex"], skills: ["de-moivre"],
    cards: [
      { type: "explain", title: "Multiply the angle", body: "$$[r(\\cos\\theta + i\\sin\\theta)]^n = r^n(\\cos n\\theta + i\\sin n\\theta)$$\n\nRaise the modulus to the power; multiply the argument. (With Euler: $(re^{i\\theta})^n = r^n e^{in\\theta}$.)\n\n$(1 + i)^8 = (\\sqrt{2})^8(\\cos 360° + i\\sin 360°) = 16$. Try expanding that by hand!" },
      { type: "practice", skill: "de-moivre", count: 5, level: 2 },
    ],
  },
];

export const p6: Module = { id: "p6-trigonometry", title: "Phase 6 lessons", description: "", colour: "#0C8599", soft: "#E3F7FA", glyph: "sin", lessons: L };
