import type { Metadata } from "next";
import { abs } from "@/lib/site";

export const metadata: Metadata = { title: "Maths glossary: plain-English definitions", description: "Clear definitions of the words you meet in maths, from numerator and prime number to variable and equation, each with an example.", alternates: { canonical: abs("/glossary/") } };

export default function Layout({ children }: { children: React.ReactNode }) { return children; }
