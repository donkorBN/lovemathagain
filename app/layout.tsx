import type { Metadata, Viewport } from "next";
import "katex/dist/katex.min.css";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Love Math Again", template: "%s · Love Math Again" },
  description: "Learn maths from counting to calculus, one short interactive lesson at a time. Free, self-paced, no pressure.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#2f55e4" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Literata:opsz,wght@7..72,500;7..72,600&family=Caveat:wght@600&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
