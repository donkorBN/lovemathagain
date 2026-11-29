import type { Module } from "@/lib/course/types";

const N = "/notes/01-number-foundations";

export const arithmetic: Module = {
  id: "arithmetic",
  title: "Arithmetic",
  description: "The four operations, why the methods work, and the order to do them in.",
  colour: "#17a34a",
  lessons: [
    {
      id: "addition", title: "Adding with carrying", blurb: "Put amounts together, column by column.",
      concepts: ["addition"], skills: ["add"], notes: `${N}/02-addition-subtraction/02-column-addition-with-carrying/`,
      cards: [
        { type: "discover", title: "Adding is moving right", body: "Start at $3$ on the number line and jump $4$ to the right. You land on $7$.\n\nAddition is just putting amounts together, but seeing it as jumps helps with everything that comes later.", widget: { kind: "numberline", min: 0, max: 12, step: 1, labelEvery: 1, jumps: [{ from: 3, by: 4 }] } },
        { type: "explain", title: "Make ten", body: "The pairs that make $10$ are the most useful facts in arithmetic: $1+9$, $2+8$, $3+7$, $4+6$, $5+5$.\n\nUse them to add in your head. For $8 + 5$, move 2 from the 5 to fill the 8 up to 10, then add the 3 left over:\n\n$$8 + 5 = 10 + 3 = 13$$", widget: { kind: "numberline", min: 0, max: 15, step: 1, labelEvery: 5, jumps: [{ from: 8, by: 2 }, { from: 10, by: 3 }] } },
        { type: "explain", title: "Column addition", body: "For big numbers, line them up so the **ones are under the ones**, then add each column from the right.\n\nIf a column adds to $10$ or more, write the ones digit and **carry** the $1$ to the next column. Ten ones make one ten, so you're just swapping them." },
        { type: "example", problem: "$478 + 356$", steps: ["Ones: $8 + 6 = 14$. Write $4$, carry $1$ ten.", "Tens: $7 + 5 + 1 = 13$. Write $3$, carry $1$ hundred.", "Hundreds: $4 + 3 + 1 = 8$. Write $8$.", "Answer: $834$. Estimate to check: $480 + 360 = 840$, very close."] },
        { type: "question", q: { kind: "numeric", concept: "addition", prompt: "$$9 + 6$$", answer: 15, explain: "Make ten: $9 + 1 = 10$, then $10 + 5 = 15$." } },
        { type: "question", q: { kind: "numeric", concept: "addition", prompt: "$$246 + 99$$", hint: "Add 100 instead, then take 1 back.", answer: 345, explain: "$246 + 100 = 346$, then $346 - 1 = 345$." } },
        { type: "practice", skill: "add", count: 3, level: 1 },
        { type: "practice", skill: "add", count: 3, level: 2 },
        { type: "apply", title: "The trip", body: "Accra to Kumasi is about $250$ km. Kumasi to Tamale is about $380$ km.", q: { kind: "numeric", concept: "addition", prompt: "How far is Accra to Tamale through Kumasi?", answer: 630, unit: "km", explain: "$250 + 380 = 630$ km." } },
        { type: "continue", body: "Next, subtraction: the opposite of addition, with one new trick called borrowing." },
      ],
    },
    {
      id: "subtraction", title: "Subtracting with borrowing", blurb: "Take away, or find the difference.",
      concepts: ["subtraction"], skills: ["subtract"], notes: `${N}/02-addition-subtraction/04-column-subtraction-with-borrowing/`,
      cards: [
        { type: "discover", title: "Two meanings", body: "You have 13 mangoes and eat 5: how many are **left**? Esi is 13 and her brother is 5: how much **older** is she?\n\nBoth are $13 - 5 = 8$. Subtraction means taking away, *and* finding the difference.", widget: { kind: "numberline", min: 0, max: 15, step: 1, labelEvery: 5, jumps: [{ from: 13, by: -5 }] } },
        { type: "explain", title: "Every addition hides two subtractions", body: "Because $8 + 5 = 13$, we also know $13 - 5 = 8$ and $13 - 8 = 5$. That's a **fact family**.\n\nSo to work out $13 - 5$, ask: *what do I add to 5 to get 13?*\n\nOrder matters in subtraction: $13 - 5$ is not the same as $5 - 13$." },
        { type: "explain", title: "Borrowing", body: "In column subtraction, if the top digit is smaller than the bottom one, **borrow**: take $1$ from the next column to the left, which is worth $10$ in this column.\n\nIt's carrying in reverse: you break one ten into ten ones." },
        { type: "example", problem: "$534 - 278$", steps: ["Ones: $4 - 8$ won't go. Borrow from the tens: $3$ tens becomes $2$, and $4$ becomes $14$. $14 - 8 = 6$.", "Tens: $2 - 7$ won't go. Borrow from the hundreds: $5$ becomes $4$, and $2$ becomes $12$. $12 - 7 = 5$.", "Hundreds: $4 - 2 = 2$.", "Answer: $256$. Check by adding back: $256 + 278 = 534$ ✓"] },
        { type: "question", q: { kind: "numeric", concept: "subtraction", prompt: "$$73 - 28$$", hint: "Take 30, then add 2 back.", answer: 45, mistakes: [{ value: 55, why: "In the ones, 3 − 8 needs a borrow. You can't just do 8 − 3." }], explain: "$73 - 30 = 43$, then add back 2: $45$." } },
        { type: "question", q: { kind: "numeric", concept: "subtraction", prompt: "$$500 - 163$$", hint: "Borrow across both zeros: 500 becomes 4 hundreds, 9 tens, 10 ones.", answer: 337, mistakes: [{ value: 463, why: "Looks like the smaller digit was taken from the larger in each column. Borrow instead." }], explain: "$10 - 3 = 7$, $9 - 6 = 3$, $4 - 1 = 3$. **337**. Check: $337 + 163 = 500$ ✓" } },
        { type: "practice", skill: "subtract", count: 3, level: 1 },
        { type: "practice", skill: "subtract", count: 3, level: 2 },
        { type: "question", q: { kind: "mcq", concept: "subtraction", prompt: "Kwame has 12 marbles. That's 5 **more** than Ama. How many does Ama have?", options: [{ text: "$7$", correct: true }, { text: "$17$", why: "\"More\" is a trap here. Ama has fewer: 12 − 5." }], explain: "Kwame has more, so Ama has $12 - 5 = 7$. Always picture what's happening; don't just follow clue words." } },
        { type: "continue", body: "Next: multiplication, a fast way of adding the same number again and again." },
      ],
    },
    {
      id: "multiplication", title: "Multiplication", blurb: "Equal groups, arrays, and the times tables.",
      concepts: ["times-tables", "multiplication"], skills: ["times-tables", "multiply"], notes: `${N}/03-multiplication/01-what-multiplication-means-groups-and-arrays/`,
      cards: [
        { type: "discover", title: "Four bags of six", body: "4 bags with 6 oranges in each. You could add $6 + 6 + 6 + 6$. Or you could write $4 \\times 6 = 24$.", widget: { kind: "dots", count: 24, groupSize: 6 } },
        { type: "explore", title: "Arrays", body: "Arrange things in equal rows and you get an **array**. Change the rows and columns.\n\nNotice: 3 rows of 5 and 5 rows of 3 are the same number of dots. **Order doesn't matter**: $3 \\times 5 = 5 \\times 3$.", widget: { kind: "array", rows: 3, cols: 5, interactive: true }, caption: "An array is also a rectangle's area: 3 cm by 5 cm is 15 square centimetres." },
        { type: "explain", title: "Shortcuts for the tables", body: "- **×2:** double it.\n- **×4:** double, then double again. $4 \\times 7$: $14$, $28$.\n- **×5:** half of ×10. $5 \\times 8 = 80 \\div 2 = 40$.\n- **×9:** ten lots minus one lot. $9 \\times 7 = 70 - 7 = 63$.\n- Anything $\\times 1$ is itself; anything $\\times 0$ is $0$." },
        { type: "example", title: "Bigger numbers: split them", problem: "$8 \\times 23$", steps: ["Split $23$ into $20 + 3$.", "$8 \\times 20 = 160$ and $8 \\times 3 = 24$.", "Add: $160 + 24 = 184$.", "This is the **distributive property**: $8 \\times (20 + 3) = 8 \\times 20 + 8 \\times 3$."] },
        { type: "question", q: { kind: "numeric", concept: "times-tables", prompt: "$$7 \\times 8$$", hint: "5, 6, 7, 8: 56 = 7 × 8.", answer: 56, explain: "$7 \\times 8 = 56$." } },
        { type: "practice", skill: "times-tables", count: 5, level: 2 },
        { type: "practice", skill: "multiply", count: 2, level: 1 },
        { type: "practice", skill: "multiply", count: 2, level: 3 },
        { type: "apply", title: "The hall", body: "A hall has 28 rows of 35 chairs.", q: { kind: "numeric", concept: "multiplication", prompt: "How many chairs is that?", answer: 980, explain: "$28 \\times 35 = 28 \\times 30 + 28 \\times 5 = 840 + 140 = 980$." } },
        { type: "continue", body: "Next: division, which undoes multiplication." },
      ],
    },
    {
      id: "division", title: "Division", blurb: "Sharing equally, and what to do with what's left.",
      concepts: ["division"], skills: ["divide"], notes: `${N}/04-division/01-what-division-means-remainders/`,
      cards: [
        { type: "discover", title: "Sharing sweets", body: "20 sweets shared equally between 4 children. How many each?\n\nThat's $20 \\div 4 = 5$.", widget: { kind: "dots", count: 20, groupSize: 5 } },
        { type: "explain", title: "Division undoes multiplication", body: "Because $4 \\times 5 = 20$, we know $20 \\div 4 = 5$. Every division question is really asking: **what times 4 makes 20?**\n\nWhen things don't share equally, there's a **remainder**: $23 \\div 4 = 5$ remainder $3$. The remainder is always smaller than what you're dividing by.\n\nAnd you can never divide by zero: nothing times 0 makes 23." },
        { type: "example", title: "Short division", problem: "$852 \\div 4$", steps: ["Work from the **left**. $8 \\div 4 = 2$.", "$5 \\div 4 = 1$ remainder $1$. Carry the 1 to the next digit, making $12$.", "$12 \\div 4 = 3$.", "Answer: $213$. Check: $213 \\times 4 = 852$ ✓"] },
        { type: "question", q: { kind: "numeric", concept: "division", prompt: "$$63 \\div 9$$", answer: 7, explain: "$7 \\times 9 = 63$." } },
        { type: "question", q: { kind: "mcq", concept: "division", prompt: "130 students go on a trip. Each bus holds 40. How many buses?", options: [{ text: "$4$", correct: true }, { text: "$3$", why: "$130 \\div 40 = 3$ r $10$. Those 10 students still need a bus." }, { text: "$3.25$", why: "You can't have a quarter of a bus." }], explain: "$130 \\div 40 = 3$ r $10$. Everyone needs a seat, so round **up**: 4 buses." } },
        { type: "practice", skill: "divide", count: 3, level: 1 },
        { type: "practice", skill: "divide", count: 3, level: 2 },
        { type: "continue", body: "Next: when a calculation mixes operations, which do you do first?" },
      ],
    },
    {
      id: "order-of-operations", title: "Order of operations", blurb: "Why 2 + 3 × 4 is 14, not 20.",
      concepts: ["order-of-operations"], skills: ["order-ops"], notes: `${N}/05-order-of-operations/01-order-of-operations-bodmas/`,
      cards: [
        { type: "discover", title: "Two answers?", body: "What is $2 + 3 \\times 4$?\n\nAdd first and you get $20$. Multiply first and you get $14$. Only one can be right, so mathematicians agreed on an order." },
        { type: "explain", title: "BODMAS", body: "- **B**rackets first\n- **O**rders: powers like $3^2$ and roots\n- **D**ivision and **M**ultiplication, left to right\n- **A**ddition and **S**ubtraction, left to right\n\nSo $2 + 3 \\times 4 = 2 + 12 = 14$.\n\nD and M are equal partners, and so are A and S. When they're side by side, go **left to right**: $20 \\div 4 \\times 5 = 5 \\times 5 = 25$." },
        { type: "example", problem: "$5 + 2^2 \\times 3$", steps: ["Orders first: $2^2 = 4$.", "Then multiply: $4 \\times 3 = 12$.", "Then add: $5 + 12 = 17$."] },
        { type: "question", q: { kind: "numeric", concept: "order-of-operations", prompt: "$$18 - 4 \\times 3$$", answer: 6, mistakes: [{ value: 42, why: "Multiplication comes before subtraction." }], explain: "$4 \\times 3 = 12$, then $18 - 12 = 6$." } },
        { type: "question", q: { kind: "numeric", concept: "order-of-operations", prompt: "$$2 \\times [10 - (3 + 4)]$$", hint: "Innermost brackets first, then work outwards.", answer: 6, explain: "$3 + 4 = 7$, $10 - 7 = 3$, $2 \\times 3 = 6$." } },
        { type: "practice", skill: "order-ops", count: 4, level: 2 },
        { type: "apply", title: "Getting paid", body: "Ama worked 4 hours on Monday and 5 on Tuesday, at GH₵ 15 an hour.", q: { kind: "mcq", concept: "order-of-operations", prompt: "Which calculation gives her total pay?", options: [{ text: "$(4 + 5) \\times 15$", correct: true }, { text: "$4 + 5 \\times 15$", why: "Without brackets this only pays the GH₵ 15 rate for Tuesday's 5 hours." }], explain: "Brackets make you add the hours first: $9 \\times 15 = 135$ cedis." } },
        { type: "continue", body: "Module complete! Next: **Fractions, decimals and percentages** — the numbers between the whole numbers." },
      ],
    },
  ],
};
