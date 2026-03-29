import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', "system-ui", "-apple-system", "sans-serif"],
        mono: ['"JetBrains Mono"', '"Fira Code"', "monospace"],
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        // Full indigo palette
        indigo: {
          50:  "#eef2ff",
          100: "#e0e7ff",
          200: "#c7d2fe",
          300: "#a5b4fc",
          400: "#818cf8",
          500: "#6366f1",
          600: "#4f46e5",
          700: "#4338ca",
          800: "#3730a3",
          900: "#312e81",
          950: "#1e1b4b",
        },
        // Full purple palette
        purple: {
          50:  "#faf5ff",
          100: "#f3e8ff",
          200: "#e9d5ff",
          300: "#d8b4fe",
          400: "#c084fc",
          500: "#a855f7",
          600: "#9333ea",
          700: "#7e22ce",
          800: "#6b21a8",
          900: "#581c87",
          950: "#3b0764",
        },
        // Brand semantic aliases
        brand: {
          primary:   "#6366f1",
          secondary: "#a855f7",
          accent:    "#c084fc",
          indigo:    "#4f46e5",
          purple:    "#9333ea",
        },
        surface: {
          DEFAULT:  "#18181b",
          raised:   "#27272a",
          overlay:  "#3f3f46",
        },
      },
      fontSize: {
        "display-sm": ["2.25rem", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "display-md": ["3rem",    { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "display-lg": ["3.75rem", { lineHeight: "1.05", letterSpacing: "-0.03em" }],
        "display-xl": ["4.5rem",  { lineHeight: "1.0", letterSpacing: "-0.03em" }],
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
        "30": "7.5rem",
        "34": "8.5rem",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
        "4xl": "2rem",
      },
      boxShadow: {
        "glow-indigo": "0 0 20px rgb(99 102 241 / 0.35)",
        "glow-purple": "0 0 20px rgb(168 85 247 / 0.35)",
        "glow-card":   "0 8px 32px rgb(99 102 241 / 0.1)",
        "glow-lg":     "0 0 60px rgb(99 102 241 / 0.2)",
      },
      animation: {
        "fade-in":         "fadeIn 0.5s ease forwards",
        "fade-up":         "fadeUp 0.5s ease forwards",
        "fade-up-slow":    "fadeUp 0.8s ease forwards",
        "slide-in-right":  "slideInRight 0.4s ease forwards",
        "scale-in":        "scaleIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1) forwards",
        "pulse-slow":      "pulse 3s ease-in-out infinite",
        "float":           "float 6s ease-in-out infinite",
        "shimmer":         "shimmer 2s linear infinite",
        "spin-slow":       "spin 8s linear infinite",
      },
      keyframes: {
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeUp: {
          "0%":   { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideInRight: {
          "0%":   { opacity: "0", transform: "translateX(24px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        scaleIn: {
          "0%":   { opacity: "0", transform: "scale(0.9)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":      { transform: "translateY(-12px)" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      transitionTimingFunction: {
        spring:    "cubic-bezier(0.34, 1.56, 0.64, 1)",
        smooth:    "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        bounce:    "cubic-bezier(0.68, -0.55, 0.265, 1.55)",
      },
      backdropBlur: {
        xs: "2px",
      },
      screens: {
        "dark": { raw: "(prefers-color-scheme: dark)" },
      },
    },
  },
  plugins: [],
};

export default config;
