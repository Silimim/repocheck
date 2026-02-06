"use client";

import {
  Star,
  GitFork,
  Clock,
  ArrowDownAZ,
  ArrowUpAZ,
  X,
} from "lucide-react";
import FilterPanel from "./FilterPanel";
import {
  SearchFilters,
  DEFAULT_FILTERS,
  LANGUAGE_COLORS,
  POPULAR_LICENSES,
  PUSHED_PRESETS,
} from "@/lib/types";
import { countActiveFilters } from "@/lib/query-builder";

const SORT_OPTIONS = [
  { value: "stars", label: "Stars", icon: Star },
  { value: "forks", label: "Forks", icon: GitFork },
  { value: "updated", label: "Updated", icon: Clock },
] as const;

function getFilterTags(filters: SearchFilters): { key: string; label: string }[] {
  const tags: { key: string; label: string }[] = [];

  if (filters.language) tags.push({ key: "language", label: filters.language });
  if (filters.owner.trim()) tags.push({ key: "owner", label: `user:${filters.owner.trim()}` });
  if (filters.topic.trim()) tags.push({ key: "topic", label: `topic:${filters.topic.trim()}` });

  if (filters.starsMin && filters.starsMax)
    tags.push({ key: "stars", label: `★ ${filters.starsMin}–${filters.starsMax}` });
  else if (filters.starsMin) tags.push({ key: "stars", label: `★ ≥ ${filters.starsMin}` });
  else if (filters.starsMax) tags.push({ key: "stars", label: `★ ≤ ${filters.starsMax}` });

  if (filters.forksMin && filters.forksMax)
    tags.push({ key: "forks", label: `forks ${filters.forksMin}–${filters.forksMax}` });
  else if (filters.forksMin) tags.push({ key: "forks", label: `forks ≥ ${filters.forksMin}` });
  else if (filters.forksMax) tags.push({ key: "forks", label: `forks ≤ ${filters.forksMax}` });

  if (filters.pushedAfter) {
    const preset = PUSHED_PRESETS.find((p) => p.value === filters.pushedAfter);
    tags.push({ key: "pushedAfter", label: `pushed: ${preset?.label || filters.pushedAfter + "d"}` });
  }
  if (filters.createdAfter) {
    const preset = PUSHED_PRESETS.find((p) => p.value === filters.createdAfter);
    tags.push({ key: "createdAfter", label: `created: ${preset?.label || filters.createdAfter + "d"}` });
  }

  if (filters.license) {
    const lic = POPULAR_LICENSES.find((l) => l.key === filters.license);
    tags.push({ key: "license", label: lic?.label || filters.license });
  }

  if (filters.archived === "true") tags.push({ key: "archived", label: "archived" });
  if (filters.archived === "any") tags.push({ key: "archived", label: "incl. archived" });
  if (filters.templateOnly) tags.push({ key: "templateOnly", label: "template" });
  if (filters.hasTopics) tags.push({ key: "hasTopics", label: "has topics" });
  if (filters.hasOpenIssues) tags.push({ key: "hasOpenIssues", label: "help wanted" });
  if (filters.goodFirstIssues) tags.push({ key: "goodFirstIssues", label: "good first issue" });

  return tags;
}

function removeFilter(filters: SearchFilters, key: string): SearchFilters {
  const next = { ...filters };
  switch (key) {
    case "language":     next.language = ""; break;
    case "owner":        next.owner = ""; break;
    case "topic":        next.topic = ""; break;
    case "stars":        next.starsMin = ""; next.starsMax = ""; break;
    case "forks":        next.forksMin = ""; next.forksMax = ""; break;
    case "pushedAfter":  next.pushedAfter = ""; break;
    case "createdAfter": next.createdAfter = ""; break;
    case "license":      next.license = ""; break;
    case "archived":     next.archived = "false"; break;
    case "templateOnly": next.templateOnly = false; break;
    case "hasTopics":    next.hasTopics = false; break;
    case "hasOpenIssues":next.hasOpenIssues = false; break;
    case "goodFirstIssues": next.goodFirstIssues = false; break;
  }
  return next;
}

