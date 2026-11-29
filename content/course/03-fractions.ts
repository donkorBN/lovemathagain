import type { Module } from "@/lib/course/types";

export const fractions: Module = {
  id: "fractions",
  title: "Fractions, Decimals & Percentages",
  description: "Parts of a whole, written three ways.",
  colour: "#C2541F",
  soft: "#FFEDE3",
  glyph: "½",
  lessons: [
    {
      id: "what-is-a-fraction", title: "What a fraction is", blurb: "Equal parts of a whole.",
      concepts: ["fractions"], skills: ["shade"],
      cards: [
        { type: "discover", title: "Sharing a pizza", body: "Cut a pizza into 4 equal slices and eat 3. How much did you eat?\n\nThree of the four equal parts: we write that $\\dfrac{3}{4}$.", widget: { kind: "fraction", parts: 4, shaded: 3 } },
        { type: "explain", title: "Top and bottom", body: "In $\\dfrac{3}{4}$:\n- the **denominator** (bottom, $4$) says how many **equal** parts the whole is cut into\n- the **numerator** (top, $3$) says how many of those parts you have\n\nThe parts must be equal. A pizza cut into one huge slice and three tiny ones isn't in quarters." },
        { type: "explore", title: "Play with a fraction bar", body: "Change the number of equal parts with the slider, then tap parts to shade them. Watch the fraction change.", widget: { kind: "fraction", parts: 5, shaded: 2, interactive: true } },
        { type: "question", q: { kind: "shade", concept: "fractions", prompt: "Shade $\\dfrac{2}{3}$ of the bar.", parts: 3, answer: 2, explain: "3 equal parts, 2 shaded." } },
        { type: "question", q: { kind: "mcq", concept: "fractions", prompt: "A bar has 8 equal parts and 5 are shaded. What fraction is **not** shaded?", options: [{ text: "$\\dfrac{3}{8}$", correct: true }, { text: "$\\dfrac{5}{8}$", why: "That's the shaded part." }, { text: "$\\dfrac{3}{5}$", why: "The bottom number is the total number of parts: 8." }], explain: "$8 - 5 = 3$ parts are unshaded, out of 8: $\\dfrac{3}{8}$." } },
        { type: "practice", skill: "shade", count: 3, level: 1 },
        { type: "practice", skill: "shade", count: 2, level: 2 },
        { type: "continue", body: "Next: why $\\frac{1}{2}$ and $\\frac{2}{4}$ are the same amount." },
      ],
    },
    {
      id: "equivalent-fractions", title: "Equivalent fractions", blurb: "Different names, same amount.",
      concepts: ["equivalent-fractions"], skills: ["equivalent"],
      cards: [
        { type: "discover", title: "Half a bar, two ways", body: "Shade 1 of 2 parts. Now shade 2 of 4 parts. Same amount of bar.", widget: { kind: "fraction", parts: 2, shaded: 1, compare: { parts: 4, shaded: 2 } } },
        { type: "explain", title: "Multiply top and bottom by the same number", body: "Cutting every part into 2 doubles the number of parts *and* the number of shaded parts:\n\n$$\\frac{1}{2} = \\frac{1 \\times 2}{2 \\times 2} = \\frac{2}{4}$$\n\nFractions like this are **equivalent**. Multiply (or divide) top and bottom by the same number and the amount doesn't change.\n\nDividing down as far as possible is called **simplifying**: $\\frac{6}{8} = \\frac{3}{4}$." },
        { type: "question", q: { kind: "numeric", concept: "equivalent-fractions", prompt: "Fill the gap: $\\dfrac{3}{4} = \\dfrac{\\square}{12}$", answer: 9, mistakes: [{ value: 11, why: "Adding 8 to the bottom and top doesn't keep the amount the same. The bottom was multiplied by 3, so multiply the top by 3." }], explain: "$4 \\times 3 = 12$, so $3 \\times 3 = 9$." } },
        { type: "question", q: { kind: "mcq", concept: "equivalent-fractions", prompt: "Simplify $\\dfrac{12}{18}$ fully.", options: [{ text: "$\\dfrac{2}{3}$", correct: true }, { text: "$\\dfrac{6}{9}$", why: "Equivalent, but you can still divide by 3." }, { text: "$\\dfrac{4}{6}$", why: "Equivalent, but you can still divide by 2." }], explain: "The HCF of 12 and 18 is 6. $12 \\div 6 = 2$, $18 \\div 6 = 3$." } },
        { type: "practice", skill: "equivalent", count: 4, level: 1 },
        { type: "continue", body: "Next: comparing fractions, and finding a fraction of an amount." },
      ],
    },
    {
      id: "fraction-of-amount", title: "Comparing fractions and fractions of amounts", blurb: "Which is bigger, and how much is ¾ of 20?",
      concepts: ["compare-fractions", "fraction-of-amount"], skills: ["fraction-compare", "fraction-of"],
      cards: [
        { type: "discover", title: "Which slice is bigger?", body: "Would you rather have $\\frac{2}{3}$ of a cake or $\\frac{3}{5}$?", widget: { kind: "fraction", parts: 3, shaded: 2, compare: { parts: 5, shaded: 3 } } },
        { type: "explain", title: "Make the bottoms match", body: "To compare, rewrite both over the same denominator:\n\n$$\\frac{2}{3} = \\frac{10}{15} \\qquad \\frac{3}{5} = \\frac{9}{15}$$\n\nNow it's easy: $\\frac{10}{15} > \\frac{9}{15}$, so $\\frac{2}{3}$ is bigger." },
        { type: "explain", title: "A fraction of an amount", body: "To find $\\frac{3}{4}$ of $20$: **divide by the bottom, multiply by the top**.\n\n$20 \\div 4 = 5$ (that's one quarter), and $5 \\times 3 = 15$." },
        { type: "practice", skill: "fraction-compare", count: 3, level: 1 },
        { type: "practice", skill: "fraction-of", count: 3, level: 1 },
        { type: "apply", title: "Saving", body: "Efua earns GH₵ 600 a month and saves $\\frac{1}{5}$ of it.", q: { kind: "numeric", concept: "fraction-of-amount", prompt: "How much does she save a month?", answer: 120, unit: "cedis", explain: "$600 \\div 5 = 120$." } },
        { type: "continue", body: "Next: decimals, another way to write parts of a whole." },
      ],
    },
    {
      id: "decimals", title: "Decimals", blurb: "Place value after the point.",
      concepts: ["decimals"], skills: ["decimal-place"],
      cards: [
        { type: "discover", title: "Cedis and pesewas", body: "GH₵ 2.75 means 2 whole cedis and 75 pesewas. The point separates the whole part from the part that's less than one." },
        { type: "explain", title: "Tenths and hundredths", body: "Place value keeps going to the right of the point, each place **ten times smaller**:\n\n- first place: **tenths** ($\\frac{1}{10}$)\n- second place: **hundredths** ($\\frac{1}{100}$)\n\nSo $2.75 = 2 + \\frac{7}{10} + \\frac{5}{100}$.\n\nUseful ones to know: $0.5 = \\frac{1}{2}$, $0.25 = \\frac{1}{4}$, $0.75 = \\frac{3}{4}$, $0.1 = \\frac{1}{10}$.", widget: { kind: "numberline", min: 0, max: 1, step: 0.1, labelEvery: 0.5, points: [0.7] } },
        { type: "question", q: { kind: "mcq", concept: "decimals", prompt: "Which is bigger: $0.5$ or $0.45$?", options: [{ text: "$0.5$", correct: true }, { text: "$0.45$", why: "Longer isn't bigger. Compare tenths first: 5 tenths beats 4 tenths." }], explain: "Compare the tenths: $5 > 4$. You can also write $0.5$ as $0.50$: $50$ hundredths beats $45$." } },
        { type: "practice", skill: "decimal-place", count: 4 },
        { type: "question", q: { kind: "numeric", concept: "decimals", prompt: "Write $\\dfrac{3}{4}$ as a decimal.", answer: 0.75, explain: "$\\frac{3}{4} = \\frac{75}{100} = 0.75$." } },
        { type: "continue", body: "Next: percentages, which are just hundredths with a friendlier name." },
      ],
    },
    {
      id: "percentages", title: "Percentages", blurb: "Out of every hundred.",
      concepts: ["percentages"], skills: ["percent-of"],
      cards: [
        { type: "discover", title: "50% off", body: "A shirt is GH₵ 80 with 50% off. You already know it's GH₵ 40: half price. Percentages are everywhere — discounts, interest, exam scores, phone batteries." },
        { type: "explain", title: "Per cent means per hundred", body: "$\\%$ means **out of 100**. So $25\\% = \\frac{25}{100} = \\frac{1}{4} = 0.25$.\n\nTo find a percentage of an amount:\n- $10\\%$: divide by 10\n- $50\\%$: halve it\n- $25\\%$: divide by 4\n- anything else: find $1\\%$ (divide by 100) and multiply, or build it from 10% pieces. $30\\% = 3 \\times 10\\%$." },
        { type: "example", problem: "What is $15\\%$ of $240$?", steps: ["$10\\%$ of $240 = 24$.", "$5\\%$ is half of that: $12$.", "$15\\% = 10\\% + 5\\% = 24 + 12 = 36$."] },
        { type: "practice", skill: "percent-of", count: 3, level: 1 },
        { type: "practice", skill: "percent-of", count: 3, level: 2 },
        { type: "question", q: { kind: "match", concept: "percentages", prompt: "Match each percentage to its fraction.", pairs: [["$50\\%$", "$\\frac{1}{2}$"], ["$25\\%$", "$\\frac{1}{4}$"], ["$10\\%$", "$\\frac{1}{10}$"], ["$75\\%$", "$\\frac{3}{4}$"]], explain: "Each percentage is that many hundredths, simplified." } },
        { type: "continue", body: "Module complete! Next: **Mathematical reasoning** — patterns, primes and why things are always true." },
      ],
    },
  ],
};
