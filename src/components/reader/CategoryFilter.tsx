"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { getCategoryEntry } from "@/lib/category-colors";

interface CategoryFilterProps {
  categories: string[];
  selected: string;
  onChange: (category: string) => void;
  /** Optional per-category story counts (so the user can decide before clicking). */
  counts?: Record<string, number>;
}

const MAX_PRIMARY = 6;

export default function CategoryFilter({
  categories, selected, onChange, counts,
}: CategoryFilterProps) {
  // Sort by count descending when counts are available; else alphabetical.
  const sorted = useMemo(() => {
    if (!counts) return [...categories].sort((a, b) => a.localeCompare(b));
    return [...categories].sort((a, b) => (counts[b] ?? 0) - (counts[a] ?? 0));
  }, [categories, counts]);

  const total = useMemo(() => {
    if (!counts) return null;
    return Object.values(counts).reduce((s, n) => s + n, 0);
  }, [counts]);

  // Split into primary (visible) and overflow (behind "More desks").
  // If splitting would push only one desk into overflow, just show them all —
  // a "More" button for a single item is silly.
  const { primary, overflow } = useMemo(() => {
    if (sorted.length <= MAX_PRIMARY + 1) {
      return { primary: sorted, overflow: [] as string[] };
    }
    let primary = sorted.slice(0, MAX_PRIMARY);
    let overflow = sorted.slice(MAX_PRIMARY);
    // Hoist the active desk into the primary row so the active state stays visible.
    if (selected && overflow.includes(selected)) {
      overflow = overflow.filter((c) => c !== selected);
      primary = [...primary, selected];
    }
    return { primary, overflow };
  }, [sorted, selected]);

  return (
    <nav
      aria-label="Filter by desk"
      className="border-y border-[var(--color-rule-strong)] py-4 -mx-1"
    >
      <div className="px-1">
        <div className="smallcaps text-[10px] text-[var(--color-muted)] mb-3">
          By Desk
        </div>

        <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2.5">
          <FilterTab
            label="All Sections"
            count={total ?? undefined}
            color="var(--color-text)"
            active={selected === ""}
            onClick={() => onChange("")}
          />
          {primary.map((cat) => {
            const c = getCategoryEntry(cat);
            return (
              <FilterTab
                key={cat}
                label={cat}
                count={counts?.[cat]}
                color={`var(${c.cssVar})`}
                active={selected === cat}
                onClick={() => onChange(cat)}
              />
            );
          })}
          {overflow.length > 0 && (
            <MoreDesksMenu
              overflow={overflow}
              counts={counts}
              selected={selected}
              onChange={onChange}
            />
          )}
        </div>
      </div>
    </nav>
  );
}

function FilterTab({
  label,
  count,
  color,
  active,
  onClick,
}: {
  label: string;
  count?: number;
  color: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`group inline-flex items-baseline gap-2 smallcaps-tight transition-colors duration-150 whitespace-nowrap pb-0.5 ${
        active
          ? "text-[var(--color-text-strong)]"
          : "text-[var(--color-muted)] hover:text-[var(--color-text)]"
      }`}
      style={
        active
          ? { boxShadow: `inset 0 -2px 0 ${color}` }
          : undefined
      }
    >
      {/* Dot in desk colour */}
      <span
        className="inline-block w-1.5 h-1.5 rounded-full transition-opacity"
        style={{
          backgroundColor: color,
          opacity: active ? 1 : 0.55,
        }}
        aria-hidden
      />
      <span>{label}</span>
      {count !== undefined && (
        <span
          className={`tnum text-[10px] transition-colors ${
            active ? "text-[var(--color-text)]" : "text-[var(--color-muted)] group-hover:text-[var(--color-text)]"
          }`}
        >
          {count}
        </span>
      )}
    </button>
  );
}

function MoreDesksMenu({
  overflow,
  counts,
  selected,
  onChange,
}: {
  overflow: string[];
  counts?: Record<string, number>;
  selected: string;
  onChange: (category: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  // Close on outside click or Escape.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={wrapRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="group inline-flex items-baseline gap-1.5 smallcaps-tight whitespace-nowrap text-[var(--color-muted)] hover:text-[var(--color-text)] transition-colors duration-150"
      >
        <span>More desks</span>
        <span
          aria-hidden
          className={`text-[10px] transition-transform duration-150 ${open ? "rotate-180" : ""}`}
        >
          ▾
        </span>
        <span className="tnum text-[10px] text-[var(--color-muted)] group-hover:text-[var(--color-text)]">
          {overflow.length}
        </span>
      </button>

      {open && (
        <div
          role="menu"
          className="absolute left-0 top-full mt-2 z-30 min-w-[220px] rounded-sm border border-[var(--color-rule-strong)] bg-[var(--color-paper)] shadow-lg py-2"
        >
          <ul className="flex flex-col">
            {overflow.map((cat) => {
              const c = getCategoryEntry(cat);
              const active = selected === cat;
              return (
                <li key={cat}>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      onChange(cat);
                      setOpen(false);
                    }}
                    className={`w-full flex items-baseline gap-2 px-3 py-1.5 smallcaps-tight text-left transition-colors duration-150 ${
                      active
                        ? "text-[var(--color-text-strong)] bg-[var(--color-rule-faint)]"
                        : "text-[var(--color-text)] hover:bg-[var(--color-rule-faint)]"
                    }`}
                  >
                    <span
                      className="inline-block w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: `var(${c.cssVar})` }}
                      aria-hidden
                    />
                    <span className="flex-1">{cat}</span>
                    {counts?.[cat] !== undefined && (
                      <span className="tnum text-[10px] text-[var(--color-muted)]">
                        {counts[cat]}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
