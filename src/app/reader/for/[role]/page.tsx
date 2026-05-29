"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import IssueIndex from "@/components/reader/IssueIndex";
import TrendingRail from "@/components/reader/TrendingRail";
import Skeleton from "@/components/ui/Skeleton";
import { getArticles, getRoles, getTrending } from "@/lib/reader-api";
import { setStoredRole } from "@/lib/use-stored-role";
import { roleGradients, type RoleSlug } from "@/lib/category-colors";
import type { ReaderRole, ReaderArticle, TrendingTopic } from "@/lib/reader-types";

const ROLE_GLYPHS: Record<string, string> = {
  shield:     "❖",
  search:     "❖",
  code:       "❖",
  clipboard:  "❖",
  microscope: "❖",
};

/** Each desk has a kicker accent — derived from the role gradient's bright end. */
function deskAccent(slug: string, theme: "dark" | "light" = "dark"): string {
  const g = roleGradients[slug as RoleSlug];
  if (!g) return "var(--color-ink-red)";
  return g[theme][1];
}

export default function RolePage() {
  const params = useParams<{ role: string }>();
  const [role, setRole] = useState<ReaderRole | null>(null);
  const [articles, setArticles] = useState<ReaderArticle[]>([]);
  const [trending, setTrending] = useState<TrendingTopic[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  const fetchArticles = useCallback(
    async (pageNum: number, append: boolean) => {
      if (!params.role) return;
      if (append) setLoadingMore(true);
      else setLoading(true);
      try {
        const data = await getArticles({ role: params.role, page: pageNum, per_page: 20 });
        setArticles((prev) => (append ? [...prev, ...data.articles] : data.articles));
        setTotalPages(data.pages);
      } catch {
        /* fail silently */
      }
      setLoading(false);
      setLoadingMore(false);
    },
    [params.role],
  );

  useEffect(() => {
    if (!params.role) return;
    setStoredRole(params.role); // remember for next visit
    setPage(1);
    fetchArticles(1, false);
    getRoles()
      .then((r) => setRole(r.find((x) => x.slug === params.role) ?? null))
      .catch(() => {});
    getTrending().then(setTrending).catch(() => {});
  }, [params.role, fetchArticles]);

  const accent = deskAccent(params.role);

  if (loading) {
    return (
      <div className="space-y-6 max-w-[860px] mx-auto">
        <Skeleton className="h-12 w-48 mx-auto" />
        <Skeleton className="h-32" />
        <Skeleton className="h-64" />
      </div>
    );
  }

  if (!role) {
    return (
      <div className="text-center py-20">
        <div className="smallcaps text-[10px] text-[var(--color-muted)] mb-2">404</div>
        <p className="display-md text-[var(--color-text-strong)]">Unknown desk.</p>
        <Link
          href="/reader"
          className="smallcaps-tight text-[10px] text-[var(--color-ink-red)] mt-6 inline-block hover:underline underline-offset-4"
        >
          ← Front Page
        </Link>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      {/* Breadcrumb */}
      <div className="mb-8 flex items-center gap-3">
        <Link
          href="/reader"
          className="smallcaps-tight text-[10px] text-[var(--color-muted)] hover:text-[var(--color-ink-red)]"
        >
          ← Front Page
        </Link>
      </div>

      {/* Section front — title page for this desk */}
      <header
        className="text-center pb-12 border-b-[3px]"
        style={{ borderColor: accent }}
      >
        {/* Glyph + kicker */}
        <div className="flex items-center justify-center gap-3 mb-5">
          <span className="block h-[1px] w-10 shrink-0" style={{ backgroundColor: accent }} aria-hidden />
          <span aria-hidden className="text-lg" style={{ color: accent }}>
            {ROLE_GLYPHS[role.icon] || "❖"}
          </span>
          <span className="smallcaps text-[11px]" style={{ color: accent }}>
            From the Desk
          </span>
          <span className="block h-[1px] w-10 shrink-0" style={{ backgroundColor: accent }} aria-hidden />
        </div>

        {/* Display name */}
        <h1 className="display-xl text-[var(--color-text-strong)] mb-5 max-w-[18ch] mx-auto" style={{ fontWeight: 700 }}>
          {role.name}
        </h1>

        {/* Standfirst — italic essay-like description */}
        <p className="body-serif italic text-[var(--color-muted)] max-w-[58ch] mx-auto" style={{ fontStyle: "italic", fontSize: "1.18rem", lineHeight: 1.5 }}>
          {role.description}.
        </p>

        {/* Stats line — categories covered, editorial floor */}
        <div className="rule pt-5 mt-7 max-w-[640px] mx-auto grid grid-cols-3 gap-4">
          <Stat label="Stories filed" value={String(articles.length)} />
          <Stat label="Desks covered" value={String(role.categories.length)} />
          <Stat label="Editorial floor" value={`≥ ${role.min_score}/10`} />
        </div>

        {/* Categories chips */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 smallcaps-tight text-[10px] text-[var(--color-muted)]">
          <span className="text-[var(--color-text)]">Coverage:</span>
          {role.categories.map((c, i) => (
            <span key={c} className="flex items-center gap-2">
              <span className="text-[var(--color-text)]">{c}</span>
              {i < role.categories.length - 1 && (
                <span className="text-[var(--color-rule-faint)]" aria-hidden>·</span>
              )}
            </span>
          ))}
        </div>
      </header>

      {/* Reading area */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-12 mt-12">
        <div>
          {articles.length > 0 ? (
            <>
              <IssueIndex
                articles={articles}
                title={`On the ${role.name} Desk`}
                caption="The latest stories filtered for your beat, organised by sub-section."
                perDeskLimit={articles.length}
              />
              {page < totalPages && (
                <div className="text-center mt-10 pt-6 rule">
                  <button
                    onClick={() => {
                      const next = page + 1;
                      setPage(next);
                      fetchArticles(next, true);
                    }}
                    disabled={loadingMore}
                    className="smallcaps text-[10px] text-[var(--color-ink-red)] hover:underline underline-offset-4 disabled:opacity-50"
                  >
                    {loadingMore ? "Reading the wires…" : "Continue Reading the Desk ↓"}
                  </button>
                </div>
              )}
            </>
          ) : (
            <p className="text-center py-12 body-serif italic text-[var(--color-muted)]">
              No stories have been filed for this desk yet.
            </p>
          )}
        </div>

        <div>
          <TrendingRail topics={trending} title="Across the Newsroom" />
        </div>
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
