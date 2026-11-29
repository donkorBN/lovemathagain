import Tracker from "@/components/Tracker";
import { curriculum } from "@/lib/curriculum";
import { steps } from "@/lib/plan";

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
