"use client";

function SkeletonLine({ width }: { width: string }) {
  return (
    <div
      className={`h-3 rounded bg-gh-border dark:bg-gh-border-dark animate-skeleton`}
      style={{ width }}
    />
  );
}

export function RepositoryCardSkeleton({ index }: { index: number }) {
  return (
    <div
      className="py-6 border-b border-gh-border dark:border-gh-border-dark last:border-b-0 animate-fade-in"
      style={{ animationDelay: `${index * 40}ms` }}
    >
      <div className="flex items-start justify-between gap-4 mb-3">
        <SkeletonLine width="260px" />
        <div className="w-[70px] h-[30px] rounded-gh bg-gh-border dark:bg-gh-border-dark animate-skeleton" />
      </div>
      <SkeletonLine width="90%" />
      <div className="mt-1.5">
        <SkeletonLine width="60%" />
      </div>
      <div className="flex items-center gap-4 mt-4">
        <SkeletonLine width="70px" />
        <SkeletonLine width="50px" />
        <SkeletonLine width="50px" />
        <SkeletonLine width="100px" />
      </div>
    </div>
  );
}

export function RepositoryListSkeleton() {
  return (
    <div>
      {Array.from({ length: 8 }).map((_, i) => (
        <RepositoryCardSkeleton key={i} index={i} />
      ))}
    </div>
  );
}
