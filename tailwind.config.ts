import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f0f9ff",
          100: "#e0f2fe",
          200: "#bae6fd",
          300: "#7dd3fc",
          400: "#38bdf8",
          500: "#0ea5e9",
          600: "#0284c7",
          700: "#0369a1",
          800: "#075985",
          900: "#0c4a6e",
          950: "#082f49",
        },
        surface: {
          DEFAULT: "#ffffff",
          secondary: "#f8fafc",
          tertiary: "#f1f5f9",
          border: "#e2e8f0",
        },
        ink: {
          DEFAULT: "#0f172a",
          secondary: "#475569",
          tertiary: "#94a3b8",
          inverted: "#ffffff",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: "none",
            color: "#334155",
            a: {
              color: "#0284c7",
              textDecoration: "underline",
              "&:hover": { color: "#0369a1" },
            },
            code: {
              backgroundColor: "#f1f5f9",
              padding: "0.125rem 0.375rem",
              borderRadius: "0.25rem",
              fontWeight: "400",
              fontSize: "0.875em",
            },
            "code::before": { content: '""' },
            "code::after": { content: '""' },
            pre: {
              backgroundColor: "#1e293b",
              color: "#e2e8f0",
              borderRadius: "0.5rem",
              padding: "1rem",
            },
            blockquote: {
              borderLeftColor: "#0ea5e9",
              fontStyle: "normal",
              color: "#475569",
            },
            h1: { color: "#0f172a", fontWeight: "700" },
            h2: { color: "#0f172a", fontWeight: "600" },
            h3: { color: "#0f172a", fontWeight: "600" },
            hr: { borderColor: "#e2e8f0" },
            "thead th": { color: "#0f172a" },
          },
        },
      },
    },
  },
  plugins: [],
};

export default config;
