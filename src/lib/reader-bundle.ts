import type {
  ArticlesResponse,
  ReaderArticle,
  ReaderArticleDetail,
  TrendingTopic,
  ReaderEdition,
  EditionDetail,
  ReaderRole,
} from "./reader-types";

export interface ReaderBundle {
  schema_version: number;
  generated_at: string;
  min_score: number;
  articles: ReaderArticle[];
  categories: string[];
  // schema v2: id → source description. The full article is assembled by
  // merging the matching `articles[]` entry; `related` is derived client-side.
  descriptions?: Record<string, string>;
  // schema v1 (legacy) — a full, duplicated per-article detail map. Still read
  // as a fallback so an old bundle on a new frontend doesn't break article pages.
  article_details?: Record<string, ReaderArticleDetail>;
  trending: TrendingTopic[];
  editions: ReaderEdition[];
  edition_details: Record<string, EditionDetail>;
  roles: ReaderRole[];
}

// The backend publishes the bundle to Vercel Blob; NEXT_PUBLIC_BUNDLE_URL points
// at it (e.g. https://<id>.public.blob.vercel-storage.com/reader/latest.json).
// If it's unset, or the blob fetch fails, we fall back to the copy committed in
// this repo at /data/latest.json (kept as a stale safety net — see the design doc
// in the backend repo).
const REPO_FALLBACK_URL = "/data/latest.json";
const PRIMARY_BUNDLE_URL = process.env.NEXT_PUBLIC_BUNDLE_URL || REPO_FALLBACK_URL;

// In-memory promise so the bundle is fetched once per page load. We deliberately
// do NOT use the HTTP disk cache ("force-cache" would let a returning visitor
// keep serving a stale bundle after a new edition publishes). `no-store` + a
// short Cache-Control on the source (the next.config.ts header for the repo copy,
// or `cacheControlMaxAge` on the blob) means every fresh page load revalidates.
let cache: Promise<ReaderBundle> | null = null;

async function fetchBundle(url: string): Promise<ReaderBundle> {
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error(`Reader bundle not available at ${url} (${res.status}).`);
  return (await res.json()) as ReaderBundle;
}

export function loadBundle(): Promise<ReaderBundle> {
  if (!cache) {
    cache = fetchBundle(PRIMARY_BUNDLE_URL)
      .catch((err) => {
        if (PRIMARY_BUNDLE_URL === REPO_FALLBACK_URL) throw err;
        console.warn(`Primary reader bundle failed (${err}); falling back to ${REPO_FALLBACK_URL}.`);
        return fetchBundle(REPO_FALLBACK_URL);
      })
      .catch((err) => {
        cache = null; // allow a later retry
        throw err;
      });
  }
  return cache;
}

export async function bundleListArticles(params?: {
  category?: string;
  role?: string;
  min_score?: number;
  page?: number;
  per_page?: number;
}): Promise<ArticlesResponse> {
  const bundle = await loadBundle();
  const page = Math.max(params?.page ?? 1, 1);
  const perPage = Math.min(Math.max(params?.per_page ?? 20, 1), 50);

  let minScore = params?.min_score ?? bundle.min_score;
  let allowedCategories: Set<string> | null = null;
  if (params?.role) {
    const role = bundle.roles.find((r) => r.slug === params.role);
    if (role) {
      allowedCategories = new Set(role.categories);
      minScore = Math.max(minScore, role.min_score);
    }
  }

  const filtered = bundle.articles.filter((a) => {
    if (a.relevance < minScore) return false;
    if (allowedCategories && !allowedCategories.has(a.category)) return false;
    if (params?.category && a.category !== params.category) return false;
    return true;
  });

  const total = filtered.length;
  const offset = (page - 1) * perPage;
  return {
    articles:   filtered.slice(offset, offset + perPage),
    total,
    page,
    per_page:   perPage,
    pages:      Math.max(1, Math.ceil(total / perPage)),
    categories: bundle.categories,
  };
}

export async function bundleGetArticle(id: string): Promise<ReaderArticleDetail> {
  const bundle = await loadBundle();

  // schema v2: assemble the detail from the articles[] entry + descriptions[id],
  // deriving `related` client-side. Falls back to the legacy article_details map
  // if an old-schema (v1) bundle is still being served.
  const base = bundle.articles.find((a) => a.id === id);
  const legacy = bundle.article_details?.[id];
  if (!base && !legacy) throw new Error("Article not found");

  const article: ReaderArticle = base ?? (legacy as ReaderArticle);
  const description = bundle.descriptions?.[id] ?? legacy?.description ?? "";

  // "Related": other articles in the same category, newest first, top 5 —
  // derived here rather than shipped (the bundle has every article already).
  const related = bundle.articles
    .filter((a) => a.id !== id && a.category === article.category)
    .sort((a, b) => (b.published ?? "").localeCompare(a.published ?? ""))
    .slice(0, 5)
    .map((a) => ({
      id: a.id,
      title: a.title,
      category: a.category,
      relevance: a.relevance,
      published: a.published,
    }));

  return { ...article, description, related };
}

export async function bundleGetTrending(): Promise<TrendingTopic[]> {
  const bundle = await loadBundle();
  return bundle.trending;
}

export async function bundleGetEditions(): Promise<ReaderEdition[]> {
  const bundle = await loadBundle();
  return bundle.editions;
}

export async function bundleGetEdition(id: string): Promise<EditionDetail> {
  const bundle = await loadBundle();
  const ed = bundle.edition_details[id];
  if (!ed) throw new Error("Edition not found");
  return ed;
}

export async function bundleGetRoles(): Promise<ReaderRole[]> {
  const bundle = await loadBundle();
  return bundle.roles;
}

export async function bundleGetCategoryCounts(opts?: {
  role?: string;
  min_score?: number;
}): Promise<Record<string, number>> {
  const bundle = await loadBundle();
  let minScore = opts?.min_score ?? bundle.min_score;
  let allowed: Set<string> | null = null;
  if (opts?.role) {
    const role = bundle.roles.find((r) => r.slug === opts.role);
    if (role) {
      allowed = new Set(role.categories);
      minScore = Math.max(minScore, role.min_score);
    }
  }
  const counts: Record<string, number> = {};
  for (const a of bundle.articles) {
    if (a.relevance < minScore) continue;
    if (allowed && !allowed.has(a.category)) continue;
    counts[a.category] = (counts[a.category] ?? 0) + 1;
  }
  return counts;
}
