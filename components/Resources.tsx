import type { Phase } from "@/lib/plan";

export default function Resources({ phase }: { phase: Phase }) {
  return (
    <p className="small muted" style={{ marginTop: 10 }}>
      Want a video or more exercises?{" "}
      {phase.watch.map((w, i) => (
        <span key={w.url}>{i ? ", " : ""}<a href={w.url}>{w.label}</a></span>
      ))}
      {phase.read && <> · <a href={phase.read.url}>{phase.read.label}</a> (free textbook)</>}
    </p>
  );
}
