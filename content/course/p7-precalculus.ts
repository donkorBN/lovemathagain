import type { Lesson, Module } from "@/lib/course/types";
import { param, ellipse, hyperbola, parabola } from "@/lib/course/figures";

// Phase 7 lessons that fill out the curriculum. Placement on the path: content/course/placement.ts.
const L: Lesson[] = [
  /* ---------- Vectors in 3D ---------- */
  {
    id: "coordinates-3d", title: "3D coordinates", blurb: "Add a z-axis.",
    concepts: ["vectors-3d"], skills: ["coords-3d"],
    cards: [
      { type: "discover", title: "Out of the page", body: "A flat grid needs two numbers. Real space needs three: $(x, y, z)$. Picture the corner of a room: two walls meet the floor in the $x$ and $y$ axes, and the vertical edge is the $z$-axis.\n\nGPS, 3D games and every physics problem that isn't stuck on a table work in three dimensions." },
      { type: "explain", title: "Distance and midpoint", body: "Everything from 2D carries over with one more term:\n\n- Distance: $\\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$, Pythagoras twice.\n- Midpoint: average each coordinate.\n\nFrom $(1, 2, 3)$ to $(3, 3, 5)$: $\\sqrt{2^2 + 1^2 + 2^2} = \\sqrt{9} = 3$." },
      { type: "practice", skill: "coords-3d", count: 3, level: 1 },
      { type: "practice", skill: "coords-3d", count: 3, level: 2 },
    ],
  },
  {
    id: "vectors-in-3d", title: "Vectors in 3D", blurb: "Three components.",
    concepts: ["vectors-3d"], skills: ["vector-3d"],
    cards: [
      { type: "explain", title: "Same rules, one more row", body: "A 3D vector has three components: $\\begin{pmatrix} 2 \\\\ -1 \\\\ 4 \\end{pmatrix}$ means 2 along $x$, $-1$ along $y$, 4 along $z$.\n\n- Add or subtract component by component.\n- Multiply by a scalar: multiply every component.\n\nForces, velocities and electric fields in physics are all 3D vectors." },
      { type: "practice", skill: "vector-3d", count: 3, level: 1 },
      { type: "practice", skill: "vector-3d", count: 3, level: 2 },
    ],
  },
  {
    id: "unit-vectors-ijk", title: "Unit vectors i, j, k", blurb: "Another way to write a vector.",
    concepts: ["vectors-3d"], skills: ["ijk"],
    cards: [
      { type: "explain", title: "i, j and k", body: "$\\mathbf{i}$, $\\mathbf{j}$ and $\\mathbf{k}$ are vectors of length 1 along the $x$, $y$ and $z$ axes. Any vector is a combination of them:\n\n$$\\begin{pmatrix} 2 \\\\ -1 \\\\ 4 \\end{pmatrix} = 2\\mathbf{i} - \\mathbf{j} + 4\\mathbf{k}$$\n\nMagnitude: $|a\\mathbf{i} + b\\mathbf{j} + c\\mathbf{k}| = \\sqrt{a^2 + b^2 + c^2}$.\n\nA **unit vector** in the same direction: divide by the magnitude. $2\\mathbf{i} + 3\\mathbf{j} + 6\\mathbf{k}$ has length 7, so its unit vector is $\\frac{1}{7}(2\\mathbf{i} + 3\\mathbf{j} + 6\\mathbf{k})$." },
      { type: "practice", skill: "ijk", count: 3, level: 1 },
      { type: "practice", skill: "ijk", count: 3, level: 2 },
    ],
  },
  {
    id: "dot-product", title: "The dot product", blurb: "Multiply two vectors, get a number.",
    concepts: ["vectors-3d"], skills: ["dot-product"],
    cards: [
      { type: "explain", title: "a · b", body: "Multiply matching components and add:\n\n$$\\begin{pmatrix} 1 \\\\ 2 \\\\ 3 \\end{pmatrix} \\cdot \\begin{pmatrix} 4 \\\\ -5 \\\\ 6 \\end{pmatrix} = 4 - 10 + 18 = 12$$\n\nThe geometric meaning: $\\mathbf{a} \\cdot \\mathbf{b} = |\\mathbf{a}||\\mathbf{b}|\\cos\\theta$. It measures how much the two vectors point the same way.\n\n- Positive: angle less than $90°$.\n- Zero: **perpendicular**.\n- Negative: angle more than $90°$." },
      { type: "explore", title: "Perpendicular vectors", body: "$\\binom{3}{1} \\cdot \\binom{-1}{3} = -3 + 3 = 0$, so these two are at right angles.", widget: { kind: "grid", range: 4, arrows: [{ from: [0, 0], to: [3, 1], label: "a" }, { from: [0, 0], to: [-1, 3], label: "b" }] } },
      { type: "practice", skill: "dot-product", count: 3, level: 1 },
      { type: "practice", skill: "dot-product", count: 3, level: 3 },
    ],
  },
  {
    id: "angle-between-vectors", title: "Angle between two vectors", blurb: "cos θ from the dot product.",
    concepts: ["vectors-3d"], skills: ["vector-angle"],
    cards: [
      { type: "explain", title: "Rearrange the dot product", body: "$$\\cos\\theta = \\frac{\\mathbf{a} \\cdot \\mathbf{b}}{|\\mathbf{a}||\\mathbf{b}|}$$\n\nWork out the dot product and both magnitudes, then take $\\cos^{-1}$.\n\nTo test for perpendicular vectors, you only need $\\mathbf{a} \\cdot \\mathbf{b} = 0$." },
      { type: "practice", skill: "vector-angle", count: 3, level: 1 },
      { type: "practice", skill: "vector-angle", count: 3, level: 2 },
    ],
  },
  {
    id: "work-done", title: "Work: W = F · d", blurb: "The dot product in physics.",
    concepts: ["vectors-3d"], skills: ["work-done"],
    cards: [
      { type: "explain", title: "Only the part along the motion counts", body: "Work done by a force is\n\n$$W = \\mathbf{F} \\cdot \\mathbf{d} = Fd\\cos\\theta$$\n\nmeasured in joules (J). Pulling a box with a rope at an angle, only $F\\cos\\theta$ helps move it forward.\n\nAt $90°$, $\\cos 90° = 0$: a force at right angles to the motion does no work. Gravity does no work on a satellite in a circular orbit." },
      { type: "practice", skill: "work-done", count: 3, level: 1 },
      { type: "practice", skill: "work-done", count: 2, level: 2 },
      { type: "practice", skill: "work-done", count: 2, level: 3 },
    ],
  },
  {
    id: "cross-product", title: "The cross product", blurb: "Multiply two vectors, get a perpendicular vector.",
    concepts: ["vectors-3d"], skills: ["cross-product"],
    cards: [
      { type: "explain", title: "a × b", body: "$$\\mathbf{a} \\times \\mathbf{b} = \\begin{pmatrix} a_2b_3 - a_3b_2 \\\\ a_3b_1 - a_1b_3 \\\\ a_1b_2 - a_2b_1 \\end{pmatrix}$$\n\n- The result is **perpendicular** to both $\\mathbf{a}$ and $\\mathbf{b}$.\n- Its length is $|\\mathbf{a}||\\mathbf{b}|\\sin\\theta$: the area of the parallelogram they make.\n- Order matters: $\\mathbf{b} \\times \\mathbf{a} = -(\\mathbf{a} \\times \\mathbf{b})$.\n\nPattern for each row: cover that row, then cross-multiply the other two, like a $2 \\times 2$ determinant (and flip the sign of the middle one)." },
      { type: "practice", skill: "cross-product", count: 3, level: 1 },
      { type: "practice", skill: "cross-product", count: 2, level: 2 },
    ],
  },
  {
    id: "torque", title: "Torque: τ = r × F", blurb: "The cross product in physics.",
    concepts: ["vectors-3d"], skills: ["torque"],
    cards: [
      { type: "explain", title: "Turning force", body: "Torque measures how strongly a force turns something about a pivot:\n\n$$\\boldsymbol{\\tau} = \\mathbf{r} \\times \\mathbf{F}, \\qquad |\\boldsymbol{\\tau}| = rF\\sin\\theta$$\n\nin newton metres (N m). $r$ is the distance from the pivot; $\\theta$ is the angle between the lever and the force.\n\nThat's why a long spanner works better, and why you push a door far from its hinges, at right angles." },
      { type: "practice", skill: "torque", count: 3, level: 1 },
      { type: "practice", skill: "torque", count: 3, level: 2 },
    ],
  },
  {
    id: "vector-line", title: "Vector equation of a line", blurb: "Start somewhere, move in a direction.",
    concepts: ["vectors-3d"], skills: ["vector-line"],
    cards: [
      { type: "explain", title: "r = a + td", body: "$$\\mathbf{r} = \\mathbf{a} + t\\mathbf{d}$$\n\n- $\\mathbf{a}$: the position of one point on the line.\n- $\\mathbf{d}$: the direction of the line.\n- $t$: any number. Each value gives a different point.\n\nIt works the same in 2D and 3D, where $y = mx + c$ can't. A line through $A$ and $B$ has direction $\\mathbf{d} = \\mathbf{b} - \\mathbf{a}$." },
      { type: "practice", skill: "vector-line", count: 3, level: 1 },
      { type: "practice", skill: "vector-line", count: 3, level: 2 },
    ],
  },
  {
    id: "plane-equation", title: "Equation of a plane", blurb: "ax + by + cz = d.",
    concepts: ["vectors-3d"], skills: ["plane-eq"],
    cards: [
      { type: "explain", title: "The normal vector", body: "A plane is fixed by one point $A$ on it and a **normal** vector $\\mathbf{n}$, perpendicular to the plane. Every point $\\mathbf{r}$ on the plane satisfies\n\n$$\\mathbf{n} \\cdot \\mathbf{r} = \\mathbf{n} \\cdot \\mathbf{a}$$\n\nWith $\\mathbf{n} = \\begin{pmatrix} a \\\\ b \\\\ c \\end{pmatrix}$ that becomes $ax + by + cz = d$.\n\nSo you can read the normal straight off: $2x - y + 3z = 5$ has normal $\\begin{pmatrix} 2 \\\\ -1 \\\\ 3 \\end{pmatrix}$." },
      { type: "practice", skill: "plane-eq", count: 3, level: 1 },
      { type: "practice", skill: "plane-eq", count: 3, level: 2 },
    ],
  },
  /* ---------- Matrices ---------- */
  {
    id: "matrix-notation", title: "Matrix notation", blurb: "A grid of numbers.",
    concepts: ["matrices"], skills: ["matrix-notation"],
    cards: [
      { type: "discover", title: "Why matrices?", body: "A matrix stores numbers in rows and columns. They power computer graphics (every rotation in a game), solve big systems of equations, and run quantum mechanics and machine learning." },
      { type: "explain", title: "Order and entries", body: "$$A = \\begin{pmatrix} 3 & 0 & -2 \\\\ 1 & 5 & 4 \\end{pmatrix}$$\n\n- The **order** is rows $\\times$ columns: this is $2 \\times 3$.\n- $a_{ij}$ is the entry in row $i$, column $j$: $a_{13} = -2$, $a_{21} = 1$.\n\nAlways rows first, then columns." },
      { type: "practice", skill: "matrix-notation", count: 3, level: 1 },
      { type: "practice", skill: "matrix-notation", count: 3, level: 2 },
    ],
  },
  {
    id: "matrix-add-scale", title: "Matrix addition and scalar multiplication", blurb: "Entry by entry.",
    concepts: ["matrices"], skills: ["matrix-add"],
    cards: [
      { type: "explain", title: "Same position, same operation", body: "- **Add or subtract**: combine entries in the same position. The matrices must be the same order.\n- **Scalar multiplication**: multiply every entry.\n\n$$2\\begin{pmatrix} 1 & -3 \\\\ 0 & 4 \\end{pmatrix} + \\begin{pmatrix} 5 & 1 \\\\ 2 & -1 \\end{pmatrix} = \\begin{pmatrix} 7 & -5 \\\\ 2 & 7 \\end{pmatrix}$$" },
      { type: "practice", skill: "matrix-add", count: 3, level: 1 },
      { type: "practice", skill: "matrix-add", count: 2, level: 2 },
      { type: "practice", skill: "matrix-add", count: 2, level: 3 },
    ],
  },
  {
    id: "matrix-multiplication", title: "Matrix multiplication", blurb: "Rows times columns.",
    concepts: ["matrices"], skills: ["matrix-multiply"],
    cards: [
      { type: "explain", title: "Row × column", body: "Each entry of $AB$ is a **row of $A$** dotted with a **column of $B$**:\n\n$$\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}\\begin{pmatrix} 5 \\\\ 6 \\end{pmatrix} = \\begin{pmatrix} 1 \\times 5 + 2 \\times 6 \\\\ 3 \\times 5 + 4 \\times 6 \\end{pmatrix} = \\begin{pmatrix} 17 \\\\ 39 \\end{pmatrix}$$\n\n- $A$'s columns must match $B$'s rows.\n- Order matters: usually $AB \\ne BA$.\n- The identity $I = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$ changes nothing: $AI = IA = A$." },
      { type: "practice", skill: "matrix-multiply", count: 3, level: 1 },
      { type: "practice", skill: "matrix-multiply", count: 3, level: 2 },
    ],
  },
  {
    id: "determinant-2x2", title: "2×2 determinants", blurb: "One number that says a lot.",
    concepts: ["matrices"], skills: ["det-2x2"],
    cards: [
      { type: "explain", title: "ad − bc", body: "$$\\det\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc$$\n\nIt's the **area scale factor** of the transformation: a shape's area is multiplied by $|\\det|$. A negative determinant means the shape is flipped.\n\nIf $\\det = 0$ the matrix squashes everything onto a line. It's called **singular** and has no inverse." },
      { type: "practice", skill: "det-2x2", count: 3, level: 1 },
      { type: "practice", skill: "det-2x2", count: 2, level: 2 },
      { type: "practice", skill: "det-2x2", count: 2, level: 3 },
    ],
  },
  {
    id: "inverse-2x2", title: "Inverse of a 2×2 matrix", blurb: "Undo a matrix.",
    concepts: ["matrices"], skills: ["inverse-2x2"],
    cards: [
      { type: "explain", title: "Swap, negate, divide", body: "$$\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}^{-1} = \\frac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$$\n\n- Swap $a$ and $d$.\n- Change the signs of $b$ and $c$.\n- Divide by the determinant.\n\n$AA^{-1} = I$: the inverse undoes the transformation. Check by multiplying." },
      { type: "practice", skill: "inverse-2x2", count: 3, level: 1 },
      { type: "practice", skill: "inverse-2x2", count: 3, level: 2 },
    ],
  },
  {
    id: "matrix-systems", title: "Solving systems with matrices", blurb: "Simultaneous equations, the matrix way.",
    concepts: ["matrices"], skills: ["matrix-solve"],
    cards: [
      { type: "explain", title: "Mx = c, so x = M⁻¹c", body: "The equations $2x + y = 7$ and $x - y = 2$ become\n\n$$\\begin{pmatrix} 2 & 1 \\\\ 1 & -1 \\end{pmatrix}\\begin{pmatrix} x \\\\ y \\end{pmatrix} = \\begin{pmatrix} 7 \\\\ 2 \\end{pmatrix}$$\n\nMultiply both sides by the inverse: $\\begin{pmatrix} x \\\\ y \\end{pmatrix} = M^{-1}\\begin{pmatrix} 7 \\\\ 2 \\end{pmatrix} = \\begin{pmatrix} 3 \\\\ 1 \\end{pmatrix}$.\n\nComputers solve systems of thousands of equations this way. If $\\det M = 0$ there's no unique solution: the lines are parallel." },
      { type: "practice", skill: "matrix-solve", count: 5, level: 2 },
    ],
  },
  {
    id: "matrix-transformations", title: "Matrices as transformations", blurb: "The columns tell you everything.",
    concepts: ["matrices"], skills: ["matrix-transform"],
    cards: [
      { type: "explain", title: "Where do i and j go?", body: "A $2 \\times 2$ matrix moves every point: $\\begin{pmatrix} x \\\\ y \\end{pmatrix} \\mapsto M\\begin{pmatrix} x \\\\ y \\end{pmatrix}$.\n\nThe **first column** is where $(1, 0)$ lands; the **second column** is where $(0, 1)$ lands. That's enough to picture the whole transformation.\n\n- $\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$: rotate $90°$ anticlockwise.\n- $\\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}$: reflect in the $x$-axis.\n- $\\begin{pmatrix} k & 0 \\\\ 0 & k \\end{pmatrix}$: enlarge by scale factor $k$." },
      { type: "explore", title: "Rotation by 90°", body: "$\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$ turns the dashed triangle a quarter turn anticlockwise about the origin.", widget: { kind: "grid", range: 4, paths: [{ pts: [[0, 0], [3, 0], [0, 1]], closed: true, dashed: true, label: "before" }, { pts: [[0, 0], [0, 3], [-1, 0]], closed: true, label: "after" }] } },
      { type: "practice", skill: "matrix-transform", count: 3, level: 1 },
      { type: "practice", skill: "matrix-transform", count: 3, level: 2 },
    ],
  },
  {
    id: "determinant-3x3", title: "3×3 determinants", blurb: "Expand along the top row.",
    concepts: ["matrices"], skills: ["det-3x3"],
    cards: [
      { type: "explain", title: "Plus, minus, plus", body: "$$\\det\\begin{pmatrix} a & b & c \\\\ d & e & f \\\\ g & h & i \\end{pmatrix} = a(ei - fh) - b(di - fg) + c(dh - eg)$$\n\nFor each top-row entry, cover its row and column; the $2 \\times 2$ determinant left over is its **minor**. Signs alternate $+\\ -\\ +$.\n\nIt's the **volume** scale factor in 3D. The cross product formula is the same pattern with $\\mathbf{i}, \\mathbf{j}, \\mathbf{k}$ in the top row." },
      { type: "practice", skill: "det-3x3", count: 3, level: 1 },
      { type: "practice", skill: "det-3x3", count: 2, level: 2 },
    ],
  },
  /* ---------- Conic sections ---------- */
  {
    id: "parabolas", title: "Parabolas", blurb: "Focus and directrix.",
    concepts: ["conics"], skills: ["parabola"],
    cards: [
      { type: "discover", title: "Slicing a cone", body: "Cut a cone with a flat plane and you get a **conic section**: a circle, ellipse, parabola or hyperbola, depending on the angle of the cut. The Greeks studied them for fun; 1 800 years later Kepler found the planets move along them." },
      { type: "explain", title: "y² = 4ax", body: "A parabola is every point the same distance from a point (the **focus**) and a line (the **directrix**).\n\n$$y^2 = 4ax$$\n\nhas focus $(a, 0)$ and directrix $x = -a$.\n\nA satellite dish is a parabola: every incoming signal bounces off and passes through the focus, where the receiver sits." },
      { type: "explore", title: "y² = 8x", body: "Here $4a = 8$, so $a = 2$: focus $(2, 0)$, directrix $x = -2$.", widget: { kind: "grid", range: 6, paths: parabola(2, "x", 6), lines: [], points: [{ x: 2, y: 0, label: "focus" }] } },
      { type: "practice", skill: "parabola", count: 3, level: 1 },
      { type: "practice", skill: "parabola", count: 3, level: 2 },
    ],
  },
  {
    id: "ellipses", title: "Ellipses", blurb: "A stretched circle.",
    concepts: ["conics"], skills: ["ellipse"],
    cards: [
      { type: "explain", title: "x²/a² + y²/b² = 1", body: "An ellipse is every point whose distances to two **foci** add up to the same total.\n\n$$\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1 \\quad (a > b)$$\n\n- Crosses the axes at $(\\pm a, 0)$ and $(0, \\pm b)$.\n- Major axis $2a$, minor axis $2b$.\n- Foci at $(\\pm c, 0)$ with $c^2 = a^2 - b^2$.\n- Eccentricity $e = \\frac{c}{a}$, between 0 (circle) and 1 (very stretched)." },
      { type: "explore", title: "x²/25 + y²/9 = 1", body: "$a = 5$, $b = 3$, so $c = \\sqrt{25 - 9} = 4$: foci at $(\\pm 4, 0)$.", widget: { kind: "grid", range: 6, paths: ellipse(5, 3), points: [{ x: 4, y: 0 }, { x: -4, y: 0 }] } },
      { type: "practice", skill: "ellipse", count: 3, level: 1 },
      { type: "practice", skill: "ellipse", count: 3, level: 2 },
    ],
  },
  {
    id: "hyperbolas", title: "Hyperbolas", blurb: "Two branches and two asymptotes.",
    concepts: ["conics"], skills: ["hyperbola"],
    cards: [
      { type: "explain", title: "x²/a² − y²/b² = 1", body: "A hyperbola is every point where the **difference** of distances to two foci is constant.\n\n$$\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$$\n\n- Vertices $(\\pm a, 0)$.\n- Foci $(\\pm c, 0)$ with $c^2 = a^2 + b^2$ (plus this time).\n- Asymptotes $y = \\pm\\frac{b}{a}x$.\n\nThe graph $y = \\frac{1}{x}$ is a hyperbola turned $45°$." },
      { type: "explore", title: "x²/9 − y²/16 = 1", body: "Two branches, each getting closer and closer to the dashed lines $y = \\pm\\frac{4}{3}x$ (the asymptotes) without touching them.", widget: { kind: "grid", range: 7, paths: hyperbola(3, 4, 7) } },
      { type: "practice", skill: "hyperbola", count: 3, level: 1 },
      { type: "practice", skill: "hyperbola", count: 3, level: 2 },
    ],
  },
  {
    id: "orbits-conics", title: "Orbits as conic sections", blurb: "Kepler's first law.",
    concepts: ["conics"], skills: ["orbits"],
    cards: [
      { type: "explain", title: "Gravity draws conics", body: "Newton proved that anything moving under gravity follows a conic, with the star or planet at one **focus**. The eccentricity decides which:\n\n- $e = 0$: circle\n- $0 < e < 1$: ellipse (planets, moons, satellites)\n- $e = 1$: parabola (just escapes)\n- $e > 1$: hyperbola (flies past, never returns)\n\nFor an ellipse with semi-major axis $a$: closest distance $a(1 - e)$, furthest $a(1 + e)$. Earth's $e \\approx 0.017$: nearly a circle." },
      { type: "explore", title: "An elliptical orbit", body: "$e = 0.6$: the star (dot) sits at a focus, not the centre. The planet moves fastest when it's closest.", widget: { kind: "grid", range: 6, paths: ellipse(5, 4), points: [{ x: 3, y: 0, label: "star" }] } },
      { type: "practice", skill: "orbits", count: 3, level: 1 },
      { type: "practice", skill: "orbits", count: 3, level: 2 },
    ],
  },
  /* ---------- Parametric equations ---------- */
  {
    id: "parametric-equations", title: "Parametric equations", blurb: "x and y both depend on t.",
    concepts: ["parametric"], skills: ["parametric"],
    cards: [
      { type: "explain", title: "A third variable", body: "Instead of $y$ in terms of $x$, give both in terms of a **parameter** $t$, often time:\n\n$$x = 2t - 1, \\quad y = t^2$$\n\nEach $t$ gives a point: $t = 0 \\to (-1, 0)$, $t = 2 \\to (3, 4)$.\n\nThis describes motion: where something is **at each moment**, not just the shape of its path." },
      { type: "explore", title: "x = 2t − 1, y = t²", body: "As $t$ runs from $-3$ to $3$ the point traces this parabola.", widget: { kind: "grid", range: 8, paths: [{ pts: param((t) => 2 * t - 1, (t) => t * t, -3, 3) }] } },
      { type: "practice", skill: "parametric", count: 3, level: 1 },
      { type: "practice", skill: "parametric", count: 3, level: 2 },
    ],
  },
  {
    id: "projectile-parametric", title: "Projectile motion in parametric form", blurb: "Across and up, separately.",
    concepts: ["parametric"], skills: ["projectile-param"],
    cards: [
      { type: "explain", title: "Two independent motions", body: "Launch with horizontal speed $u_x$ and vertical speed $u_y$. With $g = 9.8$ m/s²:\n\n$$x = u_x t, \\qquad y = u_y t - 4.9t^2$$\n\n- Horizontally: steady speed (no force sideways).\n- Vertically: gravity slows it, then pulls it back.\n- It lands when $y = 0$: $t = \\frac{u_y}{4.9}$.\n- It's highest halfway through the flight." },
      { type: "explore", title: "x = 4t, y = 9.8t − 4.9t²", body: "Lands at $t = 2$ s, 8 m away. Highest at $t = 1$: $y = 4.9$ m.", widget: { kind: "grid", range: 9, paths: [{ pts: param((t) => 4 * t, (t) => 9.8 * t - 4.9 * t * t, 0, 2) }], points: [{ x: 4, y: 4.9, label: "top" }] } },
      { type: "practice", skill: "projectile-param", count: 3, level: 1 },
      { type: "practice", skill: "projectile-param", count: 3, level: 2 },
    ],
  },
  {
    id: "eliminating-parameter", title: "Eliminating the parameter", blurb: "Back to x and y.",
    concepts: ["parametric"], skills: ["eliminate-param"],
    cards: [
      { type: "explain", title: "Get rid of t", body: "To find the Cartesian equation, make $t$ the subject of one equation and substitute into the other.\n\n$x = t + 2$, $y = t^2$: $t = x - 2$, so $y = (x - 2)^2$.\n\nFor trig parameters, use $\\sin^2 t + \\cos^2 t = 1$: $x = 3\\cos t$, $y = 3\\sin t$ gives $x^2 + y^2 = 9$, a circle." },
      { type: "practice", skill: "eliminate-param", count: 3, level: 1 },
      { type: "practice", skill: "eliminate-param", count: 3, level: 2 },
    ],
  },
  /* ---------- Statistics & probability ---------- */
  {
    id: "averages", title: "Mean, median, mode and range", blurb: "Summing up data.",
    concepts: ["statistics"], skills: ["averages"],
    cards: [
      { type: "explain", title: "Four summaries", body: "- **Mean**: add them all, divide by how many.\n- **Median**: the middle value once they're **in order** (average the middle two if there's an even number).\n- **Mode**: the most common value.\n- **Range**: largest − smallest, a measure of spread.\n\nThe median ignores extreme values; the mean doesn't. One billionaire moves a town's mean income a lot, and its median hardly at all." },
      { type: "practice", skill: "averages", count: 4, level: 1 },
      { type: "practice", skill: "averages", count: 3, level: 2 },
    ],
  },
  {
    id: "standard-deviation", title: "Standard deviation", blurb: "How spread out is the data?",
    concepts: ["statistics"], skills: ["std-dev"],
    cards: [
      { type: "explain", title: "Typical distance from the mean", body: "**Variance** is the mean of the squared distances from the mean:\n\n$$\\sigma^2 = \\frac{\\sum (x - \\bar{x})^2}{n} = \\frac{\\sum x^2}{n} - \\bar{x}^2$$\n\n**Standard deviation** $\\sigma$ is its square root, back in the original units.\n\nFor 2, 4, 6: mean 4, variance $\\frac{4 + 0 + 4}{3} = \\frac{8}{3}$, $\\sigma \\approx 1.6$.\n\nIn experiments, the standard deviation of repeated readings tells you how precise they are." },
      { type: "practice", skill: "std-dev", count: 3, level: 1 },
      { type: "practice", skill: "std-dev", count: 3, level: 2 },
    ],
  },
  {
    id: "basic-probability", title: "Basic probability", blurb: "How likely, from 0 to 1.",
    concepts: ["probability"], skills: ["probability"],
    cards: [
      { type: "explain", title: "Favourable over total", body: "When outcomes are equally likely:\n\n$$P(\\text{event}) = \\frac{\\text{favourable outcomes}}{\\text{total outcomes}}$$\n\n- $P = 0$: impossible. $P = 1$: certain.\n- $P(\\text{not } A) = 1 - P(A)$.\n\nRolling a dice, $P(\\text{even}) = \\frac{3}{6} = \\frac{1}{2}$." },
      { type: "practice", skill: "probability", count: 3, level: 1 },
      { type: "practice", skill: "probability", count: 3, level: 2 },
    ],
  },
  {
    id: "combined-events", title: "Combined events and tree diagrams", blurb: "Multiply along, add down.",
    concepts: ["probability"], skills: ["tree-diagram"],
    cards: [
      { type: "explain", title: "And, or, at least one", body: "A **tree diagram** shows each event as a set of branches.\n\n- Multiply **along** branches for 'A **and** B'.\n- Add the end results of different paths for 'or'.\n- 'At least one' is easiest as $1 - P(\\text{none})$.\n\nWithout replacement, the second set of branches changes: one item is gone. Two reds from 3 red and 2 blue: $\\frac{3}{5} \\times \\frac{2}{4} = \\frac{3}{10}$." },
      { type: "practice", skill: "tree-diagram", count: 3, level: 1 },
      { type: "practice", skill: "tree-diagram", count: 2, level: 2 },
      { type: "practice", skill: "tree-diagram", count: 2, level: 3 },
    ],
  },
  {
    id: "permutations-combinations", title: "Permutations and combinations", blurb: "Counting without listing.",
    concepts: ["probability"], skills: ["perm-comb"],
    cards: [
      { type: "explain", title: "Does order matter?", body: "- Arranging $n$ different things: $n! = n \\times (n - 1) \\times \\cdots \\times 1$.\n- **Permutations** (order matters): choosing $r$ from $n$ in order, $^nP_r = \\frac{n!}{(n - r)!}$.\n- **Combinations** (order doesn't): $\\binom{n}{r} = \\frac{n!}{r!(n - r)!}$.\n\nA race podium is a permutation; a team is a combination. Letters with repeats: divide by the repeats' factorials. GHANA: $\\frac{5!}{2!} = 60$.\n\nIn physics, counting arrangements like this is how entropy is defined." },
      { type: "practice", skill: "perm-comb", count: 3, level: 1 },
      { type: "practice", skill: "perm-comb", count: 2, level: 2 },
      { type: "practice", skill: "perm-comb", count: 2, level: 3 },
    ],
  },
  {
    id: "measurement-uncertainty", title: "Measurement uncertainty", blurb: "No measurement is exact.",
    concepts: ["statistics"], skills: ["uncertainty"],
    cards: [
      { type: "explain", title: "± and how it spreads", body: "$25.0 \\pm 0.5$ cm means the true value is probably between 24.5 and 25.5.\n\n- **Percentage uncertainty** $= \\frac{\\text{uncertainty}}{\\text{value}} \\times 100\\%$: here $2\\%$.\n- Adding **or subtracting** quantities: absolute uncertainties **add**.\n- Multiplying or dividing: percentage uncertainties **add**.\n- Raising to a power $n$: multiply the percentage uncertainty by $n$.\n\nEvery physics practical needs this to judge whether a result agrees with theory." },
      { type: "practice", skill: "uncertainty", count: 3, level: 1 },
      { type: "practice", skill: "uncertainty", count: 3, level: 2 },
    ],
  },
];

export const p7: Module = { id: "p7-precalculus", title: "Phase 7 lessons", description: "", colour: "#5F3DC4", soft: "#F0EBFF", glyph: "[ ]", lessons: L };
