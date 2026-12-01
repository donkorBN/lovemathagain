import type { Module } from "@/lib/course/types";

const N = "/notes/02-fractions-decimals-integers/07-measurement-units";

export const shape: Module = {
  id: "shape",
  title: "Measurement & Shape",
  description: "Metric units, area, circles and π, and volume.",
  colour: "#2B8A3E",
  soft: "#E6F7EA",
  glyph: "π",
  lessons: [
    {
      id: "units", title: "Units and converting", blurb: "Smaller unit? Multiply.",
      concepts: ["units"], skills: ["convert-units"], notes: `${N}/02-converting-units/`,
      cards: [
        { type: "discover", title: "Built on tens", body: "1 km = 1 000 m. 1 m = 100 cm. 1 kg = 1 000 g. 1 litre = 1 000 ml.\n\nThe prefixes do the work: **kilo-** means 1 000, **centi-** a hundredth, **milli-** a thousandth." },
        { type: "explain", title: "Multiply or divide?", body: "Ask one question: is the new unit **smaller** or **bigger**?\n\n- To a **smaller** unit you need **more** of them: **multiply**. $3.4$ m $= 340$ cm.\n- To a **bigger** unit you need **fewer**: **divide**. $2\\,750$ g $= 2.75$ kg.\n\nCareful with area: 1 m² $= 100 \\times 100 = 10\\,000$ cm²." },
        { type: "question", q: { kind: "numeric", concept: "units", prompt: "Convert $2.5$ km to metres.", answer: 2500, unit: "m", mistakes: [{ value: 0.0025, why: "Metres are smaller than km, so you need more of them: multiply." }, { value: 250, why: "1 km is 1 000 m, not 100 m." }], explain: "$2.5 \\times 1\\,000 = 2\\,500$ m." } },
        { type: "practice", skill: "convert-units", count: 6, level: 2 },
        { type: "continue", body: "Next: area." },
      ],
    },
    {
      id: "area", title: "Area", blurb: "The space inside a flat shape.",
      concepts: ["area"], skills: ["area"], notes: `${N}/06-area-of-rectangles-triangles-parallelograms/`,
      cards: [
        { type: "discover", title: "Tiling a floor", body: "A room 5 m by 4 m needs 20 square tiles, each 1 m by 1 m. Its **area** is 20 m².\n\nArea counts unit squares, so it's always in square units: cm², m², km²." },
        { type: "explore", title: "Rows of squares", body: "A 4 by 6 rectangle: 4 rows of 6 squares.", widget: { kind: "array", rows: 4, cols: 6 } },
        { type: "explain", title: "Four formulas", body: "- Rectangle: $A = l \\times w$\n- Parallelogram: $A = b \\times h$ (slide a triangle across and it's a rectangle)\n- Triangle: $A = \\frac{1}{2} b h$ (half a parallelogram)\n- Trapezium: $A = \\frac{1}{2}(a + b)h$\n\n$h$ is always the **perpendicular** height, at right angles to the base, never a slanted side." },
        { type: "question", q: { kind: "numeric", concept: "area", prompt: "A triangle has base 10 cm and height 7 cm. What is its area?", answer: 35, unit: "cm²", mistakes: [{ value: 70, why: "Don't forget the $\\frac{1}{2}$: a triangle is half a rectangle." }], explain: "$\\frac{1}{2} \\times 10 \\times 7 = 35$ cm²." } },
        { type: "practice", skill: "area", count: 6, level: 2 },
        { type: "apply", title: "Grass", body: "A garden is 20 m by 15 m. A pond 5 m by 3 m sits in the middle.", q: { kind: "numeric", concept: "area", prompt: "What area is grass?", answer: 285, unit: "m²", mistakes: [{ value: 300, why: "Subtract the pond." }, { value: 315, why: "Subtract the pond's area, don't add it." }], explain: "$300 - 15 = 285$ m²." } },
        { type: "continue", body: "Next: circles, and the number π." },
      ],
    },
    {
      id: "circles", title: "Circles and π", blurb: "Every circle hides the same number.",
      concepts: ["circles"], skills: ["circle"], notes: `${N}/07-circles-circumference-area-and-pi/`,
      cards: [
        { type: "discover", title: "The same every time", body: "Wrap a string around a tin, then measure across it. Divide the first by the second. Try a plate, a bucket, a car tyre.\n\nYou always get about $3.14$. This number is **π** (pi), and it never ends: $3.141\\,592\\,65\\ldots$" },
        { type: "explain", title: "The formulas", body: "- **Radius** $r$: centre to edge. **Diameter** $d = 2r$: edge to edge through the centre.\n- **Circumference** (the distance round): $C = \\pi d = 2\\pi r$\n- **Area**: $A = \\pi r^2$\n\nUse the **radius** for area. If you're given the diameter, halve it first.\n\n$r^2$ means only $r$ is squared: $\\pi r^2 = \\pi \\times r \\times r$." },
        { type: "example", problem: "Find the area of a circle with diameter 10 cm. ($\\pi = 3.14$)", steps: ["Radius $= 10 \\div 2 = 5$ cm.", "$r^2 = 25$.", "$A = 3.14 \\times 25 = 78.5$ cm²."] },
        { type: "question", q: { kind: "numeric", concept: "circles", prompt: "Find the circumference of a circle with radius 5 cm. ($\\pi = 3.14$)", answer: 31.4, tolerance: 0.005, unit: "cm", mistakes: [{ value: 15.7, why: "Circumference uses the diameter (10 cm), or $2\\pi r$." }, { value: 78.5, why: "That's the area." }], explain: "$C = 2 \\times 3.14 \\times 5 = 31.4$ cm." } },
        { type: "practice", skill: "circle", count: 6, level: 2 },
        { type: "continue", body: "Next: volume, the space inside 3D shapes." },
      ],
    },
    {
      id: "volume", title: "Volume", blurb: "Cross-section times length.",
      concepts: ["volume"], skills: ["volume"], notes: `${N}/08-volume-of-cuboids-and-prisms/`,
      cards: [
        { type: "discover", title: "Stacking cubes", body: "A box 4 cm long, 3 cm wide and 2 cm tall holds a bottom layer of $4 \\times 3 = 12$ one-centimetre cubes, and 2 layers: 24 cubes.\n\nIts **volume** is 24 cm³." },
        { type: "explain", title: "Prisms", body: "- Cuboid: $V = l \\times w \\times h$\n- Any **prism** (same shape all the way through): $V = \\text{area of cross-section} \\times \\text{length}$\n- Cylinder: $V = \\pi r^2 h$\n\nAnd for capacity: 1 cm³ $= 1$ ml, 1 000 cm³ $= 1$ litre, 1 m³ $= 1\\,000$ litres." },
        { type: "question", q: { kind: "numeric", concept: "volume", prompt: "A water tank is 2 m by 1.5 m by 1 m. How many litres does it hold?", answer: 3000, unit: "litres", mistakes: [{ value: 3, why: "That's 3 m³. Each m³ is 1 000 litres." }, { value: 4.5, why: "Multiply the lengths, don't add them." }], explain: "$V = 2 \\times 1.5 \\times 1 = 3$ m³ $= 3\\,000$ litres." } },
        { type: "practice", skill: "volume", count: 6, level: 2 },
        { type: "continue", body: "You've finished every module so far: numbers to graphs. Next on the path: simultaneous equations, factorising and quadratics, then angles, triangles and Pythagoras." },
      ],
    },
  ],
  upcoming: ["Simultaneous equations", "Factorising and quadratics", "Angles and triangles", "Pythagoras' theorem"],
};
