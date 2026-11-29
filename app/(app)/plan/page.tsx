import type { Metadata } from "next";
import { abs } from "@/lib/site";
import Tracker from "@/components/Tracker";
import { curriculum } from "@/lib/curriculum";
import { steps } from "@/lib/plan";

export const metadata: Metadata = { title: "730-day maths study plan: one topic a day", description: "A free day-by-day plan from counting to university maths for physics: 30 minutes a morning, a review every Sunday, and a tracker for your streak.", alternates: { canonical: abs("/plan/") } };

export default function Home() {
  return (
    <Tracker
      seq={steps(curriculum)}
      phases={curriculum.phases.map((p) => ({ name: p.name, short: p.short }))}
      defaultStart={curriculum.start}
      total={curriculum.totalDays}
    />
  );
}
