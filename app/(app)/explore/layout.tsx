import type { Metadata } from "next";
import { abs } from "@/lib/site";

export const metadata: Metadata = { title: "The map of mathematics: what to learn and in what order", description: "See how every area of mathematics connects, from arithmetic to calculus, linear algebra, topology and beyond, with the prerequisites for each.", alternates: { canonical: abs("/explore/") } };

export default function Layout({ children }: { children: React.ReactNode }) { return children; }
