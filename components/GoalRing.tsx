export default function GoalRing({ value, goal, size = 120 }: { value: number; goal: number; size?: number }) {
  const r = (size - 14) / 2, c = 2 * Math.PI * r, pct = Math.min(1, value / goal);
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`${value} of ${goal} XP today`}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={12} className="stroke-soft" />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={12} strokeLinecap="round" className={pct >= 1 ? "stroke-ok" : "stroke-gold"}
        strokeDasharray={c} strokeDashoffset={c * (1 - pct)} transform={`rotate(-90 ${size / 2} ${size / 2})`} style={{ transition: "stroke-dashoffset .8s ease" }} />
      <text x="50%" y="47%" textAnchor="middle" className="fill-ink font-bold" style={{ fontSize: size / 4.4 }}>{value}</text>
      <text x="50%" y="66%" textAnchor="middle" className="fill-muted" style={{ fontSize: size / 10 }}>of {goal} XP</text>
    </svg>
  );
}
