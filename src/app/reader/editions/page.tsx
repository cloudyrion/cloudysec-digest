"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Skeleton from "@/components/ui/Skeleton";
import { getEditions } from "@/lib/reader-api";
import type { ReaderEdition } from "@/lib/reader-types";

function parseEdition(raw: string): { vol: string; week: string } {
  const m = raw.match(/^(\d{4})-W(\d{1,2})$/);
  if (!m) return { vol: raw, week: "" };
  return { vol: m[1], week: m[2].padStart(2, "0") };
}

function dateRange(earliest: string | null, latest: string | null): string {
  if (!earliest || !latest) return "Date pending";
  const from = new Date(earliest);
  const to = new Date(latest);
  const fmt: Intl.DateTimeFormatOptions = { day: "numeric", month: "short" };
  if (from.getFullYear() === to.getFullYear()) {
    return `${from.toLocaleDateString("en-GB", fmt)} – ${to.toLocaleDateString("en-GB", fmt)}, ${to.getFullYear()}`;
  }
  return `${from.toLocaleDateString("en-GB", { ...fmt, year: "numeric" })} – ${to.toLocaleDateString("en-GB", { ...fmt, year: "numeric" })}`;
}

export default function EditionsListPage() {
  const [editions, setEditions] = useState<ReaderEdition[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getEditions()
      .then(setEditions)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const totalArticles = editions.reduce((sum, e) => sum + e.article_count, 0);

  return (
    <div className="animate-fade-in">
      {/* Page header */}
      <header className="text-center pb-10 rule-bottom-strong">
        <div className="flex items-center justify-center gap-3 mb-5">
          <span className="block h-[1px] w-12 bg-[var(--color-ink-red)] shrink-0" aria-hidden />
          <span className="smallcaps text-[11px] text-[var(--color-ink-red)]">The Archive</span>
          <span className="block h-[1px] w-12 bg-[var(--color-ink-red)] shrink-0" aria-hidden />
        </div>
        <h1 className="display-xl text-[var(--color-text-strong)] max-w-[18ch] mx-auto" style={{ fontWeight: 700 }}>
          Back Issues
        </h1>
        <p className="body-serif italic text-[var(--color-muted)] mt-4 max-w-[52ch] mx-auto" style={{ fontStyle: "italic", fontSize: "1.1rem" }}>
          Every weekly digest filed by the desk, preserved for the record.
        </p>
        {!loading && editions.length > 0 && (
          <div className="mt-6 smallcaps-tight text-[10px] text-[var(--color-muted)] tnum">
            {editions.length} {editions.length === 1 ? "edition" : "editions"} ·{" "}
            {totalArticles.toLocaleString()} stories indexed
          </div>
        )}
      </header>

      {/* Issues — vertical rhythm */}
      {loading ? (
        <div className="mt-10 space-y-10">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
      ) : editions.length === 0 ? (
        <p className="text-center mt-16 body-serif italic text-[var(--color-muted)]">
          The press has yet to run its first issue.
        </p>
      ) : (
        <ol className="mt-2">
          {editions.map((e, i) => {
            const { vol, week } = parseEdition(e.edition);
            const dates = dateRange(e.earliest, e.latest);
            const isLatest = i === 0;

            return (
              <li
                key={e.edition}
                className="border-b border-[var(--color-rule-strong)]"
              >
                <Link
                  href={`/reader/editions/${e.edition}`}
                  className="group grid grid-cols-1 md:grid-cols-[140px_1fr_auto] gap-6 md:gap-10 items-baseline py-10 hover:bg-[color-mix(in_srgb,var(--color-ink-red)_3%,transparent)] -mx-5 px-5 sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12 transition-colors"
                >
                  {/* Big issue number */}
                  <div className="md:text-right">
                    <div
                      className="tnum"
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "clamp(3rem, 6vw, 4.5rem)",
                        lineHeight: 0.86,
                        color: "var(--color-text-strong)",
                        fontVariationSettings: '"opsz" 144',
                        fontWeight: 700,
                      }}
                    >
                      {week || "—"}
                    </div>
                    <div className="smallcaps-tight text-[10px] text-[var(--color-muted)] tnum mt-1">
                      Vol. {vol}
                    </div>
                  </div>

                  {/* Spread — date range, headline preview */}
                  <div>
                    <div className="flex items-center gap-3 mb-3 flex-wrap">
                      <span className="smallcaps text-[11px] text-[var(--color-ink-red)]">
                        {isLatest ? "Current Issue" : "Back Issue"}
                      </span>
                      <span className="text-[var(--color-rule-faint)]" aria-hidden>·</span>
                      <span className="smallcaps-tight text-[10px] text-[var(--color-muted)] tnum">
                        {dates}
                      </span>
                    </div>

                    {e.top_articles && e.top_articles.length > 0 ? (
                      <h3
                        className="display-md text-[var(--color-text-strong)] group-hover:text-[var(--color-ink-red)] transition-colors mb-3 line-clamp-2 max-w-[36ch]"
                        style={{ fontSize: "clamp(1.1rem, 1.4vw, 1.45rem)" }}
                      >
                        {e.top_articles[0]}
                      </h3>
                    ) : (
                      <h3 className="display-md italic text-[var(--color-muted)] mb-3">
                        Issue contents pending.
                      </h3>
                    )}

                    {e.top_articles && e.top_articles.length > 1 && (
                      <ul className="body-serif text-sm text-[var(--color-muted)] space-y-1">
                        {e.top_articles.slice(1, 3).map((title) => (
                          <li key={title} className="line-clamp-1">
                            <span className="text-[var(--color-rule-strong)] mr-2" aria-hidden>·</span>
                            {title}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Right: count + open arrow */}
                  <div className="md:text-right shrink-0">
                    <div className="display-md tnum text-[var(--color-text-strong)]">
                      {e.article_count}
                    </div>
                    <div className="smallcaps-tight text-[10px] text-[var(--color-muted)] mb-4">
                      stories filed
                    </div>
                    <div className="smallcaps-tight text-[10px] text-[var(--color-ink-red)] group-hover:underline underline-offset-4">
                      Open issue →
                    </div>
                  </div>
                </Link>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
