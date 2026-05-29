"use client";

import Link from "next/link";
import type { ReaderEdition } from "@/lib/reader-types";
import { editionGradient } from "@/lib/category-colors";
import { useTheme } from "@/lib/use-theme";

interface EditionCardProps {
  edition: ReaderEdition;
}

function formatRange(earliest: string | null, latest: string | null): string {
  if (!earliest || !latest) return "—";
  const e = new Date(earliest), l = new Date(latest);
  const fmt = (d: Date) => d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
  return `${fmt(e)} – ${fmt(l)}`;
}

export default function EditionCard({ edition }: EditionCardProps) {
  const theme = useTheme();
  const [from, to] = editionGradient[theme];

  return (
    <Link
      href={`/reader/editions/${edition.edition}`}
      className="group block rounded-lg overflow-hidden bg-[var(--color-card)] border border-[var(--color-border)] transition-transform duration-100 hover:-translate-y-[2px] hover:shadow-md"
    >
      <div
        className="h-3 w-full"
        style={{ backgroundImage: `linear-gradient(90deg, ${from} 0%, ${to} 100%)` }}
        aria-hidden
      />
      <div className="p-5">
        <div className="text-[10px] tracking-[1.5px] uppercase text-[var(--color-muted)]">
          Edition
        </div>
        <div className="font-serif text-[22px] text-[var(--color-text)] mt-1">
          {edition.edition}
        </div>
        <div className="text-xs text-[var(--color-muted)] mt-1">
          {formatRange(edition.earliest, edition.latest)} · {edition.article_count} articles
        </div>
        {edition.top_articles.length > 0 && (
          <ul className="mt-4 space-y-1.5 text-sm text-[var(--color-text)]">
            {edition.top_articles.slice(0, 3).map((title, i) => (
              <li key={i} className="line-clamp-1">{title}</li>
            ))}
          </ul>
        )}
        <div className="mt-4 text-xs text-green group-hover:underline">
          Read full edition →
        </div>
      </div>
    </Link>
  );
}
