"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { JourneyLine } from "@/components/visuals/JourneyLine";
import { journeyGaps } from "@/content/journey";
import { cn } from "@/lib/utils";

/**
 * Chapter 2 — Recognise. Compact and observational: six gaps, each in the
 * visitor's own words, laid out to scan in one screen. The journey line
 * follows the visitor — hover a card (desktop) or swipe to it (mobile) and a
 * customer drops through that gap. Motion only answers the visitor's own
 * action (no autoplay, no scroll pinning); the next chapter closes the gaps.
 * Copy comes verbatim from `problems` (content/home.ts) via `journeyGaps`.
 */
export function Gaps() {
  const [active, setActive] = useState(0);
  const scroller = useRef<HTMLOListElement>(null);
  const [swipe, setSwipe] = useState(false);

  // Below md the list is a horizontal snap scroller: make it a keyboard-reachable region there only.
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setSwipe(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const onScroll = useCallback(() => {
    const el = scroller.current;
    if (!el || !swipe) return;
    const card = el.firstElementChild as HTMLElement | null;
    if (!card) return;
    const step = card.offsetWidth + 12; // gap-3
    setActive(Math.min(journeyGaps.length - 1, Math.max(0, Math.round(el.scrollLeft / step))));
  }, [swipe]);

  const goTo = (i: number) => {
    const el = scroller.current;
    const card = el?.children[i] as HTMLElement | undefined;
    if (!el || !card) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: card.offsetLeft - el.offsetLeft - 20, behavior: reduce ? "auto" : "smooth" });
    setActive(i);
  };

  return (
    <section
      id="gaps"
      aria-labelledby="gaps-title"
      className="relative z-10 -mt-6 rounded-t-[1.75rem] bg-canvas py-section-tight text-ink lg:-mt-10 lg:rounded-t-[3rem] lg:py-24"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Statement + the journey map */}
          <div className="min-w-0 lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Eyebrow>Where customers slip away</Eyebrow>
              <h2 id="gaps-title" className="mt-5 text-display-md text-ink lg:text-[clamp(2.25rem,1.2rem+2vw,3.25rem)]">
                Most growth problems aren’t marketing problems.{" "}
                <span className="text-ink-muted">They’re connection problems.</span>
              </h2>
              <p className="mt-5 max-w-md text-body text-ink-soft">
                The website, the inbox, the spreadsheet and the ad account each work on their own. Customers are lost in
                the gaps between them. Which of these sounds familiar?
              </p>

              <figure className="mt-8 rounded-xl border border-line bg-card px-4 pb-1 pt-4 sm:px-5">
                <figcaption className="flex items-baseline justify-between gap-4 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-ink-muted">
                  <span>A customer’s journey</span>
                  <span className="tabular-nums">
                    Gap <span className="text-danger">{String(active + 1).padStart(2, "0")}</span> / 06
                  </span>
                </figcaption>
                <JourneyLine mode="inspect" tone="light" active={active} compact className="mt-3" />
              </figure>

              <a
                href="#machine"
                className="group mt-6 hidden items-center gap-2 text-support font-medium text-ink md:inline-flex"
              >
                <ArrowDown size={16} aria-hidden className="text-signal transition-transform duration-200 group-hover:translate-y-0.5" />
                Every gap can be closed. <span className="text-ink-muted">See how.</span>
              </a>
            </div>
          </div>

          {/* The six gaps: swipe row on phones, 2-column grid from md */}
          <div className="min-w-0 lg:col-span-7">
            <ol
              ref={scroller}
              onScroll={onScroll}
              tabIndex={swipe ? 0 : undefined}
              role={swipe ? "region" : undefined}
              aria-label={swipe ? "Six gaps — swipe or scroll sideways" : undefined}
              className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-5 px-5 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-2 md:gap-4 md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden"
            >
              {journeyGaps.map((g, i) => {
                const on = i === active;
                return (
                  <li
                    key={g.problem.title}
                    onMouseEnter={() => setActive(i)}
                    className={cn(
                      "flex w-[82%] flex-none snap-start flex-col rounded-xl border bg-card p-5 transition-[border-color,box-shadow,transform] duration-300 ease-clean md:w-auto",
                      on ? "border-danger/40 shadow-soft md:motion-safe:-translate-y-0.5" : "border-line",
                    )}
                  >
                    <p className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-danger">
                      Gap {String(i + 1).padStart(2, "0")}
                      <span className="text-ink-muted">
                        {" "}
                        · {g.from} <span className="whitespace-nowrap">→ {g.to}</span>
                      </span>
                    </p>
                    <blockquote className="mt-3 font-display text-[1.1875rem] font-medium leading-[1.25] tracking-[-0.015em] text-ink text-balance">
                      {g.problem.quote}
                    </blockquote>
                    <div className="mt-auto pt-4">
                      <h3 className="text-sm font-semibold text-ink">{g.problem.title}</h3>
                      <p className="mt-0.5 text-sm leading-snug text-ink-soft">{g.problem.cost}</p>
                    </div>
                  </li>
                );
              })}
            </ol>

            {/* Swipe position (phones) */}
            <div className="mt-4 flex items-center justify-between gap-4 md:hidden">
              <div className="flex gap-1">
                {journeyGaps.map((g, i) => (
                  <button
                    key={g.problem.title}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`Show gap ${i + 1}: ${g.problem.title}`}
                    aria-current={i === active ? "true" : undefined}
                    className="grid h-8 w-7 place-items-center"
                  >
                    <span
                      className={cn(
                        "h-1 rounded-full transition-all duration-300",
                        i === active ? "w-6 bg-danger" : "w-3 bg-ink/20",
                      )}
                    />
                  </button>
                ))}
              </div>
              <a href="#machine" className="inline-flex items-center gap-1.5 text-sm font-medium text-ink">
                See them closed <ArrowDown size={14} aria-hidden className="text-signal" />
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
