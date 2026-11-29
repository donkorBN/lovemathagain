"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "./Icon";
import { useProgress, todayXp, useHydrated, dueConcepts } from "@/lib/progress";

const ITEMS = [
  { href: "/", label: "Today", icon: "home" },
  { href: "/learn/", label: "Learn", icon: "learn" },
  { href: "/explore/", label: "Explore", icon: "explore" },
  { href: "/discover/", label: "Discover", icon: "discover", desktopOnly: true },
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
      <aside className="hidden lg:flex fixed inset-y-0 left-0 w-64 flex-col border-r border-line bg-white px-5 py-7 z-30">
        <Link href="/" className="px-3 mb-10 text-[19px] font-semibold tracking-tight">Love Math Again</Link>
        <nav className="flex flex-col gap-0.5" aria-label="Main">
          {ITEMS.map((it) => (
            <Link key={it.href} href={it.href} aria-current={active(it.href) ? "page" : undefined}
              className={"flex items-center gap-3 rounded-xl px-3 h-11 text-[15px] transition-colors " + (active(it.href) ? "bg-soft text-ink font-semibold" : "text-muted hover:text-ink hover:bg-soft/60")}>
              <Icon name={it.icon} className="size-5" />{it.label}
            </Link>
          ))}
          <Link href="/review/" className="flex items-center gap-3 rounded-xl px-3 h-11 text-[15px] text-muted hover:text-ink hover:bg-soft/60">
            <Icon name="review" className="size-5" />Review
            {due > 0 && <span className="ml-auto min-w-6 h-6 px-2 rounded-full bg-gold-soft text-[#B4530A] text-xs font-semibold grid place-items-center">{due}</span>}
          </Link>
        </nav>
        <div className="mt-auto space-y-4">
          <div className="rounded-2xl bg-soft p-4 flex items-center gap-3">
            <Icon name="flame" fill className="size-6 text-gold" />
            <div className="text-sm"><p className="font-semibold">{ready ? p.streak.count : 0} day streak</p><p className="text-muted">{ready ? todayXp(p) : 0} XP today</p></div>
          </div>
          <div className="px-3 text-sm text-muted space-y-1.5">
            <Link href="/notes/" className="block hover:text-ink">Lesson notes</Link>
            <Link href="/plan/" className="block hover:text-ink">730-day plan</Link>
          </div>
        </div>
      </aside>

      {/* Mobile top bar */}
      <header className="lg:hidden sticky top-0 z-30 bg-white/90 backdrop-blur-md">
        <div className="h-14 px-5 flex items-center justify-between">
          <Link href="/" className="text-[17px] font-semibold tracking-tight">Love Math Again</Link>
          <div className="flex items-center gap-4 text-[15px] font-semibold">
            <span className="flex items-center gap-1" aria-label={`${ready ? p.streak.count : 0} day streak`}><Icon name="flame" fill className="size-[18px] text-gold" />{ready ? p.streak.count : 0}</span>
            <Link href="/profile/" aria-label="Your progress" className="size-8 rounded-full bg-soft grid place-items-center"><Icon name="user" className="size-4" /></Link>
          </div>
        </div>
      </header>

      {/* Mobile tab bar */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-line pb-[env(safe-area-inset-bottom)]" aria-label="Main">
        <div className="grid grid-cols-4">
          {ITEMS.filter((i) => !i.desktopOnly).map((it) => (
            <Link key={it.href} href={it.href} aria-current={active(it.href) ? "page" : undefined}
              className={"flex flex-col items-center justify-center gap-1 h-[66px] text-[11px] " + (active(it.href) ? "text-ink font-semibold" : "text-muted")}>
              <Icon name={it.icon} className="size-[22px]" />{it.label}
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
}
