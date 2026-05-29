export type CategoryEntry = {
  /** CSS variable name for the per-theme accent hue (used as left border, kicker text, pill bg). */
  cssVar: string;
  /** Two-stop linear gradient endpoints, hand-picked per theme. */
  gradient: {
    dark: [string, string];
    light: [string, string];
  };
};

/**
 * Single source of truth for category-driven visuals.
 * Keys match the canonical category strings produced by ezine/curate.py
 * and read by ReaderArticle.category. See the design spec for the full list.
 */
export const categoryColors: Record<string, CategoryEntry> = {
  "Vulnerabilities": {
    cssVar: "--cat-vulnerabilities",
    gradient: { dark: ["#3a0d12", "#cc4444"], light: ["#cc4444", "#f4a594"] },
  },
  "Threat Intel": {
    cssVar: "--cat-threat-intel",
    gradient: { dark: ["#3a0d20", "#b03c5a"], light: ["#b03c5a", "#f0a8b8"] },
  },
  "Security": {
    cssVar: "--cat-security",
    gradient: { dark: ["#0d1f3a", "#2c5d8a"], light: ["#2c5d8a", "#a8c4e0"] },
  },
  "Regulatory": {
    cssVar: "--cat-regulatory",
    gradient: { dark: ["#0d0d3a", "#3d4396"], light: ["#3d4396", "#b0b4dc"] },
  },
  "Compliance": {
    cssVar: "--cat-compliance",
    gradient: { dark: ["#1a1a2e", "#4a4a8a"], light: ["#4a4a8a", "#bcbce0"] },
  },
  "Cloud": {
    cssVar: "--cat-cloud",
    gradient: { dark: ["#0d3a2c", "#3EB489"], light: ["#2a7d50", "#a8e6c0"] },
  },
  "Research": {
    cssVar: "--cat-research",
    gradient: { dark: ["#2a0d2a", "#7a3a7a"], light: ["#7a3a7a", "#dca8dc"] },
  },
  "AI Security": {
    cssVar: "--cat-ai-security",
    gradient: { dark: ["#1d0d3a", "#5a3a8a"], light: ["#5a3a8a", "#c0a8dc"] },
  },
  "DevSecOps": {
    cssVar: "--cat-devsecops",
    gradient: { dark: ["#0d2a24", "#2a7d60"], light: ["#2a7d60", "#a8e0c8"] },
  },
  "OT/IoT Security": {
    cssVar: "--cat-ot-iot",
    gradient: { dark: ["#3a1d0d", "#b86b3a"], light: ["#b86b3a", "#e6b094"] },
  },
  "Tools": {
    cssVar: "--cat-tools",
    gradient: { dark: ["#3a2f0d", "#C9A84C"], light: ["#C9A84C", "#f0d98a"] },
  },
  "Fun": {
    cssVar: "--cat-fun",
    gradient: { dark: ["#0d3a3a", "#2a7080"], light: ["#2a7080", "#a8d0d8"] },
  },
  "Other": {
    cssVar: "--cat-other",
    gradient: { dark: ["#0e1620", "#3a4a55"], light: ["#4a5560", "#b8c0c8"] },
  },
};

export const fallbackCategory: CategoryEntry = {
  cssVar: "--cat-fallback",
  gradient: { dark: ["#11222f", "#1B3A4B"], light: ["#5a6470", "#b8c0c8"] },
};

export function getCategoryEntry(category: string | null | undefined): CategoryEntry {
  if (!category) return fallbackCategory;
  return categoryColors[category] ?? fallbackCategory;
}

/**
 * Edition pages don't have a category — they get a fixed teal/navy treatment.
 */
export const editionGradient: { dark: [string, string]; light: [string, string] } = {
  dark: ["#0d1b2a", "#1B3A4B"],
  light: ["#1B3A4B", "#a8c0d0"],
};

/**
 * Role pages get distinct gradients keyed by the role slugs in ReaderNavbar.tsx.
 */
export type RoleSlug = "ciso" | "soc-analyst" | "devsecops" | "compliance" | "researcher";

export const roleGradients: Record<RoleSlug, { dark: [string, string]; light: [string, string] }> = {
  "ciso":         { dark: ["#0d1b2a", "#C9A84C"], light: ["#1B3A4B", "#C9A84C"] },
  "soc-analyst":  { dark: ["#0d1f3a", "#3EB489"], light: ["#2c5d8a", "#3EB489"] },
  "devsecops":    { dark: ["#0d2a24", "#2a7d60"], light: ["#2a7d60", "#a8e0c8"] },
  "compliance":   { dark: ["#1a1a2e", "#4a4a8a"], light: ["#3d4396", "#bcbce0"] },
  "researcher":   { dark: ["#2a0d2a", "#7a3a7a"], light: ["#7a3a7a", "#dca8dc"] },
};
