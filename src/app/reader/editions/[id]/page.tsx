"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Skeleton from "@/components/ui/Skeleton";
import { getEdition } from "@/lib/reader-api";
import { getCategoryEntry } from "@/lib/category-colors";
import { highestCvss } from "@/lib/severity";
import type { EditionDetail, ReaderArticle } from "@/lib/reader-types";

function parseEdition(raw: string): { vol: string; week: string } {
  const m = raw.match(/^(\d{4})-W(\d{1,2})$/);
  if (!m) return { vol: raw, week: "" };
  return { vol: m[1], week: m[2].padStart(2, "0") };
}

function safeAnchor(s: string): string {
  return `cat-${s.replace(/[^a-z0-9]/gi, "-").toLowerCase()}`;
}

export default function SingleEditionPage() {
  const { id } = useParams<{ id: string }>();
  const [edition, setEdition] = useState<EditionDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    getEdition(id)
      .then((e) => {
        if (!cancelled) setEdition(e);
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  const grouped = useMemo(() => {
    if (!edition) return [] as Array<[string, ReaderArticle[]]>;
    const map = new Map<string, ReaderArticle[]>();
    for (const a of edition.articles) {
      const k = a.category || "Other";
      if (!map.has(k)) map.set(k, []);
      map.get(k)!.push(a);
    }
    return Array.from(map.entries()).sort((a, b) => b[1].length - a[1].length);
  }, [edition]);

  if (loading) {
    return (
      <div className="space-y-6 max-w-[860px] mx-auto">
        <Skeleton className="h-8 w-48 mx-auto" />
        <Skeleton className="h-32" />
        <Skeleton className="h-64" />
      </div>
    );
  }

  if (!edition) {
    return (
      <div className="text-center py-20">
        <div className="smallcaps text-[10px] text-[var(--color-muted)] mb-2">404</div>
        <p className="display-md text-[var(--color-text-strong)]">Edition not found.</p>
        <Link
          href="/reader/editions"
          className="smallcaps-tight text-[10px] text-[var(--color-ink-red)] mt-6 inline-block hover:underline underline-offset-4"
        >
          ← Back to the Archive
        </Link>
      </div>
    );
  }

  const { vol, week } = parseEdition(edition.edition);

  // Stat: top relevance score
  const topRelevance = edition.articles.reduce(
    (max, a) => (a.relevance > max ? a.relevance : max),
    0,
  );
  // Stat: count of articles with CVSS data
  const cvssCount = edition.articles.filter((a) => (a.cvss_data?.length ?? 0) > 0).length;

  return (
    <div className="animate-fade-in">
      {/* Breadcrumb */}
      <div className="mb-8 flex items-center gap-3">
        <Link
          href="/reader/editions"
          className="smallcaps-tight text-[10px] text-[var(--color-muted)] hover:text-[var(--color-ink-red)]"
        >
          ← The Archive
        </Link>
      </div>

      {/* Issue title page — centered cover treatment */}
      <header className="text-center pb-12 rule-bottom-strong relative">
        <div className="smallcaps text-[11px] text-[var(--color-ink-red)] mb-3">
          The CloudySec Digest · Issue
        </div>

        {/* Issue number — oversized */}
        <div className="flex items-baseline justify-center gap-4 mb-2">
          <div
            className="tnum"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(4rem, 10vw, 7rem)",
              lineHeight: 0.85,
              color: "var(--color-text-strong)",
              fontVariationSettings: '"opsz" 144',
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            {week || "—"}
          </div>
        </div>
        <div className="smallcaps text-[12px] text-[var(--color-muted)] tnum mb-6">
          Vol. {vol} · {edition.edition}
        </div>

        {/* Stats line — three columns of small caps */}
        <div className="rule pt-5 mt-5 max-w-[640px] mx-auto grid grid-cols-3 gap-4">
          <Stat label="Stories filed" value={String(edition.article_count)} />
          <Stat label="With CVSS" value={String(cvssCount)} />
          <Stat label="Top score" value={`${topRelevance}/10`} />
        </div>
      </header>

      {/* Contents page */}
      <div className="grid grid-cols-1 lg:grid-cols-[180px_minmax(0,1fr)] gap-12 mt-12">
        {/* TOC sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-14">
            <div className="rule-bottom-strong pb-1 mb-4">
              <span className="smallcaps text-[11px] text-[var(--color-ink-red)]">
                Contents
              </span>
            </div>
            <ul className="space-y-1">
              {grouped.map(([cat, items]) => {
                const c = getCategoryEntry(cat);
                return (
                  <li key={cat}>
                    <a
                      href={`#${safeAnchor(cat)}`}
                      className="group flex items-baseline gap-2 py-1.5 smallcaps-tight"
                    >
                      <span
                        aria-hidden
                        className="block h-[1px] w-3 shrink-0 mt-2 transition-all group-hover:w-5"
                        style={{ backgroundColor: `var(${c.cssVar})` }}
                      />
                      <span className="text-[var(--color-text)] group-hover:text-[var(--color-ink-red)] flex-1 truncate">
                        {cat}
                      </span>
                      <span className="text-[var(--color-muted)] tnum text-[10px]">
                        {items.length}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>

        {/* Articles, grouped by desk, set as a magazine TOC */}
        <div>
          {grouped.map(([cat, items]) => {
            const c = getCategoryEntry(cat);
            return (
              <section
                key={cat}
                id={safeAnchor(cat)}
                className="scroll-mt-14 mb-12"
              >
                {/* Desk header — kicker rule + name + page-number-style count */}
                <div className="flex items-baseline gap-4 pb-2 mb-1 rule-bottom-strong">
                  <span
                    className="block h-[2px] w-8 shrink-0"
                    style={{ backgroundColor: `var(${c.cssVar})` }}
                    aria-hidden
                  />
                  <h2
                    className="display-md"
                    style={{ color: `var(${c.cssVar})`, fontWeight: 600 }}
                  >
                    {cat}
                  </h2>
                  <span className="flex-1" />
                  <span className="smallcaps-tight text-[10px] text-[var(--color-muted)] tnum">
                    {items.length} {items.length === 1 ? "story" : "stories"}
                  </span>
                </div>

                <ul>
                  {items.map((a) => {
                    const cve = highestCvss(a.cvss_data);
                    return (
                      <li
                        key={a.id}
                        className="border-b border-[var(--color-rule-faint)]"
                      >
                        <Link
                          href={`/reader/article/${a.id}`}
                          className="group grid grid-cols-[1fr_auto] gap-6 items-baseline py-4 hover:bg-[color-mix(in_srgb,var(--color-ink-red)_3%,transparent)] -mx-2 px-2"
                        >
                          <div className="min-w-0">
                            <h3 className="font-serif text-[16px] sm:text-[17px] text-[var(--color-text)] group-hover:text-[var(--color-ink-red)] leading-snug mb-1">
                              {a.title}
                            </h3>
                            {a.summary_en && (
                              <p className="body-serif text-[14px] text-[var(--color-muted)] leading-snug line-clamp-1 italic" style={{ fontStyle: "italic" }}>
                                {a.summary_en}
                              </p>
                            )}
                            <div className="smallcaps-tight text-[10px] text-[var(--color-muted)] mt-1.5 flex items-center gap-2 flex-wrap">
                              <span>{a.source_name}</span>
                              {cve && (
                                <>
                                  <span className="text-[var(--color-rule-faint)]" aria-hidden>·</span>
                                  <span className="code-inline" style={{ color: "var(--color-ink-red)" }}>
                                    {cve.cve_id}
                                  </span>
                                  <span className="code-inline tnum">
                                    {cve.cvss_score.toFixed(1)}
                                  </span>
                                </>
                              )}
                            </div>
                          </div>
                          <div className="text-right shrink-0">
                            <div
                              className="font-mono text-[11px] tnum text-[var(--color-muted)]"
                              title="Editorial relevance score"
                            >
                              {a.relevance}/10
                            </div>
                          </div>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>
      </div>

      {/* Closing rule + back to archive */}
      <div className="mt-16 pt-6 rule-strong text-center">
        <div className="ornament smallcaps mb-3">
          <span>End of issue</span>
        </div>
        <Link
          href="/reader/editions"
          className="smallcaps-tight text-[10px] text-[var(--color-ink-red)] hover:underline underline-offset-4"
        >
          ← Return to the Archive
        </Link>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="display-md text-[var(--color-text-strong)] tnum" style={{ fontWeight: 600 }}>
        {value}
      </div>
      <div className="smallcaps-tight text-[10px] text-[var(--color-muted)] mt-1">
        {label}
      </div>
    </div>
  );
}