export default function SortBar({
  sort,
  order,
  totalCount,
  filters,
  onSortChange,
  onOrderChange,
  onFiltersChange,
  onApplyFilters,
}: {
  sort: string;
  order: string;
  totalCount: number;
  filters: SearchFilters;
  onSortChange: (sort: string) => void;
  onOrderChange: (order: string) => void;
  onFiltersChange: (filters: SearchFilters) => void;
  onApplyFilters: () => void;
}) {
  const tags = getFilterTags(filters);

  const handleRemoveTag = (key: string) => {
    const updated = removeFilter(filters, key);
    onFiltersChange(updated);
    setTimeout(onApplyFilters, 0);
  };

  return (
    <div className="pb-4 border-b border-gh-border dark:border-gh-border-dark space-y-3">
      {/* Top row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="text-gh-sm text-gh-fg-muted dark:text-gh-fg-muted-dark">
          <span className="font-semibold text-gh-fg dark:text-gh-fg-dark">
            {totalCount.toLocaleString()}
          </span>{" "}
          repository results
        </p>

        <div className="flex items-center gap-2">
          {/* Filter Panel */}
          <FilterPanel
            filters={filters}
            onChange={onFiltersChange}
            onApply={onApplyFilters}
          />

          {/* Sort Buttons */}
          <div className="inline-flex rounded-gh border border-gh-border dark:border-gh-border-dark overflow-hidden">
            {SORT_OPTIONS.map(({ value, label, icon: Icon }) => (
              <button
                key={value}
                onClick={() => onSortChange(value)}
                className={`inline-flex items-center gap-1.5 px-3 h-[32px] text-gh-xs font-medium transition-colors
                  ${
                    sort === value
                      ? "bg-gh-accent-emphasis dark:bg-gh-accent-emphasis-dark text-white"
                      : "bg-gh-btn-bg dark:bg-gh-btn-bg-dark text-gh-fg dark:text-gh-fg-dark hover:bg-gh-btn-hover dark:hover:bg-gh-btn-hover-dark"
                  }
                  border-r border-gh-border dark:border-gh-border-dark last:border-r-0`}
              >
                <Icon className="w-3.5 h-3.5" />
                {label}
              </button>
            ))}
          </div>

          {/* Order Toggle */}
          <button
            onClick={() => onOrderChange(order === "desc" ? "asc" : "desc")}
            className="inline-flex items-center gap-1 px-2.5 h-[32px] text-gh-xs font-medium rounded-gh
              border border-gh-border dark:border-gh-border-dark
              bg-gh-btn-bg dark:bg-gh-btn-bg-dark
              text-gh-fg dark:text-gh-fg-dark
              hover:bg-gh-btn-hover dark:hover:bg-gh-btn-hover-dark
              transition-colors"
            title={order === "desc" ? "Descending" : "Ascending"}
          >
            {order === "desc" ? (
              <ArrowDownAZ className="w-4 h-4" />
            ) : (
              <ArrowUpAZ className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Active filter tags */}
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {tags.map(({ key, label }) => (
            <span
              key={key}
              className="inline-flex items-center gap-1 pl-2.5 pr-1.5 h-[24px] text-[12px] font-medium rounded-full
                bg-[#ddf4ff] dark:bg-[#0d419d33]
                text-[#0969da] dark:text-[#58a6ff]
                transition-colors"
            >
              {key === "language" && (
                <span
                  className="w-2 h-2 rounded-full shrink-0 mr-0.5"
                  style={{
                    backgroundColor: LANGUAGE_COLORS[label] || "#8b949e",
                  }}
                />
              )}
              {label}
              <button
                onClick={() => handleRemoveTag(key)}
                className="p-0.5 rounded hover:bg-[#0969da22] dark:hover:bg-[#58a6ff22] transition-colors"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}

          {tags.length > 1 && (
            <button
              onClick={() => {
                onFiltersChange({ ...DEFAULT_FILTERS });
                setTimeout(onApplyFilters, 0);
              }}
              className="inline-flex items-center px-2 h-[24px] text-[11px] font-medium rounded-full
                text-gh-fg-muted dark:text-gh-fg-muted-dark
                hover:text-gh-danger dark:hover:text-gh-danger-dark
                transition-colors"
            >
              Clear all
            </button>
          )}
        </div>
      )}
    </div>
  );
}
