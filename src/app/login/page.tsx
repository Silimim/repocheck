"use client";

import { signIn } from "next-auth/react";
import { LogIn } from "lucide-react";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-gh-canvas dark:bg-gh-canvas-dark flex items-center justify-center p-4">
      <div className="w-full max-w-[340px] text-center">
        {/* Logo */}
        <svg
          height="48"
          viewBox="0 0 16 16"
          width="48"
          className="fill-gh-fg dark:fill-gh-fg-dark mx-auto mb-6"
        >
          <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" />
        </svg>

        <h1 className="text-gh-xl font-light text-gh-fg dark:text-gh-fg-dark mb-2">
          Sign in to <span className="font-semibold">RepoCheck</span>
        </h1>

        {/* Card */}
        <div className="mt-6 p-4 rounded-gh border border-gh-border dark:border-gh-border-dark bg-gh-canvas-subtle dark:bg-gh-canvas-subtle-dark">
          <button
            onClick={() => signIn("github", { callbackUrl: "/" })}
            className="w-full flex items-center justify-center gap-2 h-10 rounded-gh
              bg-gh-btn-primary dark:bg-gh-btn-primary-dark
              hover:bg-gh-btn-primary-hover dark:hover:bg-gh-btn-primary-hover-dark
              text-white text-gh-sm font-medium
              shadow-gh-btn transition-colors"
          >
            <LogIn className="w-4 h-4" />
            Sign in with GitHub
          </button>
        </div>

        <p className="mt-6 text-gh-xs text-gh-fg-muted dark:text-gh-fg-muted-dark">
          Sign in to increase your API rate limit from 10 to 30 requests per minute.
        </p>
      </div>
    </div>
  );
}
