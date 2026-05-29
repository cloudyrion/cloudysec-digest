import type { CvssEntry } from "@/lib/reader-types";
import { highestCvss, severityForScore } from "@/lib/severity";

const SEVERITY_INK: Record<string, string> = {
  critical: "var(--color-ink-red)",
  high:     "var(--cat-ot-iot)",
  medium:   "var(--cat-tools)",
  low:      "var(--color-green)",
};

interface CvssScoreboardProps {
  cvssData: CvssEntry[] | null | undefined;
  className?: string;
  /** "panel" — sidebar treatment, full editorial scoreboard. "inline" — compact rule-bordered strip for inside the body. */
  variant?: "panel" | "inline";
}

export default function CvssScoreboard({
  cvssData,
  className = "",
  variant = "panel",
}: CvssScoreboardProps) {
  const top = highestCvss(cvssData);
  if (!top) return null;

  const sev = severityForScore(top.cvss_score);
  const sevColor = SEVERITY_INK[sev];
  const more = (cvssData?.length ?? 0) - 1;

  if (variant === "inline") {
    return (
      <div
        className={`flex items-center gap-3 py-2 border-y border-[var(--color-rule-faint)] ${className}`}
        role="group"
        aria-label="CVSS"
      >
        <span className="smallcaps text-[10px] text-[var(--color-muted)]">CVSS</span>
        <span
          className="display-md tnum"
          style={{ color: sevColor, fontWeight: 600 }}
        >
          {top.cvss_score.toFixed(1)}
        </span>
        <span className="smallcaps text-[10px]" style={{ color: sevColor }}>
          {sev}
        </span>
        <span className="text-[var(--color-rule-faint)]" aria-hidden>·</span>
        <span className="code-inline text-[var(--color-text)]">{top.cve_id}</span>
        {more > 0 && (
          <span className="smallcaps-tight text-[10px] text-[var(--color-muted)] ml-auto">
            +{more} more
          </span>
        )}
      </div>
    );
  }

  // "panel" — editorial scoreboard for the sidebar
  return (
    <div
      className={`${className}`}
      role="group"
      aria-label="CVSS scoreboard"
    >
      <div className="rule-bottom-strong pb-1 mb-3 flex items-baseline justify-between">
        <span className="smallcaps text-[11px] text-[var(--color-ink-red)]">
          Severity Index
        </span>
        <span className="smallcaps-tight text-[10px] text-[var(--color-muted)]">
          CVSS v3.1
        </span>
      </div>

      <div className="flex items-baseline gap-3">
        <span
          className="tnum"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "5rem",
            lineHeight: 0.85,
            color: sevColor,
            fontVariationSettings: '"opsz" 144',
            fontWeight: 700,
          }}
        >
          {top.cvss_score.toFixed(1)}
        </span>
        <span className="smallcaps text-[var(--color-muted)] text-xs tnum">/ 10</span>
      </div>

      <div className="mt-2">
        <span
          className="smallcaps text-[12px]"
          style={{ color: sevColor }}
        >
          {sev}
        </span>
      </div>

      <div className="mt-4 pt-3 rule">
        <div className="flex items-baseline justify-between gap-2 mb-1">
          <span className="smallcaps text-[10px] text-[var(--color-muted)]">Identifier</span>
          <span className="code-inline text-[var(--color-text-strong)]">{top.cve_id}</span>
        </div>
        {top.affected_products && top.affected_products.length > 0 && (
          <div className="mt-3">
            <div className="smallcaps text-[10px] text-[var(--color-muted)] mb-1">
              Affected
            </div>
            <ul className="body-serif text-[13px] leading-relaxed text-[var(--color-text)]">
              {top.affected_products.slice(0, 4).map((p) => (
                <li key={p}>· {p}</li>
              ))}
              {top.affected_products.length > 4 && (
                <li className="italic text-[var(--color-muted)]">
                  + {top.affected_products.length - 4} more
                </li>
              )}
            </ul>
          </div>
        )}
        {more > 0 && (
          <div className="mt-3 smallcaps-tight text-[10px] text-[var(--color-muted)]">
            + {more} additional {more === 1 ? "advisory" : "advisories"} on file
          </div>
        )}
      </div>
    </div>
  );
}
