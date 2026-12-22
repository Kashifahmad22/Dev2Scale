"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JourneyLine } from "@/components/visuals/JourneyLine";
import { journeyGaps } from "@/data/journey";
import { stationForGap } from "@/data/stations";
import { onTabListKeyDown } from "@/lib/tabs";
import { cn } from "@/lib/utils";

/**
 * Gap explorer: six gaps as tabs, one detail panel, and the journey line that
 * shows where the selected gap sits (a customer drops through it). All six
 * panels are in the HTML and share one grid cell, so the height never jumps.
 * Copy comes verbatim from `problems` via `journeyGaps`; the fix is the
 * station that closes that gap.
 */
export function Gaps() {
  const [active, setActive] = useState(0);

  return (
    <Section tone="canvas" id="gaps" spacing="compact" aria-labelledby="gaps-title">
      <SectionHeading
        id="gaps-title"
        eyebrow="Where customers slip away"
        title="Most growth problems aren’t marketing problems."
        accent="They’re connection problems."
        description="The website, the inbox, the spreadsheet and the ad account each work on their own. Customers are lost in the gaps between them. Which of these sounds familiar?"
        size="compact"
      />

      <div
        role="tablist"
        aria-label="Six gaps where customers are lost"
        onKeyDown={(e) => onTabListKeyDown(e, active, setActive)}
        className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 py-0.5 sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {journeyGaps.map((g, i) => {
          const on = i === active;
          return (
            <button
              key={g.problem.title}
              type="button"
              role="tab"
              id={`gap-tab-${i}`}
              aria-selected={on}
              aria-controls={`gap-panel-${i}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              className={cn(
                "inline-flex min-h-11 flex-none items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors duration-200",
                on ? "border-ink bg-ink text-white" : "border-strong text-ink hover:border-ink",
              )}
            >
              <span className={cn("font-mono text-xs", on ? "text-danger-bright" : "text-danger")}>{String(i + 1).padStart(2, "0")}</span>
              {g.problem.title}
            </button>
          );
        })}
      </div>

      <div className="mt-5 overflow-hidden rounded-2xl border border-line bg-card shadow-soft">
        <div className="border-b border-line px-4 pt-5 sm:px-6">
          <JourneyLine mode="inspect" tone="light" active={active} />
        </div>
        <div className="grid">
          {journeyGaps.map((g, i) => {
            const station = stationForGap(i);
            return (
              <div
                key={g.problem.title}
                role="tabpanel"
                id={`gap-panel-${i}`}
                aria-labelledby={`gap-tab-${i}`}
                className={cn("grid gap-5 p-5 [grid-area:1/1] sm:p-7 lg:grid-cols-12 lg:gap-10", i !== active && "invisible")}
              >
                <div className="lg:col-span-7">
                  <p className="label text-danger">
                    Gap {String(i + 1).padStart(2, "0")}{" "}
                    <span className="text-ink-muted">
                      · {g.from} → {g.to}
                    </span>
                  </p>
                  <blockquote className="mt-3 max-w-[30ch] font-display text-display-sm font-medium text-ink text-balance">
                    {g.problem.quote}
                  </blockquote>
                  <p className="mt-3 text-body text-ink-soft">{g.problem.cost}</p>
                </div>
                <div className="border-t border-line pt-5 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                  <p className="label text-signal">How it closes · {station.verb}</p>
                  <p className="title-item mt-3 text-ink">{station.title}</p>
                  <p className="mt-2 text-support text-ink-soft">{station.body}</p>
                  <Link
                    href="/solutions#gaps"
                    className="group mt-4 inline-flex min-h-11 items-center gap-1.5 text-support font-medium text-accent hover:text-accent-hover"
                  >
                    See every gap and its fix
                    <ArrowRight size={15} aria-hidden className="transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
