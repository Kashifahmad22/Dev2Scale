"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Artefact } from "@/content/home";
import { EASE_CLEAN } from "@/lib/animations";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";
import { cn } from "@/lib/utils";

interface Panel {
  artefact: Artefact;
  serviceName: string;
  visual: React.ReactNode;
}

/**
 * Tabs (WAI-ARIA pattern): one artefact at a time, with the decisions behind
 * it. Arrow keys / Home / End move between tabs. Visuals are rendered on the
 * server and passed in.
 */
export function ArtefactSwitcher({ panels }: { panels: Panel[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduce = useSafeReducedMotion();
  const panel = panels[active];

  function onKeyDown(e: React.KeyboardEvent) {
    const last = panels.length - 1;
    const next =
      e.key === "ArrowRight" ? (active === last ? 0 : active + 1)
      : e.key === "ArrowLeft" ? (active === 0 ? last : active - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label="What we make"
        onKeyDown={onKeyDown}
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {panels.map((p, i) => {
          const on = i === active;
          return (
            <button
              key={p.artefact.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              role="tab"
              id={`artefact-tab-${p.artefact.id}`}
              aria-selected={on}
              aria-controls={`artefact-panel-${p.artefact.id}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              className={cn(
                "inline-flex min-h-[2.75rem] flex-none items-center gap-2 rounded-full border px-5 text-sm font-medium transition-colors duration-200",
                on ? "border-ink bg-ink text-white" : "border-ink/15 text-ink-soft hover:border-ink/40 hover:text-ink",
              )}
            >
              <span className={cn("font-mono text-[0.625rem]", on ? "text-white/60" : "text-ink-muted")}>0{i + 1}</span>
              {p.artefact.tab}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`artefact-panel-${panel.artefact.id}`}
        aria-labelledby={`artefact-tab-${panel.artefact.id}`}
        className="mt-10"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={panel.artefact.id}
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 1, transition: { duration: 0 } } : { opacity: 0, transition: { duration: 0.15 } }}
            transition={{ duration: reduce ? 0 : 0.4, ease: EASE_CLEAN }}
            className="grid gap-10 lg:grid-cols-12 lg:gap-12"
          >
            <div className="min-w-0 lg:col-span-7">{panel.visual}</div>
            <div className="lg:col-span-5">
              <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-signal">
                Closes: {panel.artefact.closes}
              </p>
              <h3 className="mt-3 font-display text-[1.75rem] font-semibold leading-tight tracking-[-0.025em] text-ink">
                How we think about {/^[aeiou]/i.test(panel.artefact.tab) ? "an" : "a"}{" "}
                {/* lowercase "Website" → "website", keep acronyms like "AI" */}
                {panel.artefact.tab.replace(/^[A-Z][a-z]/, (m) => m.toLowerCase())}
              </h3>
              <ol className="mt-6 divide-y divide-line border-y border-line">
                {panel.artefact.thinking.map((t, i) => (
                  <li key={t} className="flex gap-4 py-4 text-body text-ink">
                    <span className="mt-1 font-mono text-[0.6875rem] text-ink-muted">0{i + 1}</span>
                    {t}
                  </li>
                ))}
              </ol>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="What it involves">
                {panel.artefact.craft.map((c) => (
                  <li key={c} className="rounded-full bg-paper px-3 py-1 text-xs font-medium text-ink-soft">
                    {c}
                  </li>
                ))}
              </ul>
              <Link
                href={`/services/${panel.artefact.slug}`}
                className="group mt-8 inline-flex items-center gap-2 font-medium text-accent"
              >
                {panel.serviceName} — what’s included and what it costs
                <ArrowUpRight size={16} aria-hidden className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
