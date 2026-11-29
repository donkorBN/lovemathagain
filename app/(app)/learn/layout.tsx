import type { Metadata } from "next";
import { abs } from "@/lib/site";

export const metadata: Metadata = { title: "Learn maths step by step: the full path", description: "Five modules from counting to your first equations: place value, arithmetic, fractions, decimals, percentages, primes and algebra. Free interactive lessons.", alternates: { canonical: abs("/learn/") } };

export default function Layout({ children }: { children: React.ReactNode }) { return children; }
