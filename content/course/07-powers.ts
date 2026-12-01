import type { Module } from "@/lib/course/types";

const N = "/notes/02-fractions-decimals-integers/06-powers-roots";

export const powers: Module = {
  id: "powers",
  title: "Powers & Roots",
  description: "Repeated multiplication, square roots, the laws of exponents and standard form.",
  colour: "#9C36B5",
  soft: "#F8E8FB",
  glyph: "x²",
  lessons: [
    {
      id: "powers", title: "Powers", blurb: "Repeated multiplication, written short.",
      concepts: ["powers"], skills: ["power"], notes: `${N}/01-exponents-powers/`,
      cards: [
        { type: "discover", title: "Fold it again", body: "Fold a sheet of paper in half: 2 layers. Fold again: 4. Again: 8.\n\nAfter 10 folds you'd have $2 \\times 2 \\times 2 \\times 2 \\times 2 \\times 2 \\times 2 \\times 2 \\times 2 \\times 2 = 1\\,024$ layers. Mathematicians write that as $2^{10}$." },
        { type: "explain", title: "Base and exponent", body: "$$5^3 = 5 \\times 5 \\times 5 = 125$$\n\n- The **base** (5) is the number being multiplied.\n- The **exponent** or **power** (3) says how many copies.\n\n$x^2$ is \"$x$ squared\" and $x^3$ is \"$x$ cubed\".\n\nCareful: $5^3$ is **not** $5 \\times 3$." },
        { type: "example", problem: "Work out $3^4$.", steps: ["Four copies of 3: $3 \\times 3 \\times 3 \\times 3$.", "$3 \\times 3 = 9$, $9 \\times 3 = 27$, $27 \\times 3 = 81$.", "Answer: $81$."] },
        { type: "question", q: { kind: "mcq", concept: "powers", prompt: "What is $2^5$?", options: [{ text: "$32$", correct: true }, { text: "$10$", why: "$2^5$ is five 2s multiplied, not $2 \\times 5$." }, { text: "$25$", why: "That's $5^2$. The base and exponent have swapped." }], explain: "$2 \\times 2 \\times 2 \\times 2 \\times 2 = 32$." } },
        { type: "practice", skill: "power", count: 5, level: 1 },
        { type: "explain", title: "Powers of 10", body: "$10^2 = 100$, $10^3 = 1\\,000$, $10^6 = 1\\,000\\,000$.\n\nThe exponent counts the zeros. Scientists use this constantly." },
        { type: "practice", skill: "power", count: 3, level: 2 },
        { type: "continue", body: "Next: undoing a square with a square root." },
      ],
    },
    {
      id: "square-roots", title: "Squares and roots", blurb: "What number times itself makes this?",
      concepts: ["roots", "powers"], skills: ["root"], notes: `${N}/02-squares-and-square-roots/`,
      cards: [
        { type: "discover", title: "Square numbers are squares", body: "Arrange 25 dots into rows and columns of the same length and you get a perfect square: 5 by 5.\n\nThat's why $5^2$ is called \"5 squared\"." },
        { type: "explore", title: "A 5 by 5 square", body: "Tap the dots to count them.", widget: { kind: "array", rows: 5, cols: 5, interactive: true } },
        { type: "explain", title: "Square roots", body: "The **square root** undoes squaring. It asks: *what number, times itself, makes this?*\n\n$$\\sqrt{49} = 7 \\quad \\text{because} \\quad 7 \\times 7 = 49$$\n\nLearn the squares up to $15^2 = 225$. They come up everywhere.\n\nNumbers that aren't perfect squares have roots between whole numbers: $\\sqrt{50}$ is just over 7." },
        { type: "question", q: { kind: "numeric", concept: "roots", prompt: "Work out $\\sqrt{81}$", answer: 9, mistakes: [{ value: 40.5, why: "Square rooting isn't halving. What times itself makes 81?" }], explain: "$9 \\times 9 = 81$, so $\\sqrt{81} = 9$." } },
        { type: "practice", skill: "root", count: 5, level: 1 },
        { type: "explain", title: "Cube roots", body: "The **cube root** undoes cubing: $\\sqrt[3]{64} = 4$ because $4 \\times 4 \\times 4 = 64$.\n\nCube roots of negatives work too: $\\sqrt[3]{-8} = -2$." },
        { type: "practice", skill: "root", count: 3, level: 3 },
        { type: "apply", title: "A square plot", body: "A square plot of land has an area of $144$ m².", q: { kind: "numeric", concept: "roots", prompt: "How long is each side?", answer: 12, unit: "m", mistakes: [{ value: 36, why: "That's $144 \\div 4$. The area is side × side, so take the square root." }], explain: "Side × side = 144, so side $= \\sqrt{144} = 12$ m." } },
        { type: "continue", body: "Next: the laws of exponents, shortcuts for working with powers." },
      ],
    },
    {
      id: "index-laws", title: "Laws of exponents", blurb: "Add, subtract, multiply the powers.",
      concepts: ["index-laws"], skills: ["index-law"], notes: `${N}/04-laws-of-exponents-i-multiply-and-divide/`,
      cards: [
        { type: "discover", title: "Count the copies", body: "$$2^3 \\times 2^4 = (2 \\times 2 \\times 2) \\times (2 \\times 2 \\times 2 \\times 2)$$\n\nThat's seven 2s: $2^7$. You didn't need to work anything out. You just added $3 + 4$." },
        { type: "explain", title: "Three laws", body: "For the **same base**:\n\n- Multiply → **add** the powers: $a^m \\times a^n = a^{m+n}$\n- Divide → **subtract** the powers: $a^m \\div a^n = a^{m-n}$\n- Power of a power → **multiply**: $(a^m)^n = a^{mn}$\n\nThey work for letters too: $x^5 \\times x^2 = x^7$." },
        { type: "question", q: { kind: "numeric", concept: "index-laws", prompt: "$5^8 \\div 5^3 = 5^{\\square}$. What goes in the box?", answer: 5, mistakes: [{ value: 11, why: "Dividing subtracts the powers." }], explain: "$8 - 3 = 5$, so $5^5$." } },
        { type: "practice", skill: "index-law", count: 6, level: 2 },
        { type: "explain", title: "Zero and negative powers", body: "$\\frac{3^4}{3^4} = 1$, but the law says $3^{4-4} = 3^0$. So **anything to the power 0 is 1**.\n\nAnd $\\frac{2^3}{2^5} = 2^{-2} = \\frac{1}{2^2} = \\frac{1}{4}$. A **negative power means one over**: $a^{-n} = \\frac{1}{a^n}$." },
        { type: "question", q: { kind: "mcq", concept: "index-laws", prompt: "What is $4^{-1}$?", options: [{ text: "$\\frac{1}{4}$", correct: true }, { text: "$-4$", why: "A negative power doesn't make the number negative. It means one over." }, { text: "$0$", why: "That's not it: $4^{-1} = \\frac{1}{4^1}$." }], explain: "$4^{-1} = \\frac{1}{4}$." } },
        { type: "practice", skill: "index-law", count: 3, level: 3 },
        { type: "continue", body: "Next: standard form, how scientists write huge and tiny numbers." },
      ],
    },
    {
      id: "standard-form", title: "Standard form", blurb: "Write the size of the universe in a few symbols.",
      concepts: ["standard-form"], skills: ["standard-form"], notes: `${N}/06-scientific-standard-notation/`,
      cards: [
        { type: "discover", title: "Too many zeros", body: "The Sun is about $150\\,000\\,000\\,000$ m away. A hydrogen atom is about $0.000\\,000\\,000\\,1$ m across.\n\nScientists write these as $1.5 \\times 10^{11}$ and $1 \\times 10^{-10}$. Much easier to read, and impossible to miscount." },
        { type: "explain", title: "A × 10ⁿ", body: "A number in **standard form** is\n\n$$A \\times 10^n$$\n\nwhere $A$ is at least 1 and less than 10.\n\n- Big numbers have a **positive** power: $45\\,000 = 4.5 \\times 10^4$\n- Numbers below 1 have a **negative** power: $0.003\\,2 = 3.2 \\times 10^{-3}$\n\nThe power counts how many places the decimal point moves." },
        { type: "example", problem: "Write $6\\,200\\,000$ in standard form.", steps: ["Put the point after the first digit: $6.2$.", "To get from $6.2$ back to $6\\,200\\,000$, the point moves 6 places right.", "Answer: $6.2 \\times 10^6$."] },
        { type: "question", q: { kind: "mcq", concept: "standard-form", prompt: "Which of these is in standard form?", options: [{ text: "$7.3 \\times 10^{5}$", correct: true }, { text: "$73 \\times 10^{4}$", why: "The front number must be less than 10." }, { text: "$0.73 \\times 10^{6}$", why: "The front number must be at least 1." }], explain: "Only $7.3$ is between 1 and 10." } },
        { type: "practice", skill: "standard-form", count: 6, level: 2 },
        { type: "apply", title: "Speed of light", body: "Light travels $3 \\times 10^8$ m every second. Multiply the front numbers and add the powers.", q: { kind: "mcq", concept: "standard-form", prompt: "How far does light travel in $5 \\times 10^2$ seconds?", options: [{ text: "$1.5 \\times 10^{11}$ m", correct: true }, { text: "$15 \\times 10^{16}$ m", why: "Add the powers ($8 + 2$), don't multiply them. And 15 needs to become $1.5 \\times 10$." }, { text: "$8 \\times 10^{10}$ m", why: "Multiply the front numbers: $3 \\times 5$, not $3 + 5$." }], explain: "$3 \\times 5 = 15$, $10^8 \\times 10^2 = 10^{10}$. $15 \\times 10^{10} = 1.5 \\times 10^{11}$ m, roughly the distance to the Sun." } },
        { type: "continue", body: "Next module: ratio and proportion, the maths of recipes, maps and speed." },
      ],
    },
  ],
};
