import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

/** A colour whose value is a CSS variable (globals.css). */
const themed = (name: string) => `rgb(var(--c-${name}) / <alpha-value>)`;

/**
 * Dev2Scale design system: one obsidian theme, lit by the logo.
 *
 * About 90% neutral. Ember (#FFA81F → #FA5A1E) marks leaks, attention and the
 * active step; electric blue (#1C93FF → #0757F2) marks systems, clarity and
 * results. There is no light theme. See CLAUDE.md → Design system.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Surfaces and type.
        canvas: themed("canvas"),
        paper: themed("paper"),
        card: themed("card"),
        ink: { DEFAULT: themed("ink"), soft: themed("ink-soft"), muted: themed("ink-muted") },
        // The two alternating grounds, the card surface and dark type.
        void: "#03050C", // first ground, footer
        night: { DEFAULT: "#070B18", soft: "#0D1426" },
        obsidian: "#070D1F", // text on white or ember, whatever the theme
        // Electric blue. DEFAULT is for fills under white text; text-* uses the readable step below.
        accent: {
          DEFAULT: "#0757F2",
          hover: "#0546C6",
          soft: themed("accent-soft"),
          bright: "#1C93FF",
        },
        // Logo ember. bright is for fills; text-* uses the readable step below.
        ember: {
          DEFAULT: "#B93C0A",
          soft: themed("ember-soft"),
          bright: "#FA5A1E",
        },
        // Exact logo gradient stops.
        brand: {
          amber: "#FFA81F",
          orange: "#FA5A1E",
          sky: "#1C93FF",
          blue: "#0757F2",
        },
        // Automate: a lighter electric blue, one step from Build.
        signal: {
          DEFAULT: "#0A66C2",
          soft: themed("accent-soft"),
          bright: "#6DB8FF",
        },
        success: { DEFAULT: themed("success"), soft: themed("success-soft") },
        danger: { DEFAULT: themed("danger"), soft: themed("danger-soft"), bright: "#FF8A5C" },
        warning: { DEFAULT: themed("warning"), soft: themed("warning-soft") },
      },
      // Brand hues as text, stepped up to pass AA on obsidian.
      textColor: {
        accent: { DEFAULT: "#6DB8FF", hover: "#A9D5FF" },
        signal: { DEFAULT: "#6DB8FF" },
        ember: { DEFAULT: "#FF8A5C" },
      },
      borderColor: {
        DEFAULT: "var(--line)",
        line: "var(--line)",
        strong: "var(--line-strong)",
        "line-dark": "rgba(255, 255, 255, 0.1)",
      },
      fontFamily: {
        display: ["var(--font-sans)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
        brand: ["var(--font-brand)", "system-ui", "sans-serif"],
      },
      fontSize: {
        // Reading sizes run one step above Tailwind's defaults: 16px for prose, 15px and 13px for supporting text.
        xs: ["0.8125rem", { lineHeight: "1.125rem" }],
        sm: ["0.9375rem", { lineHeight: "1.375rem" }],
        // Fluid display scale. [size, { lineHeight, letterSpacing }]
        // display-2xl: poster-scale hero and closing statements only.
        "display-2xl": [
          "clamp(3.25rem, 0.8rem + 6vw, 6.75rem)",
          { lineHeight: "0.92", letterSpacing: "-0.04em" },
        ],
        "display-xl": [
          "clamp(2.625rem, 0.9rem + 4.4vw, 4.75rem)",
          { lineHeight: "0.98", letterSpacing: "-0.04em" },
        ],
        "display-lg": [
          "clamp(2.375rem, 1.55rem + 3.6vw, 4.5rem)",
          { lineHeight: "1.02", letterSpacing: "-0.04em" },
        ],
        "display-md": [
          "clamp(2rem, 1.45rem + 2.3vw, 3.375rem)",
          { lineHeight: "1.06", letterSpacing: "-0.04em" },
        ],
        "display-sm": [
          "clamp(1.5rem, 1.2rem + 1.2vw, 2.25rem)",
          { lineHeight: "1.12", letterSpacing: "-0.03em" },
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
      // Architectural: 2–6px. `rounded-full` is for primary buttons and dots only.
      borderRadius: { sm: "2px", DEFAULT: "3px", md: "3px", lg: "4px", xl: "4px", "2xl": "6px", "3xl": "6px" },
      boxShadow: {
        soft: "0 24px 48px -28px rgba(0,0,0,0.8)",
        lift: "0 24px 60px -30px rgba(28,147,255,0.45)",
        nav: "0 12px 32px -24px rgba(0,0,0,0.8)",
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
        progress: {
          from: { transform: "scaleX(0)" },
          to: { transform: "scaleX(1)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.35s cubic-bezier(0.16, 1, 0.3, 1) both",
        progress: "progress var(--progress-duration, 4s) linear both",
        "soft-pulse": "pulse 2.4s ease-in-out infinite",
      },
    },
  },
  plugins: [
    // Low viewports: a small laptop's window, and older phones. Keeps the hero in one screen.
    plugin(({ addVariant }) => {
      addVariant("short", "@media (min-width: 640px) and (max-height: 780px)");
      addVariant("squat", "@media (max-width: 639px) and (max-height: 760px)");
    }),
    // Where the homepage process turns on an arc (globals.css `.dial`, home/DialDriver). `.no-js` only
    // exists inside <noscript>, so visitors without JavaScript keep the list.
    plugin(({ addVariant }) =>
      addVariant("dial", "@media (min-height: 310px) and (prefers-reduced-motion: no-preference) { .dial:not(:has(.no-js)) & }"),
    ),
    // Room for a left-to-right drawing: tablets up, and phones held sideways.
    plugin(({ addVariant }) =>
      addVariant("wide", "@media (min-width: 768px), (min-width: 640px) and (orientation: landscape)"),
    ),
  ],
};

export default config;
