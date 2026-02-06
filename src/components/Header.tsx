"use client";

import { useSession, signIn, signOut } from "next-auth/react";
import { useTheme } from "./Providers";
import Link from "next/link";
import {
  Search,
  Moon,
  Sun,
  LogOut,
  LogIn,
  GitFork,
  ChevronDown,
} from "lucide-react";

export default function Header({
  searchQuery,
  onSearchChange,
  onSearchSubmit,
}: {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  onSearchSubmit: () => void;
}) {
  const { data: session } = useSession();
  const { dark, toggle } = useTheme();

  return (
    <header className="sticky top-0 z-50 bg-gh-header-bg text-white border-b border-[#30363d]">
      <div className="max-w-[1280px] mx-auto px-4 h-16 flex items-center gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0 group">
          <svg
            height="32"
            viewBox="0 0 16 16"
            width="32"
            className="fill-white group-hover:opacity-80 transition-opacity"
          >
            <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" />
          </svg>
          <span className="text-gh-lg font-semibold tracking-tight hidden sm:inline">
            RepoCheck
          </span>
        </Link>

        {/* Search */}
        <div className="flex-1 max-w-[640px]">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8b949e] pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && onSearchSubmit()}
              placeholder="Search repositories…"
              className="w-full h-[34px] pl-9 pr-14 rounded-gh bg-[#0d1117] border border-[#30363d] text-gh-sm text-white placeholder-[#8b949e]
                focus:outline-none focus:border-[#1f6feb] focus:ring-1 focus:ring-[#1f6feb] focus:bg-[#0d1117]
                transition-all"
            />
            <kbd className="absolute right-2 top-1/2 -translate-y-1/2 hidden sm:inline-flex items-center px-1.5 text-[11px] text-[#8b949e] border border-[#30363d] rounded bg-[#161b22] font-mono leading-none h-5">
              /
            </kbd>
          </div>
        </div>

        {/* Nav Items */}
        <nav className="flex items-center gap-1 shrink-0">
          <button
            onClick={toggle}
            className="p-2 rounded-gh text-[#8b949e] hover:text-white transition-colors"
            aria-label="Toggle theme"
          >
            {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {session ? (
            <div className="flex items-center gap-2 ml-2">
              <img
                src={session.user?.image || ""}
                alt={session.user?.name || ""}
                className="w-8 h-8 rounded-full border border-[#30363d]"
              />
              <button
                onClick={() => signOut()}
                className="flex items-center gap-1.5 px-3 h-[34px] text-gh-sm text-[#8b949e] hover:text-white transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden md:inline">Sign out</span>
              </button>
            </div>
          ) : (
            <button
              onClick={() => signIn("github")}
              className="flex items-center gap-1.5 ml-2 px-3 h-[34px] rounded-gh bg-[#238636] hover:bg-[#2ea043] text-white text-gh-sm font-medium transition-colors"
            >
              <LogIn className="w-4 h-4" />
              <span>Sign in</span>
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
