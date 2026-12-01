import type { Module } from "@/lib/course/types";

const N = "/notes/02-fractions-decimals-integers";

export const ratio: Module = {
  id: "ratio",
  title: "Ratio & Proportion",
  description: "Ratios, sharing, best buys, percentage change and speed.",
  colour: "#A45F00",
  soft: "#FFF1DC",
  glyph: "2:3",
  lessons: [
    {
      id: "ratios", title: "Ratios", blurb: "Compare amounts without the total.",
      concepts: ["ratio"], skills: ["ratio-simplify"], notes: `${N}/04-ratio-proportion/01-ratios-and-simplifying-ratios/`,
      cards: [
        { type: "discover", title: "Perfect jollof", body: "A recipe says: 2 cups of rice to 3 cups of water. Cooking for a crowd? Use 4 cups of rice to 6 of water, or 10 to 15.\n\nThe amounts change, but the **ratio** stays the same: $2 : 3$." },
        { type: "explain", title: "Writing ratios", body: "A **ratio** compares quantities. Write it with a colon: rice : water $= 2 : 3$.\n\n- **Order matters.** $2 : 3$ is not $3 : 2$.\n- **Simplify** like a fraction: divide every part by the same number. $12 : 18 = 2 : 3$ (÷ 6).\n- **Units must match.** 50 cm : 2 m is $50 : 200 = 1 : 4$." },
        { type: "question", q: { kind: "mcq", concept: "ratio", prompt: "Simplify $15 : 25$.", options: [{ text: "$3 : 5$", correct: true }, { text: "$5 : 3$", why: "Keep the order the question uses." }, { text: "$1 : 10$", why: "Divide both by the same number, don't subtract." }], explain: "Both divide by 5: $3 : 5$." } },
        { type: "practice", skill: "ratio-simplify", count: 5, level: 1 },
        { type: "question", q: { kind: "mcq", concept: "ratio", prompt: "A class has 12 boys and 18 girls. What **fraction** of the class are boys?", options: [{ text: "$\\frac{2}{5}$", correct: true }, { text: "$\\frac{2}{3}$", why: "That compares boys to girls (a ratio). The fraction is boys out of the whole class: 12 out of 30." }, { text: "$\\frac{3}{5}$", why: "That's the girls." }], explain: "Boys out of everyone: $\\frac{12}{30} = \\frac{2}{5}$. A ratio $2 : 3$ means 5 parts in total." } },
        { type: "practice", skill: "ratio-simplify", count: 3, level: 2 },
        { type: "continue", body: "Next: sharing an amount in a ratio." },
      ],
    },
    {
      id: "sharing-ratio", title: "Sharing in a ratio", blurb: "Find one share first.",
      concepts: ["ratio"], skills: ["ratio-share"], notes: `${N}/04-ratio-proportion/02-sharing-in-a-ratio/`,
      cards: [
        { type: "discover", title: "Fair, not equal", body: "Kofi put in GH₵ 200 and Ama GH₵ 300 to start a small business. It made GH₵ 600 profit. Splitting it in half isn't fair. Splitting it $2 : 3$ is." },
        { type: "explain", title: "Three steps", body: "To share 600 in the ratio $2 : 3$:\n\n- **Add** the parts: $2 + 3 = 5$ shares.\n- **Divide** to find one share: $600 \\div 5 = 120$.\n- **Multiply**: Kofi gets $2 \\times 120 = 240$, Ama $3 \\times 120 = 360$.\n\nCheck: $240 + 360 = 600$ ✓" },
        { type: "explore", title: "See the shares", body: "Kofi's 2 shares and Ama's 3 shares make 5 equal parts of the bar.", widget: { kind: "fraction", parts: 5, shaded: 2 } },
        { type: "question", q: { kind: "numeric", concept: "ratio", prompt: "Share GH₵ 72 in the ratio $1 : 3$. How much is the bigger share?", answer: 54, unit: "GH₵", mistakes: [{ value: 18, why: "That's one share (the smaller one). The bigger one is 3 shares." }, { value: 24, why: "Divide by the total number of shares, $1 + 3 = 4$, not by 3." }], explain: "4 shares, one share $= 18$. Bigger share $= 3 \\times 18 = 54$." } },
        { type: "practice", skill: "ratio-share", count: 5, level: 1 },
        { type: "apply", title: "Mixing concrete", body: "Cement and sand are mixed in the ratio $1 : 4$. A builder uses 20 bags of sand.", q: { kind: "numeric", concept: "ratio", prompt: "How many bags of cement does she need?", answer: 5, unit: "bags", mistakes: [{ value: 80, why: "Sand is the bigger part. 4 shares = 20, so 1 share = 5." }, { value: 4, why: "The ratio tells you parts, not bags." }], explain: "4 shares of sand = 20 bags, so 1 share = 5 bags of cement." } },
        { type: "continue", body: "Next: proportion, and how to spot the best buy." },
      ],
    },
    {
      id: "proportion", title: "Proportion and best buys", blurb: "Find the cost of one.",
      concepts: ["proportion"], skills: ["proportion"], notes: `${N}/04-ratio-proportion/04-direct-proportion/`,
      cards: [
        { type: "discover", title: "Which bag?", body: "At the market, 3 kg of rice costs GH₵ 54 and 5 kg costs GH₵ 85. Which is better value?\n\nYou can't compare until you know the price of **one** kilogram." },
        { type: "explain", title: "The unitary method", body: "Two quantities are in **direct proportion** if doubling one doubles the other.\n\nTo solve any proportion problem, find the value of **one**, then multiply.\n\n- 3 kg for GH₵ 54 → 1 kg is $54 \\div 3 = 18$\n- 5 kg for GH₵ 85 → 1 kg is $85 \\div 5 = 17$\n\nThe 5 kg bag is better value." },
        { type: "question", q: { kind: "numeric", concept: "proportion", prompt: "4 notebooks cost GH₵ 30. How much do 6 cost?", answer: 45, unit: "GH₵", mistakes: [{ value: 32, why: "Proportion multiplies, it doesn't add. Find the cost of one first." }], explain: "One costs $30 \\div 4 = 7.5$. Six cost $7.5 \\times 6 = 45$." } },
        { type: "practice", skill: "proportion", count: 5, level: 1 },
        { type: "explain", title: "Inverse proportion", body: "Sometimes one goes **up** as the other goes **down**. If 4 workers take 6 days to build a wall, 8 workers take 3 days.\n\nHere the **product** stays the same: $4 \\times 6 = 24$ worker-days, so 3 workers would need $24 \\div 3 = 8$ days." },
        { type: "question", q: { kind: "numeric", concept: "proportion", prompt: "Food lasts 10 people for 6 days. How long would it last 15 people?", answer: 4, unit: "days", mistakes: [{ value: 9, why: "More people eat it faster, so it lasts **fewer** days." }], explain: "$10 \\times 6 = 60$ person-days. $60 \\div 15 = 4$ days." } },
        { type: "practice", skill: "proportion", count: 3, level: 2 },
        { type: "continue", body: "Next: percentage change." },
      ],
    },
    {
      id: "percent-change", title: "Percentage change", blurb: "Always divide by the original.",
      concepts: ["percent-change", "percentages"], skills: ["percent-change", "percent-of"], notes: `${N}/03-percentages/04-percentage-increase-and-decrease/`,
      cards: [
        { type: "discover", title: "How big a rise?", body: "Bread went from GH₵ 10 to GH₵ 12. Rent went from GH₵ 1 000 to GH₵ 1 002. Both rose by GH₵ 2, but the bread rise hurts far more.\n\nPercentage change measures a change **compared to where you started**." },
        { type: "explain", title: "The formula", body: "$$\\text{percentage change} = \\frac{\\text{change}}{\\text{original}} \\times 100$$\n\nBread: $\\frac{2}{10} \\times 100 = 20\\%$. Rent: $\\frac{2}{1000} \\times 100 = 0.2\\%$.\n\nAlways divide by the **original** (the \"before\") value." },
        { type: "explain", title: "Multipliers", body: "To increase by 15%, you end up with 115% of the original: multiply by **1.15**.\n\nTo decrease by 15%, you keep 85%: multiply by **0.85**.\n\nGH₵ 200 increased by 15%: $200 \\times 1.15 = 230$." },
        { type: "question", q: { kind: "numeric", concept: "percent-change", prompt: "A price rises from GH₵ 80 to GH₵ 100. What is the percentage increase?", answer: 25, unit: "%", mistakes: [{ value: 20, why: "Divide the change by the **original** (80), not the new price." }], explain: "Change $= 20$. $\\frac{20}{80} \\times 100 = 25\\%$." } },
        { type: "practice", skill: "percent-change", count: 5, level: 1 },
        { type: "question", q: { kind: "mcq", concept: "percent-change", prompt: "What do you multiply by to decrease an amount by 30%?", options: [{ text: "$0.7$", correct: true }, { text: "$0.3$", why: "That gives you the 30% that's removed. You keep 70%." }, { text: "$1.3$", why: "That's a 30% increase." }], explain: "$100\\% - 30\\% = 70\\% = 0.7$." } },
        { type: "practice", skill: "percent-change", count: 3, level: 2 },
        { type: "continue", body: "Next: speed, the rate you'll use most in physics." },
      ],
    },
    {
      id: "speed", title: "Speed, distance and time", blurb: "One formula, three ways round.",
      concepts: ["speed"], skills: ["speed"], notes: `${N}/04-ratio-proportion/07-speed-distance-time/`,
      cards: [
        { type: "discover", title: "Accra to Kumasi", body: "The drive is about 250 km. If the bus averages 50 km/h, it takes 5 hours.\n\nSpeed, distance and time are linked by one formula." },
        { type: "explain", title: "The triangle", body: "$$\\text{speed} = \\frac{\\text{distance}}{\\text{time}}$$\n\nRearranged:\n- distance $=$ speed $\\times$ time\n- time $=$ distance $\\div$ speed\n\nUnits must match: km/h needs km and hours.\n\nCareful with minutes: 30 minutes is **0.5** hours, and 1 h 15 min is **1.25** hours." },
        { type: "question", q: { kind: "numeric", concept: "speed", prompt: "A car travels 180 km in 3 hours. What is its speed?", answer: 60, unit: "km/h", mistakes: [{ value: 540, why: "Speed is distance **divided by** time." }], explain: "$180 \\div 3 = 60$ km/h." } },
        { type: "practice", skill: "speed", count: 5, level: 1 },
        { type: "question", q: { kind: "numeric", concept: "speed", prompt: "How far do you go in 45 minutes at 80 km/h?", answer: 60, unit: "km", mistakes: [{ value: 3600, why: "45 minutes is 0.75 hours, not 45 hours." }], explain: "$45$ min $= 0.75$ h. $80 \\times 0.75 = 60$ km." } },
        { type: "practice", skill: "speed", count: 3, level: 2 },
        { type: "continue", body: "Next module: back to algebra, with like terms, brackets and harder equations." },
      ],
    },
  ],
};
