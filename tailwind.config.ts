import type { Config } from "tailwindcss";
import forms from "@tailwindcss/forms";
import containerQueries from "@tailwindcss/container-queries";

// Tokens mirror DESIGN.md (Riwaq) and the Stitch export config.
const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./screens/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0F3B3C",
        "primary-700": "#0A2B2C",
        "primary-500": "#1F5C5D",
        "primary-100": "#DCEAE8",
        secondary: "#C9A24B",
        "secondary-700": "#8A6514",
        "secondary-100": "#F5EBD2",
        surface: "#FBF8F1",
        "surface-raised": "#FFFFFF",
        sand: "#F3EBDA",
        "sand-300": "#E8DFCB",
        "on-surface": "#14302F",
        "on-surface-muted": "#5B6B69",
        outline: "#E2D9C6",
        "on-primary": "#F3EBDA",
        success: "#246A5A",
        "success-100": "#DCEDE7",
        warning: "#7A570F",
        "warning-100": "#F5EBD2",
        error: "#A93522",
        "error-100": "#F6DDD7",
        info: "#2F6690",
        "info-100": "#DCE8F2",
        "dark-surface": "#0B1F20",
        "dark-surface-raised": "#12292A",
        "dark-on-surface": "#EDE6D6",
        "dark-on-surface-muted": "#9DB0AE",
        "dark-outline": "#22403F",
        "dark-success": "#588D81",
        "dark-warning": "#9A8049",
        "dark-error": "#C06C5E",
        "dark-info": "#5D88A8",
      },
      borderRadius: { sm: "6px", md: "10px", lg: "16px", xl: "24px", full: "999px" },
      spacing: { xs: "4px", sm: "8px", md: "12px", lg: "16px", xl: "24px", "2xl": "32px", "3xl": "48px" },
      fontFamily: {
        headline: ["var(--font-kufi)", "sans-serif"],
        body: ["var(--font-plex-ar)", "sans-serif"],
        label: ["var(--font-plex-ar)", "sans-serif"],
        numeric: ["var(--font-plex)", "sans-serif"],
      },
      fontSize: {
        "headline-display": ["40px", { lineHeight: "1.25", fontWeight: "800" }],
        "headline-lg": ["28px", { lineHeight: "1.3", fontWeight: "700" }],
        "headline-md": ["20px", { lineHeight: "1.4", fontWeight: "700" }],
        "body-lg": ["17px", { lineHeight: "1.7", fontWeight: "400" }],
        "body-md": ["15px", { lineHeight: "1.7", fontWeight: "400" }],
        "body-sm": ["13px", { lineHeight: "1.6", fontWeight: "400" }],
        "label-md": ["14px", { lineHeight: "1.4", fontWeight: "600" }],
        "numeric-kpi": ["32px", { lineHeight: "1.1", fontWeight: "600" }],
        "numeric-md": ["15px", { lineHeight: "1.4", fontWeight: "500" }],
      },
      transitionDuration: { "state-change": "150ms", "surface-enter": "220ms" },
      transitionTimingFunction: {
        "state-change": "ease-out",
        "surface-enter": "cubic-bezier(0.2, 0.8, 0.2, 1)",
      },
    },
  },
  plugins: [forms, containerQueries],
};
export default config;
