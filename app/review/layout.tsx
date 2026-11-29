import type { Metadata } from "next";
import { abs } from "@/lib/site";

export const metadata: Metadata = { title: "Review", robots: { index: false, follow: true } };

export default function Layout({ children }: { children: React.ReactNode }) { return children; }
