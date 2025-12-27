import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-sans)", "system-ui"],
        mono: ["var(--font-mono)", "monospace"]
      },
      colors: {
        "accent-50": "#ecfeff",
        "accent-100": "#cffafe",
        "accent-500": "#06b6d4",
        "accent-600": "#0891b2",
        "accent-700": "#0e7490"
      }
    }
  },
  plugins: []
};

export default config;
