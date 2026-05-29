import Link from "next/link";
import type { TrendingTopic } from "@/lib/reader-types";

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

const TREND_COLOR: Record<TrendingTopic["trend"], string> = {
  new:    "var(--cat-cloud)",
  spike:  "var(--cat-vulnerabilities)",
  rising: "var(--cat-tools)",
};

function MiniSparkline({ data, color }: { data: number[] | undefined; color: string }) {
  if (!data || data.length === 0) return null;
  const max = Math.max(1, ...data);
  const w = 56;
  const h = 14;
  const step = w / Math.max(1, data.length - 1);

  // Build the polyline points
  const pts = data.map((v, i) => {
    const x = i * step;
    const y = h - (v / max) * h;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden className="shrink-0 opacity-80">
      <polyline
        points={pts}
        fill="none"
        stroke={color}
        strokeWidth={1.25}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface TrendingRailProps {
  topics: TrendingTopic[];
  title?: string;
}

export default function TrendingRail({ topics, title = "Most Discussed" }: TrendingRailProps) {
  return (
    <aside className="md:sticky md:top-14 self-start">
      <div className="rule-bottom-strong pb-2 mb-4 flex items-baseline justify-between">
        <h3 className="smallcaps text-[11px] text-[var(--color-ink-red)]">
          {title}
        </h3>
        <span className="smallcaps-tight text-[10px] text-[var(--color-muted)] tnum">
          This week
        </span>
      </div>

      {topics.length === 0 ? (
        <p className="body-serif italic text-sm text-[var(--color-muted)]">
          The newsroom is quiet.
        </p>
      ) : (
        <ol className="space-y-0">
          {topics.slice(0, 5).map((t, i) => {
            const color = TREND_COLOR[t.trend];
            return (
              <li
                key={t.topic}
                className="grid grid-cols-[24px_1fr_auto] gap-3 items-baseline py-3 border-t border-[var(--color-rule-faint)] first:border-t-0"
              >
                <span
                  className="display-md text-[var(--color-muted)] tnum text-right"
                  style={{ fontSize: "0.95rem", lineHeight: 1 }}
                >
                  {ROMAN[i] ?? `${i + 1}`}.
                </span>
                <div className="min-w-0">
                  <div className="font-serif text-[15px] text-[var(--color-text-strong)] leading-tight truncate">
                    {t.topic}
                  </div>
                  <div className="smallcaps-tight text-[10px] text-[var(--color-muted)] mt-1 tnum">
                    {t.count} hits · {t.sources} sources
                  </div>
                </div>
                <MiniSparkline data={t.daily} color={color} />
              </li>
            );
          })}
        </ol>
      )}

      <div className="mt-4 pt-3 rule">
        <Link
          href="/reader/trending"
          className="smallcaps-tight text-[10px] text-[var(--color-ink-red)] hover:underline underline-offset-4"
        >
          Full Trending Report →
        </Link>
      </div>
    </aside>
  );
}
