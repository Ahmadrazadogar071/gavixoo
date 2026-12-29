"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav } from "@/lib/site";
import { Logo } from "./Logo";
import { Icon } from "./Icon";

export function Header() {
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  useEffect(() => { setMenu(false); setSearch(false); }, [path]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && (setMenu(false), setSearch(false));
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function toggleTheme() {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch {}
  }
  const iconBtn = "inline-flex size-11 shrink-0 items-center justify-center rounded-xl hover:bg-chip";

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur">
      <div className="wrap flex h-16 items-center gap-1">
        <Link href="/" className="mr-auto" aria-label="Gavixoo home"><Logo /></Link>
        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} aria-current={active(n.href) ? "page" : undefined}
                  className={`block whitespace-nowrap rounded-lg px-2 py-2 text-sm font-medium hover:text-link ${active(n.href) ? "bg-chip text-link" : ""}`}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <button type="button" className={iconBtn} aria-label="Search" aria-expanded={search} aria-controls="header-search"
          onClick={() => { setSearch(!search); setMenu(false); }}><Icon name="search" /></button>
        <button type="button" className={iconBtn} aria-label="Toggle dark mode" onClick={toggleTheme}>
          <span className="dark-hide"><Icon name="moon" /></span><span className="dark-show"><Icon name="sun" /></span>
        </button>
        <button type="button" className={`${iconBtn} xl:hidden`} aria-label="Menu" aria-expanded={menu} aria-controls="mobile-menu"
          onClick={() => { setMenu(!menu); setSearch(false); }}><Icon name={menu ? "close" : "menu"} /></button>
      </div>
      {search && (
        <div id="header-search" className="border-t border-line">
          <form action="/search/" className="wrap flex gap-2 py-3" role="search">
            <label htmlFor="hq" className="sr-only">Search Gavixoo</label>
            <input id="hq" name="q" type="search" autoFocus required className="field" placeholder="Search tools, software and guides" />
            <button className="btn btn-primary">Search</button>
          </form>
        </div>
      )}
      {menu && (
        <nav id="mobile-menu" aria-label="Mobile" className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line xl:hidden">
          <ul className="wrap py-2">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} onClick={() => setMenu(false)} aria-current={active(n.href) ? "page" : undefined}
                  className={`block rounded-lg px-3 py-3 font-medium ${active(n.href) ? "bg-chip text-link" : ""}`}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
