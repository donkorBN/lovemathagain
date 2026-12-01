import type { Lesson, Module } from "@/lib/course/types";

// Phase 2 lessons that fill out the curriculum. Placement on the path: content/course/placement.ts.
const L: Lesson[] = [
  /* ---------- Fractions ---------- */
  {
    id: "fractions-number-line", title: "Fractions on a number line", blurb: "Fractions are numbers with a place.",
    concepts: ["fractions"], skills: ["frac-numberline"],
    cards: [
      { type: "discover", title: "Between the whole numbers", body: "A fraction isn't only a slice of pizza. It's a **number**, and every number has a spot on the number line. $\\frac{3}{4}$ sits three quarters of the way from 0 to 1. $\\frac{5}{4}$ sits a quarter past 1." },
      { type: "explain", title: "Split, then count", body: "To place $\\frac{a}{b}$:\n\n- Split each whole (0 to 1, 1 to 2…) into **$b$ equal gaps**.\n- Count **$a$ gaps** from 0.\n\nIf $a$ is bigger than $b$, you go past 1. That's why $\\frac{7}{4} = 1\\frac{3}{4}$." },
      { type: "explore", title: "Quarters", body: "Each whole is split into 4. The marks are $\\frac{1}{4}, \\frac{2}{4}, \\frac{3}{4}, 1, \\frac{5}{4}, \\ldots$", widget: { kind: "numberline", min: 0, max: 2, step: 0.25, labelEvery: 1, points: [0.75, 1.25] } },
      { type: "practice", skill: "frac-numberline", count: 4, level: 1 },
      { type: "practice", skill: "frac-numberline", count: 3, level: 2 },
    ],
  },
  {
    id: "simplifying-fractions", title: "Simplifying fractions", blurb: "Same amount, smallest numbers.",
    concepts: ["equivalent-fractions"], skills: ["frac-simplify"],
    cards: [
      { type: "explain", title: "Divide top and bottom", body: "A fraction is in **simplest form** when the top and bottom share no factor except 1.\n\nTo simplify, divide both by a common factor. Dividing by the **HCF** does it in one step:\n\n$$\\frac{18}{24} \\xrightarrow{\\div 6} \\frac{3}{4}$$\n\nIf you use a smaller factor first, keep going: $\\frac{18}{24} \\to \\frac{9}{12} \\to \\frac{3}{4}$." },
      { type: "explore", title: "Same amount", body: "$\\frac{6}{8}$ and $\\frac{3}{4}$ shade exactly the same length.", widget: { kind: "fraction", parts: 8, shaded: 6, compare: { parts: 4, shaded: 3 } } },
      { type: "question", q: { kind: "mcq", concept: "equivalent-fractions", prompt: "Simplify $\\frac{15}{35}$ fully.", options: [{ text: "$\\frac{3}{7}$", correct: true }, { text: "$\\frac{5}{7}$", why: "15 ÷ 5 is 3, not 5." }, { text: "$\\frac{1}{20}$", why: "Divide, don't subtract." }], explain: "HCF is 5: $\\frac{15 \\div 5}{35 \\div 5} = \\frac{3}{7}$." } },
      { type: "practice", skill: "frac-simplify", count: 5, level: 2 },
    ],
  },
  {
    id: "comparing-fractions", title: "Comparing fractions", blurb: "Make the bottoms match.",
    concepts: ["compare-fractions"], skills: ["fraction-compare"],
    cards: [
      { type: "explain", title: "Three ways", body: "- **Same denominator**: compare the tops. $\\frac{5}{9} > \\frac{4}{9}$.\n- **Same numerator**: the **smaller** bottom is bigger. $\\frac{3}{5} > \\frac{3}{8}$, because fifths are bigger pieces than eighths.\n- **Otherwise**: rewrite both over a common denominator. $\\frac{2}{3} = \\frac{8}{12}$ and $\\frac{3}{4} = \\frac{9}{12}$, so $\\frac{3}{4}$ is bigger.\n\nOr turn both into decimals: $0.667$ vs $0.75$." },
      { type: "explore", title: "Two thirds vs three quarters", body: "The second bar is a little longer.", widget: { kind: "fraction", parts: 3, shaded: 2, compare: { parts: 4, shaded: 3 } } },
      { type: "question", q: { kind: "order", concept: "compare-fractions", prompt: "Put these in order, smallest first.", items: ["$\\frac{1}{3}$", "$\\frac{1}{2}$", "$\\frac{5}{8}$", "$\\frac{3}{4}$"], label: ["smallest", "largest"], explain: "As 24ths: $\\frac{8}{24}, \\frac{12}{24}, \\frac{15}{24}, \\frac{18}{24}$." } },
      { type: "practice", skill: "fraction-compare", count: 5, level: 2 },
    ],
  },
  {
    id: "improper-mixed", title: "Improper fractions and mixed numbers", blurb: "Two ways to write more than one.",
    concepts: ["fractions"], skills: ["frac-improper"],
    cards: [
      { type: "explain", title: "Converting", body: "An **improper fraction** has a top bigger than its bottom: $\\frac{11}{4}$. A **mixed number** writes it as wholes plus a fraction: $2\\frac{3}{4}$.\n\n- **Improper → mixed**: divide. $11 \\div 4 = 2$ remainder 3, so $2\\frac{3}{4}$.\n- **Mixed → improper**: multiply and add. $2 \\times 4 + 3 = 11$, so $\\frac{11}{4}$.\n\nUse mixed numbers to give answers; use improper fractions to calculate." },
      { type: "explore", title: "Eleven quarters", body: "Two full bars (8 quarters) and 3 quarters more.", widget: { kind: "fraction", parts: 4, shaded: 3 } },
      { type: "practice", skill: "frac-improper", count: 6, level: 2 },
    ],
  },
  {
    id: "adding-same-denominator", title: "Adding fractions with the same denominator", blurb: "Add the tops, keep the bottom.",
    concepts: ["fractions"], skills: ["frac-add"],
    cards: [
      { type: "explain", title: "Counting pieces", body: "$\\frac{2}{7} + \\frac{3}{7}$ is 2 sevenths plus 3 sevenths: **5 sevenths**.\n\n$$\\frac{2}{7} + \\frac{3}{7} = \\frac{5}{7}$$\n\nThe denominator names the size of the pieces, so it **doesn't change**. Adding the bottoms ($\\frac{5}{14}$) would make the pieces smaller, which makes no sense." },
      { type: "explore", title: "2/7 + 3/7", body: "Five of the seven pieces.", widget: { kind: "fraction", parts: 7, shaded: 5 } },
      { type: "practice", skill: "frac-add", count: 6, level: 1 },
    ],
  },
  {
    id: "adding-unlike-fractions", title: "Adding and subtracting unlike fractions", blurb: "Common denominator first.",
    concepts: ["fractions"], skills: ["frac-add"],
    cards: [
      { type: "explain", title: "Make the pieces match", body: "You can't add thirds to quarters directly; the pieces are different sizes. Change both to **twelfths** (the LCM of 3 and 4):\n\n$$\\frac{1}{3} + \\frac{1}{4} = \\frac{4}{12} + \\frac{3}{12} = \\frac{7}{12}$$\n\nSteps: find a common denominator (the LCM), convert each fraction, add or subtract the tops, simplify." },
      { type: "question", q: { kind: "mcq", concept: "fractions", prompt: "$\\frac{5}{6} - \\frac{1}{4}$", options: [{ text: "$\\frac{7}{12}$", correct: true }, { text: "$\\frac{4}{2}$", why: "Don't subtract the bottoms. Use a common denominator: twelfths." }, { text: "$\\frac{1}{3}$", why: "Convert both fractions to twelfths first." }], explain: "$\\frac{10}{12} - \\frac{3}{12} = \\frac{7}{12}$." } },
      { type: "practice", skill: "frac-add", count: 6, level: 2 },
    ],
  },
  {
    id: "mixed-number-sums", title: "Adding and subtracting mixed numbers", blurb: "Wholes and parts, or go improper.",
    concepts: ["fractions"], skills: ["frac-mixed"],
    cards: [
      { type: "explain", title: "Two methods", body: "**Wholes and parts:** $2\\frac{1}{3} + 1\\frac{1}{2} = 3 + \\frac{5}{6} = 3\\frac{5}{6}$.\n\n**Improper fractions:** $3\\frac{1}{4} - 1\\frac{2}{3} = \\frac{13}{4} - \\frac{5}{3} = \\frac{39}{12} - \\frac{20}{12} = \\frac{19}{12} = 1\\frac{7}{12}$.\n\nThe improper method avoids borrowing, so it's safer for subtraction." },
      { type: "practice", skill: "frac-mixed", count: 5, level: 2 },
    ],
  },
  {
    id: "multiplying-fractions", title: "Multiplying fractions", blurb: "Tops times tops, bottoms times bottoms.",
    concepts: ["fractions"], skills: ["frac-multiply"],
    cards: [
      { type: "explain", title: "Straight across", body: "$$\\frac{2}{3} \\times \\frac{4}{5} = \\frac{2 \\times 4}{3 \\times 5} = \\frac{8}{15}$$\n\n$\\times$ means **of**: $\\frac{1}{2} \\times \\frac{1}{3}$ is half of a third, which is a sixth. That's why multiplying by a fraction less than 1 makes things **smaller**.\n\nWhole numbers go over 1: $5 \\times \\frac{3}{4} = \\frac{15}{4} = 3\\frac{3}{4}$. Mixed numbers: convert to improper first." },
      { type: "question", q: { kind: "mcq", concept: "fractions", prompt: "$\\frac{3}{4} \\times \\frac{2}{9}$", options: [{ text: "$\\frac{1}{6}$", correct: true }, { text: "$\\frac{5}{13}$", why: "That's adding tops and bottoms. Multiply them." }, { text: "$\\frac{27}{8}$", why: "That's dividing. Here, multiply straight across." }], explain: "$\\frac{6}{36} = \\frac{1}{6}$." } },
      { type: "practice", skill: "frac-multiply", count: 6, level: 2 },
    ],
  },
  {
    id: "dividing-fractions", title: "Dividing fractions", blurb: "Keep, change, flip.",
    concepts: ["fractions"], skills: ["frac-divide"],
    cards: [
      { type: "discover", title: "How many halves in 3?", body: "Six. And $3 \\div \\frac{1}{2} = 3 \\times 2 = 6$. Dividing by a half is the same as doubling." },
      { type: "explain", title: "Keep, change, flip", body: "Keep the first fraction, change $\\div$ to $\\times$, flip the second:\n\n$$\\frac{2}{3} \\div \\frac{4}{5} = \\frac{2}{3} \\times \\frac{5}{4} = \\frac{10}{12} = \\frac{5}{6}$$\n\nThe flipped fraction is the **reciprocal**. Only flip the second one." },
      { type: "practice", skill: "frac-divide", count: 6, level: 2 },
    ],
  },
  {
    id: "fraction-word-problems", title: "Fraction word problems", blurb: "Of what? Of the whole, or of what's left?",
    concepts: ["fraction-of-amount"], skills: ["frac-word"],
    cards: [
      { type: "explain", title: "Read carefully", body: "- \"$\\frac{3}{5}$ of 40\" → find a fraction of an amount: $40 \\div 5 \\times 3 = 24$.\n- \"$\\frac{3}{5}$ of a number is 24\" → work backwards: $24 \\div 3 \\times 5 = 40$.\n- \"$\\frac{1}{4}$ **of what's left**\" → find the remainder first, then take the fraction of that.\n\nAlways ask: a fraction **of what**?" },
      { type: "practice", skill: "frac-word", count: 6, level: 2 },
    ],
  },
  /* ---------- Decimals ---------- */
  {
    id: "comparing-rounding-decimals", title: "Comparing and rounding decimals", blurb: "Is 0.7 or 0.65 bigger?",
    concepts: ["decimals"], skills: ["dec-compare", "dec-round"],
    cards: [
      { type: "discover", title: "A common trap", body: "Many people say $0.65 > 0.7$ \"because 65 is bigger than 7\". But $0.7 = 0.70$: seventy hundredths beats sixty-five hundredths." },
      { type: "explain", title: "Line up the points", body: "**Comparing:** line up the decimal points, pad with zeros, compare from the left.\n\n**Rounding:** keep the digits you want, look at the **next** digit: 5 or more rounds up.\n\n$3.476$ to 1 d.p. is $3.5$; to 2 d.p. is $3.48$. And $2.97$ to 1 d.p. is $3.0$ (keep the zero: it shows the accuracy)." },
      { type: "practice", skill: "dec-compare", count: 4, level: 1 },
      { type: "practice", skill: "dec-round", count: 4, level: 2 },
    ],
  },
  {
    id: "adding-decimals", title: "Adding and subtracting decimals", blurb: "Line up the points.",
    concepts: ["decimals"], skills: ["dec-add-sub"],
    cards: [
      { type: "explain", title: "Points in a column", body: "Line up the **decimal points** (not the right-hand edges), fill gaps with zeros, then add or subtract as usual:\n\n$$\\begin{array}{r} 12.40 \\\\ +\\ 3.75 \\\\ \\hline 16.15 \\end{array}$$\n\nWhole numbers have a hidden point: $7 = 7.00$." },
      { type: "practice", skill: "dec-add-sub", count: 6, level: 2 },
    ],
  },
  {
    id: "multiplying-decimals", title: "Multiplying decimals", blurb: "Ignore the points, then count them back.",
    concepts: ["decimals"], skills: ["dec-multiply"],
    cards: [
      { type: "explain", title: "Count decimal places", body: "Multiply as if there were no points, then give the answer as many decimal places as the two numbers have **together**.\n\n$0.3 \\times 0.4$: $3 \\times 4 = 12$, two decimal places in total → $0.12$.\n\nWhy? $0.3 \\times 0.4 = \\frac{3}{10} \\times \\frac{4}{10} = \\frac{12}{100}$." },
      { type: "practice", skill: "dec-multiply", count: 6, level: 2 },
    ],
  },
  {
    id: "dividing-decimals", title: "Dividing decimals", blurb: "Make the divisor a whole number.",
    concepts: ["decimals"], skills: ["dec-divide"],
    cards: [
      { type: "explain", title: "Shift both", body: "To divide by a decimal, multiply **both** numbers by 10, 100 or 1000 until you're dividing by a whole number. The answer doesn't change:\n\n$$4.8 \\div 0.6 = 48 \\div 6 = 8$$\n\nDividing by a number less than 1 makes the answer **bigger**: there are 8 lots of 0.6 in 4.8." },
      { type: "practice", skill: "dec-divide", count: 3, level: 1 },
      { type: "practice", skill: "dec-divide", count: 3, level: 2 },
    ],
  },
  {
    id: "fractions-to-decimals", title: "Converting fractions and decimals", blurb: "A fraction is a division.",
    concepts: ["decimals"], skills: ["frac-to-dec"],
    cards: [
      { type: "explain", title: "Both directions", body: "- **Fraction → decimal**: divide the top by the bottom. $\\frac{3}{8} = 3 \\div 8 = 0.375$.\n- **Decimal → fraction**: read the place value. $0.45 = \\frac{45}{100} = \\frac{9}{20}$.\n\nWorth knowing by heart: $\\frac{1}{2} = 0.5$, $\\frac{1}{4} = 0.25$, $\\frac{3}{4} = 0.75$, $\\frac{1}{5} = 0.2$, $\\frac{1}{8} = 0.125$." },
      { type: "practice", skill: "frac-to-dec", count: 4, level: 1 },
      { type: "practice", skill: "frac-to-dec", count: 3, level: 2 },
    ],
  },
  {
    id: "recurring-decimals", title: "Recurring decimals", blurb: "Decimals that never stop.",
    concepts: ["decimals"], skills: ["recurring"],
    cards: [
      { type: "explain", title: "Dot notation", body: "$\\frac{1}{3} = 0.333\\ldots$ The 3s go on forever. Write it with a dot: $0.\\dot{3}$.\n\nWhen a block repeats, dot its first and last digits: $\\frac{1}{11} = 0.090909\\ldots = 0.\\dot{0}\\dot{9}$.\n\nA simplified fraction gives a **terminating** decimal only if its denominator's prime factors are just 2s and 5s. Anything else (3, 7, 11…) recurs." },
      { type: "practice", skill: "recurring", count: 5, level: 2 },
    ],
  },
  {
    id: "decimal-word-problems", title: "Decimal word problems", blurb: "Money, measures and change.",
    concepts: ["decimals"], skills: ["dec-word"],
    cards: [
      { type: "explain", title: "Money has two decimal places", body: "Give money to **2 decimal places**: GH₵ 7.50, not 7.5. Estimate first: if 6 items at about GH₵ 15 come to GH₵ 900, the point has slipped." },
      { type: "practice", skill: "dec-word", count: 6, level: 2 },
    ],
  },
  /* ---------- Percentages ---------- */
  {
    id: "percent-conversions", title: "Percent, fraction and decimal", blurb: "Three outfits, one number.",
    concepts: ["percentages"], skills: ["pct-convert"],
    cards: [
      { type: "explain", title: "Switching", body: "- Percent → decimal: $\\div 100$. $7\\% = 0.07$ (not 0.7!).\n- Decimal → percent: $\\times 100$. $0.125 = 12.5\\%$.\n- Percent → fraction: over 100, simplify. $35\\% = \\frac{35}{100} = \\frac{7}{20}$.\n- Fraction → percent: make it out of 100, or divide then $\\times 100$. $\\frac{3}{8} = 0.375 = 37.5\\%$." },
      { type: "practice", skill: "pct-convert", count: 6, level: 2 },
    ],
  },
  {
    id: "percent-of-amount", title: "Percentage of a quantity", blurb: "10%, then build.",
    concepts: ["percentages"], skills: ["pct-of-amount"],
    cards: [
      { type: "explain", title: "Two methods", body: "**Build from 10% and 1%:** 15% of 240: 10% = 24, 5% = 12, total 36.\n\n**Multiply by the decimal:** $15\\% = 0.15$, $0.15 \\times 240 = 36$. Best for awkward percentages like 17.5%.\n\nMore than 100% is fine: 120% of 50 is 60." },
      { type: "practice", skill: "pct-of-amount", count: 4, level: 1 },
      { type: "practice", skill: "pct-of-amount", count: 3, level: 2 },
    ],
  },
  {
    id: "reverse-percentages", title: "Reverse percentages", blurb: "Find the original price.",
    concepts: ["percent-change"], skills: ["reverse-percent"],
    cards: [
      { type: "discover", title: "The classic mistake", body: "A shirt costs GH₵ 120 after 20% off. Most people add 20% of 120 back and say GH₵ 144. Wrong: the 20% was taken from the **original**, not from 120." },
      { type: "explain", title: "Divide by the multiplier", body: "After 20% off, the sale price is **80%** of the original. So\n\n$$\\text{original} = 120 \\div 0.8 = 150$$\n\nCheck: 20% of 150 is 30, and $150 - 30 = 120$ ✓\n\nGoing forwards you multiply by the multiplier; going backwards you **divide**." },
      { type: "practice", skill: "reverse-percent", count: 6, level: 2 },
    ],
  },
  {
    id: "simple-interest", title: "Simple interest", blurb: "The same interest every year.",
    concepts: ["percentages"], skills: ["simple-interest"],
    cards: [
      { type: "explain", title: "The formula", body: "With **simple interest** you earn the same amount each year, worked out on the original sum:\n\n$$I = \\frac{P \\times R \\times T}{100}$$\n\n$P$ is the principal (amount invested), $R$ the rate (% per year), $T$ the time in years. The total at the end is $A = P + I$.\n\nGH₵ 2 000 at 5% for 3 years: $I = \\frac{2000 \\times 5 \\times 3}{100} = 300$." },
      { type: "practice", skill: "simple-interest", count: 5, level: 2 },
    ],
  },
  {
    id: "compound-interest", title: "Compound interest", blurb: "Interest on the interest.",
    concepts: ["percentages"], skills: ["compound-interest"],
    cards: [
      { type: "explain", title: "Snowballing", body: "With **compound interest**, each year's interest is added on, and next year's interest is worked out on the new total.\n\nGH₵ 1 000 at 10%: 1 100 after a year, 1 210 after two, 1 331 after three. Each year multiplies by $1.1$:\n\n$$A = P \\left(1 + \\frac{R}{100}\\right)^n$$\n\nThe same formula with a multiplier below 1 models **depreciation**: a GH₵ 50 000 car losing 20% a year is worth $50\\,000 \\times 0.8^2 = 32\\,000$ after 2 years." },
      { type: "practice", skill: "compound-interest", count: 5, level: 2 },
    ],
  },
  /* ---------- Ratio & proportion ---------- */
  {
    id: "unit-rates", title: "Rates and unit rates", blurb: "Price per one.",
    concepts: ["proportion"], skills: ["unit-rate"],
    cards: [
      { type: "explain", title: "Per one", body: "A **rate** compares quantities with different units: cedis per kg, km per hour. A **unit rate** is the amount for **one**.\n\nTo find the best buy, work out the price per kg (or per litre) for each, and pick the lowest.\n\n3 kg for GH₵ 15 is GH₵ 5/kg. 4 kg for GH₵ 22 is GH₵ 5.50/kg. The smaller bag wins." },
      { type: "practice", skill: "unit-rate", count: 5, level: 2 },
    ],
  },
  {
    id: "inverse-proportion", title: "Inverse proportion", blurb: "More workers, less time.",
    concepts: ["proportion"], skills: ["inverse-proportion"],
    cards: [
      { type: "explain", title: "The product stays fixed", body: "In **inverse proportion**, when one quantity doubles, the other halves. Their **product** stays the same.\n\n4 workers take 6 days: that's $4 \\times 6 = 24$ worker-days of work. 8 workers take $24 \\div 8 = 3$ days.\n\nAs a formula: $y = \\frac{k}{x}$." },
      { type: "practice", skill: "inverse-proportion", count: 5, level: 2 },
    ],
  },
  {
    id: "scale-drawings", title: "Scale drawings and maps", blurb: "1 cm on paper, so far in real life.",
    concepts: ["ratio"], skills: ["scale"],
    cards: [
      { type: "explain", title: "Reading a scale", body: "A map scale of $1 : 50\\,000$ means 1 cm on the map is 50 000 cm in real life.\n\n- Map → real: **multiply** by the scale.\n- Real → map: **divide**.\n\nThen convert units: $100\\,000$ cm $= 1$ km. So 7 cm on a $1 : 50\\,000$ map is $350\\,000$ cm $= 3.5$ km." },
      { type: "practice", skill: "scale", count: 5, level: 2 },
    ],
  },
  /* ---------- Negative numbers ---------- */
  {
    id: "negatives-order-of-operations", title: "Order of operations with negatives", blurb: "Same order, careful signs.",
    concepts: ["integer-multiply"], skills: ["neg-order-ops"],
    cards: [
      { type: "explain", title: "BODMAS still rules", body: "Brackets, then powers, then × and ÷, then + and −. The new danger is signs:\n\n- $(-3)^2 = 9$, but $-3^2 = -9$ (the power applies only to the 3).\n- $10 - (3 - 7) = 10 - (-4) = 14$.\n- $-3 + 4 \\times (-2) = -3 + (-8) = -11$.\n\nWrite one step per line." },
      { type: "practice", skill: "neg-order-ops", count: 6, level: 2 },
    ],
  },
  {
    id: "absolute-value", title: "Absolute value", blurb: "Distance from zero.",
    concepts: ["integers"], skills: ["abs-value"],
    cards: [
      { type: "explain", title: "Distance, never negative", body: "The **absolute value** $|x|$ is how far $x$ is from 0. Direction doesn't matter:\n\n$$|-7| = 7 \\qquad |7| = 7$$\n\nWork out the inside first: $|3 - 8| = |-5| = 5$.\n\nThe distance between $a$ and $b$ is $|a - b|$. In physics, speed is the absolute value of velocity." },
      { type: "practice", skill: "abs-value", count: 6, level: 2 },
    ],
  },
  /* ---------- Powers & roots ---------- */
  {
    id: "cubes-cube-roots", title: "Cubes and cube roots", blurb: "Volume's numbers.",
    concepts: ["roots", "powers"], skills: ["cubes"],
    cards: [
      { type: "explain", title: "Cubes", body: "$n^3 = n \\times n \\times n$: the volume of a cube with side $n$. Learn $1, 8, 27, 64, 125$ and $1\\,000$.\n\nThe **cube root** undoes it: $\\sqrt[3]{64} = 4$.\n\nUnlike square roots, negatives are fine: $(-3)^3 = -27$, so $\\sqrt[3]{-27} = -3$." },
      { type: "practice", skill: "cubes", count: 4, level: 1 },
      { type: "practice", skill: "cubes", count: 3, level: 3 },
    ],
  },
  {
    id: "zero-negative-powers", title: "Laws of exponents II", blurb: "Power of a power, zero and negative powers.",
    concepts: ["index-laws"], skills: ["zero-negative-powers", "index-law"],
    cards: [
      { type: "explain", title: "Three more laws", body: "- **Power of a power**: multiply. $(2^3)^4 = 2^{12}$.\n- **Zero power**: $a^0 = 1$. (Because $\\frac{a^3}{a^3} = 1$ and also $= a^{3-3} = a^0$.)\n- **Negative power**: one over. $a^{-n} = \\frac{1}{a^n}$, so $2^{-3} = \\frac{1}{8}$.\n\nA negative power gives a small positive number, not a negative one." },
      { type: "practice", skill: "zero-negative-powers", count: 4, level: 2 },
      { type: "practice", skill: "index-law", count: 3, level: 3 },
    ],
  },
  {
    id: "standard-form-calculations", title: "Calculating in standard form", blurb: "Multiply the fronts, add the powers.",
    concepts: ["standard-form"], skills: ["sf-calc"],
    cards: [
      { type: "explain", title: "Use the index laws", body: "- **Multiply**: multiply the front numbers, add the powers. $(3 \\times 10^4)(2 \\times 10^5) = 6 \\times 10^9$.\n- **Divide**: divide the fronts, subtract the powers.\n- Then **fix the front number** if it isn't between 1 and 10: $20 \\times 10^5 = 2 \\times 10^6$.\n- **Adding**: convert to ordinary numbers (or match the powers) first." },
      { type: "practice", skill: "sf-calc", count: 6, level: 2 },
    ],
  },
  {
    id: "significant-figures", title: "Significant figures", blurb: "How precise is a number?",
    concepts: ["standard-form"], skills: ["sig-figs"],
    cards: [
      { type: "explain", title: "Counting from the first non-zero digit", body: "Significant figures (s.f.) count from the **first non-zero digit**.\n\n- $48\\,372$ to 2 s.f.: $48\\,000$ (zeros keep the size).\n- $0.006\\,382$ to 2 s.f.: $0.0064$ (leading zeros don't count).\n- $3.1459$ to 3 s.f.: $3.15$.\n\nIn physics, give answers to the same number of s.f. as the least precise measurement, usually 2 or 3." },
      { type: "practice", skill: "sig-figs", count: 6, level: 2 },
    ],
  },
  /* ---------- Measurement & units ---------- */
  {
    id: "metric-units", title: "Metric units of length, mass and volume", blurb: "mm to km, mg to tonnes.",
    concepts: ["units"], skills: ["metric-units"],
    cards: [
      { type: "explain", title: "The family", body: "- **Length**: mm, cm (10 mm), m (100 cm), km (1 000 m).\n- **Mass**: mg, g (1 000 mg), kg (1 000 g), tonne (1 000 kg).\n- **Volume**: ml, litre (1 000 ml). And 1 ml = 1 cm³.\n\nThe prefixes do the work: **kilo** = 1 000, **centi** = a hundredth, **milli** = a thousandth.\n\nPick the unit that gives a sensible number: a pencil in cm, a road trip in km." },
      { type: "practice", skill: "metric-units", count: 6, level: 1 },
    ],
  },
  {
    id: "si-units", title: "SI units and prefixes", blurb: "The units physics runs on.",
    concepts: ["units"], skills: ["si-prefix"],
    cards: [
      { type: "explain", title: "Base units and prefixes", body: "SI base units: metre (m), **kilogram** (kg), second (s), ampere (A), kelvin (K), mole (mol), candela (cd).\n\nPrefixes are powers of 10:\n\n- G (giga) $10^9$, M (mega) $10^6$, k (kilo) $10^3$\n- c (centi) $10^{-2}$, m (milli) $10^{-3}$, μ (micro) $10^{-6}$, n (nano) $10^{-9}$\n\nCase matters: **M**W is a megawatt, **m**W a milliwatt: a factor of $10^9$ apart." },
      { type: "practice", skill: "si-prefix", count: 4, level: 1 },
      { type: "practice", skill: "si-prefix", count: 3, level: 2 },
    ],
  },
  {
    id: "time-compound-units", title: "Time, rates and compound units", blurb: "60s, and units with a slash.",
    concepts: ["units"], skills: ["time-convert"],
    cards: [
      { type: "explain", title: "Time isn't decimal", body: "60 seconds in a minute, 60 minutes in an hour. So 1.5 hours is 1 h **30** min, and 2 h 15 min is 2.25 h.\n\n**Compound units** combine two measures: km/h (speed), g/cm³ (density), litres/min (flow). The unit tells you the formula: g/cm³ means grams **divided by** cm³.\n\n$\\text{density} = \\frac{\\text{mass}}{\\text{volume}}$, so $\\text{mass} = \\text{density} \\times \\text{volume}$." },
      { type: "practice", skill: "time-convert", count: 4, level: 1 },
      { type: "practice", skill: "time-convert", count: 3, level: 2 },
    ],
  },
  {
    id: "perimeter", title: "Perimeter", blurb: "The distance around.",
    concepts: ["area"], skills: ["perimeter"],
    cards: [
      { type: "explain", title: "Add every side", body: "The **perimeter** is the total length around a shape.\n\n- Rectangle: $P = 2(l + w)$\n- Square: $P = 4s$\n- Regular polygon: number of sides × side length\n\nFor L-shapes, work out any missing sides first. A surprise: cutting a rectangle out of a corner doesn't change the perimeter. The two edges you remove are replaced by two new ones of the same lengths." },
      { type: "practice", skill: "perimeter", count: 4, level: 1 },
      { type: "practice", skill: "perimeter", count: 3, level: 2 },
    ],
  },
];

export const p2: Module = { id: "p2-prealgebra", title: "Phase 2 lessons", description: "", colour: "#C2541F", soft: "#FFEDE3", glyph: "½", lessons: L };
