import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./components/**/*.{js,ts,jsx,tsx,mdx}", "./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontSize: {
        "3xl": ["1.875rem", { lineHeight: "1.4" }],
        "4xl": ["2.25rem", { lineHeight: "1.38" }],
        "5xl": ["3rem", { lineHeight: "1.35" }],
        "6xl": ["3.75rem", { lineHeight: "1.3" }],
        "7xl": ["4.5rem", { lineHeight: "1.25" }],
      },
      lineHeight: {
        tight: "1.3",
        snug: "1.4",
        normal: "1.55",
        relaxed: "1.7",
      },
      colors: {
        codely: {
          ink: "#0E2346",
          surface: "#FFFFFF",
          canvas: "#F6F8FB",
          subtle: "#EEF2F7",
          border: "#E2E8F0",
          accent: "#1D4ED8",
          muted: "#4E5D78",
        },
      },
      fontFamily: {
        sans: ["var(--font-ibm)", "var(--font-inter)", "sans-serif"],
        cairo: ["var(--font-ibm)", "sans-serif"],
        inter: ["var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
