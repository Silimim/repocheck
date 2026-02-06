"use client";

import { PaginationInfo } from "@/lib/types";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({
  pagination,
  onPageChange,
}: {
  pagination: PaginationInfo;
  onPageChange: (page: number) => void;
}) {
  const { currentPage, totalPages, totalCount, hasPrev, hasNext } = pagination;

  // Build visible page numbers
  function getPageNumbers(): (number | "...")[] {
    const pages: (number | "...")[] = [];
    const delta = 2;
    const left = Math.max(2, currentPage - delta);
    const right = Math.min(totalPages - 1, currentPage + delta);

    pages.push(1);
    if (left > 2) pages.push("...");
    for (let i = left; i <= right; i++) pages.push(i);
    if (right < totalPages - 1) pages.push("...");
    if (totalPages > 1) pages.push(totalPages);

    return pages;
  }

  if (totalPages <= 1) return null;

  const btnBase =
    "inline-flex items-center justify-center h-8 min-w-8 px-3 text-gh-sm rounded-gh border transition-colors font-medium";
  const btnNormal = `${btnBase} border-gh-border dark:border-gh-border-dark bg-gh-canvas dark:bg-gh-canvas-dark text-gh-accent dark:text-gh-accent-dark hover:bg-gh-btn-bg dark:hover:bg-gh-btn-bg-dark`;
  const btnActive = `${btnBase} border-transparent bg-gh-accent-emphasis dark:bg-gh-accent-emphasis-dark text-white`;
  const btnDisabled = `${btnBase} border-gh-border dark:border-gh-border-dark bg-gh-canvas dark:bg-gh-canvas-dark text-gh-fg-subtle dark:text-gh-fg-subtle-dark cursor-not-allowed opacity-50`;

  return (
    <div className="flex items-center justify-center gap-1 py-8">
      {/* Previous */}
      <button
        onClick={() => hasPrev && onPageChange(currentPage - 1)}
        disabled={!hasPrev}
        className={hasPrev ? btnNormal : btnDisabled}
      >
        <ChevronLeft className="w-4 h-4 mr-1" />
        Previous
      </button>

      {/* Pages */}
      <div className="flex items-center gap-1 mx-2">
        {getPageNumbers().map((p, i) =>
          p === "..." ? (
            <span
              key={`ellipsis-${i}`}
              className="w-8 h-8 inline-flex items-center justify-center text-gh-fg-muted dark:text-gh-fg-muted-dark text-gh-sm"
            >
              …
            </span>
          ) : (
            <button
              key={p}
              onClick={() => onPageChange(p)}
              className={p === currentPage ? btnActive : btnNormal}
            >
              {p}
            </button>
          )
        )}
      </div>

      {/* Next */}
      <button
        onClick={() => hasNext && onPageChange(currentPage + 1)}
        disabled={!hasNext}
        className={hasNext ? btnNormal : btnDisabled}
      >
        Next
        <ChevronRight className="w-4 h-4 ml-1" />
      </button>
    </div>
  );
}
