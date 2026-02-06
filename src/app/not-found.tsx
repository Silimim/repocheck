import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#ffffff] dark:bg-[#0d1117]">
      <div className="text-center px-4">
        <svg
          height="48"
          viewBox="0 0 16 16"
          width="48"
          className="fill-[#656d76] dark:fill-[#8b949e] mx-auto mb-6"
        >
          <path d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" />
        </svg>
        <h1 className="text-[32px] font-semibold text-[#1f2328] dark:text-[#c9d1d9] mb-2">
          404
        </h1>
        <p className="text-[14px] text-[#656d76] dark:text-[#8b949e] mb-6">
          This page could not be found.
        </p>
        <Link
          href="/"
          className="inline-flex items-center px-4 h-[36px] text-[14px] font-medium rounded-[6px]
            bg-[#2da44e] hover:bg-[#2c974b] text-white transition-colors"
        >
          Go home
        </Link>
      </div>
    </div>
  );
}
