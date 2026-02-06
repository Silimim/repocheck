export interface GitHubRepository {
  id: number;
  name: string;
  full_name: string;
  owner: {
    login: string;
    avatar_url: string;
    html_url: string;
  };
  html_url: string;
  description: string | null;
  fork: boolean;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  watchers_count: number;
  topics: string[];
  license: {
    key: string;
    name: string;
    spdx_id: string;
  } | null;
  updated_at: string;
  created_at: string;
  pushed_at: string;
  visibility: string;
  archived: boolean;
}

export interface SearchResponse {
  total_count: number;
  incomplete_results: boolean;
  items: GitHubRepository[];
}

export interface SearchParams {
  q: string;
  sort: "stars" | "forks" | "updated";
  order: "desc" | "asc";
  page: number;
  per_page: number;
}

export interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  totalCount: number;
  perPage: number;
  hasNext: boolean;
  hasPrev: boolean;
}

// ─── Filter System ──────────────────────────────────────────
export interface SearchFilters {
  language: string;
  owner: string;
  topic: string;
  starsMin: string;
  starsMax: string;
  forksMin: string;
  forksMax: string;
  pushedAfter: string;
  createdAfter: string;
  license: string;
  archived: "any" | "true" | "false";
  templateOnly: boolean;
  hasTopics: boolean;
  hasOpenIssues: boolean;
  /** "good-first-issues" label qualifier */
  goodFirstIssues: boolean;
}

export const DEFAULT_FILTERS: SearchFilters = {
  language: "",
  owner: "",
  topic: "",
  starsMin: "",
  starsMax: "",
  forksMin: "",
  forksMax: "",
  pushedAfter: "",
  createdAfter: "",
  license: "",
  archived: "false",
  templateOnly: false,
  hasTopics: false,
  hasOpenIssues: false,
  goodFirstIssues: false,
};

export const POPULAR_LANGUAGES = [
  "JavaScript",
  "TypeScript",
  "Python",
  "Java",
  "Go",
  "Rust",
  "C++",
  "C",
  "C#",
  "Ruby",
  "PHP",
  "Swift",
  "Kotlin",
  "Dart",
  "Scala",
  "Shell",
  "Lua",
  "R",
  "Julia",
  "Haskell",
  "Elixir",
  "Clojure",
  "Vue",
  "HTML",
  "CSS",
  "Zig",
  "Nix",
  "OCaml",
  "Perl",
  "MATLAB",
  "Objective-C",
  "Assembly",
];

export const POPULAR_LICENSES = [
  { key: "mit", label: "MIT" },
  { key: "apache-2.0", label: "Apache 2.0" },
  { key: "gpl-3.0", label: "GPL 3.0" },
  { key: "gpl-2.0", label: "GPL 2.0" },
  { key: "bsd-2-clause", label: "BSD 2-Clause" },
  { key: "bsd-3-clause", label: "BSD 3-Clause" },
  { key: "lgpl-2.1", label: "LGPL 2.1" },
  { key: "mpl-2.0", label: "MPL 2.0" },
  { key: "unlicense", label: "Unlicense" },
  { key: "isc", label: "ISC" },
  { key: "agpl-3.0", label: "AGPL 3.0" },
];

export const PUSHED_PRESETS = [
  { value: "", label: "Any time" },
  { value: "1", label: "Last 24 hours" },
  { value: "7", label: "Last week" },
  { value: "30", label: "Last month" },
  { value: "90", label: "Last 3 months" },
  { value: "365", label: "Last year" },
];

export const STARS_PRESETS = [
  { label: "Any", min: "", max: "" },
  { label: "≥ 10", min: "10", max: "" },
  { label: "≥ 100", min: "100", max: "" },
  { label: "≥ 1k", min: "1000", max: "" },
  { label: "≥ 10k", min: "10000", max: "" },
  { label: "≥ 50k", min: "50000", max: "" },
];

export const LANGUAGE_COLORS: Record<string, string> = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Python: "#3572A5",
  Java: "#b07219",
  Go: "#00ADD8",
  Rust: "#dea584",
  Ruby: "#701516",
  PHP: "#4F5D95",
  "C++": "#f34b7d",
  C: "#555555",
  "C#": "#178600",
  Swift: "#F05138",
  Kotlin: "#A97BFF",
  Dart: "#00B4AB",
  Scala: "#c22d40",
  Shell: "#89e051",
  Lua: "#000080",
  R: "#198CE7",
  Julia: "#a270ba",
  Haskell: "#5e5086",
  Elixir: "#6e4a7e",
  Clojure: "#db5855",
  Vue: "#41b883",
  HTML: "#e34c26",
  CSS: "#563d7c",
  SCSS: "#c6538c",
  Dockerfile: "#384d54",
  Makefile: "#427819",
  Jupyter: "#DA5B0B",
  "Jupyter Notebook": "#DA5B0B",
  Zig: "#ec915c",
  Nix: "#7e7eff",
  OCaml: "#3be133",
  Vim: "#199f4b",
  Perl: "#0298c3",
  MATLAB: "#e16737",
  "Objective-C": "#438eff",
  Assembly: "#6E4C13",
};
