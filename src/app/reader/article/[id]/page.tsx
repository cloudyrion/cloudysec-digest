"use client";

import { Fragment, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import CvssScoreboard from "@/components/reader/CvssScoreboard";
import PullQuote from "@/components/reader/PullQuote";
import DeskList from "@/components/reader/DeskList";
import Skeleton from "@/components/ui/Skeleton";
import { getArticle } from "@/lib/reader-api";
import { getCategoryEntry } from "@/lib/category-colors";
import { highestCvss } from "@/lib/severity";
import type { ReaderArticleDetail } from "@/lib/reader-types";

function readTime(text: string | null | undefined): number {
  if (!text) return 1;
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}

function wordCount(text: string | null | undefined): number {
  if (!text) return 0;
  return text.trim().split(/\s+/).length;
}

function formatLongDate(dateStr: string | null): string {
  if (!dateStr) return "Date unknown";
  return new Date(dateStr).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/** Pick a notable sentence from the body text to use as a pull quote. */
function pickPullQuote(text: string | null | undefined): string | null {
  if (!text || text.length < 200) return null;
  // Split on sentence terminators followed by space.
  const sentences = text
    .replace(/\s+/g, " ")
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 80 && s.length <= 200);
  if (sentences.length === 0) return null;
  // Prefer something from the middle of the article so the body isn't pre-summarised.
  const middle = sentences[Math.floor(sentences.length / 2)];
  return middle ?? null;
}

/** Split body into paragraphs, falling back to a single block. */
function paragraphs(text: string | null | undefined): string[] {
  if (!text) return [];
  return text.split(/\n\n+/).map((p) => p.trim()).filter(Boolean);
}

export default function ArticleDetailPage() {
  const params = useParams<{ id: string }>();
  const [article, setArticle] = useState<ReaderArticleDetail | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!params.id) return;
    setLoading(true);
    getArticle(params.id)
      .then(setArticle)
      .catch(() => setError("Article not found"))
      .finally(() => setLoading(false));
  }, [params.id]);

  if (loading) {
    return (
      <div className="space-y-6 animate-fade-in max-w-[760px] mx-auto">
        <Skeleton className="h-6 w-1/3" />
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-16 w-full" />
        <div className="space-y-3 mt-6">
          {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-4" />)}
        </div>
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="text-center py-20">
        <div className="smallcaps text-[10px] text-[var(--color-muted)] mb-2">404</div>
        <p className="display-md text-[var(--color-text-strong)]">{error || "Article not found"}</p>
        <Link
          href="/reader"
          className="smallcaps-tight text-[10px] text-[var(--color-ink-red)] mt-6 inline-block hover:underline underline-offset-4"
        >
          ← Return to the front page
        </Link>
      </div>
    );
  }

  const cat = getCategoryEntry(article.category);
  const top = highestCvss(article.cvss_data);
  const headlineOnly = article.summary_publishable === false;
  const body = headlineOnly ? "" : (article.description ?? article.summary_en ?? "");
  const minutes = readTime(body);
  const words = wordCount(body);
  const paras = paragraphs(body);
  const pullQuote = pickPullQuote(body);
  const pullIndex = paras.length > 4 ? Math.floor(paras.length / 2) : -1;

  return (
    <article className="animate-fade-in">
      {/* Breadcrumb / back link */}
      <div className="mb-8 flex items-center gap-3">
        <Link
          href="/reader"
          className="smallcaps-tight text-[10px] text-[var(--color-muted)] hover:text-[var(--color-ink-red)]"
        >
          ← Front Page
        </Link>
        <span className="text-[var(--color-rule-faint)]" aria-hidden>·</span>
        <span
          className="smallcaps-tight text-[10px]"
          style={{ color: `var(${cat.cssVar})` }}
        >
          {article.category} Desk
        </span>
      </div>

      {/* Headline block — centered, narrow */}
      <header className="text-center max-w-[860px] mx-auto pb-8 rule-bottom">
        {/* Kicker */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <span
            className="block h-[1px] w-12 shrink-0"
            style={{ backgroundColor: `var(${cat.cssVar})` }}
            aria-hidden
          />
          <span
            className="smallcaps text-[11px]"
            style={{ color: `var(${cat.cssVar})` }}
          >
            {article.category}
          </span>
          <span
            className="block h-[1px] w-12 shrink-0"
            style={{ backgroundColor: `var(${cat.cssVar})` }}
            aria-hidden
          />
        </div>

        {/* Headline */}
        <h1 className="display-xl text-[var(--color-text-strong)] mb-6 max-w-[20ch] mx-auto" style={{ fontWeight: 700 }}>
          {article.title}
        </h1>

        {/* Standfirst / deck — or, for headline-only Tier-1 reports, a short editorial note in its place */}
        {headlineOnly ? (
          <p className="body-serif-lead italic text-[var(--color-muted)] max-w-[58ch] mx-auto" style={{ fontStyle: "italic", fontSize: "1.18rem" }}>
            Headline-only coverage. The CloudySec Digest links to this story
            rather than summarising it.
          </p>
        ) : article.summary_en ? (
          <p className="body-serif-lead italic text-[var(--color-muted)] max-w-[58ch] mx-auto" style={{ fontStyle: "italic", fontSize: "1.25rem" }}>
            {article.summary_en}
          </p>
        ) : null}

        {/* AI disclosure slug — only for AI-written summaries */}
        {!headlineOnly && article.summary_en && (
          <p className="mt-3 smallcaps-tight text-[10px] text-[var(--color-muted)]">
            <span className="inline-block align-middle mr-1.5" aria-hidden style={{ color: "var(--color-ink-red)" }}>◆</span>
            Summary written by editorial AI · Source link below
          </p>
        )}

        {/* Byline rule */}
        <div className="mt-8 pt-3 rule flex flex-wrap justify-center items-baseline gap-x-5 gap-y-2 smallcaps-tight text-[10px] text-[var(--color-muted)]">
          <span>
            Filed by <span className="text-[var(--color-text)]">{article.source_name}</span>
          </span>
          <span className="text-[var(--color-rule-faint)]" aria-hidden>·</span>
          <span className="tnum">{formatLongDate(article.published)}</span>
          {!headlineOnly && (
            <>
              <span className="text-[var(--color-rule-faint)]" aria-hidden>·</span>
              <span className="tnum">{minutes} min read</span>
            </>
          )}
          {top && (
            <>
              <span className="text-[var(--color-rule-faint)]" aria-hidden>·</span>
              <span className="code-inline" style={{ color: "var(--color-ink-red)" }}>
                {top.cve_id}
              </span>
            </>
          )}
          {article.url && (
            <>
              <span className="text-[var(--color-rule-faint)]" aria-hidden>·</span>
              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--color-ink-red)] hover:underline underline-offset-4"
              >
                Read at source ↗
              </a>
            </>
          )}
        </div>
      </header>

      {/* Reading area: body column + sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_240px] gap-12 mt-10 max-w-[1100px] mx-auto">
        {/* Reading column */}
        <div className="max-w-[68ch] mx-auto lg:mx-0 w-full">
          {/* Mobile-only inline CVSS strip */}
          {top && (
            <div className="lg:hidden mb-8">
              <CvssScoreboard cvssData={article.cvss_data} variant="inline" />
            </div>
          )}

          {/* Body — full text from the pipeline, or, for headline-only items, a short stub explaining why */}
          {headlineOnly ? (
            <div className="body-serif text-[var(--color-text)]">
              <p className="dropcap body-serif-lead mb-5" style={{ fontSize: "1.18rem", lineHeight: 1.55 }}>
                This story is reported by{" "}
                <span className="text-[var(--color-text-strong)]">{article.source_name}</span>.
                The CloudySec Digest does not republish summaries of Tier-1
                press coverage; we link directly to the original. Read the
                full piece at the source.
              </p>
              <p className="body-serif text-[14px] italic text-[var(--color-muted)] mt-4" style={{ fontStyle: "italic" }}>
                For an account of how we choose which stories to summarise
                and which to link, see{" "}
                <Link
                  href="/reader/methodology"
                  className="text-[var(--color-ink-red)] hover:underline underline-offset-4"
                >
                  Methodology
                </Link>
                .
              </p>
            </div>
          ) : (
            <div className="body-serif text-[var(--color-text)]">
              {paras.map((para, i) => (
                <Fragment key={i}>
                  <p
                    className={`mb-5 ${i === 0 ? "dropcap body-serif-lead" : ""}`}
                    style={i === 0 ? { fontSize: "1.18rem", lineHeight: 1.55 } : undefined}
                  >
                    {para}
                  </p>
                  {pullQuote && i === pullIndex && (
                    <PullQuote attribution={article.source_name}>
                      {pullQuote}
                    </PullQuote>
                  )}
                </Fragment>
              ))}
            </div>
          )}

          {/* Continue reading — primary editorial call-to-action */}
          {article.url && (
            <div className="mt-12 text-center">
              <div className="ornament smallcaps mb-4" aria-hidden>
                <span>↗</span>
              </div>
              <div className="smallcaps text-[11px] text-[var(--color-muted)] mb-3">
                Continue at the source
              </div>
              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-baseline gap-3 px-2"
              >
                <span
                  className="display-md text-[var(--color-text-strong)] group-hover:text-[var(--color-ink-red)] underline decoration-[var(--color-rule-faint)] underline-offset-[6px] decoration-[1px] group-hover:decoration-[var(--color-ink-red)] group-hover:decoration-[1.5px] transition-colors"
                  style={{ fontWeight: 600 }}
                >
                  Read the full report at {article.source_name}
                </span>
                <span
                  aria-hidden
                  className="display-md text-[var(--color-ink-red)] transition-transform group-hover:translate-x-0.5"
                  style={{ fontWeight: 700 }}
                >
                  ↗
                </span>
              </a>
              <p className="body-serif italic text-xs text-[var(--color-muted)] mt-3">
                External link — opens at {article.source_name} in a new tab.
              </p>
            </div>
          )}

        </div>

        {/* Sticky sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-14 space-y-8">
            {top && <CvssScoreboard cvssData={article.cvss_data} variant="panel" />}

            {/* Reading meta */}
            <div>
              <div className="rule-bottom-strong pb-1 mb-3">
                <span className="smallcaps text-[11px] text-[var(--color-ink-red)]">
                  At a Glance
                </span>
              </div>
              <dl className="space-y-2">
                <div className="flex justify-between items-baseline">
                  <dt className="smallcaps text-[10px] text-[var(--color-muted)]">Source</dt>
                  <dd className="font-serif text-[14px] text-[var(--color-text)] text-right">{article.source_name}</dd>
                </div>
                <div className="flex justify-between items-baseline">
                  <dt className="smallcaps text-[10px] text-[var(--color-muted)]">Filed</dt>
                  <dd className="font-mono text-[12px] text-[var(--color-text)] tnum text-right">
                    {article.published
                      ? new Date(article.published).toLocaleDateString("en-GB", { day: "2-digit", month: "short" })
                      : "—"}
                  </dd>
                </div>
                {!headlineOnly && (
                  <div className="flex justify-between items-baseline">
                    <dt className="smallcaps text-[10px] text-[var(--color-muted)]">Read</dt>
                    <dd className="font-mono text-[12px] text-[var(--color-text)] tnum text-right">
                      {minutes} min · {words.toLocaleString()} words
                    </dd>
                  </div>
                )}
                <div className="flex justify-between items-baseline">
                  <dt className="smallcaps text-[10px] text-[var(--color-muted)]">Score</dt>
                  <dd className="font-mono text-[12px] text-[var(--color-text)] tnum text-right">
                    {article.relevance} / 10
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </aside>
      </div>

      {/* More from this desk — rule-separated, max-width centered */}
      {article.related && article.related.length > 0 && (
        <DeskList items={article.related} deskName={article.category} />
      )}
    </article>
  );
}
