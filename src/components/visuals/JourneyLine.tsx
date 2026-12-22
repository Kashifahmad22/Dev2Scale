"use client";

import { useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { gapX, journeyGaps, touchpoints, touchpointX } from "@/data/journey";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";
import { useVisible } from "@/lib/useVisible";
import { EASE_CLEAN } from "@/lib/animations";
import { cn } from "@/lib/utils";

/**
 * The customer journey line — the homepage's continuing motif.
 *  - flow:    customers (dots) travel the line; some fall out at the gaps.
 *  - inspect: one gap is highlighted; a customer drops through it.
 *  - connect: gaps close one by one as the journey is connected.
 * Decorative (aria-hidden): the surrounding section carries the meaning in text.
 */

type Mode = "flow" | "inspect" | "connect";

interface JourneyLineProps {
  mode: Mode;
  tone?: "dark" | "light";
  /** inspect: index of the highlighted gap (0–5). */
  active?: number;
  /** connect: how many gaps are closed, in journey order (0–6). */
  closed?: number;
  className?: string;
}

const HOLE = 2.6; // gap width, % of the line
const CYCLE = 11; // seconds per dot loop
const TRAVEL = 7.5; // seconds to cross the full line
/** Where each flowing customer leaves the journey: a gap index, or 6 = becomes a customer. */
const FATES = [1, 6, 2, 0, 4, 2, 6, 3, 5, 1];

export function JourneyLine({ mode, tone = "dark", active = 0, closed = 0, className }: JourneyLineProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useVisible(ref, 0.2);
  const reduce = useSafeReducedMotion();
  const dark = tone === "dark";

  const lineIdle = dark ? "bg-white/25" : "bg-ink/20";
  const lineOn = dark ? "bg-signal-bright" : "bg-signal";
  const danger = dark ? "bg-danger-bright" : "bg-danger";
  const dangerText = dark ? "text-danger-bright" : "text-danger";

  const isClosed = (i: number) => mode === "connect" && i < closed;

  return (
    <div ref={ref} aria-hidden className={cn("relative h-[6.25rem] select-none", className)}>
      <div className="absolute inset-x-1 inset-y-0">
        {/* Segments, split by holes */}
        {journeyGaps.map((g, i) => {
          const start = touchpointX(i);
          const end = touchpointX(i + 1);
          const mid = gapX(i);
          const shut = isClosed(i);
          const hole = shut ? 0 : HOLE / 2;
          const lit = mode === "connect" ? shut : false;
          const hot = mode === "inspect" && i === active;
          return (
            <div key={g.problem.title}>
              <span
                className={cn("absolute top-8 h-px transition-all duration-700 ease-clean", lit ? lineOn : lineIdle)}
                style={{ left: `${start}%`, width: `${mid - hole - start}%` }}
              />
              <span
                className={cn("absolute top-8 h-px transition-all duration-700 ease-clean", lit ? lineOn : lineIdle)}
                style={{ left: `${mid + hole}%`, width: `${end - mid - hole}%` }}
              />
              {/* Gap marker */}
              {hot ? (
                <span
                  className={cn(
                    "absolute top-8 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed",
                    dark ? "border-danger-bright" : "border-danger",
                  )}
                  style={{ left: `${mid}%` }}
                />
              ) : null}
              {!shut ? (
                <span
                  className={cn(
                    "absolute top-[2.125rem] h-5 w-px -translate-x-1/2 transition-opacity duration-500",
                    mode === "inspect" ? (hot ? cn(danger, "opacity-100") : cn(lineIdle, "opacity-60")) : cn(danger, "opacity-50"),
                    "[mask-image:linear-gradient(to_bottom,black,transparent)]",
                  )}
                  style={{ left: `${mid}%` }}
                />
              ) : (
                <motion.span
                  initial={reduce ? false : { scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.45, ease: EASE_CLEAN }}
                  className={cn(
                    "absolute top-8 flex h-4 w-4 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full",
                    dark ? "bg-signal-bright text-night" : "bg-signal text-white",
                  )}
                  style={{ left: `${mid}%` }}
                >
                  <Check size={10} strokeWidth={3.5} />
                </motion.span>
              )}
              {mode !== "flow" && !shut ? (
                <span
                  className={cn(
                    "absolute top-[3.5rem] -translate-x-1/2 font-mono text-xs tabular-nums transition-colors duration-500",
                    hot ? dangerText : dark ? "text-white/70" : "text-ink-muted",
                  )}
                  style={{ left: `${mid}%` }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
              ) : null}
            </div>
          );
        })}

        {/* Touchpoints */}
        {touchpoints.map((t, i) => {
          const x = touchpointX(i);
          const last = i === touchpoints.length - 1;
          const reached = mode === "connect" ? i <= closed : last;
          return (
            <div key={t}>
              <span
                className={cn(
                  "absolute top-8 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border transition-colors duration-500",
                  dark
                    ? reached
                      ? "border-white bg-white"
                      : "border-white/50 bg-night"
                    : reached
                      ? "border-ink bg-ink"
                      : "border-ink/40 bg-canvas",
                )}
                style={{ left: `${x}%` }}
              />
            </div>
          );
        })}

        {/* Labels: one equal column each, so neighbours can't collide. Phones show the two ends only. */}
        <div className="absolute inset-x-0 top-0 grid grid-cols-7">
          {touchpoints.map((t, i) => {
            const last = i === touchpoints.length - 1;
            const near = mode === "inspect" && (i === active || i === active + 1);
            return (
              <span
                key={t}
                className={cn(
                  "flex min-w-0 justify-center whitespace-nowrap text-xs font-medium leading-4",
                  i > 0 && !last && "max-sm:invisible",
                  dark ? (last || near ? "text-white" : "text-white/70") : last || near ? "text-ink" : "text-ink-muted",
                )}
              >
                {t}
              </span>
            );
          })}
        </div>

        {mode === "flow" ? <FlowDots running={inView && !reduce} dark={dark} /> : null}

        {mode === "inspect" ? (
          <AnimatePresence>
            {!reduce ? (
              <motion.span
                key={active}
                initial={{ left: `${gapX(active) - 9}%`, y: 0, opacity: 0 }}
                animate={{
                  left: [`${gapX(active) - 9}%`, `${gapX(active)}%`, `${gapX(active)}%`],
                  y: [0, 0, 46],
                  opacity: [0, 1, 0],
                }}
                transition={{ duration: 1.5, times: [0, 0.55, 1], ease: ["linear", [0.55, 0, 1, 0.45]] }}
                className={cn("absolute top-8 -mt-1 h-2 w-2 rounded-full", danger)}
                style={{ x: "-50%" }}
              />
            ) : null}
          </AnimatePresence>
        ) : null}

        {mode === "connect" && closed > 0 ? (
          <motion.span
            animate={{ left: `${touchpointX(Math.min(closed, touchpoints.length - 1))}%` }}
            transition={{ duration: reduce ? 0 : 0.7, ease: EASE_CLEAN }}
            className="absolute top-8 z-10 -mt-1.5 h-3 w-3 rounded-full bg-white shadow-[0_0_0_5px_rgba(92,208,227,0.3),0_0_22px_rgba(92,208,227,0.8)]"
            style={{ x: "-50%" }}
          />
        ) : null}
      </div>
    </div>
  );
}

/** Customers moving along the line. Static residue under each gap is always shown. */
function FlowDots({ running, dark }: { running: boolean; dark: boolean }) {
  const dot = dark ? "bg-white" : "bg-ink";
  const lost = dark ? "bg-danger-bright" : "bg-danger";
  return (
    <>
      {/* Residue: customers already lost at each gap (static, also the reduced-motion state). */}
      {journeyGaps.map((g, i) => (
        <span key={g.problem.title} className="absolute top-[3.75rem]" style={{ left: `${gapX(i)}%` }}>
          <span className={cn("absolute -left-[3px] h-1.5 w-1.5 rounded-full opacity-60", lost)} />
          <span className={cn("absolute left-[2px] top-[5px] h-1.5 w-1.5 rounded-full opacity-35", lost)} />
        </span>
      ))}
      {running
        ? FATES.map((fate, k) => {
            const stop = fate >= journeyGaps.length ? touchpointX(journeyGaps.length) : gapX(fate);
            const leaks = fate < journeyGaps.length;
            const tArrive = ((stop / 100) * TRAVEL) / CYCLE;
            const tEnd = Math.min(tArrive + 0.09, 0.98);
            return (
              <motion.span
                key={k}
                className={cn("absolute top-8 -mt-1 h-2 w-2 rounded-full", dot)}
                style={{ x: "-50%", left: `${touchpointX(0)}%` }}
                initial={{ opacity: 0 }}
                animate={{
                  left: [`${touchpointX(0)}%`, `${touchpointX(0)}%`, `${stop}%`, `${stop}%`, `${stop}%`],
                  y: [0, 0, 0, leaks ? 30 : 0, leaks ? 30 : 0],
                  opacity: [0, 1, 1, 0, 0],
                  scale: [1, 1, 1, leaks ? 0.7 : 1.8, 1],
                }}
                transition={{
                  duration: CYCLE,
                  times: [0, 0.02, tArrive, tEnd, 1],
                  ease: ["linear", "linear", leaks ? [0.55, 0, 1, 0.45] : "easeOut", "linear"],
                  repeat: Infinity,
                  delay: (k * CYCLE) / FATES.length,
                }}
              />
            );
          })
        : null}
    </>
  );
}
