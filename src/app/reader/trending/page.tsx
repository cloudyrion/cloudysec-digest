"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Skeleton from "@/components/ui/Skeleton";
import { getTrending } from "@/lib/reader-api";
import type { TrendingTopic } from "@/lib/reader-types";

const ROMAN = [
  "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X",
  "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX",
];

const TREND_LABEL: Record<TrendingTopic["trend"], string> = {
  new:    "New entry",
  spike:  "Sudden spike",
  rising: "On the rise",
};

const TREND_COLOR: Record<TrendingTopic["trend"], string> = {
  new:    "var(--cat-cloud)",
  spike:  "var(--color-ink-red)",
  rising: "var(--cat-tools)",
};

const TREND_GLYPH: Record<TrendingTopic["trend"], string> = {
  new:    "✦",
  spike:  "▲",
  rising: "↗",
};

function Sparkline({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(1, ...data);
  const width = 96;
  const height = 26;
  const gap = 2;
  const barWidth = (width - gap * (data.length - 1)) / data.length;

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={`Last ${data.length} days of mentions`}
      className="shrink-0"
    >
      {data.map((value, i) => {
        const h = Math.max(2, (value / max) * height);
        const x = i * (barWidth + gap);
        const y = height - h;
        return (
          <rect
            key={i}
            x={x}
            y={y}
            width={barWidth}
            height={h}
            fill={color}
            opacity={0.32 + (i / Math.max(1, data.length - 1)) * 0.68}
          />
        );
      })}
    </svg>
  );
}

