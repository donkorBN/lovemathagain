import type { Lesson, Module, Pt } from "@/lib/course/types";
import { at } from "@/lib/course/figures";

const O: Pt = [0, 0];
const C4 = (d: number) => at(d, 4);

// Phase 4 lessons that fill out the curriculum. Placement on the path: content/course/placement.ts.
const L: Lesson[] = [
  /* ---------- Lines & angles ---------- */
  {
    id: "points-lines-planes", title: "Points, lines and planes", blurb: "The vocabulary of geometry.",
    concepts: ["angles"], skills: ["geo-terms"],
    cards: [
      { type: "discover", title: "Euclid's building blocks", body: "Around 300 BC, Euclid built all of geometry from a handful of ideas: points, lines and planes, plus a few rules about them. Two thousand years later, it's still how geometry starts." },
      { type: "explain", title: "The words", body: "- A **point** marks a position. It has no size.\n- A **line** is straight and goes on forever both ways. Through two points there's exactly one line.\n- A **line segment** has two endpoints; a **ray** has one.\n- A **plane** is a flat surface going on forever.\n- **Parallel** lines never meet; **perpendicular** lines meet at $90°$.\n- Points on one line are **collinear**." },
      { type: "practice", skill: "geo-terms", count: 6, level: 1 },
    ],
  },
  {
    id: "types-of-angle", title: "Types of angle and measuring them", blurb: "Acute, right, obtuse, straight, reflex.",
    concepts: ["angles"], skills: ["angle-type"],
    cards: [
      { type: "explain", title: "Five types", body: "- **Acute**: less than $90°$\n- **Right**: exactly $90°$ (marked with a small square)\n- **Obtuse**: between $90°$ and $180°$\n- **Straight**: exactly $180°$\n- **Reflex**: more than $180°$\n\n**Measuring** with a protractor: put the centre on the vertex, line 0 up with one arm, read where the other arm crosses, using the scale that starts at 0 on your arm. Estimate first, so you don't read the wrong scale." },
      { type: "explore", title: "An obtuse angle", body: "$130°$: more than a right angle, less than a straight line.", widget: { kind: "figure", segments: [{ from: O, to: [4, 0] }, { from: O, to: at(130) }], arcs: [{ at: O, a: [1, 0], b: at(130), label: "130°" }] } },
      { type: "practice", skill: "angle-type", count: 6, level: 1 },
    ],
  },
  /* ---------- Triangles ---------- */
  {
    id: "classifying-triangles", title: "Classifying triangles", blurb: "By sides and by angles.",
    concepts: ["triangles"], skills: ["triangle-classify"],
    cards: [
      { type: "explain", title: "Two ways to sort", body: "**By sides:**\n- Equilateral: all three equal (and all angles $60°$)\n- Isosceles: two equal (and two equal base angles)\n- Scalene: no sides equal\n\n**By angles:**\n- Acute-angled: all angles under $90°$\n- Right-angled: one angle exactly $90°$\n- Obtuse-angled: one angle over $90°$\n\nA triangle can be both, like a right-angled isosceles triangle ($90°, 45°, 45°$)." },
      { type: "practice", skill: "triangle-classify", count: 6, level: 2 },
    ],
  },
  {
    id: "congruence", title: "Congruence: SSS, SAS, ASA, RHS", blurb: "When two triangles are identical.",
    concepts: ["triangles"], skills: ["congruence"],
    cards: [
      { type: "explain", title: "Four tests", body: "**Congruent** shapes are identical in shape and size. Two triangles are congruent if any of these match:\n\n- **SSS**: all three sides\n- **SAS**: two sides and the angle **between** them\n- **ASA** (or AAS): two angles and a corresponding side\n- **RHS**: right angle, hypotenuse and one other side\n\nNot enough: **AAA** (same shape, any size) and **SSA** (can make two different triangles)." },
      { type: "practice", skill: "congruence", count: 6, level: 2 },
    ],
  },
  {
    id: "similar-triangles", title: "Similar triangles", blurb: "Same shape, different size.",
    concepts: ["triangles"], skills: ["similar-sides"],
    cards: [
      { type: "explain", title: "Same angles, scaled sides", body: "**Similar** shapes have equal angles, and every length is multiplied by the same **scale factor**.\n\nTwo triangles with the same three angles are always similar.\n\nTo find a missing side: work out the scale factor from a pair of matching sides, then multiply (or divide).\n\nAB = 4 and the matching side PQ = 10, so the scale factor is 2.5. If BC = 6, then QR = 15." },
      { type: "practice", skill: "similar-sides", count: 4, level: 1 },
    ],
  },
  {
    id: "scale-factors-similarity", title: "Scale factors and similarity", blurb: "Matching sides carefully.",
    concepts: ["triangles"], skills: ["similar-sides"],
    cards: [
      { type: "explain", title: "Match corresponding sides", body: "The hard part is pairing the right sides: they sit **opposite equal angles**. The letters usually help: in triangle ABC ~ triangle PQR, A matches P, B matches Q, so AB matches PQ.\n\nScale factors below 1 shrink: from big to small, multiply by $\\frac{1}{k}$. Overlapping triangles (one inside another, sharing an angle) are a classic exam setup: redraw them separately first." },
      { type: "practice", skill: "similar-sides", count: 5, level: 2 },
    ],
  },
  {
    id: "pythagoras-3d", title: "Pythagoras in 3D", blurb: "The longest diagonal of a box.",
    concepts: ["pythagoras"], skills: ["pythagoras-3d"],
    cards: [
      { type: "explain", title: "Twice in a row", body: "The longest rod that fits in a box goes corner to opposite corner. Use Pythagoras twice: across the base, then up.\n\n$$d = \\sqrt{a^2 + b^2 + c^2}$$\n\nA $2 \\times 3 \\times 6$ box: $\\sqrt{4 + 9 + 36} = \\sqrt{49} = 7$." },
      { type: "practice", skill: "pythagoras-3d", count: 5, level: 2 },
    ],
  },
  /* ---------- Circles ---------- */
  {
    id: "parts-of-a-circle", title: "Parts of a circle", blurb: "Radius, chord, tangent, arc, sector, segment.",
    concepts: ["circles"], skills: ["circle-parts"],
    cards: [
      { type: "explain", title: "The vocabulary", body: "- **Radius**: centre to edge. **Diameter**: edge to edge through the centre ($d = 2r$).\n- **Circumference**: the distance around.\n- **Chord**: any straight line joining two points on the circle.\n- **Tangent**: a line touching the circle at exactly one point.\n- **Arc**: part of the circumference.\n- **Sector**: a slice between two radii. **Segment**: the region between a chord and an arc." },
      { type: "explore", title: "A chord and a radius", body: "Here O is the centre, OA a radius and AB a chord.", widget: { kind: "figure", circles: [{ at: O, r: 4 }], dots: [O], segments: [{ from: O, to: C4(200) }, { from: C4(200), to: C4(330) }], labels: [{ at: [0.4, 0.5], text: "O" }, { at: [-4.4, -1.6], text: "A" }, { at: [3.9, -2.4], text: "B" }] } },
      { type: "practice", skill: "circle-parts", count: 6, level: 1 },
    ],
  },
  {
    id: "arc-length", title: "Arc length", blurb: "A fraction of the circumference.",
    concepts: ["circles"], skills: ["arc-sector"],
    cards: [
      { type: "explain", title: "θ/360 of the way round", body: "An arc with angle $\\theta$ at the centre is $\\frac{\\theta}{360}$ of the whole circumference:\n\n$$\\text{arc} = \\frac{\\theta}{360} \\times 2\\pi r$$\n\nRadius 6 cm, angle $60°$: $\\frac{60}{360} \\times 2\\pi \\times 6 = 2\\pi \\approx 6.3$ cm. (Later, with radians, this becomes simply $r\\theta$.)" },
      { type: "practice", skill: "arc-sector", count: 5, level: 2 },
    ],
  },
  {
    id: "sector-area", title: "Sector area", blurb: "A fraction of the whole area.",
    concepts: ["circles"], skills: ["arc-sector"],
    cards: [
      { type: "explain", title: "Same idea, area", body: "$$\\text{sector area} = \\frac{\\theta}{360} \\times \\pi r^2$$\n\nA quarter circle ($90°$) of radius 10 is $\\frac{1}{4} \\times \\pi \\times 100 \\approx 78.5$.\n\nDon't mix them up: arc length uses $2\\pi r$ (a length), area uses $\\pi r^2$ (squared units)." },
      { type: "practice", skill: "arc-sector", count: 5, level: 2 },
    ],
  },
  {
    id: "circle-theorems-1", title: "Circle theorems I", blurb: "Centre, semicircle, same segment.",
    concepts: ["circles"], skills: ["circle-theorem"],
    cards: [
      { type: "explain", title: "Three theorems", body: "- The angle at the **centre** is **twice** the angle at the circumference, standing on the same arc.\n- The angle in a **semicircle** is $90°$. (A special case: the centre angle is $180°$.)\n- Angles in the **same segment** are equal: angles at the circumference standing on the same chord, on the same side." },
      { type: "explore", title: "Twice the angle", body: "The angle at the centre ($100°$) is twice the angle at the edge ($50°$).", widget: { kind: "figure", circles: [{ at: O, r: 4 }], dots: [O], segments: [{ from: O, to: C4(220) }, { from: O, to: C4(320) }, { from: C4(90), to: C4(220) }, { from: C4(90), to: C4(320) }], arcs: [{ at: O, a: C4(220), b: C4(320), label: "100°" }, { at: C4(90), a: C4(220), b: C4(320), label: "50°" }] } },
      { type: "practice", skill: "circle-theorem", count: 5, level: 1 },
    ],
  },
  {
    id: "circle-theorems-2", title: "Circle theorems II", blurb: "Cyclic quadrilaterals and tangents.",
    concepts: ["circles"], skills: ["circle-theorem"],
    cards: [
      { type: "explain", title: "More theorems", body: "- **Cyclic quadrilateral** (all four corners on the circle): opposite angles **add to $180°$**.\n- A **tangent** meets the radius at the point of contact at $90°$.\n- Two tangents from the same outside point are **equal in length**.\n- The **alternate segment theorem**: the angle between a tangent and a chord equals the angle in the alternate segment.\n\nIn a proof, name the theorem for every step." },
      { type: "practice", skill: "circle-theorem", count: 6, level: 2 },
    ],
  },
  {
    id: "equation-of-a-circle", title: "Equation of a circle", blurb: "Pythagoras in disguise.",
    concepts: ["circles"], skills: ["circle-equation"],
    cards: [
      { type: "explain", title: "(x − a)² + (y − b)² = r²", body: "Every point $(x, y)$ on a circle with centre $(a, b)$ is distance $r$ from the centre. Pythagoras turns that into an equation:\n\n$$(x - a)^2 + (y - b)^2 = r^2$$\n\nCentred at the origin: $x^2 + y^2 = r^2$.\n\n$(x - 3)^2 + (y + 1)^2 = 25$: centre $(3, -1)$ (signs flip), radius 5." },
      { type: "practice", skill: "circle-equation", count: 3, level: 1 },
      { type: "practice", skill: "circle-equation", count: 3, level: 2 },
    ],
  },
  /* ---------- Area & volume ---------- */
  {
    id: "composite-areas", title: "Area of composite shapes", blurb: "Split it, or subtract.",
    concepts: ["area"], skills: ["composite-area"],
    cards: [
      { type: "explain", title: "Two strategies", body: "- **Add**: split the shape into rectangles, triangles, semicircles; find each area; add.\n- **Subtract**: take a big simple shape and remove what's missing.\n\nWork out any missing lengths first, and label each piece so nothing is counted twice." },
      { type: "practice", skill: "composite-area", count: 3, level: 1 },
      { type: "practice", skill: "composite-area", count: 3, level: 2 },
    ],
  },
  {
    id: "surface-area-prisms", title: "Surface area of prisms and cylinders", blurb: "Unfold it into a net.",
    concepts: ["volume"], skills: ["surface-area"],
    cards: [
      { type: "explain", title: "Add the faces", body: "**Surface area** is the total area of every face. Imagine unfolding the solid into a flat **net**.\n\n- Cuboid: $2(lw + lh + wh)$\n- Cylinder: two circles plus a rectangle that wraps round: $2\\pi r^2 + 2\\pi r h$\n\nThe rectangle's width is the circumference, $2\\pi r$: that's where $2\\pi r h$ comes from." },
      { type: "practice", skill: "surface-area", count: 3, level: 1 },
      { type: "practice", skill: "surface-area", count: 2, level: 2 },
    ],
  },
  {
    id: "volume-cylinders-cones-spheres", title: "Volume of cylinders, cones and spheres", blurb: "πr²h, a third of it, and 4/3πr³.",
    concepts: ["volume"], skills: ["volume-solids"],
    cards: [
      { type: "explain", title: "Three formulas", body: "- **Cylinder**: $V = \\pi r^2 h$ (a circular prism).\n- **Cone**: $V = \\frac{1}{3}\\pi r^2 h$: exactly a third of the cylinder around it. (Pyramids too: $\\frac{1}{3} \\times$ base $\\times$ height.)\n- **Sphere**: $V = \\frac{4}{3}\\pi r^3$.\n\nArchimedes was so proud of proving that a sphere is $\\frac{2}{3}$ of its surrounding cylinder that he wanted it on his tombstone." },
      { type: "practice", skill: "volume-solids", count: 6, level: 2 },
    ],
  },
  {
    id: "surface-area-cones-spheres", title: "Surface area of cones and spheres", blurb: "πrl and 4πr².",
    concepts: ["volume"], skills: ["surface-area"],
    cards: [
      { type: "explain", title: "Curved surfaces", body: "- **Sphere**: $4\\pi r^2$, exactly four times the area of its widest circle.\n- **Cone**: curved part $\\pi r l$, where $l$ is the **slant height** (along the side), plus the base $\\pi r^2$.\n\nIf you're given the vertical height instead, find $l$ with Pythagoras: $l = \\sqrt{r^2 + h^2}$." },
      { type: "practice", skill: "surface-area", count: 5, level: 3 },
    ],
  },
  {
    id: "density", title: "Density, mass and volume", blurb: "How much stuff per cm³.",
    concepts: ["units"], skills: ["density"],
    cards: [
      { type: "explain", title: "ρ = m / V", body: "**Density** is mass per unit volume:\n\n$$\\rho = \\frac{m}{V} \\qquad m = \\rho V \\qquad V = \\frac{m}{\\rho}$$\n\nWater is about 1 g/cm³, aluminium 2.7, iron 7.8, gold 19.3. Anything less dense than water floats.\n\nUnits must match: g and cm³ give g/cm³; kg and m³ give kg/m³ (1 g/cm³ = 1 000 kg/m³)." },
      { type: "practice", skill: "density", count: 6, level: 2 },
    ],
  },
  {
    id: "area-volume-scale", title: "Similar shapes: area and volume scale factors", blurb: "k, k² and k³.",
    concepts: ["volume"], skills: ["similar-scale"],
    cards: [
      { type: "discover", title: "Why elephants have thick legs", body: "Double an animal's size and its volume (its weight) goes up 8 times, but its leg cross-sections only 4 times. That's why big animals need disproportionately thick legs, and why giant insects can't exist." },
      { type: "explain", title: "The rule", body: "If lengths scale by $k$:\n\n- areas scale by $k^2$\n- volumes scale by $k^3$\n\nA model car at $1 : 20$ has $\\frac{1}{400}$ of the paint and $\\frac{1}{8000}$ of the volume of the real one." },
      { type: "practice", skill: "similar-scale", count: 6, level: 2 },
    ],
  },
  /* ---------- Transformations ---------- */
  {
    id: "translations", title: "Translations", blurb: "Slide without turning.",
    concepts: ["transformations"], skills: ["translate"],
    cards: [
      { type: "explain", title: "Column vectors", body: "A **translation** slides every point the same distance in the same direction. It's described by a column vector:\n\n$$\\begin{pmatrix} 3 \\\\ -2 \\end{pmatrix}$$\n\nmeans 3 right and 2 down. Add it to every point: $(1, 4) \\to (4, 2)$.\n\nThe shape stays the same size, the same way up: the image is congruent." },
      { type: "practice", skill: "translate", count: 5, level: 1 },
    ],
  },
  {
    id: "reflections", title: "Reflections", blurb: "Mirror lines.",
    concepts: ["transformations"], skills: ["reflect"],
    cards: [
      { type: "explain", title: "Equal distances", body: "Each point and its image are the **same distance** from the mirror line, on opposite sides, with the line between them at right angles.\n\n- In the $x$-axis: $(x, y) \\to (x, -y)$\n- In the $y$-axis: $(x, y) \\to (-x, y)$\n- In $y = x$: $(x, y) \\to (y, x)$\n- In $y = -x$: $(x, y) \\to (-y, -x)$" },
      { type: "practice", skill: "reflect", count: 3, level: 1 },
      { type: "practice", skill: "reflect", count: 3, level: 2 },
    ],
  },
  {
    id: "rotations", title: "Rotations", blurb: "Angle, direction, centre.",
    concepts: ["transformations"], skills: ["rotate"],
    cards: [
      { type: "explain", title: "Three things to state", body: "A rotation needs an **angle**, a **direction** (clockwise or anticlockwise) and a **centre**.\n\nAbout the origin:\n- $90°$ clockwise: $(x, y) \\to (y, -x)$\n- $90°$ anticlockwise: $(x, y) \\to (-y, x)$\n- $180°$: $(x, y) \\to (-x, -y)$\n\nTracing paper helps: trace the shape, pin the centre with your pencil, turn." },
      { type: "practice", skill: "rotate", count: 6, level: 2 },
    ],
  },
  {
    id: "enlargements", title: "Enlargements", blurb: "Scale factor and centre.",
    concepts: ["transformations"], skills: ["enlarge"],
    cards: [
      { type: "explain", title: "Multiply distances from the centre", body: "An **enlargement** multiplies every distance from the centre by the **scale factor** $k$.\n\n- $k > 1$: bigger. $0 < k < 1$: smaller (still called an enlargement).\n- Negative $k$: the image appears on the **other side** of the centre, upside down.\n\nAbout the origin, $(x, y) \\to (kx, ky)$. The image is **similar**, not congruent." },
      { type: "practice", skill: "enlarge", count: 3, level: 1 },
      { type: "practice", skill: "enlarge", count: 3, level: 2 },
    ],
  },
  {
    id: "symmetry", title: "Symmetry", blurb: "Lines and turns.",
    concepts: ["transformations"], skills: ["symmetry"],
    cards: [
      { type: "explain", title: "Two kinds", body: "- **Line symmetry**: fold along a mirror line and both halves match.\n- **Rotational symmetry**: the shape fits onto itself when turned. The **order** is how many times it fits in one full turn.\n\nA regular $n$-sided polygon has $n$ lines and order $n$. A rectangle: 2 and 2. A parallelogram: no lines, but order 2." },
      { type: "practice", skill: "symmetry", count: 6, level: 2 },
    ],
  },
  /* ---------- Proof & reasoning ---------- */
  {
    id: "if-then-logic", title: "Logic and if-then statements", blurb: "What follows, and what doesn't.",
    concepts: ["reasoning"], skills: ["logic"],
    cards: [
      { type: "explain", title: "Converse and contrapositive", body: "From \"If P, then Q\":\n\n- **Converse**: If Q, then P. Not necessarily true! \"If it's a square, it has four sides\" is true; \"if it has four sides, it's a square\" isn't.\n- **Contrapositive**: If not Q, then not P. Always true when the original is.\n\nA single **counterexample** disproves a general claim." },
      { type: "practice", skill: "logic", count: 6, level: 2 },
    ],
  },
  {
    id: "geometric-proofs", title: "Writing geometric proofs", blurb: "Every step, with a reason.",
    concepts: ["reasoning"], skills: ["proof-reason"],
    cards: [
      { type: "explain", title: "Statement and reason", body: "A geometric proof is a chain of statements, each justified by a known fact: a given, a definition or a theorem.\n\n**Prove the exterior angle of a triangle equals the sum of the two opposite interior angles:**\n- $a + b + c = 180°$ (angles in a triangle)\n- $c + d = 180°$ (angles on a straight line)\n- So $d = a + b$.\n\nNo step without a reason." },
      { type: "practice", skill: "proof-reason", count: 6, level: 2 },
    ],
  },
  {
    id: "proof-by-contradiction", title: "Proof by contradiction", blurb: "Assume the opposite, break it.",
    concepts: ["reasoning"], skills: ["contradiction"],
    cards: [
      { type: "explain", title: "Euclid's primes", body: "**Claim:** there are infinitely many primes.\n\n**Assume** the opposite: there's a finite list $p_1, p_2, \\ldots, p_n$.\n\nMultiply them all and add 1: $N = p_1 p_2 \\cdots p_n + 1$. Dividing $N$ by any prime on the list leaves remainder 1, so $N$ has a prime factor **not on the list**. Contradiction: so the list can't be complete.\n\nThe pattern: assume the opposite, reason correctly, reach something impossible." },
      { type: "practice", skill: "contradiction", count: 4, level: 2 },
    ],
  },
  /* ---------- Vectors in 2D ---------- */
  {
    id: "vectors-vs-scalars", title: "Vectors vs scalars", blurb: "Size, or size and direction.",
    concepts: ["vectors"], skills: ["vector-scalar"],
    cards: [
      { type: "discover", title: "Which way?", body: "\"A car drives at 60 km/h\" tells you its speed. \"60 km/h north\" tells you its **velocity**. In physics, that difference matters: two cars at 60 km/h head-on is very different from two cars at 60 km/h side by side." },
      { type: "explain", title: "Two kinds of quantity", body: "- **Scalars** have size only: distance, speed, mass, time, energy, temperature.\n- **Vectors** have size **and** direction: displacement, velocity, acceleration, force, momentum.\n\nVectors are drawn as arrows and written in bold, $\\mathbf{a}$, or with an arrow, $\\overrightarrow{AB}$." },
      { type: "practice", skill: "vector-scalar", count: 6, level: 1 },
    ],
  },
  {
    id: "vector-notation", title: "Vector notation and components", blurb: "Across and up.",
    concepts: ["vectors"], skills: ["vector-components"],
    cards: [
      { type: "explain", title: "Column vectors", body: "A 2D vector is written by its **components**: across ($x$), then up ($y$).\n\n$$\\mathbf{a} = \\begin{pmatrix} 4 \\\\ -3 \\end{pmatrix}$$\n\nmeans 4 right, 3 down. Physicists also write it $4\\mathbf{i} - 3\\mathbf{j}$, where $\\mathbf{i}$ and $\\mathbf{j}$ are unit steps in the $x$ and $y$ directions.\n\nA vector is a **movement**, not a position: the same arrow drawn anywhere is the same vector." },
      { type: "explore", title: "Same vector, twice", body: "Both arrows are $\\begin{pmatrix} 3 \\\\ 2 \\end{pmatrix}$.", widget: { kind: "grid", range: 6, arrows: [{ from: [-4, -3], to: [-1, -1], label: "a" }, { from: [1, 1], to: [4, 3], label: "a" }] } },
      { type: "practice", skill: "vector-components", count: 5, level: 2 },
    ],
  },
  {
    id: "adding-vectors", title: "Adding and subtracting vectors", blurb: "Head to tail.",
    concepts: ["vectors"], skills: ["vector-add"],
    cards: [
      { type: "explain", title: "Component by component", body: "Add the tops, add the bottoms:\n\n$$\\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix} + \\begin{pmatrix} 4 \\\\ -1 \\end{pmatrix} = \\begin{pmatrix} 6 \\\\ 2 \\end{pmatrix}$$\n\nGeometrically: draw $\\mathbf{b}$ starting where $\\mathbf{a}$ ends (**head to tail**). The sum goes from the start of $\\mathbf{a}$ to the end of $\\mathbf{b}$.\n\n$\\mathbf{a} - \\mathbf{b}$ is $\\mathbf{a} + (-\\mathbf{b})$: $-\\mathbf{b}$ points the opposite way." },
      { type: "explore", title: "Head to tail", body: "Blue $\\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix}$, then orange $\\begin{pmatrix} 4 \\\\ -1 \\end{pmatrix}$. Green is the sum, $\\begin{pmatrix} 6 \\\\ 2 \\end{pmatrix}$.", widget: { kind: "grid", range: 7, arrows: [{ from: [-3, -2], to: [-1, 1], label: "a" }, { from: [-1, 1], to: [3, 0], label: "b" }, { from: [-3, -2], to: [3, 0], label: "a + b" }] } },
      { type: "practice", skill: "vector-add", count: 5, level: 1 },
    ],
  },
  {
    id: "scalar-multiples", title: "Multiplying a vector by a scalar", blurb: "Stretch it, or flip it.",
    concepts: ["vectors"], skills: ["vector-add"],
    cards: [
      { type: "explain", title: "Scaling", body: "$3\\mathbf{a}$ is three times as long, same direction: multiply each component by 3.\n\n$$3\\begin{pmatrix} 2 \\\\ -1 \\end{pmatrix} = \\begin{pmatrix} 6 \\\\ -3 \\end{pmatrix}$$\n\n$-\\mathbf{a}$ points the opposite way. Two vectors are **parallel** if one is a scalar multiple of the other: $\\begin{pmatrix} 6 \\\\ -3 \\end{pmatrix}$ and $\\begin{pmatrix} -2 \\\\ 1 \\end{pmatrix}$ are parallel." },
      { type: "practice", skill: "vector-add", count: 5, level: 2 },
    ],
  },
  {
    id: "magnitude-direction", title: "Magnitude and direction", blurb: "How long, which way.",
    concepts: ["vectors"], skills: ["vector-magnitude"],
    cards: [
      { type: "explain", title: "Pythagoras and tan", body: "For $\\mathbf{v} = \\begin{pmatrix} x \\\\ y \\end{pmatrix}$:\n\n- **Magnitude** (length): $|\\mathbf{v}| = \\sqrt{x^2 + y^2}$\n- **Direction** (angle above the $x$-axis): $\\tan\\theta = \\frac{y}{x}$\n\n$\\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$ has magnitude 5 and direction $\\tan^{-1}\\frac{4}{3} \\approx 53.1°$." },
      { type: "practice", skill: "vector-magnitude", count: 3, level: 1 },
      { type: "practice", skill: "vector-magnitude", count: 3, level: 3 },
    ],
  },
  {
    id: "resultant-forces", title: "Resultant force and displacement", blurb: "Vectors in physics.",
    concepts: ["vectors"], skills: ["resultant"],
    cards: [
      { type: "explain", title: "Adding real vectors", body: "The **resultant** is the single vector with the same effect as several together. Add them as vectors.\n\n- Forces of 3 N east and 4 N north: resultant $\\sqrt{3^2 + 4^2} = 5$ N, at $\\tan^{-1}\\frac{4}{3} \\approx 53°$ north of east.\n- Walking 6 m east then 8 m north: you've **walked** 14 m, but your **displacement** is 10 m.\n\nThis is the core skill behind mechanics: resolve forces, add components, find the resultant." },
      { type: "practice", skill: "resultant", count: 6, level: 2 },
    ],
  },
];

export const p4: Module = { id: "p4-geometry", title: "Phase 4 lessons", description: "", colour: "#087F5B", soft: "#E2F7F0", glyph: "∠", lessons: L };
