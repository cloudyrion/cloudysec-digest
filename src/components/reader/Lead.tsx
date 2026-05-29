import Link from "next/link";
import type { ReaderArticle } from "@/lib/reader-types";
import { getCategoryEntry } from "@/lib/category-colors";

function timeAgo(dateStr: string | null): string {
  if (!dateStr) return "";
  const diff = Date.now() - new Date(dateStr).getTime();
  const hours = Math.floor(diff / 3600000);
  if (hours < 1) return "moments ago";
  if (hours < 24) return `${hours} hours ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} days ago`;
  return new Date(dateStr).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

interface LeadProps {
  article: ReaderArticle;
}

export default function Lead({ article }: LeadProps) {
  const cat = getCategoryEntry(article.category);
  const cve = article.cvss_data?.[0];
  const headlineOnly = article.summary_publishable === false;

  return (
    <article className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 pb-10 rule-bottom-strong">
      {/* Left: headline & dek */}
      <div className="md:col-span-8">
        {/* Kicker rule + label */}
        <div className="flex items-center gap-3 mb-5">
          <span
            className="block h-[2px] w-10 shrink-0"
            style={{ backgroundColor: "var(--color-ink-red)" }}
            aria-hidden
          />
          <span
            className="smallcaps text-[10px]"
            style={{ color: "var(--color-ink-red)" }}
          >
            The Lead
          </span>
          <span className="text-[var(--color-rule-faint)]" aria-hidden>·</span>
          <span
            className="smallcaps text-[10px]"
            style={{ color: `var(${cat.cssVar})` }}
          >
            {article.category}
          </span>
          <span className="text-[var(--color-rule-faint)]" aria-hidden>·</span>
          <span className="smallcaps text-[10px] text-[var(--color-muted)] tnum">
            {timeAgo(article.published)}
          </span>
        </div>

        <Link
          href={`/reader/article/${article.id}`}
          className="group block"
        >
          <h2 className="display-xl text-[var(--color-text-strong)] group-hover:text-[var(--color-ink-red)] transition-colors duration-200 mb-6 max-w-[20ch]">
            {article.title}
          </h2>
        </Link>

        {/* Lead paragraph with drop cap, or headline-only stub for Tier-1 press */}
        {headlineOnly ? (
          <p className="body-serif-lead italic text-[var(--color-muted)] max-w-[58ch]" style={{ fontStyle: "italic" }}>
            Coverage at <span className="not-italic text-[var(--color-text)]">{article.source_name}</span>.
            The CloudySec Digest links rather than summarises this report;
            read the full piece at the source.
          </p>
        ) : article.summary_en ? (
          <p className="body-serif-lead text-[var(--color-text)] dropcap max-w-[58ch]">
            {article.summary_en}
          </p>
        ) : null}

        {/* Byline rule */}
        <div className="mt-7 pt-3 rule flex flex-wrap items-baseline gap-x-4 gap-y-1 smallcaps-tight text-[10px] text-[var(--color-muted)]">
          <span>
            By <span className="text-[var(--color-text)]">{article.source_name}</span>
          </span>
          {cve && (
            <>
              <span className="text-[var(--color-rule-faint)]" aria-hidden>·</span>
              <span className="code-inline" style={{ color: "var(--color-ink-red)" }}>
                {cve.cve_id}
              </span>
              <span className="code-inline text-[var(--color-muted)]">
                CVSS {cve.cvss_score.toFixed(1)} — {cve.cvss_severity}
              </span>
            </>
          )}
          <span className="ml-auto text-[var(--color-text)]">
            {headlineOnly && article.url ? (
              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--color-ink-red)] inline-flex items-center gap-1.5"
              >
                Read at {article.source_name} <span aria-hidden>↗</span>
              </a>
            ) : (
              <Link
                href={`/reader/article/${article.id}`}
                className="hover:text-[var(--color-ink-red)] inline-flex items-center gap-1.5"
              >
                Continue reading <span aria-hidden>→</span>
              </Link>
            )}
          </span>
        </div>
      </div>

      {/* Right: meta column — relevance, CVSS scoreboard, decorative pulse */}
      <aside className="md:col-span-4 md:border-l md:border-[var(--color-rule-faint)] md:pl-8">
        <div className="smallcaps text-[10px] text-[var(--color-muted)] mb-4">
          Relevance Index
        </div>

        {/* Big numeric — relevance/10 */}
        <div className="flex items-baseline gap-3">
          <span
            className="display-xl tnum"
            style={{
              fontSize: "5.5rem",
              lineHeight: 0.85,
              color: "var(--color-text-strong)",
              fontVariationSettings: '"opsz" 144',
            }}
          >
            {article.relevance}
          </span>
          <span className="display-md text-[var(--color-muted)] tnum">/ 10</span>
        </div>

        {/* Small caption */}
        <p className="body-serif italic text-[var(--color-muted)] text-sm mt-2 max-w-[24ch]">
          Editorial weight assigned by the desk for European enterprise risk.
        </p>

        {/* Hairline + Source meta */}
        <div className="mt-6 pt-3 rule">
          <div className="flex justify-between items-baseline mb-2">
            <span className="smallcaps text-[10px] text-[var(--color-muted)]">Source</span>
            <span className="text-[var(--color-text)] text-sm font-serif">{article.source_name}</span>
          </div>
          <div className="flex justify-between items-baseline mb-2">
            <span className="smallcaps text-[10px] text-[var(--color-muted)]">Desk</span>
            <span
              className="smallcaps text-[10px]"
              style={{ color: `var(${cat.cssVar})` }}
            >
              {article.category}
            </span>
          </div>
          {article.published && (
            <div className="flex justify-between items-baseline">
              <span className="smallcaps text-[10px] text-[var(--color-muted)]">Filed</span>
              <span className="font-mono text-xs text-[var(--color-text)] tnum">
                {new Date(article.published).toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "short",
                })}
              </span>
            </div>
          )}
        </div>
      </aside>
    </article>
  );
}
