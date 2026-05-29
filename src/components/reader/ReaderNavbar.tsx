"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import SearchPalette from "@/components/reader/SearchPalette";

const NAV_ITEMS = [
  { href: "/reader", label: "Front Page" },
  { href: "/reader/trending", label: "Trending" },
  { href: "/reader/editions", label: "Issues" },
];

const ROLE_ITEMS = [
  { href: "/reader/for/ciso", label: "CISO" },
  { href: "/reader/for/soc-analyst", label: "SOC Analyst" },
  { href: "/reader/for/devsecops", label: "DevSecOps" },
  { href: "/reader/for/compliance", label: "Compliance" },
  { href: "/reader/for/researcher", label: "Researcher" },
];

export default function ReaderNavbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [roleOpen, setRoleOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [isMac, setIsMac] = useState(false);

  // Detect platform once on mount so we render ⌘ on macOS, Ctrl elsewhere.
  useEffect(() => {
    if (typeof navigator !== "undefined") {
      setIsMac(/Mac|iPhone|iPad|iPod/.test(navigator.platform));
    }
  }, []);

  // Global Cmd+K / Ctrl+K shortcut.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const mod = e.metaKey || e.ctrlKey;
      if (mod && (e.key === "k" || e.key === "K")) {
        e.preventDefault();
        setSearchOpen((v) => !v);
      } else if (e.key === "/" && !searchOpen) {
        // "/" shortcut while not already in an input
        const tag = (e.target as HTMLElement)?.tagName;
        if (tag !== "INPUT" && tag !== "TEXTAREA") {
          e.preventDefault();
          setSearchOpen(true);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [searchOpen]);

  const navLinkCls = (active: boolean) =>
    `relative px-4 h-10 inline-flex items-center smallcaps-tight transition-colors ${
      active
        ? "text-[var(--color-ink-red)] before:absolute before:bottom-[-1px] before:left-3 before:right-3 before:h-[2px] before:bg-[var(--color-ink-red)]"
        : "text-[var(--color-text)] hover:text-[var(--color-ink-red)]"
    }`;

  return (
    <>
    <nav
      className="sticky top-0 z-40 bg-[var(--color-bg)] border-b border-[var(--color-rule-strong)]"
      aria-label="Sections"
    >
      <div className="mx-auto max-w-[1280px] flex items-center h-10 px-5 sm:px-8 lg:px-12">
        {/* Desktop nav */}
        <div className="hidden md:flex items-center -ml-4">
          {NAV_ITEMS.map((item) => (
            <Link key={item.href} href={item.href} className={navLinkCls(pathname === item.href)}>
              {item.label}
            </Link>
          ))}
          <span className="text-[var(--color-rule-faint)] mx-1" aria-hidden>·</span>
          <div
            className="relative"
            onMouseEnter={() => setRoleOpen(true)}
            onMouseLeave={() => setRoleOpen(false)}
          >
            <button
              type="button"
              className={navLinkCls(pathname.startsWith("/reader/for"))}
              onClick={() => setRoleOpen((v) => !v)}
              aria-expanded={roleOpen}
              aria-haspopup="menu"
            >
              By Desk ↓
            </button>
            {roleOpen && (
              <div
                role="menu"
                className="absolute top-full left-0 min-w-[220px] py-2 bg-[var(--color-bg)] border-t-2 border-[var(--color-ink-red)] border-x border-b border-[var(--color-rule-strong)]"
              >
                {ROLE_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    role="menuitem"
                    className="block px-5 py-2 smallcaps-tight text-[var(--color-text)] hover:text-[var(--color-ink-red)] hover:bg-[var(--color-paper)]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex-1" />

        {/* Right side: search + theme toggle (desktop) */}
        <div className="hidden md:flex items-center gap-5">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="inline-flex items-center gap-2 smallcaps-tight text-[var(--color-muted)] hover:text-[var(--color-ink-red)] transition-colors"
            aria-label="Open search"
            title={`Search the archive (${isMac ? "⌘" : "Ctrl"}+K)`}
          >
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" aria-hidden>
              <circle cx="7" cy="7" r="4.5" />
              <path d="m13.5 13.5-3-3" />
            </svg>
            <span>Search</span>
            <span className="hidden lg:inline-flex items-center gap-0.5 ml-1 text-[9px] tracking-normal">
              <kbd className="inline-flex items-center justify-center px-1 h-[16px] border border-[var(--color-rule-faint)] font-mono">{isMac ? "⌘" : "Ctrl"}</kbd>
              <kbd className="inline-flex items-center justify-center px-1 h-[16px] border border-[var(--color-rule-faint)] font-mono">K</kbd>
            </span>
          </button>
          <ThemeToggle />
        </div>

        {/* Mobile: search + hamburger */}
        <div className="md:hidden flex items-center gap-4 ml-auto">
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Open search"
            className="inline-flex items-center text-[var(--color-text)] hover:text-[var(--color-ink-red)]"
          >
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" aria-hidden>
              <circle cx="7" cy="7" r="4.5" />
              <path d="m13.5 13.5-3-3" />
            </svg>
          </button>
          <button
            type="button"
            className="inline-flex items-center smallcaps-tight text-[var(--color-text)] gap-2"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            <span aria-hidden>☰</span>
            <span>Sections</span>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[var(--color-rule-strong)] bg-[var(--color-paper)]">
          <div className="px-5 py-3 flex flex-col">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`py-3 smallcaps-tight ${
                  pathname === item.href ? "text-[var(--color-ink-red)]" : "text-[var(--color-text)]"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="smallcaps-tight text-[10px] text-[var(--color-muted)] mt-3 mb-1">
              By Desk
            </div>
            {ROLE_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 smallcaps-tight text-[var(--color-text)]"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-4">
              <ThemeToggle />
            </div>
          </div>
        </div>
      )}
    </nav>
    <SearchPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
