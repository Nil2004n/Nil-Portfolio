"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";
import ThemeToggle from "./ThemeToggle";
import { OPEN_PALETTE_EVENT } from "./CommandPalette";

export default function Header() {
  const pathname = usePathname();
  return (
    <header className="site-header">
      <div className="wrap">
        <Link href="/" className="brand">{site.name}</Link>
        <nav className="nav" aria-label="Main">
          {site.nav.map((n) => (
            <Link key={n.href} href={n.href}
              aria-current={pathname === n.href || pathname.startsWith(n.href + "/") ? "page" : undefined}>
              {n.label}
            </Link>
          ))}
          <ThemeToggle />
          <button type="button" className="theme-toggle" aria-label="Open jump menu (Ctrl or Command plus K)" onClick={() => window.dispatchEvent(new Event(OPEN_PALETTE_EVENT))}>Jump <kbd>⌘K</kbd></button>
        </nav>
      </div>
    </header>
  );
}
