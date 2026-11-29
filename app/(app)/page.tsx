import type { Metadata } from "next";
import Dashboard from "@/components/Dashboard";
import { SITE_DESCRIPTION, SITE_NAME, abs } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `${SITE_NAME}: learn maths from the very beginning, free` },
  description: SITE_DESCRIPTION,
  alternates: { canonical: abs("/") },
};

export default function Home() { return <Dashboard />; }
