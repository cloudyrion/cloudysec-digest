"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import Link from "next/link";
import Lead from "@/components/reader/Lead";
import ArticleEntry from "@/components/reader/ArticleEntry";
import IssueIndex from "@/components/reader/IssueIndex";
import TrendingRail from "@/components/reader/TrendingRail";
import CategoryFilter from "@/components/reader/CategoryFilter";
import Skeleton from "@/components/ui/Skeleton";
import { getArticles, getTrending, getRoles, getCategoryCounts } from "@/lib/reader-api";
import { useStoredRole } from "@/lib/use-stored-role";
import type { ReaderArticle, TrendingTopic, ReaderRole } from "@/lib/reader-types";

const ROLE_ICONS: Record<string, string> = {
  shield: "❖", search: "❖", code: "❖", clipboard: "❖", microscope: "❖",
};

function pickFeaturedArticle(articles: ReaderArticle[]): ReaderArticle | null {
  if (articles.length === 0) return null;
  // Highest relevance from the last 24h, falling back to highest relevance overall.
  const cutoff = Date.now() - 24 * 3600 * 1000;
  const recent = articles.filter((a) => {
    if (!a.published) return false;
    return new Date(a.published).getTime() >= cutoff;
  });
  const pool = recent.length > 0 ? recent : articles;
  return pool.reduce((best, cur) => (cur.relevance > best.relevance ? cur : best));
}

