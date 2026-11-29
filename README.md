# Love Math Again

A free, open course that takes you from counting to university maths for physics, one 30-minute lesson a day for 730 days.

Every lesson has a plain-English explanation, worked examples, practice problems and hidden answers. The home page is a daily tracker: it shows today's lesson, your streak and a square for every day of the two years.

**Live site:** https://donkorbn.github.io/lovemathagain/

## How it works

- **Monday to Saturday:** one lesson. 5 min warm-up, 15 min learning, 10 min practice.
- **Sunday:** review and catch-up.
- **End of each unit:** a mixed practice set. **End of each phase:** a timed checkpoint test.
- **From Phase 7:** each topic gets two days, one to learn it and one to practise it.
- Starting later? Set your own start date on the home page and the whole plan moves with you. Progress is saved in your browser.

## The course

| # | Phase | Lessons written |
|---|-------|-----------------|
| 1 | Number foundations: place value, the four operations, order of operations, factors and primes | ✅ all 42, plus unit practice and checkpoint test |
| 2 | Fractions, decimals & integers | outline |
| 3 | Algebra I | outline |
| 4 | Geometry | outline |
| 5 | Algebra II & functions | outline |
| 6 | Trigonometry | outline |
| 7 | Vectors, matrices & precalculus | outline |
| 8 | Calculus I: limits & derivatives | outline |
| 9 | Calculus II: integrals & series | outline |
| 10 | University maths for physics | outline |

Lessons that aren't written yet still have a page. It tells you what to study and links a free course (Khan Academy) and a free textbook (OpenStax) for that phase.

## Running it locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run check      # checks every arithmetic answer against its question
npm run build      # static site in out/
```

Built with Next.js (static export), Markdown lessons and KaTeX for maths.

## Project layout

```
content/
  curriculum.json            the whole course: phases → units → lessons, start date
  lessons/<phase>/<unit>/<lesson>.md
  units/<phase>/<unit>.md    unit practice sets
  phases/<phase>.md          checkpoint tests
app/                         Next.js pages (tracker, course, lesson pages)
components/                  Tracker, Sidebar, lesson rendering
lib/plan.ts                  turns the curriculum into a dated 730-day plan
scripts/check-answers.mjs    verifies arithmetic answers
scripts/export-plan.mjs      writes public/plan.csv
```

## Writing a lesson

Create the Markdown file at the path that matches the slugs in `content/curriculum.json`, and it appears on the site automatically. Use this shape:

```markdown
# Lesson title

One or two sentences on why this matters.

## The idea
Explanation. Use $...$ for inline maths and $$...$$ for display maths.

## Worked examples
**Example 1.** …

## Practice
1. …
(10 problems, easy to hard)

## Answers
1. …
```

Everything after `## Answers` is hidden behind a "Show answers" button. Run `npm run check` before you open a pull request.

## Deploying

Pushes to `main` build and deploy to GitHub Pages through `.github/workflows/deploy.yml`. To turn it on once, go to the repo's **Settings → Pages** and set **Source** to **GitHub Actions**.

It also deploys to Vercel with no changes. Leave `NEXT_PUBLIC_BASE_PATH` unset there.

## Contributing

Corrections, clearer explanations, better practice problems and new lessons are all welcome. Open an issue or a pull request.

## Licence

Apache 2.0. See [LICENSE](LICENSE).
