# Love Math Again

A free, interactive way to learn mathematics from counting to calculus, one short lesson at a time. Think Duolingo's habit loop, Brilliant's interactivity and Khan Academy's structure, aimed at adults who want to learn maths for the joy of it.

**Live site:** https://donkorbn.github.io/lovemathagain/

## What's in it

- **Lesson player.** One card at a time: Discover → Understand → Visualise → Worked example → Practise → Apply → Continue. Instant feedback that explains the specific mistake ("looks like a carry got dropped"), hints, and missed questions come back at the end of the lesson.
- **Interactive widgets.** Draggable number line, place-value blocks, multiplication arrays, fraction bars, an equation balance scale, a prime sieve, a coordinate grid (lines, parabolas, cubics, reciprocals, exponentials and logs, plus gradient/intercept sliders) and geometry diagrams (angles, parallel lines, triangles), all reusable from lesson data.
- **Endless verified practice.** Practice questions are generated from random numbers and their answers are computed, so there's always fresh practice and no wrong answer keys.
- **Mastery and spaced review.** Every skill has a mastery score. Finished skills come back for review on a widening schedule (1, 3, 7, 14, 30… days).
- **A gentle daily habit.** Daily XP goal, streaks with streak freezes (a missed day uses one up instead of breaking the streak), no leaderboards and no punishment for breaks.
- **Knowledge map.** All seven levels of mathematics, from foundations to research frontiers, with prerequisite links and six learning pathways.
- **Discover.** Short visual stories: primes, the golden ratio, infinite sums, compound interest.
- **Glossary.** Plain-English definitions linked to the lessons that teach them.
- **Lesson notes and a 730-day plan.** The long-form written notes and a day-by-day study plan, at `/notes` and `/plan`.

### The path: 18 modules, 76 lessons

| Module | Lessons |
|---|---|
| Understanding Numbers | digits and counting, place value, millions and billions, comparing, rounding, even/odd and patterns |
| Arithmetic | addition, subtraction, multiplication, division, order of operations |
| Fractions, Decimals & Percentages | what a fraction is, equivalent fractions, comparing and fractions of amounts, decimals, percentages |
| Mathematical Reasoning | factors and multiples, primes, HCF and LCM, your first proof |
| Introduction to Algebra | variables, equations as balances, two-step equations |
| Negative Numbers | below zero, adding and subtracting, subtracting a negative, multiplying and dividing |
| Powers & Roots | powers, squares and roots, laws of exponents, standard form |
| Ratio & Proportion | ratios, sharing in a ratio, proportion and best buys, percentage change, speed |
| Expressions & Equations | like terms, expanding brackets, unknowns on both sides, inequalities |
| Coordinates & Graphs | coordinates, lines from equations, gradient, $y = mx + c$ (with an interactive grid) |
| Measurement & Shape | units, area, circles and π, volume |
| Simultaneous Equations | two equations at once (graphs), elimination, substitution, word problems |
| Factorising & Quadratics | common factors, double brackets, factorising quadratics, solving quadratics |
| Angles & Triangles | angle facts, parallel lines, angles in a triangle (with proof), angles in polygons |
| Pythagoras' Theorem | the theorem, finding a shorter side, distance between points, testing for right angles |
| Trigonometry | sin, cos and tan, finding sides, finding angles, exact values |
| Functions | function notation, inverse functions, composite functions, shapes of graphs |
| Exponentials & Logarithms | exponential growth and decay, logarithms, laws of logs, solving exponential equations |

### Written notes (`/notes`)

Long-form lessons in the style of a textbook: the idea, worked examples, 10 practice questions with hidden answers, a practice set per unit and a checkpoint test per phase.

| Phase | Status |
|---|---|
| 1. Number foundations | ✅ 42 lessons, 6 unit sets, checkpoint |
| 2. Fractions, decimals & integers | ✅ 49 lessons, 7 unit sets, checkpoint |
| 3–10. Algebra → university physics maths | outlined, being written |