function TrendingRow({ topic, rank }: { topic: TrendingTopic; rank: number }) {
  const [open, setOpen] = useState(false);
  const color = TREND_COLOR[topic.trend];
  const articles = topic.articles ?? [];
  const topSources = topic.top_sources ?? [];
  const daily = topic.daily ?? [];
  const remainingSources = Math.max(0, topic.sources - topSources.length);

  return (
    <li className="border-b border-[var(--color-rule-strong)]">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="w-full text-left grid grid-cols-[40px_1fr_auto_auto] items-baseline gap-6 py-6 hover:bg-[color-mix(in_srgb,var(--color-ink-red)_3%,transparent)] -mx-5 px-5 sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12 transition-colors"
      >
        {/* Roman numeral rank */}
        <span
          className="tnum text-right"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "1.4rem",
            color: "var(--color-muted)",
            fontVariationSettings: '"opsz" 48',
            lineHeight: 1,
          }}
        >
          {ROMAN[rank - 1] ?? `${rank}`}.
        </span>

        {/* Topic + meta */}
        <div className="min-w-0">
          <div className="flex items-baseline gap-3 flex-wrap">
            <span className="display-md text-[var(--color-text-strong)] truncate">
              {topic.topic}
            </span>
            <span
              className="smallcaps text-[10px] inline-flex items-center gap-1.5"
              style={{ color }}
            >
              <span aria-hidden>{TREND_GLYPH[topic.trend]}</span>
              {TREND_LABEL[topic.trend]}
            </span>
          </div>
          <div className="smallcaps-tight text-[10px] text-[var(--color-muted)] mt-1.5 tnum">
            {topic.count} mentions · {topic.sources} sources
          </div>
        </div>

        {/* Sparkline */}
        {daily.length > 0 ? (
          <div className="hidden sm:flex flex-col items-end gap-1.5 shrink-0">
            <Sparkline data={daily} color={color} />
            <span className="smallcaps-tight text-[10px] text-[var(--color-muted)]">
              7-day volume
            </span>
          </div>
        ) : (
          <span className="hidden sm:block" />
        )}

        {/* Open / Close toggle */}
        <span className="smallcaps-tight text-[10px] text-[var(--color-ink-red)] shrink-0">
          {open ? "Close" : "Read more"}
        </span>
      </button>

      {open && (
        <div className="border-t border-[var(--color-rule-faint)] py-6 pl-[64px] pr-2 animate-fade-in">
          {articles.length > 0 && (
            <div className="mb-7">
              <div className="rule-bottom-strong pb-1 mb-3">
                <span className="smallcaps text-[11px]" style={{ color }}>
                  Top Headlines
                </span>
              </div>
              <ul>
                {articles.map((a, idx) => (
                  <li
                    key={a.id || `${idx}-${a.title}`}
                    className="border-t border-[var(--color-rule-faint)] first:border-t-0"
                  >
                    <Link
                      href={`/reader/article/${a.id}`}
                      className="group flex items-baseline gap-4 py-3 hover:bg-[color-mix(in_srgb,var(--color-ink-red)_4%,transparent)]"
                    >
                      <span className="font-serif text-[15px] text-[var(--color-text)] group-hover:text-[var(--color-ink-red)] leading-snug flex-1">
                        {a.title}
                      </span>
                      <span className="smallcaps-tight text-[10px] text-[var(--color-muted)] shrink-0 hidden md:inline">
                        {a.source}
                      </span>
                      {a.published && (
                        <span className="smallcaps-tight text-[10px] text-[var(--color-muted)] tnum shrink-0">
                          {new Date(a.published).toLocaleDateString("en-GB", {
                            day: "numeric",
                            month: "short",
                          })}
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {topSources.length > 0 && (
            <div>
              <div className="rule-bottom-strong pb-1 mb-3">
                <span className="smallcaps text-[11px] text-[var(--color-muted)]">
                  Coverage
                </span>
              </div>
              <ul className="flex flex-wrap items-baseline gap-x-4 gap-y-1.5">
                {topSources.map((s) => (
                  <li
                    key={s.name}
                    className="font-serif text-[14px] text-[var(--color-text)] flex items-baseline gap-2"
                  >
                    <span>{s.name}</span>
                    <span className="smallcaps-tight text-[10px] text-[var(--color-muted)] tnum">
                      {s.count}
                    </span>
                  </li>
                ))}
                {remainingSources > 0 && (
                  <li className="smallcaps-tight text-[10px] text-[var(--color-muted)] italic">
                    + {remainingSources} more
                  </li>
                )}
              </ul>
            </div>
          )}
        </div>
      )}
    </li>
  );
}

export default function TrendingListPage() {
  const [topics, setTopics] = useState<TrendingTopic[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getTrending().then(setTopics).catch(() => {}).finally(() => setLoading(false));
  }, []);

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

      {/* Section header — centered cover treatment */}
      <header className="text-center pb-12 rule-bottom-strong">
        <div className="flex items-center justify-center gap-3 mb-5">
          <span className="block h-[1px] w-12 bg-[var(--color-ink-red)] shrink-0" aria-hidden />
          <span className="smallcaps text-[11px] text-[var(--color-ink-red)]">
            The Newsroom Pulse
          </span>
          <span className="block h-[1px] w-12 bg-[var(--color-ink-red)] shrink-0" aria-hidden />
        </div>
        <h1 className="display-xl text-[var(--color-text-strong)] max-w-[20ch] mx-auto" style={{ fontWeight: 700 }}>
          Most Discussed
        </h1>
        <p className="body-serif italic text-[var(--color-muted)] mt-4 max-w-[60ch] mx-auto" style={{ fontStyle: "italic", fontSize: "1.1rem" }}>
          Topics ranked by mention volume across independent sources over the last seven days.
          Tap any entry to read the headlines and the publications driving the conversation.
        </p>
      </header>

      {loading ? (
        <ol className="mt-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <li key={i} className="border-b border-[var(--color-rule-faint)] py-6">
              <Skeleton className="h-10 w-full" />
            </li>
          ))}
        </ol>
      ) : topics.length === 0 ? (
        <p className="text-center mt-16 body-serif italic text-[var(--color-muted)]">
          The newsroom is quiet this week.
        </p>
      ) : (
        <ol className="mt-2">
          {topics.map((t, i) => (
            <TrendingRow key={t.topic} topic={t} rank={i + 1} />
          ))}
        </ol>
      )}
    </div>
  );
}
