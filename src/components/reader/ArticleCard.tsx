import Link from "next/link";
import type { ReaderArticle } from "@/lib/reader-types";
import { getCategoryEntry } from "@/lib/category-colors";
import { severityForEntries } from "@/lib/severity";
import SeverityDot from "@/components/reader/SeverityDot";

function timeAgo(dateStr: string | null): string {
  if (!dateStr) return "";
  const diff = Date.now() - new Date(dateStr).getTime();
  const hours = Math.floor(diff / 3600000);
  if (hours < 1) return "just now";
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(dateStr).toLocaleDateString();
}

interface ArticleCardProps {
  article: ReaderArticle;
}

export default function ArticleCard({ article }: ArticleCardProps) {
  const cat = getCategoryEntry(article.category);
  const severity = severityForEntries(article.cvss_data);

  return (
    <Link
      href={`/reader/article/${article.id}`}
      className="block rounded-lg bg-[var(--color-card)] border border-[var(--color-border)] pl-5 pr-4 py-4 transition-all duration-100 hover:-translate-y-[2px] hover:shadow-md"
      style={{ borderLeft: `4px solid var(${cat.cssVar})` }}
    >
      <div className="flex items-center gap-2 text-[10px] tracking-[1.5px] uppercase">
        <SeverityDot severity={severity} />
        <span style={{ color: `var(${cat.cssVar})`, fontWeight: 600 }}>
          {article.category}
        </span>
        <span className="text-[var(--color-muted)]">·</span>
        <span className="text-[var(--color-muted)]">{timeAgo(article.published)}</span>
      </div>

      <h3 className="font-serif text-[20px] leading-[1.15] text-[var(--color-text)] mt-2 line-clamp-2">
        {article.title}
      </h3>

      {article.summary_en && (
        <p className="text-sm text-[var(--color-muted)] mt-2 line-clamp-2 font-serif">
          {article.summary_en}
        </p>
      )}

      <div className="mt-3 text-[11px] tracking-wide uppercase text-[var(--color-muted)]">
        {article.source_name}
      </div>
    </Link>
  );
}
