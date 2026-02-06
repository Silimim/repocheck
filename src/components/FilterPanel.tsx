"use client";

import { useState, useRef, useEffect } from "react";
import {
  SearchFilters,
  DEFAULT_FILTERS,
  POPULAR_LANGUAGES,
  POPULAR_LICENSES,
  PUSHED_PRESETS,
  STARS_PRESETS,
  LANGUAGE_COLORS,
} from "@/lib/types";
import { countActiveFilters } from "@/lib/query-builder";
import {
  SlidersHorizontal,
  X,
  ChevronDown,
  RotateCcw,
  Star,
  GitFork,
  Clock,
  User,
  Tag,
  Scale,
  Archive,
  Sparkles,
  Heart,
  Check,
} from "lucide-react";

// ─── Reusable sub-components ────────────────────────────────

function FilterSection({
  label,
  icon: Icon,
  children,
}: {
  label: string;
  icon: React.ElementType;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="flex items-center gap-1.5 text-gh-xs font-semibold text-gh-fg dark:text-gh-fg-dark mb-1.5">
        <Icon className="w-3.5 h-3.5 text-gh-fg-muted dark:text-gh-fg-muted-dark" />
        {label}
      </label>
      {children}
    </div>
  );
}

function FilterInput({
  value,
  onChange,
  placeholder,
  className = "",
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  className?: string;
}) {
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={`w-full h-[32px] px-3 text-gh-sm rounded-gh
        border border-gh-border dark:border-gh-border-dark
        bg-gh-canvas dark:bg-gh-canvas-dark
        text-gh-fg dark:text-gh-fg-dark
        placeholder-gh-fg-subtle dark:placeholder-gh-fg-subtle-dark
        focus:outline-none focus:border-gh-accent dark:focus:border-gh-accent-dark
        focus:ring-1 focus:ring-gh-accent dark:focus:ring-gh-accent-dark
        transition-colors ${className}`}
    />
  );
}

function FilterSelect({
  value,
  onChange,
  children,
}: {
  value: string;
  onChange: (v: string) => void;
  children: React.ReactNode;
}) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full h-[32px] px-3 pr-8 text-gh-sm rounded-gh appearance-none
          border border-gh-border dark:border-gh-border-dark
          bg-gh-btn-bg dark:bg-gh-btn-bg-dark
          text-gh-fg dark:text-gh-fg-dark
          focus:outline-none focus:border-gh-accent dark:focus:border-gh-accent-dark
          focus:ring-1 focus:ring-gh-accent dark:focus:ring-gh-accent-dark
          cursor-pointer transition-colors"
      >
        {children}
      </select>
      <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gh-fg-muted dark:text-gh-fg-muted-dark pointer-events-none" />
    </div>
  );
}

function FilterCheckbox({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <label className="flex items-center gap-2 cursor-pointer group">
      <span
        className={`w-4 h-4 rounded flex items-center justify-center border transition-colors
          ${
            checked
              ? "bg-gh-accent dark:bg-gh-accent-dark border-gh-accent dark:border-gh-accent-dark"
              : "border-gh-border dark:border-gh-border-dark bg-gh-canvas dark:bg-gh-canvas-dark group-hover:border-gh-fg-muted dark:group-hover:border-gh-fg-muted-dark"
          }`}
      >
        {checked && <Check className="w-3 h-3 text-white" />}
      </span>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="sr-only"
      />
      <span className="text-gh-sm text-gh-fg dark:text-gh-fg-dark">
        {label}
      </span>
    </label>
  );
}

// ─── Language Picker (searchable dropdown) ──────────────────

