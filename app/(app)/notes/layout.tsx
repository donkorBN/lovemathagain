import "../../legacy.css";

export default function LegacyLayout({ children }: { children: React.ReactNode }) {
  return <div className="legacy pb-24">{children}</div>;
}
