export interface CvssEntry {
  cve_id: string;
  cvss_score: number;
  cvss_severity: string;
  affected_products?: string[];
}

export interface ReaderArticle {
  id: string;
  url: string;
  title: string;
  source_name: string;
  published: string | null;
  category: string;
  relevance: number;
  summary_en: string;
  cvss_data: CvssEntry[] | null;
  edition: string | null;
  // Class-D (Tier-1 press) items render headline-only — the bundle clears
  // summary_en/description for them and sets this to false. Absent ⇒ true.
  summary_publishable?: boolean;
}

export interface ReaderArticleDetail extends ReaderArticle {
  description: string;
  related: {
    id: string;
    title: string;
    category: string;
    relevance: number;
    published: string | null;
  }[];
}

export interface ArticlesResponse {
  articles: ReaderArticle[];
  total: number;
  page: number;
  per_page: number;
  pages: number;
  categories: string[];
}

export interface TrendingArticle {
  id: string;
  title: string;
  source: string;
  published: string | null;
}

export interface TrendingSource {
  name: string;
  count: number;
}

export interface TrendingTopic {
  topic: string;
  count: number;
  sources: number;
  trend: "new" | "spike" | "rising";
  articles?: TrendingArticle[];
  top_sources?: TrendingSource[];
  daily?: number[];
}

export interface ReaderEdition {
  edition: string;
  article_count: number;
  earliest: string | null;
  latest: string | null;
  top_articles: string[];
}

export interface EditionDetail {
  edition: string;
  article_count: number;
  articles: ReaderArticle[];
}

export interface ReaderRole {
  slug: string;
  name: string;
  description: string;
  icon: string;
  categories: string[];
  min_score: number;
}
