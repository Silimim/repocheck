/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        gh: {
          canvas:       { DEFAULT: "#ffffff",  dark: "#0d1117" },
          "canvas-subtle": { DEFAULT: "#f6f8fa", dark: "#161b22" },
          "canvas-inset":  { DEFAULT: "#f6f8fa", dark: "#010409" },
          border:       { DEFAULT: "#d0d7de",  dark: "#30363d" },
          "border-muted":  { DEFAULT: "#d8dee4", dark: "#21262d" },
          fg:           { DEFAULT: "#1f2328",  dark: "#c9d1d9" },
          "fg-muted":      { DEFAULT: "#656d76", dark: "#8b949e" },
          "fg-subtle":     { DEFAULT: "#6e7781", dark: "#6e7681" },
          accent:       { DEFAULT: "#0969da",  dark: "#58a6ff" },
          "accent-emphasis": { DEFAULT: "#0550ae", dark: "#1f6feb" },
          success:      { DEFAULT: "#1a7f37",  dark: "#3fb950" },
          danger:       { DEFAULT: "#cf222e",  dark: "#f85149" },
          "btn-bg":        { DEFAULT: "#f6f8fa", dark: "#21262d" },
          "btn-hover":     { DEFAULT: "#f3f4f6", dark: "#30363d" },
          "btn-primary":   { DEFAULT: "#2da44e", dark: "#238636" },
          "btn-primary-hover": { DEFAULT: "#2c974b", dark: "#2ea043" },
          "header-bg":     { DEFAULT: "#24292f", dark: "#161b22" },
        },
      },
      fontFamily: {
        sans: [
          "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Noto Sans",
          "Helvetica", "Arial", "sans-serif", "Apple Color Emoji",
          "Segoe UI Emoji",
        ],
        mono: [
          "ui-monospace", "SFMono-Regular", "SF Mono", "Menlo",
          "Consolas", "Liberation Mono", "monospace",
        ],
      },
      fontSize: {
        "gh-xs": ["12px", { lineHeight: "18px" }],
        "gh-sm": ["14px", { lineHeight: "20px" }],
        "gh-md": ["16px", { lineHeight: "24px" }],
        "gh-lg": ["20px", { lineHeight: "28px" }],
        "gh-xl": ["24px", { lineHeight: "32px" }],
        "gh-2xl": ["32px", { lineHeight: "40px" }],
      },
      boxShadow: {
        "gh-sm": "0 1px 0 rgba(27,31,36,0.04)",
        "gh-md": "0 3px 6px rgba(140,149,159,0.15)",
        "gh-lg": "0 8px 24px rgba(140,149,159,0.2)",
        "gh-btn": "0 1px 0 rgba(27,31,36,0.04), inset 0 1px 0 rgba(255,255,255,0.25)",
      },
      borderRadius: {
        gh: "6px",
        "gh-lg": "12px",
      },
    },
  },
  plugins: [],
};
