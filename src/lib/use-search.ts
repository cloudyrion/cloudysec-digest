"use client";

import MiniSearch, { type SearchResult } from "minisearch";
import { useCallback, useEffect, useRef, useState } from "react";
import { loadBundle } from "@/lib/reader-bundle";
import type { ReaderArticle } from "@/lib/reader-types";

/**
 * Fields stored on each search hit so the palette can render the row
 * without a second lookup.
 */
export interface SearchHit {
  id:           string;
  title:        string;
  summary_en:   string;
  source_name:  string;
  category:     string;
  published:    string | null;
  score:        number;
}

interface IndexState {
  ms:        MiniSearch<ReaderArticle> | null;
  total:     number;
  loading:   boolean;
  error:     string | null;
}

const SEARCH_FIELDS  = ["title", "summary_en", "source_name", "category"];
const STORE_FIELDS   = ["id", "title", "summary_en", "source_name", "category", "published"];

let cachedIndex: MiniSearch<ReaderArticle> | null = null;
let cachedTotal = 0;
let cachedPromise: Promise<MiniSearch<ReaderArticle>> | null = null;

async function buildIndex(): Promise<MiniSearch<ReaderArticle>> {
  if (cachedIndex) return cachedIndex;
  if (cachedPromise) return cachedPromise;

  cachedPromise = (async () => {
    const bundle = await loadBundle();
    const ms = new MiniSearch<ReaderArticle>({
      fields:        SEARCH_FIELDS,
      storeFields:   STORE_FIELDS,
      // Treat hyphens as word boundaries so "supply-chain" matches "supply" and "chain".
      tokenize:      (text: string) => text.toLowerCase().split(/[\s\-_/.,;:!?()[\]{}<>"]+/).filter(Boolean),
      processTerm:   (term) => (term.length > 1 ? term : null),
      searchOptions: {
        boost:  { title: 3, summary_en: 1.2, source_name: 0.6, category: 0.4 },
        prefix: true,
        fuzzy:  0.18,
      },
    });
    ms.addAll(bundle.articles);
    cachedIndex = ms;
    cachedTotal = bundle.articles.length;
    return ms;
  })();

  return cachedPromise;
}

/** Hook: query the search index. Returns hits + index state. */
export function useSearch(query: string, debounceMs = 80) {
  const [state, setState] = useState<IndexState>({
    ms:      cachedIndex,
    total:   cachedTotal,
    loading: !cachedIndex,
    error:   null,
  });
  const [hits, setHits] = useState<SearchHit[]>([]);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Lazy-build the index on first mount.
  useEffect(() => {
    let cancelled = false;
    if (cachedIndex) {
      setState({ ms: cachedIndex, total: cachedTotal, loading: false, error: null });
      return;
    }
    setState((s) => ({ ...s, loading: true }));
    buildIndex()
      .then((ms) => {
        if (cancelled) return;
        setState({ ms, total: cachedTotal, loading: false, error: null });
      })
      .catch((err) => {
        if (cancelled) return;
        setState({ ms: null, total: 0, loading: false, error: err?.message ?? "Search unavailable" });
      });
    return () => { cancelled = true; };
  }, []);

  // Re-query whenever the query or index changes (debounced).
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (!state.ms) {
      setHits([]);
      return;
    }
    const trimmed = query.trim();
    if (trimmed.length === 0) {
      setHits([]);
      return;
    }
    debounceRef.current = setTimeout(() => {
      const raw = state.ms!.search(trimmed) as SearchResult[];
      const mapped: SearchHit[] = raw.slice(0, 12).map((r) => ({
        id:          r.id as string,
        title:       r.title as string,
        summary_en:  r.summary_en as string,
        source_name: r.source_name as string,
        category:    r.category as string,
        published:   (r.published as string | null) ?? null,
        score:       r.score,
      }));
      setHits(mapped);
    }, debounceMs);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [query, state.ms, debounceMs]);

  /** Force prebuild from outside (e.g. on palette open) so index is ready before first keystroke. */
  const prefetch = useCallback(() => {
    if (!cachedIndex && !cachedPromise) {
      void buildIndex();
    }
  }, []);

  return { hits, total: state.total, loading: state.loading, error: state.error, prefetch };
}
