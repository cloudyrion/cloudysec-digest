import Link from "next/link";
import type { ReaderArticle } from "@/lib/reader-types";
import { getCategoryEntry } from "@/lib/category-colors";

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

interface ArticleEntryProps {
  article: ReaderArticle;
  /**
   * "column" — used in 3-up secondary stories. Larger headline, dek shown.
   * "list"   — used in dense rule-separated TOC. Compact, single-line headline + meta.
   */
  variant?: "column" | "list";
}

export default function ArticleEntry({ article, variant = "column" }: ArticleEntryProps) {
  const cat = getCategoryEntry(article.category);
  const cve = article.cvss_data?.[0];
  const headlineOnly = article.summary_publishable === false;

  if (variant === "list") {
    return (
      <li className="border-t border-[var(--color-rule-faint)] first:border-t-0">
        <Link
          href={`/reader/article/${article.id}`}
          className="group flex items-baseline gap-4 py-3 hover:bg-[color-mix(in_srgb,var(--color-ink-red)_4%,transparent)]"
        >
          <span className="font-serif text-[15px] sm:text-[16px] text-[var(--color-text)] group-hover:text-[var(--color-ink-red)] leading-snug flex-1 line-clamp-2 min-w-0">
            {article.title}
          </span>
          <span className="smallcaps-tight text-[10px] text-[var(--color-muted)] hidden md:inline shrink-0 max-w-[26ch] truncate">
            {article.source_name}
            {headlineOnly && (
              <span className="ml-1.5 text-[var(--color-ink-red)]" aria-label="Headline only — links to source" title="Headline only — links to source">↗</span>
            )}
          </span>
          {cve && (
            <span className="code-inline text-[10px] hidden lg:inline shrink-0" style={{ color: "var(--color-ink-red)" }}>
              {cve.cve_id}
            </span>
          )}
          <span className="smallcaps-tight text-[10px] text-[var(--color-muted)] tnum shrink-0">
            {timeAgo(article.published)}
          </span>
        </Link>
      </li>
    );
  }

  // "column" variant — secondary front-page story
  return (
    <Link
      href={`/reader/article/${article.id}`}
      className="group block h-full"
    >
      <article className="h-full flex flex-col">
        <div className="flex items-center gap-2 mb-2">
          <span
            className="block h-[1px] w-5 shrink-0"
            style={{ backgroundColor: `var(${cat.cssVar})` }}
            aria-hidden
          />
          <span
            className="smallcaps-tight text-[10px]"
            style={{ color: `var(${cat.cssVar})` }}
          >
            {article.category}
          </span>
        </div>

        <h3 className="display-md text-[var(--color-text-strong)] group-hover:text-[var(--color-ink-red)] transition-colors mb-2 line-clamp-3">
          {article.title}
        </h3>

        {headlineOnly ? (
          <p className="body-serif italic text-[var(--color-muted)] text-[14px] leading-relaxed mb-3 line-clamp-3 flex-1" style={{ fontStyle: "italic" }}>
            Headline-only — read at <span className="not-italic text-[var(--color-text)]">{article.source_name}</span>.
          </p>
        ) : article.summary_en ? (
          <p className="body-serif text-[var(--color-text)] text-[15px] leading-relaxed mb-3 line-clamp-3 flex-1">
            {article.summary_en}
          </p>
        ) : null}

        {/* Byline rule at the bottom */}
        <div className="mt-auto pt-2 border-t border-[var(--color-rule-faint)] flex items-baseline justify-between gap-2 smallcaps-tight text-[10px] text-[var(--color-muted)]">
          <span className="truncate">{article.source_name}</span>
          <span className="flex items-center gap-2 shrink-0">
            {cve && (
              <span className="code-inline" style={{ color: "var(--color-ink-red)" }}>
                {cve.cve_id}
              </span>
            )}
            <span className="tnum">{timeAgo(article.published)}</span>
          </span>
        </div>
      </article>
    </Link>
  );
}
