import type { TrendingTopic } from "@/lib/reader-types";

const TREND_ICON: Record<TrendingTopic["trend"], string> = {
  new:    "✦",
  spike:  "↗",
  rising: "→",
};

const TREND_COLOR: Record<TrendingTopic["trend"], string> = {
  new:    "var(--cat-cloud)",
  spike:  "var(--cat-vulnerabilities)",
  rising: "var(--cat-tools)",
};

interface TrendingCardProps {
  topic: TrendingTopic;
  rank: number;
}

export default function TrendingCard({ topic, rank }: TrendingCardProps) {
  return (
    <div className="flex items-start gap-3 px-3 py-2.5 rounded-md hover:bg-[var(--glass-subtle)] transition-colors">
      <span
        className="font-serif text-[22px] leading-none text-[var(--color-muted)] shrink-0 w-6 text-right"
        aria-hidden
      >
        {rank}
      </span>
      <div className="min-w-0">
        <div className="text-sm font-medium text-[var(--color-text)] truncate">
          {topic.topic}
        </div>
        <div className="text-[10px] tracking-wide uppercase text-[var(--color-muted)] mt-1 flex items-center gap-2">
          <span style={{ color: TREND_COLOR[topic.trend] }} aria-hidden>
            {TREND_ICON[topic.trend]}
          </span>
          <span>{topic.count} hits · {topic.sources} sources</span>
        </div>
      </div>
    </div>
  );
}