## Running it

```bash
npm install
npm run dev          # http://localhost:3000
npm run check        # verifies every answer in the notes and the course
npm run build        # static site in out/
```

Next.js (static export), React, Tailwind CSS v4, KaTeX.

## How the content works

Lessons are data, not components. A lesson is a list of cards in `content/course/*.ts`:

```ts
{
  id: "rounding", title: "Rounding", blurb: "Make numbers simpler without losing their size.",
  concepts: ["rounding"], skills: ["round"],
  cards: [
    { type: "discover", title: "About how many?", body: "A stadium reports $39\\,520$ fans…" },
    { type: "explore", title: "Find the halfway point", body: "…", widget: { kind: "numberline", min: 200, max: 300, step: 10, interactive: true } },
    { type: "question", q: { kind: "numeric", prompt: "Round $2\\,961$ to the nearest 100.", answer: 3000,
        mistakes: [{ value: 2900, why: "The decider is 6, so round up." }], explain: "…" } },
    { type: "practice", skill: "round", count: 3, level: 2 },
  ],
}
```

- **Question kinds:** `mcq`, `numeric`, `fill`, `order`, `match`, `place` (number line), `build` (blocks), `shade` (fraction bar). Wrong options and common wrong numbers carry a `why` that names the misconception.
- **Skills** (`lib/course/skills.ts`) generate practice and review questions with computed answers.
- **`npm run check`** runs every generator thousands of times and validates every hand-written question: exactly one correct option, no "mistake" equal to the answer, balanced maths markup, known skills and concepts.

```
app/(app)/          dashboard, path, explore, discover, glossary, profile, notes, plan
app/lesson/[id]/    full-screen lesson player
app/review/         spaced-review session
app/practice/       extra practice for one skill
components/         LessonPlayer, widgets, navigation
content/course/     modules and lessons, plus the knowledge map
content/lessons/    long-form notes (Markdown)
lib/progress.ts     XP, streaks, mastery, review schedule
lib/sync.ts         optional Supabase sync
```

## SEO

Every public page is static HTML with its own title, description, canonical URL and Open Graph image.

- **Module pages** (`/learn/numbers/`) and **lesson articles** (`/learn/numbers/place-value/`) carry the full lesson text, worked examples and practice questions with hidden answers, plus `Course`, `LearningResource` and `BreadcrumbList` structured data. The interactive player (`/lesson/…`) is `noindex` and points its canonical at the article.
- **Glossary terms** each have a page (`/glossary/denominator/`) with `DefinedTerm` data. **Discover** stories are `Article`s.
- `sitemap.xml` and `robots.txt` are generated at build. Personal pages (review, practice, profile) and notes not written yet are `noindex`, so only real content gets indexed.
- Set `NEXT_PUBLIC_SITE_URL` if you deploy to a custom domain.

## Accounts (optional)

Progress is saved in the browser. To let learners sign in and sync across devices:

1. Create a Supabase project and run `supabase/schema.sql` in its SQL editor.
2. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` for the build (as repository variables for GitHub Pages, or environment variables on Vercel).
3. Add your site URL to Supabase's allowed redirect URLs.

Sign-in uses email magic links. Each learner's row is protected by row-level security.

## Deploying

Pushes to `main` build and deploy to GitHub Pages via `.github/workflows/deploy.yml`. Turn it on once in **Settings → Pages → Source: GitHub Actions**. It also deploys to Vercel unchanged; leave `NEXT_PUBLIC_BASE_PATH` unset there.

## What's next

An AI tutor grounded in the current lesson, a content studio for writing lessons without code, and the next modules: sequences and series, vectors, and an introduction to calculus.

## Contributing

New lessons, better explanations and corrections are all welcome. Run `npm run check` before opening a pull request.

## Licence

Apache 2.0. See [LICENSE](LICENSE).
