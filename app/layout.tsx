import type { Metadata, Viewport } from "next";
import Link from "next/link";
import "katex/dist/katex.min.css";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Love Math Again", template: "%s · Love Math Again" },
  description: "A free 730-day maths habit: 30 minutes a day, from counting to the maths a physics degree starts with.",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Caveat:wght@600&family=Inter:wght@400;500;600&family=Literata:opsz,wght@7..72,600&display=swap" rel="stylesheet" />
      </head>
      <body>
        <header className="site-head">
          <div className="wrap">
            <Link href="/" className="logo">Love Math <span>Again</span></Link>
            <nav className="nav" aria-label="Main">
              <Link href="/">Today</Link>
              <Link href="/learn/">Course</Link>
              <Link href="/how-it-works/">How it works</Link>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-foot">
          <div className="wrap">
            Free and open source. Lessons live in <code>content/lessons</code> on{" "}
            <a href="https://github.com/donkorBN/lovemathagain">GitHub</a>; corrections and new lessons are welcome.
          </div>
        </footer>
      </body>
    </html>
  );
}
