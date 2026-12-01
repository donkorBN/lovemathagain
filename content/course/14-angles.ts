import type { Module } from "@/lib/course/types";
import { at, triangle } from "@/lib/course/figures";

const O: [number, number] = [0, 0];
const T = triangle(55, 65);
// Parallel-lines figure: transversal at 60° through (0,0) and (√3, 3)
const Q: [number, number] = [1.732, 3];

export const angles: Module = {
  id: "angles",
  title: "Angles & Triangles",
  description: "Angle facts, parallel lines, angles in triangles and polygons.",
  colour: "#087F5B",
  soft: "#E2F7F0",
  glyph: "∠",
  lessons: [
    {
      id: "angle-facts", title: "Angle facts", blurb: "Lines, points and crossings.",
      concepts: ["angles"], skills: ["angle-facts"],
      cards: [
        { type: "discover", title: "Turning", body: "An angle measures a **turn**. A full turn is $360°$, a half turn $180°$, a quarter turn (a right angle) $90°$.\n\nWhy 360? The Babylonians liked numbers with lots of factors, and 360 divides by 2, 3, 4, 5, 6, 8, 9, 10, 12…" },
        { type: "explain", title: "Three facts", body: "- Angles on a **straight line** add up to $180°$.\n- Angles **around a point** add up to $360°$.\n- When two straight lines cross, **vertically opposite** angles are **equal**.\n\nAngles under $90°$ are **acute**, between $90°$ and $180°$ **obtuse**, and over $180°$ **reflex**." },
        { type: "explore", title: "On a straight line", body: "The two angles make a half turn: $130° + 50° = 180°$.", widget: { kind: "figure", segments: [{ from: [-4.5, 0], to: [4.5, 0] }, { from: O, to: at(130) }], arcs: [{ at: O, a: [1, 0], b: at(130), label: "130°" }, { at: O, a: at(130), b: [-1, 0], label: "50°" }] } },
        { type: "question", q: { kind: "numeric", concept: "angles", prompt: "Find $x$.", answer: 65, unit: "°", widget: { kind: "figure", segments: [{ from: [-4.5, 0], to: [4.5, 0] }, { from: O, to: at(115) }], arcs: [{ at: O, a: [1, 0], b: at(115), label: "115°" }, { at: O, a: at(115), b: [-1, 0], label: "x" }] }, mistakes: [{ value: 245, why: "Angles on a straight line add to 180°, not 360°." }], explain: "$x = 180 - 115 = 65°$." } },
        { type: "practice", skill: "angle-facts", count: 4, level: 1 },
        { type: "explore", title: "Vertically opposite", body: "When two lines cross, opposite angles are equal: both $40°$. The other pair are both $140°$.", widget: { kind: "figure", segments: [{ from: at(180), to: at(0) }, { from: at(220), to: at(40) }], arcs: [{ at: O, a: [1, 0], b: at(40), label: "40°" }, { at: O, a: at(180), b: at(220), label: "40°" }, { at: O, a: at(40), b: at(180), label: "140°" }] } },
        { type: "practice", skill: "angle-facts", count: 4, level: 2 },
        { type: "continue", body: "Next: what happens when a line crosses two parallel lines." },
      ],
    },
    {
      id: "parallel-lines", title: "Parallel lines", blurb: "F, Z and C shapes.",
      concepts: ["parallel-lines"], skills: ["angle-parallel"],
      cards: [
        { type: "discover", title: "Railway tracks", body: "**Parallel** lines never meet, like the two rails of a railway. Diagrams mark them with matching arrows.\n\nA road crossing both rails makes the same angle with each one." },
        { type: "explore", title: "Corresponding angles", body: "The crossing line (the **transversal**) meets each parallel line at the same angle: $60°$ and $60°$. They sit in an **F** shape.", widget: { kind: "figure", segments: [{ from: [-3, 0], to: [5, 0], parallel: 1 }, { from: [-3, 3], to: [5, 3], parallel: 1 }, { from: [-1.155, -2], to: [2.887, 5] }], arcs: [{ at: O, a: [1, 0], b: Q, label: "60°" }, { at: Q, a: [3, 3], b: [2.887, 5], label: "60°" }] } },
        { type: "explain", title: "Three rules", body: "- **Corresponding** angles (F shape) are **equal**.\n- **Alternate** angles (Z shape) are **equal**.\n- **Co-interior** angles (C shape, between the lines on the same side) **add to $180°$**.\n\nIn a written answer, give the reason: \"$x = 60°$, alternate angles are equal.\"" },
        { type: "question", q: { kind: "mcq", concept: "parallel-lines", prompt: "In this Z shape, what is $x$?", widget: { kind: "figure", segments: [{ from: [-3, 0], to: [5, 0], parallel: 1 }, { from: [-3, 3], to: [5, 3], parallel: 1 }, { from: [-1.155, -2], to: [2.887, 5] }], arcs: [{ at: O, a: [1, 0], b: Q, label: "60°" }, { at: Q, a: [0, 3], b: O, label: "x" }] }, options: [{ text: "$60°$", correct: true }, { text: "$120°$", why: "Alternate angles (Z shape) are equal, not supplementary." }, { text: "$30°$", why: "Alternate angles are equal: trace the Z." }], explain: "Alternate angles are equal: $x = 60°$." } },
        { type: "practice", skill: "angle-parallel", count: 4, level: 1 },
        { type: "practice", skill: "angle-parallel", count: 4, level: 2 },
        { type: "continue", body: "Next: why a triangle's angles always add up to 180°." },
      ],
    },
    {
      id: "triangle-angles", title: "Angles in a triangle", blurb: "Always 180°. Here's why.",
      concepts: ["triangles"], skills: ["triangle-angle"],
      cards: [
        { type: "discover", title: "Tear the corners off", body: "Draw any triangle on paper, tear off its three corners and line them up point to point. They always make a straight line: $180°$.\n\nThat's not a coincidence. It's a theorem, and you can prove it with parallel lines." },
        { type: "explore", title: "A triangle", body: "$55° + 65° + 60° = 180°$.", widget: { kind: "figure", polygons: [T], arcs: [{ at: T[0], a: T[1], b: T[2], label: "55°" }, { at: T[1], a: T[2], b: T[0], label: "65°" }, { at: T[2], a: T[0], b: T[1], label: "60°" }] } },
        { type: "explain", title: "The proof", body: "Draw a line through the top corner, **parallel** to the base.\n\n- The left angle at the top equals the bottom-left angle (alternate angles).\n- The right angle at the top equals the bottom-right angle (alternate angles).\n- Together with the triangle's top angle, they sit on a straight line: $180°$.\n\nSo the three angles of **every** triangle add to $180°$." },
        { type: "explain", title: "Special triangles", body: "- **Equilateral**: three equal sides, three $60°$ angles.\n- **Isosceles**: two equal sides, and the two angles at their base are equal.\n- **Right-angled**: one $90°$ angle, so the other two add to $90°$." },
        { type: "question", q: { kind: "numeric", concept: "triangles", prompt: "A right-angled triangle has one angle of $35°$. What is the third angle?", answer: 55, unit: "°", mistakes: [{ value: 145, why: "Don't forget the right angle: $180 - 90 - 35$." }], explain: "$180 - 90 - 35 = 55°$." } },
        { type: "practice", skill: "triangle-angle", count: 4, level: 1 },
        { type: "practice", skill: "triangle-angle", count: 4, level: 2 },
        { type: "continue", body: "Next: angles in shapes with more sides." },
      ],
    },
    {
      id: "polygon-angles", title: "Angles in polygons", blurb: "Split into triangles.",
      concepts: ["polygons"], skills: ["polygon-angle"],
      cards: [
        { type: "discover", title: "Honeycomb", body: "Bees build hexagons. Every corner of a regular hexagon is $120°$, so three of them meet perfectly at a point: $3 \\times 120 = 360°$. No gaps." },
        { type: "explain", title: "Interior angles", body: "From one corner, a shape with $n$ sides splits into $n - 2$ triangles. Each holds $180°$, so\n\n$$\\text{sum of interior angles} = (n - 2) \\times 180°$$\n\nQuadrilateral: $360°$. Pentagon: $540°$. Hexagon: $720°$.\n\nIn a **regular** polygon (all sides and angles equal), divide by $n$ to get one angle." },
        { type: "explain", title: "Exterior angles", body: "Walk around any polygon, turning at each corner. By the time you're back where you started you've made one full turn.\n\nSo the **exterior angles** of any polygon add up to $360°$. For a regular polygon, each is $360° \\div n$.\n\nInterior + exterior $= 180°$ at every corner." },
        { type: "question", q: { kind: "numeric", concept: "polygons", prompt: "What do the interior angles of a pentagon add up to?", answer: 540, unit: "°", mistakes: [{ value: 900, why: "A pentagon splits into $5 - 2 = 3$ triangles, not 5." }], explain: "$(5 - 2) \\times 180 = 540°$." } },
        { type: "practice", skill: "polygon-angle", count: 5, level: 2 },
        { type: "apply", title: "Mystery polygon", body: "A regular polygon has exterior angles of $24°$.", q: { kind: "numeric", concept: "polygons", prompt: "How many sides does it have?", answer: 15, mistakes: [{ value: 7.5, why: "Exterior angles add to 360°, not 180°." }], explain: "$360 \\div 24 = 15$ sides." } },
        { type: "continue", body: "Next module: Pythagoras' theorem, the most famous result in geometry." },
      ],
    },
  ],
};