export default function ReaderHomePage() {
  const { storedRole, clear: clearRole } = useStoredRole();
  const [articles, setArticles] = useState<ReaderArticle[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [roleFilter, setRoleFilter] = useState<string | null>(null);
  const [roleInitialized, setRoleInitialized] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  const [trending, setTrending] = useState<TrendingTopic[]>([]);
  const [, setRoles] = useState<ReaderRole[]>([]);
  const [activeRoleInfo, setActiveRoleInfo] = useState<ReaderRole | null>(null);
  const [categoryCounts, setCategoryCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    if (roleInitialized) return;
    if (storedRole !== null) setRoleFilter(storedRole);
    setRoleInitialized(true);
  }, [storedRole, roleInitialized]);

  const fetchArticles = useCallback(
    async (pageNum: number, category: string, role: string | null, append: boolean) => {
      if (append) setLoadingMore(true);
      else setLoading(true);
      try {
        const data = await getArticles({
          page: pageNum,
          per_page: 15,
          category: category || undefined,
          role: role || undefined,
        });
        setArticles((prev) => (append ? [...prev, ...data.articles] : data.articles));
        setCategories(data.categories);
        setTotalPages(data.pages);
      } catch {
        /* fail silently */
      }
      setLoading(false);
      setLoadingMore(false);
    },
    [],
  );

  useEffect(() => {
    if (!roleInitialized) return;
    setPage(1);
    fetchArticles(1, selectedCategory, roleFilter, false);
  }, [selectedCategory, roleFilter, roleInitialized, fetchArticles]);

  useEffect(() => {
    getTrending().then(setTrending).catch(() => {});
    getRoles()
      .then((r) => {
        setRoles(r);
        if (storedRole) setActiveRoleInfo(r.find((role) => role.slug === storedRole) ?? null);
      })
      .catch(() => {});
  }, [storedRole]);

  // Re-load counts whenever the role filter changes (counts respect the role's
  // category whitelist + min_score).
  useEffect(() => {
    getCategoryCounts({ role: roleFilter ?? undefined })
      .then(setCategoryCounts)
      .catch(() => setCategoryCounts({}));
  }, [roleFilter]);

  const featured = useMemo(() => pickFeaturedArticle(articles), [articles]);

  const handleLoadMore = () => {
    const next = page + 1;
    setPage(next);
    fetchArticles(next, selectedCategory, roleFilter, true);
  };

  const handleClearRoleFilter = () => {
    setRoleFilter(null);
    clearRole();
    setActiveRoleInfo(null);
  };

  if (loading) {
    return (
      <div className="space-y-10 animate-fade-in">
        <Skeleton className="h-[280px] w-full" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-48" />
          ))}
        </div>
      </div>
    );
  }

  // Articles excluding the featured one (so we don't double-render)
  const restArticles = featured ? articles.filter((a) => a.id !== featured.id) : articles;
  // First 3 for the secondary front-page stories, then everything else for the index
  const secondary = restArticles.slice(0, 3);
  const indexArticles = restArticles.slice(3);

  return (
    <div className="animate-fade-in">
      {/* Role banner — slim, appears only when filtered */}
      {activeRoleInfo && roleFilter && (
        <div className="flex items-center justify-between border-y border-[var(--color-rule-strong)] py-2 mb-8 smallcaps-tight">
          <div className="flex items-center gap-2 text-[var(--color-text)]">
            <span aria-hidden style={{ color: "var(--color-ink-red)" }}>
              {ROLE_ICONS[activeRoleInfo.icon] || "❖"}
            </span>
            <span className="text-[10px]">
              Curated for the <span className="text-[var(--color-ink-red)]">{activeRoleInfo.name}</span> desk
            </span>
          </div>
          <div className="flex items-center gap-4 text-[10px]">
            <Link
              href={`/reader/for/${roleFilter}`}
              className="text-[var(--color-ink-red)] hover:underline underline-offset-4"
            >
              Visit Desk →
            </Link>
            <button
              onClick={handleClearRoleFilter}
              className="text-[var(--color-muted)] hover:text-[var(--color-text)]"
            >
              Show All
            </button>
          </div>
        </div>
      )}

      {/* The Lead */}
      {featured && <Lead article={featured} />}

      {/* Three-up secondary stories — separated by hairline rules */}
      {secondary.length > 0 && (
        <section className="grid grid-cols-1 md:grid-cols-3 gap-0 py-8 rule-bottom-strong">
          {secondary.map((a, i) => (
            <div
              key={a.id}
              className={`px-0 ${i > 0 ? "md:pl-8 md:border-l md:border-[var(--color-rule-faint)]" : ""} ${i < 2 ? "md:pr-8" : ""} pb-6 md:pb-0 ${i < secondary.length - 1 ? "border-b md:border-b-0 border-[var(--color-rule-faint)] mb-6 md:mb-0" : ""}`}
            >
              <ArticleEntry article={a} variant="column" />
            </div>
          ))}
        </section>
      )}

      {/* Section filter strip */}
      <div className="my-8">
        <CategoryFilter
          categories={categories}
          selected={selectedCategory}
          onChange={setSelectedCategory}
          counts={categoryCounts}
        />
      </div>

      {/* Issue Index + Trending rail */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-12">
        <div>
          <IssueIndex
            articles={indexArticles}
            title={selectedCategory ? `The ${selectedCategory} Desk` : "From This Issue"}
            caption={
              selectedCategory
                ? `All filed stories from the ${selectedCategory.toLowerCase()} desk this week.`
                : "Filed this week, organised by editorial desk."
            }
            perDeskLimit={selectedCategory ? indexArticles.length : 5}
          />
          {indexArticles.length === 0 && restArticles.length === 0 && (
            <div className="text-center py-12 body-serif italic text-[var(--color-muted)]">
              The newsroom has no filed stories under this filter.
            </div>
          )}
          {page < totalPages && (
            <div className="text-center mt-10 pt-6 rule">
              <button
                onClick={handleLoadMore}
                disabled={loadingMore}
                className="smallcaps text-[10px] text-[var(--color-ink-red)] hover:underline underline-offset-4 disabled:opacity-50"
              >
                {loadingMore ? "Reading the wires…" : "Continue Reading the Issue ↓"}
              </button>
            </div>
          )}
        </div>

        {/* Trending rail */}
        <div className="lg:block">
          <TrendingRail topics={trending} />
        </div>
      </div>
    </div>
  );
}
