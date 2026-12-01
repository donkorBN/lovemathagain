import type { Module } from "@/lib/course/types";

const N = "/notes/02-fractions-decimals-integers/05-negative-numbers";

export const negatives: Module = {
  id: "negatives",
  title: "Negative Numbers",
  description: "Below zero: ordering, adding, subtracting, multiplying and dividing negatives.",
  colour: "#0B7285",
  soft: "#E3F6F9",
  glyph: "−3",
  lessons: [
    {
      id: "below-zero", title: "Below zero", blurb: "Numbers on the other side of 0.",
      concepts: ["integers"], skills: ["int-compare"], notes: `${N}/01-negative-numbers-on-the-number-line/`,
      cards: [
        { type: "discover", title: "Colder than nothing", body: "It's $31$°C in Accra this afternoon. At the top of Mount Kilimanjaro it's $-7$°C: seven degrees **below** zero.\n\nNumbers below zero are called **negative numbers**. You've met them already: a mobile money balance you owe, a basement floor, a depth below sea level." },
        { type: "explore", title: "Find −4", body: "The number line carries on to the left of 0. Drag the point to $-4$.", widget: { kind: "numberline", min: -10, max: 10, step: 1, labelEvery: 2, interactive: true, start: 0 } },
        { type: "explain", title: "Further right is bigger", body: "On a number line, **further right is always bigger**.\n\nSo $-2$ is bigger than $-8$, even though 8 is bigger than 2. Think temperature: $-2$°C is warmer than $-8$°C.\n\n$$-8 < -2 < 0 < 3$$\n\nWhole numbers with their negatives ($\\ldots, -2, -1, 0, 1, 2, \\ldots$) are called **integers**." },
        { type: "question", q: { kind: "place", concept: "integers", prompt: "Put $-6$ on the number line.", min: -10, max: 10, step: 1, labelEvery: 5, answer: -6, explain: "Start at 0 and count 6 steps to the **left**." } },
        { type: "question", q: { kind: "mcq", concept: "integers", prompt: "Which temperature is colder?", options: [{ text: "$-9$°C", correct: true }, { text: "$-3$°C", why: "$-3$ is closer to zero, so it's warmer." }], explain: "$-9$ is further left (further below zero), so it's colder." } },
        { type: "practice", skill: "int-compare", count: 4, level: 1 },
        { type: "question", q: { kind: "order", concept: "integers", prompt: "Put these in order, smallest first.", items: ["$-7$", "$-2$", "$0$", "$4$"], label: ["smallest", "largest"], explain: "Read the number line from left to right: $-7, -2, 0, 4$." } },
        { type: "apply", title: "Diving", body: "A diver is $12$ m below the surface, at $-12$ m. She swims up $5$ m.", q: { kind: "numeric", concept: "integers", prompt: "What is her new depth?", answer: -7, unit: "m", mistakes: [{ value: -17, why: "Swimming **up** moves towards zero." }, { value: 7, why: "She's still below the surface, so it's negative." }], explain: "From $-12$, move 5 towards zero: $-7$ m." } },
        { type: "continue", body: "Next: adding and subtracting with negatives, using the number line." },
      ],
    },
    {
      id: "adding-negatives", title: "Adding and subtracting", blurb: "Walk along the number line.",
      concepts: ["integer-add"], skills: ["int-add"], notes: `${N}/02-adding-and-subtracting-integers/`,
      cards: [
        { type: "discover", title: "Overdrawn", body: "Your balance is GH₵ $-3$ (you owe 3). Someone sends you GH₵ 5. Now you have GH₵ 2.\n\nThat's $-3 + 5 = 2$, and you can see it on a number line." },
        { type: "explore", title: "Jumps on the line", body: "Start at $-3$ and jump 5 to the right.", widget: { kind: "numberline", min: -6, max: 6, step: 1, jumps: [{ from: -3, by: 5 }], points: [-3, 2] } },
        { type: "explain", title: "Right for plus, left for minus", body: "Start at the first number.\n\n- **Adding** moves you **right**.\n- **Subtracting** moves you **left**.\n\n$4 - 7$: start at 4, go 7 left, passing 0, to $-3$.\n\n$-2 - 5$: start at $-2$, go 5 further left, to $-7$.\n\nAnd **adding a negative** is the same as subtracting: $6 + (-4) = 6 - 4 = 2$." },
        { type: "example", title: "Crossing zero", problem: "Work out $3 - 8$.", steps: ["Start at 3 and move 8 left.", "3 steps gets you to 0. That leaves 5 more steps.", "5 steps left of 0 is $-5$."], widget: { kind: "numberline", min: -6, max: 4, step: 1, jumps: [{ from: 3, by: -8 }] } },
        { type: "question", q: { kind: "numeric", concept: "integer-add", prompt: "Work out $-6 + 4$", answer: -2, mistakes: [{ value: -10, why: "Adding 4 moves you **right**, towards zero." }, { value: 2, why: "You start 6 below zero and only come up 4, so you're still below zero." }], explain: "Start at $-6$, move 4 right: $-2$." } },
        { type: "question", q: { kind: "numeric", concept: "integer-add", prompt: "Work out $-4 - 3$", answer: -7, mistakes: [{ value: -1, why: "Subtracting moves you left, further below zero." }], explain: "Start at $-4$, move 3 more to the left: $-7$." } },
        { type: "practice", skill: "int-add", count: 6, level: 1 },
        { type: "apply", title: "Night temperature", body: "At midday in a desert it's $34$°C. By night it has fallen by $41$ degrees.", q: { kind: "numeric", concept: "integer-add", prompt: "What's the night temperature?", answer: -7, unit: "°C", mistakes: [{ value: 7, why: "It fell by more than 34, so it went below zero." }], explain: "$34 - 41 = -7$°C." } },
        { type: "continue", body: "Next: what happens when you subtract a negative?" },
      ],
    },
    {
      id: "minus-a-negative", title: "Subtracting a negative", blurb: "Why two minuses make a plus.",
      concepts: ["integer-add"], skills: ["int-sub", "int-add"], notes: `${N}/02-adding-and-subtracting-integers/`,
      cards: [
        { type: "discover", title: "Follow the pattern", body: "$$5 - 2 = 3$$\n$$5 - 1 = 4$$\n$$5 - 0 = 5$$\n$$5 - (-1) = \\ ?$$\n\nEach time we take away one less, the answer goes **up** by 1. So the pattern says $5 - (-1) = 6$." },
        { type: "explain", title: "Taking away a debt", body: "Imagine someone **cancels** a GH₵ 3 debt you owed. Taking away a negative leaves you better off: it's the same as gaining 3.\n\n$$a - (-b) = a + b$$\n\nWhen two signs sit side by side:\n- same signs ($- -$ or $+ +$) → **plus**\n- different signs ($+ -$ or $- +$) → **minus**" },
        { type: "example", problem: "Work out $-2 - (-7)$.", steps: ["The two minus signs together make a plus: $-2 + 7$.", "Start at $-2$, move 7 right.", "Answer: $5$."] },
        { type: "question", q: { kind: "numeric", concept: "integer-add", prompt: "Work out $4 - (-6)$", answer: 10, mistakes: [{ value: -2, why: "$- (-6)$ is $+6$. Two minuses next to each other make a plus." }], explain: "$4 - (-6) = 4 + 6 = 10$." } },
        { type: "question", q: { kind: "mcq", concept: "integer-add", prompt: "Which is the same as $-3 + (-5)$?", options: [{ text: "$-3 - 5$", correct: true }, { text: "$-3 + 5$", why: "$+ (-5)$ has different signs side by side, so it becomes $-5$." }, { text: "$3 + 5$", why: "The first number stays $-3$; only the signs in the middle combine." }], explain: "Different signs side by side make a minus: $-3 + (-5) = -3 - 5 = -8$." } },
        { type: "practice", skill: "int-sub", count: 5, level: 1 },
        { type: "practice", skill: "int-add", count: 2, level: 2 },
        { type: "continue", body: "Next: multiplying and dividing negatives. Just two rules." },
      ],
    },
    {
      id: "multiplying-negatives", title: "Multiplying and dividing", blurb: "Same signs positive, different signs negative.",
      concepts: ["integer-multiply"], skills: ["int-mult"], notes: `${N}/03-multiplying-and-dividing-integers/`,
      cards: [
        { type: "discover", title: "Another pattern", body: "$$-3 \\times 2 = -6$$\n$$-3 \\times 1 = -3$$\n$$-3 \\times 0 = 0$$\n$$-3 \\times (-1) = \\ ?$$\n\nThe answers go up by 3 each time. To keep the pattern going, $-3 \\times (-1)$ must be $3$. A negative times a negative is **positive**." },
        { type: "explain", title: "The two rules", body: "Multiply or divide the numbers as usual, then decide the sign:\n\n- **Same signs** → positive. $(-4) \\times (-5) = 20$\n- **Different signs** → negative. $4 \\times (-5) = -20$\n\nDivision follows exactly the same rules: $(-20) \\div (-4) = 5$, $(-20) \\div 4 = -5$.\n\nWith more numbers, count the negatives: an even count gives a positive, an odd count a negative." },
        { type: "question", q: { kind: "numeric", concept: "integer-multiply", prompt: "Work out $(-7) \\times 6$", answer: -42, mistakes: [{ value: 42, why: "Different signs give a negative." }], explain: "$7 \\times 6 = 42$; different signs, so $-42$." } },
        { type: "question", q: { kind: "numeric", concept: "integer-multiply", prompt: "Work out $(-36) \\div (-9)$", answer: 4, mistakes: [{ value: -4, why: "Same signs give a positive." }], explain: "$36 \\div 9 = 4$; same signs, so $+4$." } },
        { type: "practice", skill: "int-mult", count: 6, level: 2 },
        { type: "question", q: { kind: "mcq", concept: "integer-multiply", prompt: "What is $(-2) \\times (-2) \\times (-2)$?", options: [{ text: "$-8$", correct: true }, { text: "$8$", why: "Three negatives: an odd number, so the answer is negative." }, { text: "$-6$", why: "That's adding. These are multiplied." }], explain: "Three negatives (odd), so negative: $-8$." } },
        { type: "continue", body: "You can now work with every integer. Next module: powers and roots, the language of science." },
      ],
    },
  ],
};
