import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "oklch(var(--color-background) / <alpha-value>)",
        foreground: "oklch(var(--color-foreground) / <alpha-value>)",
        card: "oklch(var(--color-card) / <alpha-value>)",
        primary: {
          DEFAULT: "oklch(var(--color-primary) / <alpha-value>)",
          foreground: "oklch(var(--color-on-primary) / <alpha-value>)",
        },
        secondary: "oklch(var(--color-secondary) / <alpha-value>)",
        accent: {
          DEFAULT: "oklch(var(--color-accent) / <alpha-value>)",
          deep: "oklch(var(--color-accent-deep) / <alpha-value>)",
        },
        muted: "oklch(var(--color-muted) / <alpha-value>)",
        border: "oklch(var(--color-border) / <alpha-value>)",
        destructive: "oklch(var(--color-destructive) / <alpha-value>)",
        ring: "oklch(var(--color-ring) / <alpha-value>)",
      },
      borderRadius: {
        DEFAULT: "var(--radius)",
        md: "var(--radius)",
        lg: "var(--radius)",
        xl: "calc(var(--radius) + 0.25rem)",
      },
      fontFamily: {
        heading: ["var(--font-lora)", "Georgia", "serif"],
        body: ["var(--font-libre-baskerville)", "Georgia", "serif"],
        mono: ["var(--font-ibm-plex-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        content: "72rem",
      },
    },
  },
  plugins: [],
};

export default config;
