import type { Lesson, Module } from "@/lib/course/types";

// Phase 1 lessons that fill out the curriculum. Placement on the path: content/course/placement.ts.
const L: Lesson[] = [
  /* ---------- Counting & place value ---------- */
  {
    id: "reading-large-numbers", title: "Reading and writing large numbers", blurb: "Groups of three, and the zeros that hold places.",
    concepts: ["place-value"], skills: ["read-number"],
    cards: [
      { type: "discover", title: "Reading a cheque", body: "A contract says **GH₵ 2 305 060**. Read it aloud: *two million, three hundred and five thousand and sixty*.\n\nGet one zero wrong and it's a different amount. Banks make you write numbers in both digits and words for exactly this reason." },
      { type: "explain", title: "Groups of three", body: "Split the digits into **groups of three from the right**. Each group is read like a number under 1 000, then given its name:\n\n$$\\underbrace{2}_{\\text{million}}\;\\underbrace{305}_{\\text{thousand}}\;\\underbrace{060}_{\\text{ones}}$$\n\n- 2 million\n- 305 thousand: *three hundred and five thousand*\n- 060: *sixty*\n\nWriting digits from words, every group except the first needs **exactly three digits**. Fill empty places with zeros." },
      { type: "example", problem: "Write *nine million, forty thousand and six* in digits.", steps: ["Millions group: $9$.", "Thousands group: forty → $040$ (three digits).", "Ones group: six → $006$.", "Answer: $9\\,040\\,006$."] },
      { type: "question", q: { kind: "mcq", concept: "place-value", prompt: "Which is *five hundred and seven thousand and twelve*?", options: [{ text: "$507\\,012$", correct: true }, { text: "$507\\,12$", why: "The last group needs three digits: $012$." }, { text: "$5\\,070\\,012$", why: "Five hundred and seven thousand is $507$ in the thousands group, not 5 million." }], explain: "Thousands group $507$, ones group $012$: $507\\,012$." } },
      { type: "practice", skill: "read-number", count: 4, level: 1 },
      { type: "practice", skill: "read-number", count: 3, level: 2 },
    ],
  },
  {
    id: "number-line", title: "The number line", blurb: "Every number has a place.",
    concepts: ["number-line"], skills: ["numberline"],
    cards: [
      { type: "discover", title: "A ruler for numbers", body: "A number line is a ruler that goes on forever. Every number, whole or not, has exactly one spot on it. Further right means bigger.\n\nIt's the picture behind adding, subtracting, rounding and, later, negative numbers and graphs." },
      { type: "explore", title: "Find 350", body: "This line goes from 0 to 1 000. Drag the point to $350$.", widget: { kind: "numberline", min: 0, max: 1000, step: 50, labelEvery: 200, interactive: true, start: 0 } },
      { type: "explain", title: "Reading the marks", body: "Most number lines only label some of their marks. To read the rest, work out what **each gap** is worth:\n\n- Find two labelled marks and the difference between them.\n- Count the gaps between them.\n- Divide: that's the value of one gap.\n\nA line from 0 to 100 with 5 gaps between labels has gaps of $100 \\div 5 = 20$." },
      { type: "question", q: { kind: "place", concept: "number-line", prompt: "Put $70$ on the number line.", min: 0, max: 200, step: 10, labelEvery: 50, answer: 70, explain: "Each small gap is 10. Count 7 gaps from 0." } },
      { type: "practice", skill: "numberline", count: 4, level: 2 },
      { type: "apply", title: "Halfway", body: "A trotro stop is halfway between the 240 km and 300 km road markers.", q: { kind: "numeric", concept: "number-line", prompt: "Which marker is it at?", answer: 270, unit: "km", mistakes: [{ value: 30, why: "That's half the gap. Add it to the start: $240 + 30$." }], explain: "The gap is 60; half is 30; $240 + 30 = 270$." } },
    ],
  },
  /* ---------- Addition & subtraction ---------- */
  {
    id: "addition-facts", title: "Addition facts and mental strategies", blurb: "Make ten, bridge through tens, round and adjust.",
    concepts: ["addition"], skills: ["add-mental"],
    cards: [
      { type: "discover", title: "Fast without a calculator", body: "At the market you'll want to add GH₵ 47 and GH₵ 38 in your head before the trader does. A few strategies make it effortless." },
      { type: "explain", title: "Three strategies", body: "- **Make ten.** $8 + 5$: give 2 from the 5 to the 8: $10 + 3 = 13$.\n- **Tens, then ones.** $47 + 38$: $47 + 30 = 77$, then $77 + 8 = 85$.\n- **Round and adjust.** $246 + 99$: add 100 to get 346, then take 1 back: $345$.\n\nAll three use the same idea: turn awkward numbers into round ones." },
      { type: "explore", title: "Bridge through 50", body: "$47 + 8$: jump 3 to reach 50, then the other 5.", widget: { kind: "numberline", min: 40, max: 60, step: 1, labelEvery: 5, jumps: [{ from: 47, by: 3 }, { from: 50, by: 5 }] } },
      { type: "question", q: { kind: "numeric", concept: "addition", prompt: "Work out in your head: $58 + 27$", answer: 85, mistakes: [{ value: 75, why: "$8 + 7 = 15$: carry the extra ten." }], explain: "$58 + 20 = 78$, then $78 + 7 = 85$." } },
      { type: "practice", skill: "add-mental", count: 5, level: 1 },
      { type: "practice", skill: "add-mental", count: 3, level: 2 },
    ],
  },
  {
    id: "subtraction-facts", title: "Subtraction facts and strategies", blurb: "Take away, or count up.",
    concepts: ["subtraction"], skills: ["sub-mental"],
    cards: [
      { type: "discover", title: "Change from 100", body: "You pay GH₵ 100 for something costing GH₵ 63. The trader doesn't subtract. She **counts up**: 63 → 70 is 7, 70 → 100 is 30. Your change: GH₵ 37." },
      { type: "explain", title: "Two mental methods", body: "- **Take away in parts.** $83 - 27$: take 20 to get 63, then 7 more to get 56.\n- **Count up (find the difference).** $400 - 165$: 165 → 170 is 5, 170 → 200 is 30, 200 → 400 is 200. Total $235$.\n\nCounting up is best when the numbers are close, or when you're subtracting from a round number." },
      { type: "question", q: { kind: "numeric", concept: "subtraction", prompt: "Work out in your head: $1000 - 368$", answer: 632, mistakes: [{ value: 768, why: "Borrowing across zeros is tricky: count up from 368 instead." }], explain: "368 → 370 is 2, 370 → 400 is 30, 400 → 1000 is 600. Total $632$." } },
      { type: "practice", skill: "sub-mental", count: 5, level: 1 },
      { type: "practice", skill: "sub-mental", count: 3, level: 2 },
    ],
  },
  {
    id: "large-numbers-add-sub", title: "Adding and subtracting large numbers", blurb: "Same columns, more of them.",
    concepts: ["addition", "subtraction"], skills: ["add-sub-large"],
    cards: [
      { type: "explain", title: "Nothing new, just longer", body: "Column methods work for any size of number. Two habits keep big sums safe:\n\n- **Line up the ones.** Write numbers right-aligned so every column holds the same place value.\n- **Check backwards.** After $a + b = c$, check $c - b = a$. After $a - b = c$, check $c + b = a$." },
      { type: "example", problem: "$72\\,014 - 38\\,569$", steps: ["Ones: $4 - 9$ won't go. Borrow across the zero: $72\\,014$ becomes 7 ten-thousands, 1 thousand, 9 hundreds, 10 tens… work column by column.", "Result: $33\\,445$.", "Check: $33\\,445 + 38\\,569 = 72\\,014$ ✓"] },
      { type: "question", q: { kind: "numeric", concept: "addition", prompt: "$$48\\,726 + 35\\,689$$", answer: 84415, mistakes: [{ value: 73305, why: "Several carries got dropped. Carry whenever a column reaches 10." }], explain: "$48\\,726 + 35\\,689 = 84\\,415$." } },
      { type: "practice", skill: "add-sub-large", count: 5, level: 1 },
      { type: "practice", skill: "add-sub-large", count: 2, level: 2 },
    ],
  },
  {
    id: "estimating", title: "Estimating to check answers", blurb: "Is that answer even sensible?",
    concepts: ["rounding"], skills: ["estimate"],
    cards: [
      { type: "discover", title: "A wrong answer that looks right", body: "$4\\,873 + 3\\,128$. A calculator slip gives $80\\,01$… or was it $8\\,001$? Rounding first tells you instantly: about $5\\,000 + 3\\,000 = 8\\,000$." },
      { type: "explain", title: "Round, then calculate", body: "Round each number to its **first digit** (1 significant figure), then do the easy calculation.\n\n- $4\\,873 + 3\\,128 \\approx 5\\,000 + 3\\,000 = 8\\,000$\n- $62 \\times 38 \\approx 60 \\times 40 = 2\\,400$\n\nAn estimate won't give the exact answer. It tells you the **size**, and that catches most mistakes: a misplaced digit, a dropped zero, a wrong button." },
      { type: "question", q: { kind: "mcq", concept: "rounding", prompt: "Estimate $48 \\times 21$.", options: [{ text: "$1\\,000$", correct: true }, { text: "$100$", why: "$50 \\times 20$ is 1 000, not 100." }, { text: "$10\\,000$", why: "That's ten times too big." }], explain: "$50 \\times 20 = 1\\,000$. (Exactly: 1 008.)" } },
      { type: "practice", skill: "estimate", count: 5, level: 2 },
    ],
  },
  {
    id: "add-sub-word-problems", title: "Addition and subtraction word problems", blurb: "Which operation does the story need?",
    concepts: ["addition", "subtraction"], skills: ["word-add-sub"],
    cards: [
      { type: "explain", title: "Read for the action", body: "- **Altogether, total, in all, sum** → add.\n- **Left, remaining, change, how many more, difference** → subtract.\n\nThen: write the calculation, estimate, work it out, and answer in a sentence with units.\n\nCareful: \"Kofi has 5 more than Ama\" doesn't always mean add. If you know Kofi's amount and want Ama's, you subtract." },
      { type: "question", q: { kind: "numeric", concept: "subtraction", prompt: "Esi is saving for a GH₵ 1 250 phone. She has GH₵ 875. How much more does she need?", answer: 375, unit: "GH₵", mistakes: [{ value: 2125, why: "\"How much more\" is a difference: subtract." }], explain: "$1\\,250 - 875 = 375$." } },
      { type: "practice", skill: "word-add-sub", count: 6, level: 1 },
    ],
  },
  /* ---------- Multiplication ---------- */
  {
    id: "tables-1-5", title: "Times tables 1 to 5", blurb: "The facts everything else is built on.",
    concepts: ["times-tables"], skills: ["tables-1-5"],
    cards: [
      { type: "discover", title: "Why learn them by heart?", body: "Every multiplication, division, fraction and algebra problem ends up needing these facts. Knowing them instantly frees your brain for the actual problem." },
      { type: "explain", title: "Patterns that help", body: "- **×2** is doubling.\n- **×4** is doubling twice: $4 \\times 7 = 14 \\times 2 = 28$.\n- **×5** answers end in 0 or 5, and are half of ×10: $5 \\times 8 = 80 \\div 2 = 40$.\n- **×3**: the digit sums go 3, 6, 9, 3, 6, 9…\n\nAnd order doesn't matter: if you know $3 \\times 8$, you know $8 \\times 3$." },
      { type: "explore", title: "4 × 6 as an array", body: "4 rows of 6, or 6 columns of 4: 24 either way.", widget: { kind: "array", rows: 4, cols: 6 } },
      { type: "practice", skill: "tables-1-5", count: 8, level: 1 },
      { type: "practice", skill: "tables-1-5", count: 4, level: 2 },
    ],
  },
  {
    id: "tables-6-9", title: "Times tables 6 to 9", blurb: "The tricky middle, made easier.",
    concepts: ["times-tables"], skills: ["tables-6-9"],
    cards: [
      { type: "explain", title: "Tricks for the hard ones", body: "- **×6**: ×5 plus one more. $6 \\times 7 = 35 + 7 = 42$.\n- **×9**: ×10 minus one. $9 \\times 7 = 70 - 7 = 63$. (The digits of $9 \\times n$ add to 9.)\n- **×8**: double three times. $8 \\times 7$: 14, 28, 56.\n- **×7** is the hardest. You only really need $7 \\times 7 = 49$, $7 \\times 8 = 56$ and $7 \\times 6 = 42$; the rest you know from other tables." },
      { type: "question", q: { kind: "numeric", concept: "times-tables", prompt: "$$7 \\times 8$$", answer: 56, mistakes: [{ value: 54, why: "That's $6 \\times 9$. Remember 5, 6, 7, 8: $56 = 7 \\times 8$." }], explain: "$7 \\times 8 = 56$. Memory trick: 5, 6, 7, 8." } },
      { type: "practice", skill: "tables-6-9", count: 8, level: 1 },
      { type: "practice", skill: "tables-6-9", count: 4, level: 2 },
    ],
  },
  {
    id: "tables-10-12", title: "Times tables 10 to 12 and patterns", blurb: "Finish the grid.",
    concepts: ["times-tables"], skills: ["tables-10-12", "times-tables"],
    cards: [
      { type: "explain", title: "The last three", body: "- **×10**: add a zero. $10 \\times 7 = 70$.\n- **×11**: up to 9, repeat the digit: $11 \\times 7 = 77$. Then $11 \\times 11 = 121$, $11 \\times 12 = 132$.\n- **×12**: ×10 plus ×2. $12 \\times 7 = 70 + 14 = 84$.\n\nThe whole 12 × 12 grid has 144 facts, but half are repeats ($3 \\times 8 = 8 \\times 3$), and the 1s, 2s, 5s and 10s are easy. There are really about 30 to learn." },
      { type: "practice", skill: "tables-10-12", count: 6, level: 1 },
      { type: "practice", skill: "times-tables", count: 6, level: 3 },
    ],
  },
  {
    id: "multiplication-properties", title: "Commutative, associative and distributive", blurb: "Three rules that make multiplying flexible.",
    concepts: ["multiplication"], skills: ["distributive"],
    cards: [
      { type: "explain", title: "Three properties", body: "- **Commutative**: order doesn't matter. $3 \\times 8 = 8 \\times 3$.\n- **Associative**: grouping doesn't matter. $(4 \\times 5) \\times 7 = 4 \\times (5 \\times 7)$.\n- **Distributive**: you can split a number and multiply each part. $6 \\times 47 = 6 \\times 40 + 6 \\times 7 = 240 + 42 = 282$.\n\nThe distributive law is how long multiplication works, and later it's how you expand brackets in algebra." },
      { type: "explore", title: "Splitting an array", body: "$4 \\times 13$ is $4 \\times 10$ plus $4 \\times 3$: 40 + 12 = 52.", widget: { kind: "array", rows: 4, cols: 13 } },
      { type: "question", q: { kind: "numeric", concept: "multiplication", prompt: "Work out $25 \\times 7 \\times 4$ the easy way.", answer: 700, explain: "Regroup: $25 \\times 4 = 100$, then $100 \\times 7 = 700$." } },
      { type: "practice", skill: "distributive", count: 6, level: 2 },
    ],
  },
  {
    id: "times-10-100-1000", title: "Multiplying by 10, 100 and 1000", blurb: "Digits shift; the point stays.",
    concepts: ["multiplication"], skills: ["times-10"],
    cards: [
      { type: "explain", title: "Shift the digits", body: "Multiplying by 10 moves every digit **one place left**: ones become tens, tens become hundreds. A zero fills the empty ones place.\n\n- $47 \\times 10 = 470$\n- $47 \\times 100 = 4\\,700$\n- $47 \\times 1\\,000 = 47\\,000$\n\nDividing moves digits **right**: $8\\,300 \\div 100 = 83$.\n\nIt's \"adding zeros\" for whole numbers, but thinking of it as shifting places is what works for decimals later." },
      { type: "explore", title: "On the place-value chart", body: "Here's $4\\,700$: the 4 and 7 have each moved two places left from 47.", widget: { kind: "placechart", value: 4700 } },
      { type: "practice", skill: "times-10", count: 6, level: 2 },
    ],
  },
  {
    id: "multi-digit-by-1-digit", title: "Multiplying by a 1-digit number", blurb: "Short multiplication with carries.",
    concepts: ["multiplication"], skills: ["multiply"],
    cards: [
      { type: "example", problem: "$347 \\times 6$", steps: ["Ones: $7 \\times 6 = 42$. Write 2, carry 4.", "Tens: $4 \\times 6 = 24$, plus 4 carried = 28. Write 8, carry 2.", "Hundreds: $3 \\times 6 = 18$, plus 2 = 20. Write 20.", "Answer: $2\\,082$. Estimate: $350 \\times 6 = 2\\,100$ ✓"] },
      { type: "explain", title: "Why carrying works", body: "It's the distributive law in columns: $347 \\times 6 = 300 \\times 6 + 40 \\times 6 + 7 \\times 6 = 1\\,800 + 240 + 42 = 2\\,082$.\n\nThe column method just does those three multiplications and the adding at once." },
      { type: "practice", skill: "multiply", count: 4, level: 1 },
      { type: "practice", skill: "multiply", count: 3, level: 2 },
    ],
  },
  {
    id: "long-multiplication", title: "Long multiplication: 2-digit × 2-digit", blurb: "Two rows, then add.",
    concepts: ["multiplication"], skills: ["long-multiply"],
    cards: [
      { type: "example", problem: "$46 \\times 37$", steps: ["Row 1: $46 \\times 7 = 322$.", "Row 2: $46 \\times 30 = 1\\,380$ (write a 0 first, because it's 30).", "Add: $322 + 1\\,380 = 1\\,702$.", "Estimate: $50 \\times 40 = 2\\,000$ ✓"] },
      { type: "explain", title: "The grid method", body: "Split both numbers and multiply every pair:\n\n$$\\begin{array}{c|cc} \\times & 40 & 6 \\\\ \\hline 30 & 1200 & 180 \\\\ 7 & 280 & 42 \\end{array}$$\n\n$1\\,200 + 180 + 280 + 42 = 1\\,702$. Same answer: long multiplication is the grid, written compactly." },
      { type: "question", q: { kind: "numeric", concept: "multiplication", prompt: "$$38 \\times 24$$", answer: 912, mistakes: [{ value: 228, why: "The tens row needs a 0: $38 \\times 20 = 760$, not 76." }], explain: "$38 \\times 4 = 152$, $38 \\times 20 = 760$. Total $912$." } },
      { type: "practice", skill: "long-multiply", count: 5, level: 1 },
    ],
  },
  {
    id: "long-multiplication-larger", title: "Long multiplication with larger numbers", blurb: "Same method, more digits.",
    concepts: ["multiplication"], skills: ["long-multiply"],
    cards: [
      { type: "explain", title: "Scaling up", body: "$3$-digit × $2$-digit is still two rows:\n\n$$473 \\times 56 = 473 \\times 6 + 473 \\times 50 = 2\\,838 + 23\\,650 = 26\\,488$$\n\nA 3-digit multiplier just adds a third row (with two zeros, for the hundreds).\n\nAlways estimate: $500 \\times 60 = 30\\,000$. Close to 26 488 ✓" },
      { type: "practice", skill: "long-multiply", count: 4, level: 2 },
      { type: "practice", skill: "long-multiply", count: 2, level: 3 },
    ],
  },
  {
    id: "multiplication-word-problems", title: "Multiplication word problems", blurb: "Groups, rows, rates and prices.",
    concepts: ["multiplication"], skills: ["word-multiply"],
    cards: [
      { type: "explain", title: "Spotting multiplication", body: "Multiply when you have **equal groups** and want the total: rows of seats, boxes of items, a price per item, a distance per day.\n\n\"$k$ lots of $n$\" or \"$n$ each, for $k$ of them\" → $k \\times n$." },
      { type: "question", q: { kind: "numeric", concept: "multiplication", prompt: "A carton holds 24 bottles. How many bottles in 35 cartons?", answer: 840, explain: "$24 \\times 35 = 840$." } },
      { type: "practice", skill: "word-multiply", count: 5, level: 2 },
    ],
  },
  /* ---------- Division ---------- */
  {
    id: "division-facts", title: "Division facts from the times tables", blurb: "Every times fact is two division facts.",
    concepts: ["division"], skills: ["div-facts"],
    cards: [
      { type: "explain", title: "Fact families", body: "$6 \\times 8 = 48$ gives you two division facts for free:\n\n$$48 \\div 6 = 8 \\qquad 48 \\div 8 = 6$$\n\nSo to work out $63 \\div 7$, ask: **7 times what is 63?** Answer: 9." },
      { type: "practice", skill: "div-facts", count: 8, level: 1 },
      { type: "practice", skill: "div-facts", count: 4, level: 2 },
    ],
  },
  {
    id: "short-division", title: "Short division", blurb: "Divide digit by digit, carrying remainders.",
    concepts: ["division"], skills: ["short-division"],
    cards: [
      { type: "example", problem: "$852 \\div 4$", steps: ["$8 \\div 4 = 2$. Write 2.", "$5 \\div 4 = 1$ remainder 1. Write 1, carry the 1 to the next digit, making 12.", "$12 \\div 4 = 3$. Write 3.", "Answer: $213$. Check: $213 \\times 4 = 852$ ✓"] },
      { type: "explain", title: "When it doesn't go", body: "If a digit is smaller than the divisor, write 0 in the answer and carry it: $618 \\div 6$: $6 \\div 6 = 1$, $1 \\div 6 = 0$ r 1, $18 \\div 6 = 3$. Answer $103$.\n\nAnything left at the end is the **remainder**." },
      { type: "practice", skill: "short-division", count: 4, level: 1 },
      { type: "practice", skill: "short-division", count: 3, level: 3 },
    ],
  },
  {
    id: "long-division", title: "Long division", blurb: "Divide, multiply, subtract, bring down.",
    concepts: ["division"], skills: ["long-division"],
    cards: [
      { type: "explain", title: "Four steps, repeated", body: "Long division is short division with the working written out. Repeat:\n\n- **Divide**: how many times does the divisor go?\n- **Multiply**: that many × the divisor.\n- **Subtract**: what's left.\n- **Bring down** the next digit.\n\nIt helps to write out the first few multiples of the divisor before you start." },
      { type: "example", problem: "$5\\,346 \\div 18$", steps: ["Multiples of 18: 18, 36, 54, 72, 90, 108, 126, 144, 162.", "$53 \\div 18 = 2$ ($36$), remainder 17. Bring down 4: 174.", "$174 \\div 18 = 9$ ($162$), remainder 12. Bring down 6: 126.", "$126 \\div 18 = 7$, remainder 0.", "Answer: $297$."] },
      { type: "practice", skill: "long-division", count: 4, level: 1 },
    ],
  },
  {
    id: "long-division-2", title: "Long division with 2-digit divisors", blurb: "Bigger numbers, same steps.",
    concepts: ["division"], skills: ["long-division"],
    cards: [
      { type: "explain", title: "Estimating each step", body: "With a divisor like 37, round it to estimate each digit: $37 \\approx 40$. How many 40s in 150? About 3. Try $3 \\times 37 = 111$, then adjust if it's too big or too small.\n\nYour estimate may be one off; that's normal. If the remainder is bigger than the divisor, your digit was too small." },
      { type: "practice", skill: "long-division", count: 3, level: 2 },
      { type: "practice", skill: "long-division", count: 2, level: 3 },
    ],
  },
  {
    id: "remainders", title: "Interpreting remainders", blurb: "Round up, round down, or keep it.",
    concepts: ["division"], skills: ["remainders"],
    cards: [
      { type: "discover", title: "Same sum, three answers", body: "$50 \\div 12 = 4$ remainder 2.\n\n- 50 people, minibuses of 12: you need **5** buses.\n- 50 eggs, boxes of 12: you can fill **4** boxes.\n- 50 sweets shared by 12 children: **2** are left over.\n\nThe story decides what the remainder means." },
      { type: "explain", title: "Ask what the question wants", body: "- Everything must fit somewhere (buses, boxes to carry everything) → **round up**.\n- Only complete groups count (full boxes, whole outfits) → **round down**.\n- \"How many left?\" → the **remainder** itself.\n\nSometimes a decimal makes sense instead: GH₵ 50 shared by 4 is GH₵ 12.50 each." },
      { type: "practice", skill: "remainders", count: 6, level: 2 },
    ],
  },
  {
    id: "division-word-problems", title: "Division word problems", blurb: "Sharing and grouping.",
    concepts: ["division"], skills: ["word-divide"],
    cards: [
      { type: "explain", title: "Two kinds of division", body: "- **Sharing**: split a total into a number of equal parts. \"GH₵ 600 shared by 4\" → each gets 150.\n- **Grouping**: how many groups of a given size. \"600 students in teams of 4\" → 150 teams.\n\nBoth are $600 \\div 4$. Words like *each, per, shared, split, how many groups* signal division." },
      { type: "practice", skill: "word-divide", count: 6, level: 2 },
    ],
  },
  /* ---------- Order of operations ---------- */
  {
    id: "nested-brackets", title: "Brackets and nested brackets", blurb: "Work from the inside out.",
    concepts: ["order-of-operations"], skills: ["nested-brackets"],
    cards: [
      { type: "explain", title: "Inside out", body: "When brackets sit inside brackets, start with the **innermost** and work outwards. Square brackets $[\\,]$ are just another kind of bracket, used to make nesting easier to read.\n\n$$5 \\times [12 - (8 - 3)] = 5 \\times [12 - 5] = 5 \\times 7 = 35$$\n\nInside any bracket, the usual order (BODMAS) still applies." },
      { type: "question", q: { kind: "numeric", concept: "order-of-operations", prompt: "$$2 \\times [3 + (10 - 4) \\div 2]$$", answer: 12, mistakes: [{ value: 9, why: "Inside the square bracket, divide before adding: $3 + 3 = 6$, then $\\times 2$." }], explain: "$10 - 4 = 6$; $6 \\div 2 = 3$; $3 + 3 = 6$; $2 \\times 6 = 12$." } },
      { type: "practice", skill: "nested-brackets", count: 5, level: 2 },
    ],
  },
  {
    id: "mental-shortcuts", title: "Mental maths shortcuts", blurb: "Clever ways round hard sums.",
    concepts: ["multiplication"], skills: ["shortcuts"],
    cards: [
      { type: "explain", title: "Five shortcuts", body: "- **×5**: ×10, then halve. $68 \\times 5 = 680 \\div 2 = 340$.\n- **×25**: ×100, then ÷4. $25 \\times 36 = 3\\,600 \\div 4 = 900$.\n- **×99**: ×100, then subtract one lot. $99 \\times 7 = 700 - 7 = 693$.\n- **×4**: double, double. **×8**: double three times.\n- **Pair up to 10 or 100**: $4 \\times 13 \\times 25 = (4 \\times 25) \\times 13 = 1\\,300$." },
      { type: "practice", skill: "shortcuts", count: 6, level: 2 },
    ],
  },
  {
    id: "divisibility-rules", title: "Divisibility rules", blurb: "Spot factors without dividing.",
    concepts: ["factors"], skills: ["divisibility"],
    cards: [
      { type: "explain", title: "The rules", body: "A whole number divides exactly by…\n\n- **2** if it ends in 0, 2, 4, 6 or 8\n- **3** if its digits add up to a multiple of 3\n- **4** if its last two digits make a multiple of 4\n- **5** if it ends in 0 or 5\n- **6** if it divides by 2 **and** 3\n- **9** if its digits add up to a multiple of 9\n- **10** if it ends in 0\n\n$5\\,742$: digits add to 18, so it divides by 3, 9 and (being even) 6." },
      { type: "question", q: { kind: "mcq", concept: "factors", prompt: "Which of these divides exactly by 9?", options: [{ text: "$4\\,617$", correct: true }, { text: "$4\\,672$", why: "$4 + 6 + 7 + 2 = 19$, not a multiple of 9." }, { text: "$4\\,718$", why: "$4 + 7 + 1 + 8 = 20$, not a multiple of 9." }], explain: "$4 + 6 + 1 + 7 = 18$, a multiple of 9. (Check: $4\\,617 = 9 \\times 513$.)" } },
      { type: "practice", skill: "divisibility", count: 4, level: 1 },
      { type: "practice", skill: "divisibility", count: 4, level: 2 },
    ],
  },
  /* ---------- Factors & primes ---------- */
  {
    id: "factor-trees", title: "Prime factorisation with factor trees", blurb: "Every number's prime recipe.",
    concepts: ["primes"], skills: ["prime-factorise"],
    cards: [
      { type: "discover", title: "Building blocks", body: "Every whole number above 1 is either prime or can be built by multiplying primes, in exactly one way. That's the **Fundamental Theorem of Arithmetic**. Primes are the atoms of numbers." },
      { type: "explain", title: "Factor trees", body: "Split the number into any two factors, then keep splitting until every branch ends in a prime.\n\n$$360 = 36 \\times 10 = (6 \\times 6) \\times (2 \\times 5) = 2 \\times 3 \\times 2 \\times 3 \\times 2 \\times 5$$\n\nCollect them in order, using powers: $360 = 2^3 \\times 3^2 \\times 5$.\n\nDifferent trees, same answer, every time." },
      { type: "question", q: { kind: "mcq", concept: "primes", prompt: "Write $72$ as a product of primes.", options: [{ text: "$2^3 \\times 3^2$", correct: true }, { text: "$2^3 \\times 9$", why: "9 isn't prime: $9 = 3^2$." }, { text: "$2^2 \\times 3^2$", why: "That's 36. One 2 is missing." }], explain: "$72 = 8 \\times 9 = 2^3 \\times 3^2$." } },
      { type: "practice", skill: "prime-factorise", count: 5, level: 2 },
    ],
  },
  {
    id: "lcm", title: "Lowest common multiple", blurb: "When do two patterns line up?",
    concepts: ["hcf-lcm"], skills: ["lcm"],
    cards: [
      { type: "discover", title: "Two lighthouses", body: "One lighthouse flashes every 6 seconds, another every 8. They flash together now. When next? List the multiples:\n\n- 6, 12, 18, **24**, 30…\n- 8, 16, **24**, 32…\n\nAfter 24 seconds: the **lowest common multiple**." },
      { type: "explain", title: "Two methods", body: "- **List multiples** of each until one appears in both lists. Best for small numbers.\n- **Prime factors**: take every prime that appears, with its **highest** power. $12 = 2^2 \\times 3$ and $18 = 2 \\times 3^2$, so LCM $= 2^2 \\times 3^2 = 36$.\n\nYou'll need the LCM for adding fractions: it's the lowest common denominator." },
      { type: "practice", skill: "lcm", count: 6, level: 2 },
    ],
  },
  {
    id: "hcf-lcm-problems", title: "HCF and LCM word problems", blurb: "Which one does the story need?",
    concepts: ["hcf-lcm"], skills: ["hcf-lcm-word"],
    cards: [
      { type: "explain", title: "HCF or LCM?", body: "- **HCF** (highest common factor): splitting things into the **largest equal pieces or groups**. Cutting ribbons, arranging rows, making identical packs. The answer is **smaller** than the numbers you started with.\n- **LCM** (lowest common multiple): things that **repeat** and you want them to **line up**. Buses, timetables, flashing lights. The answer is **bigger**.\n\nSanity check: smaller → HCF, bigger → LCM." },
      { type: "practice", skill: "hcf-lcm-word", count: 6, level: 2 },
    ],
  },
];

export const p1: Module = { id: "p1-foundations", title: "Phase 1 lessons", description: "", colour: "#3B5BDB", soft: "#E8EEFF", glyph: "123", lessons: L };
