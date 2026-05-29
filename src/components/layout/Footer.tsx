"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getEditions } from "@/lib/reader-api";
import type { ReaderEdition } from "@/lib/reader-types";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import Logo from "@/components/layout/Logo";

const QUICK_LINKS = [
  { href: "/reader",          label: "Front Page" },
  { href: "/reader/trending", label: "Trending" },
  { href: "/reader/editions", label: "Issues" },
];

const DESK_LINKS = [
  { href: "/reader/for/ciso",         label: "CISO" },
  { href: "/reader/for/soc-analyst",  label: "SOC Analyst" },
  { href: "/reader/for/devsecops",    label: "DevSecOps" },
  { href: "/reader/for/compliance",   label: "Compliance" },
  { href: "/reader/for/researcher",   label: "Researcher" },
];

const SUGGEST_CHANGE_URL =
  "https://github.com/cloudyrion/cloudysec-digest/issues/new";

function parseEdition(raw: string): { vol: string; week: string } {
  const m = raw.match(/^(\d{4})-W(\d{1,2})$/);
  if (!m) return { vol: raw, week: "" };
  return { vol: m[1], week: m[2].padStart(2, "0") };
}

function formatLongDate(d: Date): string {
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function Footer() {
  const [latest, setLatest] = useState<ReaderEdition | null>(null);

  useEffect(() => {
    getEditions().then((eds) => setLatest(eds[0] ?? null)).catch(() => {});
  }, []);

  const today = formatLongDate(new Date());
  const issue = latest ? parseEdition(latest.edition) : null;

  return (
    <footer className="mt-24 bg-[var(--color-paper)] border-t border-[var(--color-rule-strong)]">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-12 py-14">
        {/* Colophon header — same lockup as the masthead but smaller */}
        <div className="text-center pb-10 rule-bottom-strong">
          <div className="flex items-center justify-center mb-3 text-[var(--color-text-strong)]">
            <Logo height={14} ariaLabel="CLOUDYRION GmbH" />
          </div>
          <div
            className="tnum"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.4rem, 2.6vw, 1.95rem)",
              lineHeight: 1,
              color: "var(--color-text-strong)",
              fontWeight: 700,
              letterSpacing: "-0.018em",
            }}
          >
            The CloudySec Digest
          </div>
          <div
            className="font-serif italic text-[var(--color-muted)] mt-2 text-sm"
            style={{ fontStyle: "italic", letterSpacing: "0.01em" }}
          >
            The wires, edited.
          </div>
        </div>

        {/* Three-column colophon */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pt-10">
          {/* Column 1: About the publication */}
          <div>
            <div className="smallcaps text-[10px] text-[var(--color-ink-red)] mb-3">
              About the Digest
            </div>
            <p className="body-serif text-[14px] text-[var(--color-text)] leading-relaxed max-w-[34ch]">
              A weekly intelligence brief for European enterprise CISOs, security
              architects, and consultants. Stories surveyed across some seventy
              independent sources, scored and summarised by editorial AI.
            </p>
            <div className="rule mt-6 pt-3">
              <dl className="space-y-1.5 smallcaps-tight text-[10px]">
                <div className="flex justify-between">
                  <dt className="text-[var(--color-muted)]">Published</dt>
                  <dd className="text-[var(--color-text)]">Weekly, on Mondays</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[var(--color-muted)]">Editorial AI</dt>
                  <dd className="text-[var(--color-text)]">Anthropic Claude Sonnet</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[var(--color-muted)]">Coverage</dt>
                  <dd className="text-[var(--color-text)]">EU & global cybersecurity</dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Column 2: Current issue */}
          <div>
            <div className="smallcaps text-[10px] text-[var(--color-ink-red)] mb-3">
              The Current Issue
            </div>
            {latest && issue ? (
              <div>
                <div className="flex items-baseline gap-3">
                  <div
                    className="tnum"
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "3rem",
                      lineHeight: 0.85,
                      color: "var(--color-text-strong)",
                      fontVariationSettings: '"opsz" 144',
                      fontWeight: 700,
                    }}
                  >
                    {issue.week}
                  </div>
                  <div>
                    <div className="smallcaps-tight text-[10px] text-[var(--color-muted)] tnum">
                      Vol. {issue.vol}
                    </div>
                    <div className="smallcaps-tight text-[10px] text-[var(--color-muted)] tnum">
                      No. {issue.week}
                    </div>
                  </div>
                </div>
                <div className="font-serif text-sm text-[var(--color-text)] mt-4">
                  {latest.article_count} stories filed
                </div>
                <div className="mt-4 space-y-1">
                  <Link
                    href={`/reader/editions/${latest.edition}`}
                    className="smallcaps-tight text-[10px] text-[var(--color-ink-red)] hover:underline underline-offset-4 inline-block"
                  >
                    Open the Issue →
                  </Link>
                  <br />
                  <Link
                    href="/reader/editions"
                    className="smallcaps-tight text-[10px] text-[var(--color-muted)] hover:text-[var(--color-text)] inline-block"
                  >
                    Browse the Archive →
                  </Link>
                </div>
              </div>
            ) : (
              <p className="body-serif italic text-[var(--color-muted)] text-sm">
                The press has not yet run.
              </p>
            )}
          </div>

          {/* Column 3: Sections + Desks */}
          <div className="grid grid-cols-2 gap-x-6">
            <div>
              <div className="smallcaps text-[10px] text-[var(--color-ink-red)] mb-3">
                Sections
              </div>
              <ul className="space-y-2">
                {QUICK_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link
                      className="smallcaps-tight text-[var(--color-text)] hover:text-[var(--color-ink-red)]"
                      href={l.href}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="smallcaps text-[10px] text-[var(--color-ink-red)] mb-3">
                By Desk
              </div>
              <ul className="space-y-2">
                {DESK_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link
                      className="smallcaps-tight text-[var(--color-text)] hover:text-[var(--color-ink-red)]"
                      href={l.href}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Lower meta strip */}
        <div className="mt-12 pt-5 rule">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="smallcaps-tight text-[10px] text-[var(--color-muted)] flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="inline-flex items-center gap-2 text-[var(--color-text)]">
                <span>©&nbsp;{new Date().getFullYear()}</span>
                <Logo height={10} ariaLabel="CLOUDYRION GmbH" />
              </span>
              <span className="text-[var(--color-rule-faint)]" aria-hidden>·</span>
              <span>All rights reserved</span>
              <span className="text-[var(--color-rule-faint)]" aria-hidden>·</span>
              <Link
                href="/reader/legal-notice"
                className="hover:text-[var(--color-ink-red)] hover:underline underline-offset-4"
              >
                Legal Notice
              </Link>
              <span className="text-[var(--color-rule-faint)]" aria-hidden>·</span>
              <Link
                href="/reader/privacy-policy"
                className="hover:text-[var(--color-ink-red)] hover:underline underline-offset-4"
              >
                Privacy
              </Link>
              <span className="text-[var(--color-rule-faint)]" aria-hidden>·</span>
              <Link
                href="/reader/methodology"
                className="hover:text-[var(--color-ink-red)] hover:underline underline-offset-4"
              >
                Methodology
              </Link>
              <span className="text-[var(--color-rule-faint)]" aria-hidden>·</span>
              <Link
                href="/reader/takedown"
                className="hover:text-[var(--color-ink-red)] hover:underline underline-offset-4"
              >
                Takedown
              </Link>
              <span className="text-[var(--color-rule-faint)]" aria-hidden>·</span>
              <a
                href={SUGGEST_CHANGE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--color-ink-red)] hover:underline underline-offset-4"
              >
                Suggest a Change
              </a>
              <span className="text-[var(--color-rule-faint)]" aria-hidden>·</span>
              <span className="tnum">Set in Fraunces, Source Serif 4 &amp; IBM Plex</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="smallcaps-tight text-[10px] text-[var(--color-muted)] tnum hidden sm:inline">
                {today}
              </span>
              <ThemeToggle />
            </div>
          </div>
          <p className="mt-3 body-serif italic text-xs text-[var(--color-muted)]" style={{ fontStyle: "italic" }}>
            Editorial selection and summaries produced by AI under human review.
            External sources retain their original copyright; this publication links to,
            but does not reproduce, source articles.
          </p>
        </div>
      </div>
    </footer>
  );
}