function LanguagePicker({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const filtered = POPULAR_LANGUAGES.filter((l) =>
    l.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="w-full h-[32px] px-3 text-gh-sm rounded-gh text-left flex items-center justify-between
          border border-gh-border dark:border-gh-border-dark
          bg-gh-btn-bg dark:bg-gh-btn-bg-dark
          text-gh-fg dark:text-gh-fg-dark
          hover:bg-gh-btn-hover dark:hover:bg-gh-btn-hover-dark
          transition-colors"
      >
        <span className="flex items-center gap-2 truncate">
          {value ? (
            <>
              <span
                className="w-3 h-3 rounded-full shrink-0 border border-black/10 dark:border-white/10"
                style={{
                  backgroundColor: LANGUAGE_COLORS[value] || "#8b949e",
                }}
              />
              {value}
            </>
          ) : (
            <span className="text-gh-fg-subtle dark:text-gh-fg-subtle-dark">
              Any language
            </span>
          )}
        </span>
        <ChevronDown className="w-4 h-4 text-gh-fg-muted dark:text-gh-fg-muted-dark shrink-0" />
      </button>

      {open && (
        <div className="absolute z-50 top-full left-0 right-0 mt-1 rounded-gh border border-gh-border dark:border-gh-border-dark bg-gh-canvas dark:bg-gh-canvas-dark shadow-gh-lg overflow-hidden">
          <div className="p-2 border-b border-gh-border dark:border-gh-border-dark">
            <input
              autoFocus
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter languages…"
              className="w-full h-[28px] px-2 text-gh-sm rounded
                border border-gh-border dark:border-gh-border-dark
                bg-gh-canvas dark:bg-gh-canvas-dark
                text-gh-fg dark:text-gh-fg-dark
                focus:outline-none focus:border-gh-accent dark:focus:border-gh-accent-dark
                transition-colors"
            />
          </div>
          <div className="max-h-[240px] overflow-y-auto">
            {/* "Any" option */}
            <button
              onClick={() => {
                onChange("");
                setOpen(false);
                setSearch("");
              }}
              className={`w-full px-3 py-1.5 text-gh-sm text-left flex items-center gap-2 transition-colors
                ${
                  !value
                    ? "bg-gh-canvas-subtle dark:bg-gh-canvas-subtle-dark font-medium"
                    : "hover:bg-gh-canvas-subtle dark:hover:bg-gh-canvas-subtle-dark"
                }`}
            >
              {!value && (
                <Check className="w-3.5 h-3.5 text-gh-accent dark:text-gh-accent-dark" />
              )}
              <span className={!value ? "" : "ml-[22px]"}>Any language</span>
            </button>

            {filtered.map((lang) => (
              <button
                key={lang}
                onClick={() => {
                  onChange(lang);
                  setOpen(false);
                  setSearch("");
                }}
                className={`w-full px-3 py-1.5 text-gh-sm text-left flex items-center gap-2 transition-colors
                  ${
                    value === lang
                      ? "bg-gh-canvas-subtle dark:bg-gh-canvas-subtle-dark font-medium"
                      : "hover:bg-gh-canvas-subtle dark:hover:bg-gh-canvas-subtle-dark"
                  }`}
              >
                {value === lang ? (
                  <Check className="w-3.5 h-3.5 text-gh-accent dark:text-gh-accent-dark" />
                ) : (
                  <span className="w-3.5" />
                )}
                <span
                  className="w-3 h-3 rounded-full shrink-0 border border-black/10 dark:border-white/10"
                  style={{
                    backgroundColor: LANGUAGE_COLORS[lang] || "#8b949e",
                  }}
                />
                {lang}
              </button>
            ))}

            {filtered.length === 0 && (
              <p className="px-3 py-4 text-gh-xs text-gh-fg-muted dark:text-gh-fg-muted-dark text-center">
                No matching language
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Main Filter Panel ──────────────────────────────────────

export default function FilterPanel({
  filters,
  onChange,
  onApply,
}: {
  filters: SearchFilters;
  onChange: (filters: SearchFilters) => void;
  onApply: () => void;
}) {
  const [open, setOpen] = useState(false);
  const activeCount = countActiveFilters(filters);

  const update = (partial: Partial<SearchFilters>) => {
    onChange({ ...filters, ...partial });
  };

  const reset = () => {
    onChange({ ...DEFAULT_FILTERS });
  };

  const handleApply = () => {
    onApply();
    setOpen(false);
  };

  return (
    <div className="relative">
      {/* Toggle Button */}
      <button
        onClick={() => setOpen(!open)}
        className={`inline-flex items-center gap-1.5 px-3 h-[32px] text-gh-xs font-medium rounded-gh
          border transition-colors
          ${
            open || activeCount > 0
              ? "border-gh-accent dark:border-gh-accent-dark text-gh-accent dark:text-gh-accent-dark bg-[#ddf4ff] dark:bg-[#0d419d33]"
              : "border-gh-border dark:border-gh-border-dark text-gh-fg dark:text-gh-fg-dark bg-gh-btn-bg dark:bg-gh-btn-bg-dark hover:bg-gh-btn-hover dark:hover:bg-gh-btn-hover-dark"
          }`}
      >
        <SlidersHorizontal className="w-3.5 h-3.5" />
        Filters
        {activeCount > 0 && (
          <span className="inline-flex items-center justify-center w-[18px] h-[18px] rounded-full bg-gh-accent dark:bg-gh-accent-dark text-white text-[11px] font-bold leading-none">
            {activeCount}
          </span>
        )}
      </button>

      {/* Panel */}
      {open && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setOpen(false)}
          />

          <div className="absolute z-50 top-full right-0 mt-2 w-[380px] rounded-gh-lg border border-gh-border dark:border-gh-border-dark bg-gh-canvas dark:bg-gh-canvas-dark shadow-gh-lg animate-fade-in">
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-gh-border dark:border-gh-border-dark">
              <h3 className="text-gh-sm font-semibold text-gh-fg dark:text-gh-fg-dark">
                Search Filters
              </h3>
              <div className="flex items-center gap-1">
                {activeCount > 0 && (
                  <button
                    onClick={reset}
                    className="flex items-center gap-1 px-2 h-[26px] text-[11px] font-medium rounded
                      text-gh-danger dark:text-gh-danger-dark
                      hover:bg-[#cf222e11] dark:hover:bg-[#f8514911]
                      transition-colors"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Reset
                  </button>
                )}
                <button
                  onClick={() => setOpen(false)}
                  className="p-1 rounded text-gh-fg-muted dark:text-gh-fg-muted-dark hover:text-gh-fg dark:hover:text-gh-fg-dark transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="px-4 py-3 space-y-4 max-h-[70vh] overflow-y-auto">
              {/* Language */}
              <FilterSection label="Language" icon={Sparkles}>
                <LanguagePicker
                  value={filters.language}
                  onChange={(v) => update({ language: v })}
                />
              </FilterSection>

              {/* Owner / User */}
              <FilterSection label="Owner (user or org)" icon={User}>
                <FilterInput
                  value={filters.owner}
                  onChange={(v) => update({ owner: v })}
                  placeholder="e.g. facebook, torvalds"
                />
              </FilterSection>

              {/* Topic */}
              <FilterSection label="Topic" icon={Tag}>
                <FilterInput
                  value={filters.topic}
                  onChange={(v) => update({ topic: v })}
                  placeholder="e.g. machine-learning, react"
                />
              </FilterSection>

              {/* Stars */}
              <FilterSection label="Stars" icon={Star}>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {STARS_PRESETS.map((p) => (
                    <button
                      key={p.label}
                      onClick={() =>
                        update({ starsMin: p.min, starsMax: p.max })
                      }
                      className={`px-2 h-[26px] text-[11px] font-medium rounded-full border transition-colors
                        ${
                          filters.starsMin === p.min &&
                          filters.starsMax === p.max
                            ? "border-gh-accent dark:border-gh-accent-dark text-gh-accent dark:text-gh-accent-dark bg-[#ddf4ff] dark:bg-[#0d419d33]"
                            : "border-gh-border dark:border-gh-border-dark text-gh-fg-muted dark:text-gh-fg-muted-dark hover:text-gh-fg dark:hover:text-gh-fg-dark hover:border-gh-fg-muted dark:hover:border-gh-fg-muted-dark"
                        }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <FilterInput
                    value={filters.starsMin}
                    onChange={(v) =>
                      update({ starsMin: v.replace(/\D/g, "") })
                    }
                    placeholder="Min"
                    className="!w-auto flex-1"
                  />
                  <span className="text-gh-fg-muted dark:text-gh-fg-muted-dark text-gh-xs">
                    to
                  </span>
                  <FilterInput
                    value={filters.starsMax}
                    onChange={(v) =>
                      update({ starsMax: v.replace(/\D/g, "") })
                    }
                    placeholder="Max"
                    className="!w-auto flex-1"
                  />
                </div>
              </FilterSection>

              {/* Forks */}
              <FilterSection label="Forks" icon={GitFork}>
                <div className="flex items-center gap-2">
                  <FilterInput
                    value={filters.forksMin}
                    onChange={(v) =>
                      update({ forksMin: v.replace(/\D/g, "") })
                    }
                    placeholder="Min"
                    className="!w-auto flex-1"
                  />
                  <span className="text-gh-fg-muted dark:text-gh-fg-muted-dark text-gh-xs">
                    to
                  </span>
                  <FilterInput
                    value={filters.forksMax}
                    onChange={(v) =>
                      update({ forksMax: v.replace(/\D/g, "") })
                    }
                    placeholder="Max"
                    className="!w-auto flex-1"
                  />
                </div>
              </FilterSection>

              {/* Last pushed */}
              <FilterSection label="Last pushed" icon={Clock}>
                <FilterSelect
                  value={filters.pushedAfter}
                  onChange={(v) => update({ pushedAfter: v })}
                >
                  {PUSHED_PRESETS.map((p) => (
                    <option key={p.value} value={p.value}>
                      {p.label}
                    </option>
                  ))}
                </FilterSelect>
              </FilterSection>

              {/* Created after */}
              <FilterSection label="Created after" icon={Clock}>
                <FilterSelect
                  value={filters.createdAfter}
                  onChange={(v) => update({ createdAfter: v })}
                >
                  {PUSHED_PRESETS.map((p) => (
                    <option key={p.value} value={p.value}>
                      {p.label}
                    </option>
                  ))}
                </FilterSelect>
              </FilterSection>

              {/* License */}
              <FilterSection label="License" icon={Scale}>
                <FilterSelect
                  value={filters.license}
                  onChange={(v) => update({ license: v })}
                >
                  <option value="">Any license</option>
                  {POPULAR_LICENSES.map((l) => (
                    <option key={l.key} value={l.key}>
                      {l.label}
                    </option>
                  ))}
                </FilterSelect>
              </FilterSection>

              {/* Archived */}
              <FilterSection label="Status" icon={Archive}>
                <FilterSelect
                  value={filters.archived}
                  onChange={(v) =>
                    update({ archived: v as "any" | "true" | "false" })
                  }
                >
                  <option value="false">Active only</option>
                  <option value="any">Include archived</option>
                  <option value="true">Archived only</option>
                </FilterSelect>
              </FilterSection>

              {/* Toggles */}
              <div className="space-y-2.5 pt-1">
                <FilterCheckbox
                  checked={filters.hasTopics}
                  onChange={(v) => update({ hasTopics: v })}
                  label="Has topics"
                />
                <FilterCheckbox
                  checked={filters.hasOpenIssues}
                  onChange={(v) => update({ hasOpenIssues: v })}
                  label='Has "help wanted" issues'
                />
                <FilterCheckbox
                  checked={filters.goodFirstIssues}
                  onChange={(v) => update({ goodFirstIssues: v })}
                  label='Has "good first issue" label'
                />
                <FilterCheckbox
                  checked={filters.templateOnly}
                  onChange={(v) => update({ templateOnly: v })}
                  label="Template repositories only"
                />
              </div>
            </div>

            {/* Footer */}
            <div className="px-4 py-3 border-t border-gh-border dark:border-gh-border-dark flex items-center justify-between">
              <span className="text-gh-xs text-gh-fg-muted dark:text-gh-fg-muted-dark">
                {activeCount > 0
                  ? `${activeCount} filter${activeCount > 1 ? "s" : ""} active`
                  : "No filters applied"}
              </span>
              <button
                onClick={handleApply}
                className="px-4 h-[32px] rounded-gh text-gh-sm font-medium text-white
                  bg-gh-btn-primary dark:bg-gh-btn-primary-dark
                  hover:bg-gh-btn-primary-hover dark:hover:bg-gh-btn-primary-hover-dark
                  transition-colors"
              >
                Apply filters
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
