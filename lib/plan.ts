// Pure plan logic, shared by the site and scripts. No imports, so Node can run it directly.

export interface Lesson { slug: string; title: string }
export interface Unit { slug: string; name: string; lessons: Lesson[] }
export interface Link { label: string; url: string }
export interface Phase {
  slug: string; name: string; short: string;
  watch: Link[]; read: Link | null; units: Unit[];
}
export interface Curriculum {
  start: string; totalDays: number; twoDayFromPhase: number;
  capstone: string[]; phases: Phase[];
}

export type Kind = "lesson" | "learn" | "practice" | "unit" | "test" | "review" | "capstone";

/** One study session, before it is placed on a date. */
export interface Step { phase: number; unit: string; kind: Kind; title: string; href: string }
export interface Day extends Step { n: number; date: string }

export const KIND_LABEL: Record<Kind, string> = {
  lesson: "Lesson", learn: "Learn", practice: "Practice", unit: "Unit practice",
  test: "Checkpoint", review: "Review", capstone: "Physics problems",
};

export const TASKS: Record<Kind, string> = {
  lesson: "Learn it (15 min): read the lesson and copy the worked examples into your notebook. Practise (10 min): do the practice problems and mark them straight away.",
  learn: "Learn day: read the lesson, copy every worked example, then try the first 5 practice problems. Write one line on what still feels shaky.",
  practice: "Practice day: do all the practice problems on yesterday's lesson, easy to hard. Mark them, then redo every mistake until it comes out right.",
  unit: "Unit practice: the mixed questions on the unit page, with no notes. Under 80%? Reread those lessons on Sunday.",
  test: "Checkpoint test: the timed questions on the phase page, 30 minutes, no notes. Under 75%? Spend the next two Sundays on your weakest units.",
  review: "First redo any day you missed this week. Then pick the 10 problems you got wrong or found hardest this week and solve them again on a blank page, without notes.",
  capstone: "Find 5 problems on this topic in a first-year physics textbook. For each one, write down which maths you used before you solve it.",
};

export const lessonHref = (p: Phase, u: Unit, l: Lesson) => `/learn/${p.slug}/${u.slug}/${l.slug}/`;
export const unitHref = (p: Phase, u: Unit) => `/learn/${p.slug}/${u.slug}/`;
export const phaseHref = (p: Phase) => `/learn/${p.slug}/`;

/** Every non-Sunday session in order. */
export function steps(c: Curriculum): Step[] {
  const out: Step[] = [];
  c.phases.forEach((p, pi) => {
    const twoDay = pi + 1 >= c.twoDayFromPhase;
    for (const u of p.units) {
      for (const l of u.lessons) {
        const href = lessonHref(p, u, l);
        if (twoDay) {
          out.push({ phase: pi, unit: u.name, kind: "learn", title: l.title, href });
          out.push({ phase: pi, unit: u.name, kind: "practice", title: l.title, href });
        } else {
          out.push({ phase: pi, unit: u.name, kind: "lesson", title: l.title, href });
        }
      }
      out.push({ phase: pi, unit: u.name, kind: "unit", title: "Unit practice: " + u.name, href: unitHref(p, u) });
    }
    out.push({ phase: pi, unit: p.name, kind: "test", title: "Checkpoint test: " + p.name, href: phaseHref(p) });
  });
  const last = c.phases.length - 1;
  for (const t of c.capstone) out.push({ phase: last, unit: "Capstone", kind: "capstone", title: "Physics problems: " + t, href: "" });
  return out;
}

const pad = (n: number) => String(n).padStart(2, "0");
export const isoDate = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const parseDate = (s: string) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };

/** Put the sessions on dates from `start`. Every Sunday is review and catch-up. */
export function layout(seq: Step[], start: string, total: number): Day[] {
  const s = parseDate(start), out: Day[] = [];
  let i = 0;
  for (let n = 0; n < total; n++) {
    const d = new Date(s.getFullYear(), s.getMonth(), s.getDate() + n);
    const date = isoDate(d);
    if (d.getDay() === 0) {
      const prev = out.length ? out[out.length - 1].phase : 0;
      out.push({ n: n + 1, date, phase: prev, unit: "Weekly review", kind: "review", title: "Weekly review & catch-up", href: "" });
    } else {
      const st = seq[Math.min(i++, seq.length - 1)];
      out.push({ n: n + 1, date, ...st });
    }
  }
  return out;
}
