/**
 * Adimpress Design Tokens
 * Single source of truth for all design decisions.
 */

export const tokens = {
  // ─── Brand Colors ────────────────────────────────────────────────────────────
  brand: {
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
    primary:   "#6366f1",
    secondary: "#a855f7",
    accent:    "#c084fc",
  },

  // ─── Neutral Palette ────────────────────────────────────────────────────────
  neutral: {
    50:  "#fafafa",
    100: "#f4f4f5",
    200: "#e4e4e7",
    300: "#d4d4d8",
    400: "#a1a1aa",
    500: "#71717a",
    600: "#52525b",
    700: "#3f3f46",
    800: "#27272a",
    900: "#18181b",
    950: "#09090b",
  },

  // ─── Semantic Colors ────────────────────────────────────────────────────────
  semantic: {
    background:  "#09090b",
    surface:     "#18181b",
    surfaceAlt:  "#27272a",
    border:      "#3f3f46",
    borderSubtle:"#27272a",
    text: {
      primary:   "#fafafa",
      secondary: "#a1a1aa",
      muted:     "#52525b",
    },
    success: "#4ade80",
    warning: "#fbbf24",
    error:   "#f87171",
  },

  // ─── Typography ─────────────────────────────────────────────────────────────
  typography: {
    fontFamily: {
      sans:    '"Inter", system-ui, -apple-system, sans-serif',
      mono:    '"JetBrains Mono", "Fira Code", monospace',
      display: '"Inter", sans-serif',
    },
    size: {
      xs:   "0.75rem",
      sm:   "0.875rem",
      base: "1rem",
      lg:   "1.125rem",
      xl:   "1.25rem",
      "2xl":"1.5rem",
      "3xl":"1.875rem",
      "4xl":"2.25rem",
      "5xl":"3rem",
      "6xl":"3.75rem",
      "7xl":"4.5rem",
    },
    weight: {
      regular:   400,
      medium:    500,
      semibold:  600,
      bold:      700,
      extrabold: 800,
    },
    leading: {
      tight:   1.1,
      snug:    1.25,
      normal:  1.5,
      relaxed: 1.625,
      loose:   2.0,
    },
  },

  // ─── Spacing ───────────────────────────────────────────────────────────────
  spacing: {
    1:  "0.25rem",
    2:  "0.5rem",
    3:  "0.75rem",
    4:  "1rem",
    5:  "1.25rem",
    6:  "1.5rem",
    8:  "2rem",
    10: "2.5rem",
    12: "3rem",
    16: "4rem",
    20: "5rem",
    24: "6rem",
    32: "8rem",
  },

  // ─── Border Radius ──────────────────────────────────────────────────────────
  radius: {
    none:  "0",
    sm:    "0.25rem",
    md:    "0.5rem",
    lg:    "0.75rem",
    xl:    "1rem",
    "2xl": "1.5rem",
    "3xl": "2rem",
    full:  "9999px",
  },

  // ─── Shadows ────────────────────────────────────────────────────────────────
  shadow: {
    sm:           "0 1px 2px 0 rgb(0 0 0 / 0.3)",
    md:           "0 4px 6px -1px rgb(0 0 0 / 0.4), 0 2px 4px -2px rgb(0 0 0 / 0.3)",
    lg:           "0 10px 15px -3px rgb(0 0 0 / 0.5), 0 4px 6px -4px rgb(0 0 0 / 0.4)",
    xl:           "0 20px 25px -5px rgb(0 0 0 / 0.5), 0 8px 10px -6px rgb(0 0 0 / 0.4)",
    "glow-indigo":"0 0 20px rgb(99 102 241 / 0.35)",
    "glow-purple":"0 0 20px rgb(168 85 247 / 0.35)",
    "glow-card":  "0 0 40px rgb(99 102 241 / 0.1)",
  },

  // ─── Animation ─────────────────────────────────────────────────────────────
  animation: {
    duration: {
      fast:   "150ms",
      normal: "300ms",
      slow:   "500ms",
      slower: "800ms",
    },
    easing: {
      default:"cubic-bezier(0.4, 0, 0.2, 1)",
      spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
      smooth: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
      bounce: "cubic-bezier(0.68, -0.55, 0.265, 1.55)",
    },
  },

  // ─── Breakpoints ───────────────────────────────────────────────────────────
  breakpoint: {
    sm:  "640px",
    md:  "768px",
    lg:  "1024px",
    xl:  "1280px",
    "2xl":"1536px",
  },

  // ─── Z-Index ───────────────────────────────────────────────────────────────
  z: {
    base:    "0",
    raised:  "10",
    overlay: "40",
    modal:   "50",
    toast:   "60",
    nav:     "100",
  },
} as const;
