import type { CvssEntry } from "./reader-types";

export type Severity = "critical" | "high" | "medium" | "low";

export function severityForScore(score: number): Severity {
  if (score >= 9) return "critical";
  if (score >= 7) return "high";
  if (score >= 4) return "medium";
  return "low";
}

export function highestCvss(entries: CvssEntry[] | null | undefined): CvssEntry | null {
  if (!entries || entries.length === 0) return null;
  return entries.reduce((best, cur) => (cur.cvss_score > best.cvss_score ? cur : best));
}

export function severityForEntries(entries: CvssEntry[] | null | undefined): Severity | null {
  const top = highestCvss(entries);
  return top ? severityForScore(top.cvss_score) : null;
}
