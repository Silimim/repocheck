"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import Header from "@/components/Header";
import RepositoryCard from "@/components/RepositoryCard";
import SortBar from "@/components/SortBar";
import Pagination from "@/components/Pagination";
import { RepositoryListSkeleton } from "@/components/Skeleton";
import { SearchResponse, PaginationInfo, SearchFilters, DEFAULT_FILTERS } from "@/lib/types";
import { buildSearchQuery } from "@/lib/query-builder";
import { AlertCircle, Loader2, SearchX } from "lucide-react";

async function fetchSearch(params: {
  q: string;
  sort: string;
  order: string;
  page: number;
}): Promise<{ data: SearchResponse; pagination: PaginationInfo }> {
  const url = new URL("/api/search", window.location.origin);
  url.searchParams.set("q", params.q);
  url.searchParams.set("sort", params.sort);
  url.searchParams.set("order", params.order);
  url.searchParams.set("page", String(params.page));

  const res = await fetch(url.toString());
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Search failed");
  }
  return res.json();
}

export default function ExplorePage() {
  const { data: session } = useSession();

  // ─── Search state ─────────────────────────────────────
  const [searchInput, setSearchInput] = useState("");
  const [keyword, setKeyword] = useState("");
  const [filters, setFilters] = useState<SearchFilters>({ ...DEFAULT_FILTERS });
  const [appliedFilters, setAppliedFilters] = useState<SearchFilters>({ ...DEFAULT_FILTERS });
  const [sort, setSort] = useState<string>("stars");
  const [order, setOrder] = useState<string>("desc");
  const [page, setPage] = useState(1);

  // Build the final GitHub query string from keyword + applied filters
  const query = buildSearchQuery(keyword, appliedFilters);

  const { data, isLoading, isError, error, isFetching } = useQuery({
    queryKey: ["search", query, sort, order, page],
    queryFn: () => fetchSearch({ q: query, sort, order, page }),
    placeholderData: (prev) => prev,
  });

  // ─── Handlers ─────────────────────────────────────────
  const handleSearch = useCallback(() => {
    setKeyword(searchInput.trim());
    setAppliedFilters({ ...filters });
    setPage(1);
  }, [searchInput, filters]);

  const handleApplyFilters = useCallback(() => {
    setAppliedFilters({ ...filters });
    setPage(1);
  }, [filters]);

  const handleFiltersChange = useCallback((f: SearchFilters) => {
    setFilters(f);
  }, []);

  const handleSortChange = useCallback((newSort: string) => {
    setSort(newSort);
    setPage(1);
  }, []);

  const handleOrderChange = useCallback((newOrder: string) => {
    setOrder(newOrder);
    setPage(1);
  }, []);

  // Keep the filter panel in sync when tags are removed (which auto-applies)
  // We handle this by passing `appliedFilters` to display in tags,
  // and `filters` for the panel editing state.
  // When a tag is removed, SortBar updates filters AND calls onApplyFilters.

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  return (
    <div className="min-h-screen bg-gh-canvas dark:bg-gh-canvas-dark">
      <Header
        searchQuery={searchInput}
        onSearchChange={setSearchInput}
        onSearchSubmit={handleSearch}
      />

      <main className="max-w-[1012px] mx-auto px-4 py-6">
        {/* Auth banner */}
        {!session && (
          <div className="mb-4 flex items-start gap-3 p-3 rounded-gh border border-[#d4a72c33] bg-[#fdf8e8] dark:bg-[#3d2e0033] dark:border-[#d4a72c33]">
            <AlertCircle className="w-4 h-4 text-[#9a6700] dark:text-[#d29922] shrink-0 mt-0.5" />
            <p className="text-gh-sm text-[#6f5500] dark:text-[#d29922]">
              You are using unauthenticated mode (10 requests/min).{" "}
              <button
                onClick={() => {}}
                className="font-semibold underline hover:no-underline"
              >
                Sign in with GitHub
              </button>{" "}
              for 30 requests/min.
            </p>
          </div>
        )}

        {/* Active query display */}
        {query && query !== "stars:>1000" && (
          <div className="mb-4 px-3 py-2 rounded-gh bg-gh-canvas-subtle dark:bg-gh-canvas-subtle-dark border border-gh-border dark:border-gh-border-dark">
            <p className="text-gh-xs text-gh-fg-muted dark:text-gh-fg-muted-dark font-mono truncate">
              <span className="text-gh-fg-subtle dark:text-gh-fg-subtle-dark">query: </span>
              {query}
            </p>
          </div>
        )}

        {/* Sort bar + filters */}
        {data && (
          <SortBar
            sort={sort}
            order={order}
            totalCount={data.data.total_count}
            filters={filters}
            onSortChange={handleSortChange}
            onOrderChange={handleOrderChange}
            onFiltersChange={handleFiltersChange}
            onApplyFilters={handleApplyFilters}
          />
        )}

        {/* Refetch indicator */}
        {isFetching && !isLoading && (
          <div className="flex items-center justify-center py-2">
            <Loader2 className="w-4 h-4 animate-spin-slow text-gh-accent dark:text-gh-accent-dark" />
            <span className="ml-2 text-gh-xs text-gh-fg-muted dark:text-gh-fg-muted-dark">
              Refreshing…
            </span>
          </div>
        )}

        {/* Results */}
        {isLoading ? (
          <RepositoryListSkeleton />
        ) : isError ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <AlertCircle className="w-12 h-12 text-gh-danger dark:text-gh-danger-dark mb-4" />
            <h2 className="text-gh-lg font-semibold text-gh-fg dark:text-gh-fg-dark mb-1">
              Something went wrong
            </h2>
            <p className="text-gh-sm text-gh-fg-muted dark:text-gh-fg-muted-dark max-w-md">
              {(error as Error)?.message || "Failed to fetch repositories. Please try again."}
            </p>
          </div>
        ) : data && data.data.items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <SearchX className="w-12 h-12 text-gh-fg-subtle dark:text-gh-fg-subtle-dark mb-4" />
            <h2 className="text-gh-lg font-semibold text-gh-fg dark:text-gh-fg-dark mb-1">
              No results found
            </h2>
            <p className="text-gh-sm text-gh-fg-muted dark:text-gh-fg-muted-dark">
              Try different keywords or adjust your filters.
            </p>
          </div>
        ) : data ? (
          <>
            <div className="divide-y divide-gh-border dark:divide-gh-border-dark">
              {data.data.items.map((repo, i) => (
                <RepositoryCard key={repo.id} repo={repo} index={i} />
              ))}
            </div>
            <Pagination pagination={data.pagination} onPageChange={setPage} />
          </>
        ) : null}
      </main>

      {/* Footer */}
      <footer className="border-t border-gh-border dark:border-gh-border-dark py-8">
        <div className="max-w-[1012px] mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-gh-xs text-gh-fg-muted dark:text-gh-fg-muted-dark">
          <div className="flex items-center gap-2">
            <svg height="20" viewBox="0 0 16 16" width="20" className="fill-[#8b949e]">
              <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" />
            </svg>
            <span>© 2026 RepoCheck</span>
          </div>
          <div className="flex items-center gap-4">
            <span>Powered by GitHub API</span>
            <span>·</span>
            <span>Built with Next.js</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
