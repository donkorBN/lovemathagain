"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "./Icon";
import { useProgress, todayXp, useHydrated, dueConcepts } from "@/lib/progress";

const ITEMS = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/learn/", label: "Learn", icon: "learn" },
  { href: "/review/", label: "Review", icon: "review" },
  { href: "/explore/", label: "Explore", icon: "explore" },
  { href: "/discover/", label: "Discover", icon: "discover" },
  { href: "/glossary/", label: "Glossary", icon: "book", desktopOnly: true },
  { href: "/profile/", label: "You", icon: "user" },
];

export default function AppNav() {
  const path = usePathname() || "/";
  const p = useProgress(); const ready = useHydrated();
  const due = ready ? dueConcepts(p).length : 0;
  const active = (h: string) => (h === "/" ? path === "/" : path.startsWith(h.replace(/\/$/, "")));
  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex fixed inset-y-0 left-0 w-60 flex-col border-r border-line bg-white px-4 py-6 z-30">
        <Link href="/" className="px-3 mb-8 font-serif text-2xl font-semibold">Love Math <span className="text-brand">Again</span></Link>
        <nav className="flex flex-col gap-1" aria-label="Main">
          {ITEMS.map((it) => (
            <Link key={it.href} href={it.href} aria-current={active(it.href) ? "page" : undefined}
              className={"flex items-center gap-3 rounded-xl px-3 h-12 font-semibold text-[15px] transition-colors " + (active(it.href) ? "bg-brand-soft text-brand border-2 border-brand/30" : "text-ink/70 hover:bg-soft border-2 border-transparent")}>
              <Icon name={it.icon} className="size-6" />{it.label}
              {it.href === "/review/" && due > 0 && <span className="ml-auto chip h-6 px-2 bg-gold text-white text-xs">{due}</span>}
            </Link>
          ))}
        </nav>
        <div className="mt-auto px-3 text-sm text-muted space-y-1">
          <Link href="/notes/" className="block hover:text-ink">Lesson notes</Link>
          <Link href="/plan/" className="block hover:text-ink">730-day plan</Link>
        </div>
      </aside>

      {/* Mobile top bar */}
      <header className="lg:hidden sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-line">
        <div className="h-14 px-4 flex items-center justify-between">
          <Link href="/" className="font-serif text-xl font-semibold">Love Math <span className="text-brand">Again</span></Link>
          <div className="flex items-center gap-3 text-sm font-bold">
            <span className="flex items-center gap-1 text-[#e8590c]"><Icon name="flame" fill className="size-5" />{ready ? p.streak.count : 0}</span>
            <span className="flex items-center gap-1 text-gold"><Icon name="bolt" fill className="size-5" />{ready ? todayXp(p) : 0}</span>
          </div>
        </div>
      </header>

      {/* Mobile tab bar */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-line pb-[env(safe-area-inset-bottom)]" aria-label="Main">
        <div className="grid grid-cols-6">
          {ITEMS.filter((i) => !i.desktopOnly).map((it) => (
            <Link key={it.href} href={it.href} aria-current={active(it.href) ? "page" : undefined}
              className={"relative flex flex-col items-center justify-center h-16 text-[11px] font-semibold " + (active(it.href) ? "text-brand" : "text-muted")}>
              <Icon name={it.icon} className="size-6" />{it.label}
              {it.href === "/review/" && due > 0 && <span className="absolute top-2 right-[22%] size-4 rounded-full bg-gold text-white text-[10px] grid place-items-center">{due}</span>}
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
