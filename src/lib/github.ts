import { SearchParams, SearchResponse, PaginationInfo } from "./types";

const GITHUB_API = "https://api.github.com";
const PER_PAGE = 15;
const MAX_RESULTS = 1000; // GitHub API limit

export function calculatePagination(
  totalCount: number,
  currentPage: number
): PaginationInfo {
  const clampedTotal = Math.min(totalCount, MAX_RESULTS);
  const totalPages = Math.min(Math.ceil(clampedTotal / PER_PAGE), 67);

  return {
    currentPage,
    totalPages,
    totalCount: clampedTotal,
    perPage: PER_PAGE,
    hasNext: currentPage < totalPages,
    hasPrev: currentPage > 1,
  };
}

export async function searchRepositories(
  params: Partial<SearchParams>,
  accessToken?: string
): Promise<{ data: SearchResponse; pagination: PaginationInfo }> {
  const searchParams = {
    q: params.q || "stars:>0",
    sort: params.sort || "stars",
    order: params.order || "desc",
    page: params.page || 1,
    per_page: PER_PAGE,
  };

  const url = new URL(`${GITHUB_API}/search/repositories`);
  url.searchParams.set("q", searchParams.q);
  url.searchParams.set("sort", searchParams.sort);
  url.searchParams.set("order", searchParams.order);
  url.searchParams.set("per_page", String(searchParams.per_page));
  url.searchParams.set("page", String(searchParams.page));

  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };

  if (accessToken) {
    headers.Authorization = `Bearer ${accessToken}`;
  }

  const res = await fetch(url.toString(), { headers, next: { revalidate: 60 } });

  if (!res.ok) {
    const error = await res.json().catch(() => ({}));
    throw new Error(
      error.message || `GitHub API error: ${res.status} ${res.statusText}`
    );
  }

  const data: SearchResponse = await res.json();
  const pagination = calculatePagination(data.total_count, searchParams.page);

  return { data, pagination };
}

export function formatNumber(num: number): string {
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}m`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}k`;
  return String(num);
}

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "today";
  if (diffDays === 1) return "yesterday";
  if (diffDays < 30) return `${diffDays} days ago`;
  if (diffDays < 365) {
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  }
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
