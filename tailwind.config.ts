import type { Config } from "tailwindcss";

/**
 * Dev2Scale design system — "Warm editorial" (light).
 *
 * Warm-white canvas, deep-navy ink, the logo's electric blue as the single
 * action colour, the logo's ember orange as the brand warmth (Grow pillar,
 * brand gradient, small highlights — never body text on light except
 * `ember` DEFAULT), restrained cyan for the Automate pillar, and a night band
 * for dark moments.
 * Tokens are mirrored as CSS variables in src/app/globals.css — edit both.
 * See CLAUDE.md → Design system.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#FAF8F4",
        paper: "#F3F0E9",
        card: "#FFFFFF",
        night: {
          DEFAULT: "#070B1F",
          soft: "#10172F",
        },
        ink: {
          DEFAULT: "#0B1533",
          soft: "#434C69",
          muted: "#4C546E",
        },
        accent: {
          DEFAULT: "#0B5FE8",
          hover: "#0849BD",
          soft: "#E7EFFD",
          bright: "#3D9BFF", // on dark backgrounds only
        },
        // Logo orange. DEFAULT is text-safe on canvas/card (≥4.5:1);
        // bright is for dark backgrounds, fills and gradients only.
        ember: {
          DEFAULT: "#B8480A",
          soft: "#FFF1E6",
          bright: "#FF8A2A",
        },
        // Exact logo gradient stops — for the mark, brand gradients and
        // thin accents (progress bar, eyebrow marker). Not for text.
        brand: {
          amber: "#FFA81F",
          orange: "#FA5A1E",
          sky: "#1C93FF",
          blue: "#0757F2",
        },
        signal: {
          DEFAULT: "#08788C",
          soft: "#E1F2F5",
          bright: "#5CD0E3", // on dark backgrounds only
        },
        success: {
          DEFAULT: "#13745A",
          soft: "#E5F4EE",
        },
        danger: {
          DEFAULT: "#B42318",
          soft: "#FDECEA",
          bright: "#FF8F7E", // on dark backgrounds only — journey gaps
        },
        warning: {
          DEFAULT: "#8A5A0B",
          soft: "#FBF1DE",
        },
      },
      borderColor: {
        DEFAULT: "rgba(11, 21, 51, 0.10)",
        line: "rgba(11, 21, 51, 0.10)",
        strong: "rgba(11, 21, 51, 0.22)",
        "line-dark": "rgba(255, 255, 255, 0.12)",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
        brand: ["var(--font-brand)", "system-ui", "sans-serif"],
      },
      fontSize: {
        // Fluid display scale. [size, { lineHeight, letterSpacing }]
        // display-2xl: poster-scale hero and closing statements only.
        "display-2xl": [
          "clamp(3.25rem, 0.8rem + 6vw, 6.75rem)",
          { lineHeight: "0.92", letterSpacing: "-0.045em" },
        ],
        "display-xl": [
          "clamp(2.625rem, 0.9rem + 4.4vw, 4.75rem)",
          { lineHeight: "0.98", letterSpacing: "-0.035em" },
        ],
        "display-lg": [
          "clamp(2.375rem, 1.55rem + 3.6vw, 4.5rem)",
          { lineHeight: "1.02", letterSpacing: "-0.03em" },
        ],
        "display-md": [
          "clamp(2rem, 1.45rem + 2.3vw, 3.375rem)",
          { lineHeight: "1.06", letterSpacing: "-0.028em" },
        ],
        "display-sm": [
          "clamp(1.5rem, 1.2rem + 1.2vw, 2.25rem)",
          { lineHeight: "1.12", letterSpacing: "-0.02em" },
        ],
      },
      spacing: {
        section: "clamp(4.5rem, 3rem + 6vw, 8.5rem)",
        "section-tight": "clamp(3rem, 2rem + 4vw, 5.5rem)",
      },
      maxWidth: {
        container: "77.5rem",
        prose: "68ch",
      },
      borderRadius: {
        sm: "4px",
        DEFAULT: "8px",
        lg: "10px",
        xl: "14px",
        "2xl": "20px",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(11,21,51,0.04), 0 24px 48px -28px rgba(11,21,51,0.28)",
        lift: "0 1px 2px rgba(11,21,51,0.05), 0 30px 60px -30px rgba(11,95,232,0.35)",
        nav: "0 12px 32px -24px rgba(11,21,51,0.35)",
      },
      transitionTimingFunction: {
        clean: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(18px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        pulse: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.35" },
        },
        "dash-flow": {
          to: { strokeDashoffset: "-24" },
        },
        progress: {
          from: { transform: "scaleX(0)" },
          to: { transform: "scaleX(1)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        "rise-in": {
          from: { transform: "translateY(105%)" },
          to: { transform: "translateY(0)" },
        },
        "signal-run": {
          "0%": { transform: "translateY(0)", opacity: "0" },
          "10%": { opacity: "1" },
          "90%": { opacity: "1" },
          "100%": { transform: "translateY(var(--signal-distance, 200px))", opacity: "0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.35s cubic-bezier(0.16, 1, 0.3, 1) both",
        progress: "progress var(--progress-duration, 4s) linear both",
        "signal-run": "signal-run 2.4s cubic-bezier(0.65, 0, 0.35, 1) infinite",
        "soft-pulse": "pulse 2.4s ease-in-out infinite",
        "dash-flow": "dash-flow 1.2s linear infinite",
        marquee: "marquee var(--marquee-duration, 40s) linear infinite",
        "rise-in": "rise-in 0.9s cubic-bezier(0.16, 1, 0.3, 1) both",
      },
    },
  },
  plugins: [],
};

export default config;
