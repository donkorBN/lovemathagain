// The whole curriculum as a knowledge map: levels → subjects, with prerequisite links.
// "live" subjects have lessons in the app; the rest are planned.

export interface Subject { id: string; name: string; level: number; prereqs: string[]; live?: string; topics: string[] }
export interface Level { n: number; name: string; blurb: string }

export const LEVELS: Level[] = [
  { n: 1, name: "Foundations", blurb: "Numbers and how they work." },
  { n: 2, name: "Pre-algebra & algebra", blurb: "Letters, equations and functions." },
  { n: 3, name: "Geometry & trigonometry", blurb: "Shape, space and angles." },
  { n: 4, name: "Precalculus", blurb: "Functions, vectors and matrices." },
  { n: 5, name: "Core university maths", blurb: "Calculus, linear algebra, probability." },
  { n: 6, name: "Advanced mathematics", blurb: "Proof-based mathematics." },
  { n: 7, name: "Frontiers", blurb: "Where research happens." },
];

export const SUBJECTS: Subject[] = [
  { id: "numbers", name: "Understanding numbers", level: 1, prereqs: [], live: "counting-place-value", topics: ["Counting", "Place value", "Comparing", "Rounding", "Number line"] },
  { id: "arithmetic", name: "Arithmetic", level: 1, prereqs: ["numbers"], live: "addition-subtraction", topics: ["Addition", "Subtraction", "Multiplication", "Division", "Order of operations"] },
  { id: "fractions", name: "Fractions, decimals & %", level: 1, prereqs: ["arithmetic"], live: "fractions", topics: ["Fractions", "Equivalence", "Decimals", "Percentages"] },
  { id: "reasoning", name: "Mathematical reasoning", level: 1, prereqs: ["arithmetic"], live: "factors-primes", topics: ["Factors", "Primes", "HCF & LCM", "First proofs"] },
  { id: "integers", name: "Negative numbers", level: 1, prereqs: ["arithmetic"], live: "negative-numbers", topics: ["Number line", "Adding and subtracting", "Multiplying and dividing"] },
  { id: "ratio", name: "Ratio & proportion", level: 1, prereqs: ["fractions"], live: "ratio-proportion", topics: ["Ratios", "Sharing", "Proportion", "Percentage change", "Speed"] },
  { id: "measurement", name: "Measurement & estimation", level: 1, prereqs: ["arithmetic"], live: "measurement-units", topics: ["Units", "Perimeter", "Area", "Estimation"] },
  { id: "intro-algebra", name: "Introduction to algebra", level: 2, prereqs: ["arithmetic", "reasoning"], live: "expressions", topics: ["Variables", "Expressions", "Equations"] },
  { id: "linear", name: "Linear equations & inequalities", level: 2, prereqs: ["intro-algebra", "fractions"], live: "linear-equations", topics: ["Linear equations", "Inequalities", "Simultaneous equations"] },
  { id: "functions", name: "Functions & graphs", level: 2, prereqs: ["linear"], live: "coordinates-straight-lines", topics: ["Coordinates", "Gradient", "Function notation"] },
  { id: "polynomials", name: "Polynomials & quadratics", level: 2, prereqs: ["linear"], live: "polynomials-factorising", topics: ["Factorising", "Quadratic formula", "Parabolas"] },
  { id: "exponents", name: "Exponents, radicals & logs", level: 2, prereqs: ["intro-algebra"], live: "powers-roots", topics: ["Laws of exponents", "Surds", "Logarithms"] },
  { id: "geometry", name: "Geometry", level: 3, prereqs: ["measurement", "reasoning"], live: "lines-angles", topics: ["Angles", "Triangles", "Circles", "Congruence", "Pythagoras"] },
  { id: "trig", name: "Trigonometry", level: 3, prereqs: ["geometry", "functions"], live: "right-angled-trigonometry", topics: ["Sine, cosine, tangent", "Unit circle", "Identities"] },
  { id: "coord-geometry", name: "Coordinate & 3D geometry", level: 3, prereqs: ["geometry", "functions"], topics: ["Distance", "Lines", "Solids"] },
  { id: "advanced-functions", name: "Advanced functions", level: 4, prereqs: ["functions", "polynomials", "exponents"], live: "functions-in-depth", topics: ["Rational functions", "Transformations", "Inverses"] },
  { id: "sequences-series", name: "Sequences & series", level: 4, prereqs: ["exponents"], topics: ["Arithmetic", "Geometric", "Sigma notation"] },
  { id: "complex", name: "Complex numbers", level: 4, prereqs: ["polynomials", "trig"], topics: ["i", "Argand diagram", "Polar form"] },
  { id: "vectors-matrices", name: "Vectors & matrices", level: 4, prereqs: ["coord-geometry"], topics: ["Vectors", "Dot product", "Matrices"] },
  { id: "calculus", name: "Calculus", level: 5, prereqs: ["advanced-functions", "trig", "sequences-series"], topics: ["Limits", "Derivatives", "Integrals"] },
  { id: "multivariable", name: "Multivariable calculus", level: 5, prereqs: ["calculus", "vectors-matrices"], topics: ["Partial derivatives", "Multiple integrals", "Vector calculus"] },
  { id: "linear-algebra", name: "Linear algebra", level: 5, prereqs: ["vectors-matrices"], topics: ["Vector spaces", "Eigenvalues", "Transformations"] },
  { id: "probability", name: "Probability & statistics", level: 5, prereqs: ["fractions", "sequences-series"], topics: ["Probability", "Distributions", "Inference"] },
  { id: "discrete", name: "Discrete maths & logic", level: 5, prereqs: ["reasoning", "intro-algebra"], topics: ["Logic", "Sets", "Counting", "Graphs"] },
  { id: "diff-eq", name: "Differential equations", level: 5, prereqs: ["calculus", "linear-algebra"], topics: ["First order", "Second order", "Systems"] },
  { id: "proofs", name: "Proofs", level: 6, prereqs: ["discrete"], topics: ["Induction", "Contradiction", "Sets and functions"] },
  { id: "real-analysis", name: "Real analysis", level: 6, prereqs: ["proofs", "calculus"], topics: ["Sequences", "Continuity", "Integration"] },
  { id: "complex-analysis", name: "Complex analysis", level: 6, prereqs: ["real-analysis", "complex"], topics: ["Analytic functions", "Contour integrals"] },
  { id: "abstract-algebra", name: "Abstract algebra", level: 6, prereqs: ["proofs", "linear-algebra"], topics: ["Groups", "Rings", "Fields"] },
  { id: "number-theory", name: "Number theory", level: 6, prereqs: ["proofs"], topics: ["Divisibility", "Congruences", "Primes"] },
  { id: "combinatorics", name: "Combinatorics & graph theory", level: 6, prereqs: ["discrete"], topics: ["Counting", "Graphs", "Networks"] },
  { id: "numerical", name: "Numerical analysis & optimisation", level: 6, prereqs: ["calculus", "linear-algebra"], topics: ["Approximation", "Optimisation"] },
  { id: "pde", name: "Partial differential equations", level: 6, prereqs: ["diff-eq", "multivariable"], topics: ["Heat", "Wave", "Laplace"] },
  { id: "topology", name: "Topology", level: 7, prereqs: ["real-analysis"], topics: ["Open sets", "Continuity", "Compactness"] },
  { id: "measure", name: "Measure theory & probability", level: 7, prereqs: ["real-analysis", "probability"], topics: ["Measures", "Integration"] },
  { id: "functional", name: "Functional analysis", level: 7, prereqs: ["real-analysis", "linear-algebra"], topics: ["Banach spaces", "Hilbert spaces"] },
  { id: "diff-geometry", name: "Differential geometry", level: 7, prereqs: ["multivariable", "topology"], topics: ["Curves", "Surfaces", "Manifolds"] },
  { id: "algebraic-geometry", name: "Algebraic geometry", level: 7, prereqs: ["abstract-algebra"], topics: ["Varieties", "Schemes"] },
  { id: "category", name: "Category & set theory", level: 7, prereqs: ["abstract-algebra", "proofs"], topics: ["Categories", "Axioms of sets"] },
  { id: "math-physics", name: "Mathematical physics", level: 7, prereqs: ["pde", "linear-algebra"], topics: ["Mechanics", "Fields", "Quantum"] },
  { id: "information", name: "Information theory", level: 7, prereqs: ["probability"], topics: ["Entropy", "Coding"] },
];

export const PATHWAYS = [
  { id: "pure", name: "Pure mathematics", subjects: ["proofs", "real-analysis", "abstract-algebra", "number-theory", "topology"] },
  { id: "applied", name: "Applied mathematics", subjects: ["calculus", "diff-eq", "numerical", "pde"] },
  { id: "stats", name: "Probability & statistics", subjects: ["probability", "measure", "information"] },
  { id: "discrete", name: "Discrete mathematics", subjects: ["discrete", "combinatorics", "number-theory"] },
  { id: "finance", name: "Mathematical finance", subjects: ["probability", "calculus", "numerical"] },
  { id: "physics", name: "Mathematical physics", subjects: ["calculus", "linear-algebra", "diff-eq", "multivariable", "math-physics"] },
];
