import type { Module } from "@/lib/course/types";
import { rightTriangle } from "@/lib/course/figures";

export const pythagoras: Module = {
  id: "pythagoras",
  title: "Pythagoras' Theorem",
  description: "Right-angled triangles: finding any side, distances between points, and testing for right angles.",
  colour: "#364FC7",
  soft: "#E7ECFF",
  glyph: "a²+b²",
  lessons: [
    {
      id: "pythagoras", title: "Pythagoras' theorem", blurb: "a² + b² = c².",
      concepts: ["pythagoras"], skills: ["pythagoras"],
      cards: [
        { type: "discover", title: "Rope builders", body: "Builders have long made a perfect right angle with a rope knotted into 12 equal sections, pulled into a triangle with sides 3, 4 and 5.\n\nWhy does that work? Because $3^2 + 4^2 = 9 + 16 = 25 = 5^2$." },
        { type: "explore", title: "The 3-4-5 triangle", body: "The longest side, opposite the right angle, is the **hypotenuse**.", widget: rightTriangle(4, 3, "4", "3", "5") },
        { type: "explain", title: "The theorem", body: "In any **right-angled** triangle, with shorter sides $a$ and $b$ and hypotenuse $c$:\n\n$$a^2 + b^2 = c^2$$\n\nThe square on the hypotenuse equals the sum of the squares on the other two sides.\n\nTo find the hypotenuse: square both shorter sides, add, then take the square root." },
        { type: "example", problem: "The shorter sides are 6 cm and 8 cm. Find the hypotenuse.", steps: ["$c^2 = 6^2 + 8^2 = 36 + 64 = 100$", "$c = \\sqrt{100} = 10$ cm."], widget: rightTriangle(8, 6, "8 cm", "6 cm", "?") },
        { type: "question", q: { kind: "numeric", concept: "pythagoras", prompt: "Find the hypotenuse.", widget: rightTriangle(12, 5, "12 cm", "5 cm", "?"), answer: 13, unit: "cm", mistakes: [{ value: 17, why: "Square first, add, then square root. Lengths don't just add." }, { value: 169, why: "That's $c^2$. Take the square root." }], explain: "$c^2 = 25 + 144 = 169$, $c = 13$ cm." } },
        { type: "practice", skill: "pythagoras", count: 5, level: 1 },
        { type: "continue", body: "Next: finding one of the shorter sides." },
      ],
    },
    {
      id: "shorter-side", title: "Finding a shorter side", blurb: "Subtract the squares.",
      concepts: ["pythagoras"], skills: ["pythagoras"],
      cards: [
        { type: "discover", title: "A ladder", body: "A 5 m ladder leans against a wall, its foot 3 m from the wall. How high up the wall does it reach?\n\nThe ladder is the hypotenuse. You know it, and you want a shorter side." },
        { type: "explain", title: "Rearrange", body: "$$a^2 = c^2 - b^2$$\n\nTo find a shorter side: square the hypotenuse, **subtract** the square of the other side, then square root.\n\nLadder: $\\sqrt{5^2 - 3^2} = \\sqrt{25 - 9} = \\sqrt{16} = 4$ m.\n\nSanity check: the hypotenuse is always the **longest** side. If your \"shorter side\" comes out longer, you added instead of subtracted." },
        { type: "question", q: { kind: "numeric", concept: "pythagoras", prompt: "Find the missing side.", widget: rightTriangle(15, 8, "?", "8 cm", "17 cm"), answer: 15, unit: "cm", mistakes: [{ value: 18.79, why: "The hypotenuse is given. Subtract the squares for a shorter side." }], explain: "$\\sqrt{17^2 - 8^2} = \\sqrt{289 - 64} = \\sqrt{225} = 15$ cm." } },
        { type: "practice", skill: "pythagoras", count: 6, level: 2 },
        { type: "apply", title: "TV size", body: "TVs are sold by the length of their diagonal. A TV screen is 80 cm wide and 60 cm tall.", q: { kind: "numeric", concept: "pythagoras", prompt: "How long is its diagonal?", answer: 100, unit: "cm", mistakes: [{ value: 140, why: "Square, add, square root." }], explain: "$\\sqrt{80^2 + 60^2} = \\sqrt{6400 + 3600} = \\sqrt{10\\,000} = 100$ cm." } },
        { type: "continue", body: "Next: using Pythagoras on a coordinate grid." },
      ],
    },
    {
      id: "distance", title: "Distance between points", blurb: "Pythagoras on a grid.",
      concepts: ["pythagoras", "coordinates"], skills: ["pythagoras-distance"],
      cards: [
        { type: "discover", title: "As the crow flies", body: "From $A(1, 1)$ to $B(4, 5)$ you could walk 3 across and 4 up: 7 steps. But a bird flies straight, along the hypotenuse of that 3-4-5 triangle: 5." },
        { type: "explore", title: "A to B", body: "Across $4 - 1 = 3$, up $5 - 1 = 4$, straight-line distance $\\sqrt{3^2 + 4^2} = 5$.", widget: { kind: "grid", range: 6, points: [{ x: 1, y: 1, label: "A" }, { x: 4, y: 5, label: "B" }, { x: 4, y: 1 }] } },
        { type: "explain", title: "The distance formula", body: "For points $(x_1, y_1)$ and $(x_2, y_2)$:\n\n$$d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$$\n\nIt's just Pythagoras: the differences are the two shorter sides. Negative differences don't matter, because squaring makes them positive." },
        { type: "question", q: { kind: "numeric", concept: "pythagoras", prompt: "Find the distance between $(-2, 1)$ and $(4, 9)$.", answer: 10, mistakes: [{ value: 14, why: "That's walking along the grid. Use Pythagoras." }], explain: "Across 6, up 8: $\\sqrt{36 + 64} = 10$." } },
        { type: "practice", skill: "pythagoras-distance", count: 4, level: 2 },
        { type: "continue", body: "Next: using Pythagoras to test whether a triangle has a right angle." },
      ],
    },
    {
      id: "right-angled", title: "Is it right-angled?", blurb: "Run the theorem backwards.",
      concepts: ["pythagoras"], skills: ["pythagoras-check", "pythagoras"],
      cards: [
        { type: "explain", title: "The converse", body: "If $a^2 + b^2 = c^2$ for the three sides (with $c$ the longest), the triangle **must** have a right angle. If not, it doesn't.\n\n- $5, 12, 13$: $25 + 144 = 169 = 13^2$ ✓ right-angled.\n- $5, 6, 8$: $25 + 36 = 61$, but $8^2 = 64$ ✗ not right-angled.\n\nWhole-number sets that work, like $3, 4, 5$ and $5, 12, 13$, are called **Pythagorean triples**. Any multiple of one ($6, 8, 10$) works too." },
        { type: "question", q: { kind: "mcq", concept: "pythagoras", prompt: "Is a triangle with sides 7, 24 and 25 right-angled?", options: [{ text: "Yes", correct: true }, { text: "No", why: "$49 + 576 = 625 = 25^2$. It fits." }], explain: "$7^2 + 24^2 = 49 + 576 = 625 = 25^2$ ✓" } },
        { type: "practice", skill: "pythagoras-check", count: 4, level: 2 },
        { type: "practice", skill: "pythagoras", count: 3, level: 3 },
        { type: "continue", body: "You've reached the end of the path for now. Coming next: trigonometry (sin, cos and tan), functions, and exponentials." },
      ],
    },
  ],
  upcoming: ["Trigonometry: sin, cos, tan", "Functions", "Exponentials and logarithms"],
};
