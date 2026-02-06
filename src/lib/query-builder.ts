import { SearchFilters } from "./types";

/**
 * Builds a GitHub search `q` string from keyword + structured filters.
 * GitHub search syntax: https://docs.github.com/en/search-github/searching-on-github/searching-for-repositories
 */
export function buildSearchQuery(
  keyword: string,
  filters: SearchFilters
): string {
  const parts: string[] = [];

  // Free-text keyword (or default)
  const kw = keyword.trim();
  if (kw) {
    parts.push(kw);
  }

  // language:xxx
  if (filters.language) {
    parts.push(`language:"${filters.language}"`);
  }

  // user:xxx or org:xxx
  if (filters.owner.trim()) {
    // "user:" works for both users and orgs in the search API
    parts.push(`user:${filters.owner.trim()}`);
  }

  // topic:xxx
  if (filters.topic.trim()) {
    parts.push(`topic:${filters.topic.trim()}`);
  }

  // stars range
  const starsQ = buildRange(filters.starsMin, filters.starsMax);
  if (starsQ) parts.push(`stars:${starsQ}`);

  // forks range
  const forksQ = buildRange(filters.forksMin, filters.forksMax);
  if (forksQ) parts.push(`forks:${forksQ}`);

  // pushed (last activity)
  if (filters.pushedAfter) {
    const date = daysAgoISO(Number(filters.pushedAfter));
    parts.push(`pushed:>${date}`);
  }

  // created after
  if (filters.createdAfter) {
    const date = daysAgoISO(Number(filters.createdAfter));
    parts.push(`created:>${date}`);
  }

  // license:xxx
  if (filters.license) {
    parts.push(`license:${filters.license}`);
  }

  // archived
  if (filters.archived === "true") {
    parts.push("archived:true");
  } else if (filters.archived === "false") {
    parts.push("archived:false");
  }

  // template
  if (filters.templateOnly) {
    parts.push("is:public template:true");
  }

  // has topics
  if (filters.hasTopics) {
    parts.push("topics:>0");
  }

  // has open issues
  if (filters.hasOpenIssues) {
    parts.push("help-wanted-issues:>0");
  }

  // good first issues
  if (filters.goodFirstIssues) {
    parts.push("good-first-issues:>0");
  }

  // If nothing was added, default to showing popular repos
  if (parts.length === 0) {
    parts.push("stars:>1000");
  }

  return parts.join(" ");
}

/** Build a GitHub range qualifier like ">100", "50..200", etc. */
function buildRange(min: string, max: string): string {
  const lo = min ? Number(min) : null;
  const hi = max ? Number(max) : null;

  if (lo !== null && hi !== null) return `${lo}..${hi}`;
  if (lo !== null) return `>=${lo}`;
  if (hi !== null) return `<=${hi}`;
  return "";
}

/** Return ISO date string for N days ago (YYYY-MM-DD) */
function daysAgoISO(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString().slice(0, 10);
}

/**
 * Count how many non-default filters are active.
 */
export function countActiveFilters(filters: SearchFilters): number {
  let count = 0;
  if (filters.language) count++;
  if (filters.owner.trim()) count++;
  if (filters.topic.trim()) count++;
  if (filters.starsMin || filters.starsMax) count++;
  if (filters.forksMin || filters.forksMax) count++;
  if (filters.pushedAfter) count++;
  if (filters.createdAfter) count++;
  if (filters.license) count++;
  if (filters.archived !== "false") count++;
  if (filters.templateOnly) count++;
  if (filters.hasTopics) count++;
  if (filters.hasOpenIssues) count++;
  if (filters.goodFirstIssues) count++;
  return count;
}
