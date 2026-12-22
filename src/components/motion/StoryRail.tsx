"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/** The homepage story, as anchors. Each id must exist on the page. */
const ACTS = [
  { label: "Understand", target: "main" },
  { label: "Recognise", target: "gaps" },
  { label: "Envision", target: "machine" },
  { label: "Trust", target: "services" },
  { label: "Act", target: "final-cta-title" },
] as const;

/** True when the first opaque background behind (x, y) is dark. */
function isDarkBehind(x: number, y: number, self: Element | null): boolean {
  const stack = document.elementsFromPoint(x, y);
  for (const el of stack) {
    if (self && self.contains(el)) continue;
    let node: Element | null = el;
    while (node) {
      const bg = getComputedStyle(node).backgroundColor;
      const m = bg.match(/rgba?\(([^)]+)\)/);
      if (m) {
        const [r, g, b, a = "1"] = m[1].split(",").map((v) => v.trim());
        if (parseFloat(a) > 0.5) {
          const lum = (0.2126 * +r + 0.7152 * +g + 0.0722 * +b) / 255;
          return lum < 0.35;
        }
      }
      node = node.parentElement;
    }
    return false;
  }
  return false;
}

/**
 * Chapter index pinned to the left edge on wide screens (xl+). Shows where
 * the visitor is in the story (a progress track in the logo gradient) and
 * lets them jump. It adapts to the section behind it (light/dark) and only
 * shows labels where there is room beside the content column (≥1600px);
 * narrower screens reveal a label on hover/focus.
 */
export function StoryRail() {
  const [active, setActive] = useState(0);
  const [dark, setDark] = useState(true);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.45;
      let current = 0;
      ACTS.forEach((act, i) => {
        const el = document.getElementById(act.target);
        if (el && el.getBoundingClientRect().top <= line) current = i;
      });
      setActive(current);
      setDark(isDarkBehind(6, window.innerHeight / 2, navRef.current));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const fill = ACTS.length > 1 ? active / (ACTS.length - 1) : 0;

  return (
    <nav
      ref={navRef}
      aria-label="Page chapters"
      className={cn(
        "fixed left-3 top-1/2 z-40 hidden -translate-y-1/2 rounded-full border px-1.5 py-2.5 backdrop-blur-md transition-colors duration-500 xl:block",
        dark ? "border-white/10 bg-night/60" : "border-line bg-canvas/80 shadow-nav",
      )}
    >
      <ol className="relative flex flex-col gap-1.5">
        {/* Track + progress fill, centred on the dots (dot centre = 11px from the list edge). */}
        <span
          aria-hidden
          className={cn("absolute bottom-3.5 left-[0.625rem] top-3.5 w-[2px] rounded-full", dark ? "bg-white/10" : "bg-ink/10")}
        />
        <span
          aria-hidden
          style={{ transform: `scaleY(${fill})` }}
          className="absolute bottom-3.5 left-[0.625rem] top-3.5 w-[2px] origin-top rounded-full bg-gradient-to-b from-brand-amber via-brand-orange to-brand-sky transition-transform duration-500 ease-clean"
        />
        {ACTS.map((act, i) => {
          const on = i === active;
          const past = i < active;
          return (
            <li key={act.label} className="relative">
              <a
                href={`#${act.target}`}
                aria-current={on ? "step" : undefined}
                className="group relative flex h-7 items-center gap-2 rounded-full px-1.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
              >
                <span
                  aria-hidden
                  className={cn(
                    "relative h-2.5 w-2.5 flex-none rounded-full border-2 transition-all duration-300 ease-clean",
                    on
                      ? cn("scale-125", dark ? "border-accent-bright bg-accent-bright" : "border-accent bg-accent")
                      : past
                        ? "border-brand-orange bg-brand-orange"
                        : dark
                          ? "border-white/30 bg-night group-hover:border-white/70"
                          : "border-ink/25 bg-canvas group-hover:border-ink/60",
                  )}
                />
                {/* Wide screens: inline label. */}
                <span
                  className={cn(
                    "hidden pr-1.5 font-mono text-xs font-medium uppercase tracking-[0.12em] transition-colors duration-300 min-[1600px]:inline",
                    on ? (dark ? "text-white" : "text-ink") : dark ? "text-white/70" : "text-ink-muted",
                  )}
                >
                  {act.label}
                </span>
                {/* Narrower screens: label on hover / focus, beside the rail. */}
                <span
                  className={cn(
                    "pointer-events-none absolute left-full ml-3 whitespace-nowrap rounded-full px-2.5 py-1 font-mono text-xs font-medium uppercase tracking-[0.12em] opacity-0 transition-all duration-200 ease-clean group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 -translate-x-1 min-[1600px]:hidden",
                    dark ? "bg-white text-ink" : "bg-ink text-white",
                  )}
                >
                  {act.label}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
