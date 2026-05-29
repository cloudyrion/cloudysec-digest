"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useSearch, type SearchHit } from "@/lib/use-search";
import { getCategoryEntry } from "@/lib/category-colors";

interface SearchPaletteProps {
  open: boolean;
  onClose: () => void;
}

function timeAgo(dateStr: string | null): string {
  if (!dateStr) return "";
  const diff = Date.now() - new Date(dateStr).getTime();
  const hours = Math.floor(diff / 3600000);
  if (hours < 1) return "just now";
  if (hours < 24) return `${hours}h`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d`;
  return new Date(dateStr).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

export default function SearchPalette({ open, onClose }: SearchPaletteProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const { hits, total, loading, error } = useSearch(query);

  // Reset query + cursor when the palette closes.
  useEffect(() => {
    if (!open) {
      setQuery("");
      setCursor(0);
    } else {
      // Defer focus to next tick so the input is mounted.
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  // Lock body scroll while open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [open]);

  // Keep cursor in range whenever hits change.
  useEffect(() => { setCursor(0); }, [query]);

  // Scroll the active row into view.
  useEffect(() => {
    if (!listRef.current) return;
    const el = listRef.current.querySelector<HTMLElement>(`[data-cursor="${cursor}"]`);
    el?.scrollIntoView({ block: "nearest" });
  }, [cursor]);

  const goToHit = useCallback((hit: SearchHit) => {
    onClose();
    router.push(`/reader/article/${hit.id}`);
  }, [router, onClose]);

  const onKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (hits.length > 0) setCursor((c) => Math.min(c + 1, hits.length - 1));
      return;
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (hits.length > 0) setCursor((c) => Math.max(c - 1, 0));
      return;
    }
    if (e.key === "Enter") {
      e.preventDefault();
      const hit = hits[cursor];
      if (hit) goToHit(hit);
    }
  }, [hits, cursor, goToHit, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search"
      className="fixed inset-0 z-[100] flex items-start justify-center px-4 sm:px-8 pt-[8vh] sm:pt-[12vh] animate-fade-in"
      onKeyDown={onKeyDown}
    >
      {/* Scrim */}
      <div
        className="absolute inset-0 bg-[var(--overlay-bg)] backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden
      />

      {/* Palette */}
      <div className="relative w-full max-w-[680px] bg-[var(--color-bg)] border border-[var(--color-rule-strong)] shadow-2xl">
        {/* Top hairline meta row */}
        <div className="flex items-center justify-between px-4 py-1.5 border-b border-[var(--color-rule-faint)]">
          <span className="smallcaps-tight text-[10px] text-[var(--color-muted)]">
            The Search Desk
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="smallcaps-tight text-[10px] text-[var(--color-muted)] hover:text-[var(--color-ink-red)]"
          >
            Esc to close
          </button>
        </div>

        {/* Input row */}
        <div className="flex items-center gap-3 px-4 py-3 border-b-[2px] border-[var(--color-ink-red)]">
          <span aria-hidden className="text-[var(--color-ink-red)]">
            <SearchIcon />
          </span>
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              loading
                ? "Indexing the archive…"
                : `Search across ${total.toLocaleString()} stories…`
            }
            className="flex-1 bg-transparent outline-none border-none body-serif-lead text-[var(--color-text-strong)] placeholder:text-[var(--color-muted)] placeholder:italic placeholder:font-normal"
            style={{ fontSize: "1.15rem", fontWeight: 500 }}
            autoComplete="off"
            spellCheck={false}
          />
          {query.length > 0 && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear query"
              className="smallcaps-tight text-[10px] text-[var(--color-muted)] hover:text-[var(--color-text)]"
            >
              Clear
            </button>
          )}
        </div>

        {/* Results */}
        <div className="max-h-[60vh] overflow-y-auto">
          {error ? (
            <div className="px-4 py-12 text-center body-serif italic text-[var(--color-muted)]">
              Search is unavailable: {error}
            </div>
          ) : query.trim().length === 0 ? (
            <div className="px-6 py-12 text-center">
              <div className="smallcaps text-[10px] text-[var(--color-muted)] mb-2">
                Begin typing
              </div>
              <p className="body-serif italic text-sm text-[var(--color-muted)] max-w-[44ch] mx-auto">
                Search by headline, source, CVE identifier, or any keyword.
                Results rank by editorial relevance.
              </p>
            </div>
          ) : hits.length === 0 && !loading ? (
            <div className="px-6 py-12 text-center body-serif italic text-[var(--color-muted)]">
              The wires are quiet on “{query}”.
            </div>
          ) : (
            <ul ref={listRef}>
              {hits.map((h, i) => (
                <ResultRow
                  key={h.id}
                  hit={h}
                  active={i === cursor}
                  index={i}
                  onClick={() => goToHit(h)}
                  onMouseEnter={() => setCursor(i)}
                />
              ))}
            </ul>
          )}
        </div>

        {/* Footer keyboard legend */}
        <div className="flex items-center justify-between px-4 py-2 border-t border-[var(--color-rule-faint)]">
          <div className="flex items-center gap-3 smallcaps-tight text-[10px] text-[var(--color-muted)]">
            <Kbd>↑</Kbd><Kbd>↓</Kbd> navigate
            <span className="text-[var(--color-rule-faint)]" aria-hidden>·</span>
            <Kbd>↵</Kbd> open
            <span className="text-[var(--color-rule-faint)]" aria-hidden>·</span>
            <Kbd>Esc</Kbd> close
          </div>
          {hits.length > 0 && (
            <span className="smallcaps-tight text-[10px] text-[var(--color-muted)] tnum">
              {hits.length} {hits.length === 1 ? "result" : "results"}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function ResultRow({
  hit, active, index, onClick, onMouseEnter,
}: {
  hit: SearchHit;
  active: boolean;
  index: number;
  onClick: () => void;
  onMouseEnter: () => void;
}) {
  const cat = getCategoryEntry(hit.category);
  return (
    <li
      data-cursor={index}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      className={`group cursor-pointer border-t border-[var(--color-rule-faint)] first:border-t-0 px-4 py-3 transition-colors ${
        active ? "bg-[color-mix(in_srgb,var(--color-ink-red)_8%,transparent)]" : ""
      }`}
    >
      <div className="flex items-baseline gap-3 mb-1">
        <span className="block w-1 h-1 rounded-full shrink-0 mt-1.5" style={{ backgroundColor: `var(${cat.cssVar})` }} aria-hidden />
        <span className="smallcaps-tight text-[10px]" style={{ color: `var(${cat.cssVar})` }}>
          {hit.category}
        </span>
        <span className="text-[var(--color-rule-faint)]" aria-hidden>·</span>
        <span className="smallcaps-tight text-[10px] text-[var(--color-muted)] truncate max-w-[24ch]">
          {hit.source_name}
        </span>
        <span className="flex-1" />
        <span className="smallcaps-tight text-[10px] text-[var(--color-muted)] tnum shrink-0">
          {timeAgo(hit.published)}
        </span>
      </div>
      <h4 className={`font-serif text-[16px] leading-snug ${
        active ? "text-[var(--color-ink-red)]" : "text-[var(--color-text-strong)] group-hover:text-[var(--color-ink-red)]"
      }`}>
        {hit.title}
      </h4>
      {hit.summary_en && (
        <p className="body-serif text-[13px] text-[var(--color-muted)] leading-snug mt-1 line-clamp-1 italic" style={{ fontStyle: "italic" }}>
          {hit.summary_en}
        </p>
      )}
    </li>
  );
}

function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 border border-[var(--color-rule-faint)] text-[var(--color-text)] font-mono text-[10px] tracking-normal mr-1">
      {children}
    </span>
  );
}

function SearchIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      aria-hidden
    >
      <circle cx="7" cy="7" r="4.5" />
      <path d="m13.5 13.5-3-3" />
    </svg>
  );
}
