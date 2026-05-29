import type { ReaderArticle } from "@/lib/reader-types";
import ArticleEntry from "@/components/reader/ArticleEntry";
import { getCategoryEntry } from "@/lib/category-colors";

interface IssueIndexProps {
  articles: ReaderArticle[];
  title?: string;
  caption?: string;
  /** Max stories shown per desk. Default 5 (front-page teaser); pass a large number for category/role pages. */
  perDeskLimit?: number;
}

/** Group articles by category, preserving order of first appearance. */
function groupByCategory(articles: ReaderArticle[]): Array<[string, ReaderArticle[]]> {
  const groups = new Map<string, ReaderArticle[]>();
  for (const a of articles) {
    const key = a.category || "Other";
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(a);
  }
  return Array.from(groups.entries());
}

export default function IssueIndex({
  articles,
  title = "From This Issue",
  caption,
  perDeskLimit = 5,
}: IssueIndexProps) {
  if (articles.length === 0) return null;

  const groups = groupByCategory(articles);
  const isSingleDesk = groups.length === 1;

  return (
    <section className="py-10">
      {/* Section header — ornament rule */}
      <div className="ornament smallcaps mb-2">
        <span>§</span>
      </div>
      <div className="text-center mb-8">
        <h3 className="display-lg text-[var(--color-text-strong)] mb-1">{title}</h3>
        {caption && (
          <p className="body-serif italic text-[var(--color-muted)] text-sm">
            {caption}
          </p>
        )}
      </div>

      <div
        className={
          isSingleDesk
            ? "max-w-[760px] mx-auto"
            : "grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8"
        }
      >
        {groups.map(([cat, items]) => {
          const c = getCategoryEntry(cat);
          return (
            <div key={cat} className="break-inside-avoid">
              <div className="flex items-baseline gap-3 pb-2 mb-1 rule-bottom-strong">
                <span
                  className="smallcaps text-[11px]"
                  style={{ color: `var(${c.cssVar})` }}
                >
                  {cat}
                </span>
                <span className="text-[var(--color-rule-faint)] text-[10px]" aria-hidden>·</span>
                <span className="smallcaps-tight text-[10px] text-[var(--color-muted)] tnum">
                  {items.length} {items.length === 1 ? "story" : "stories"}
                </span>
              </div>
              <ul>
                {items.slice(0, perDeskLimit).map((a) => (
                  <ArticleEntry key={a.id} article={a} variant="list" />
                ))}
                {items.length > perDeskLimit && (
                  <li className="border-t border-[var(--color-rule-faint)] py-2 smallcaps-tight text-[10px] text-[var(--color-muted)] italic">
                    + {items.length - perDeskLimit} more in this desk
                  </li>
                )}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
