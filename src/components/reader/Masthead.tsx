"use client";

import { useEffect, useState } from "react";
import Logo from "@/components/layout/Logo";
import { getEditions } from "@/lib/reader-api";

const MOTTO = "The wires, edited.";

function formatLongDate(d: Date): string {
  return d.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function editionToVolume(edition: string): string {
  // Edition is "YYYY-Wxx" — render as "Vol. YYYY · Wxx"
  const m = edition.match(/^(\d{4})-W(\d{1,2})$/);
  if (!m) return edition;
  return `Vol. ${m[1]} · W${m[2].padStart(2, "0")}`;
}

export default function Masthead() {
  const [latestEdition, setLatestEdition] = useState<string | null>(null);
  const [editionDate, setEditionDate] = useState<string | null>(null);

  useEffect(() => {
    getEditions()
      .then((eds) => {
        if (eds.length > 0) {
          setLatestEdition(eds[0].edition);
          setEditionDate(eds[0].latest);
        }
      })
      .catch(() => {});
  }, []);

  const dateString = formatLongDate(editionDate ? new Date(editionDate) : new Date());
  const volume = latestEdition ? editionToVolume(latestEdition) : "Vol. —";

  return (
    <header className="bg-[var(--color-paper)] border-b border-[var(--color-rule-strong)]">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        {/* Top hairline meta row */}
        <div className="flex items-center justify-between py-2 border-b border-[var(--color-rule-faint)]">
          <span className="smallcaps-tight text-[10px] text-[var(--color-muted)]">
            Established 2026
          </span>
          <span className="smallcaps-tight text-[10px] text-[var(--color-muted)] tnum">
            {dateString}
          </span>
        </div>

        {/* The lockup — publisher logo, title, motto */}
        <div className="py-6 sm:py-8 text-center relative">
          <div className="flex items-center justify-center gap-3 mb-3 text-[var(--color-text-strong)]">
            <Logo height={16} ariaLabel="CLOUDYRION GmbH" />
            <span className="smallcaps text-[10px] text-[var(--color-muted)] italic font-serif normal-case" style={{ fontStyle: "italic", letterSpacing: "0.02em" }}>
              presents
            </span>
          </div>
          <h1
            className="display-xl text-[var(--color-text-strong)] mb-2"
            style={{
              fontSize: "clamp(2rem, 5.4vw, 4rem)",
              letterSpacing: "-0.028em",
              fontWeight: 700,
            }}
          >
            The CloudySec Digest
          </h1>
          <div className="smallcaps text-[11px] text-[var(--color-muted)] italic font-serif normal-case tracking-[0.04em]" style={{ fontStyle: "italic" }}>
            <span className="font-serif italic" style={{ letterSpacing: "0.02em" }}>
              &ldquo;{MOTTO}&rdquo;
            </span>
          </div>

          {/* Volume badge — bottom right of the lockup */}
          <div className="absolute right-0 bottom-1 hidden md:block">
            <span className="smallcaps-tight text-[10px] text-[var(--color-muted)] tnum">
              {volume}
            </span>
          </div>
          <div className="absolute left-0 bottom-1 hidden md:block">
            <span className="smallcaps-tight text-[10px] text-[var(--color-muted)] tnum">
              No. {latestEdition ? latestEdition.split("-W")[1] : "—"}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
