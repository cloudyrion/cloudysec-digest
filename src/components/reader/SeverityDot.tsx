import type { Severity } from "@/lib/severity";

const SEVERITY_VARS: Record<Severity, string> = {
  critical: "var(--cat-vulnerabilities)",
  high:     "var(--cat-ot-iot)",
  medium:   "var(--cat-tools)",
  low:      "var(--cat-cloud)",
};

interface SeverityDotProps {
  severity: Severity | null;
  size?: number; // px, default 8
  title?: string;
}

export default function SeverityDot({ severity, size = 8, title }: SeverityDotProps) {
  if (!severity) return null;
  return (
    <span
      role="img"
      aria-label={title ?? `severity ${severity}`}
      title={title ?? `severity ${severity}`}
      className="inline-block rounded-full shrink-0"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        backgroundColor: SEVERITY_VARS[severity],
      }}
    />
  );
}
