"use client";

import { GitHubRepository, LANGUAGE_COLORS } from "@/lib/types";
import { formatNumber, formatDate } from "@/lib/github";
import { Star, GitFork, Scale, Eye } from "lucide-react";

export default function RepositoryCard({
  repo,
  index,
}: {
  repo: GitHubRepository;
  index: number;
}) {
  const langColor = repo.language
    ? LANGUAGE_COLORS[repo.language] || "#8b949e"
    : null;

  return (
    <article
      className="animate-fade-in border-b border-gh-border dark:border-gh-border-dark py-6 first:pt-0 last:border-b-0"
      style={{ animationDelay: `${index * 30}ms` }}
    >
      {/* Repo name */}
      <div className="flex items-start justify-between gap-4 mb-1">
        <h3 className="text-gh-lg leading-tight">
          <a
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gh-accent dark:text-gh-accent-dark hover:underline font-semibold"
          >
            <span className="font-normal">{repo.owner.login}</span>
            <span className="text-gh-fg-muted dark:text-gh-fg-muted-dark mx-0.5">/</span>
            {repo.name}
          </a>
        </h3>

        <a
          href={repo.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 flex items-center gap-1.5 px-3 h-[30px] text-gh-xs font-medium rounded-gh
            border border-gh-border dark:border-gh-border-dark
            bg-gh-btn-bg dark:bg-gh-btn-bg-dark
            hover:bg-gh-btn-hover dark:hover:bg-gh-btn-hover-dark
            text-gh-fg dark:text-gh-fg-dark
            shadow-gh-btn transition-colors"
        >
          <Star className="w-3.5 h-3.5" />
          Star
        </a>
      </div>

      {/* Description */}
      {repo.description && (
        <p className="text-gh-sm text-gh-fg-muted dark:text-gh-fg-muted-dark mb-3 max-w-[720px] leading-relaxed">
          {repo.description}
        </p>
      )}

      {/* Topics */}
      {repo.topics && repo.topics.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-3">
          {repo.topics.slice(0, 6).map((topic) => (
            <span
              key={topic}
              className="inline-flex items-center px-2.5 h-[22px] text-[12px] font-medium rounded-full
                bg-[#ddf4ff] dark:bg-[#0d419d33]
                text-[#0969da] dark:text-[#58a6ff]
                hover:bg-[#b6e3ff] dark:hover:bg-[#1f6feb33]
                transition-colors cursor-default"
            >
              {topic}
            </span>
          ))}
        </div>
      )}

      {/* Meta row */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-gh-xs text-gh-fg-muted dark:text-gh-fg-muted-dark">
        {/* Language */}
        {repo.language && (
          <span className="flex items-center gap-1.5">
            <span
              className="w-3 h-3 rounded-full border border-black/10 dark:border-white/10"
              style={{ backgroundColor: langColor || "#8b949e" }}
            />
            {repo.language}
          </span>
        )}

        {/* Stars */}
        <a
          href={`${repo.html_url}/stargazers`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 hover:text-gh-accent dark:hover:text-gh-accent-dark transition-colors"
        >
          <Star className="w-3.5 h-3.5" />
          {formatNumber(repo.stargazers_count)}
        </a>

        {/* Forks */}
        <a
          href={`${repo.html_url}/forks`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 hover:text-gh-accent dark:hover:text-gh-accent-dark transition-colors"
        >
          <GitFork className="w-3.5 h-3.5" />
          {formatNumber(repo.forks_count)}
        </a>

        {/* License */}
        {repo.license && (
          <span className="flex items-center gap-1">
            <Scale className="w-3.5 h-3.5" />
            {repo.license.spdx_id || repo.license.name}
          </span>
        )}

        {/* Updated */}
        <span>Updated {formatDate(repo.updated_at)}</span>
      </div>
    </article>
  );
}
