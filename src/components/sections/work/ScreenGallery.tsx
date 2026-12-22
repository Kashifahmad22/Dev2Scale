"use client";

import Image from "next/image";
import { useState } from "react";
import type { Shot } from "@/data/work";
import { onTabListKeyDown } from "@/lib/tabs";
import { cn } from "@/lib/utils";

export interface WalkthroughStep {
  id: string;
  stage: string;
  title: string;
  body: string;
  shot: Shot;
}

/**
 * Case-study screens as tabs: pick a step, see that real screenshot and what
 * it does. One screen tall at every width (it replaced a scroll walkthrough).
 * `source` states where the captures come from, per project, so a preview
 * build is never described as a live site.
 */
export function ScreenGallery({ steps, url, source, id }: { steps: WalkthroughStep[]; url: string; source: string; id: string }) {
  const [active, setActive] = useState(0);
  const { width, height } = steps[0].shot;

  return (
    <div className="max-w-[44rem]">
      <div
        role="tablist"
        aria-label="Screens"
        onKeyDown={(e) => onTabListKeyDown(e, active, setActive)}
        className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {steps.map((step, i) => {
          const on = i === active;
          return (
            <button
              key={step.id}
              type="button"
              role="tab"
              id={`${id}-tab-${step.id}`}
              aria-selected={on}
              aria-controls={`${id}-panel-${step.id}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              className={cn(
                "inline-flex min-h-11 flex-none items-center gap-2 rounded-full border px-4 text-sm font-medium capitalize transition-colors duration-200",
                on ? "border-ink bg-ink text-white" : "border-strong text-ink-soft hover:border-ink hover:text-ink",
              )}
            >
              <span className={cn("font-mono text-xs", on ? "text-white/70" : "text-ink-muted")}>{i + 1}</span>
              {step.id}
            </button>
          );
        })}
      </div>

      <div className="mt-5 overflow-hidden rounded-xl border border-ink/10 bg-card shadow-soft">
        <div aria-hidden className="flex h-9 items-center border-b border-ink/10 bg-paper/70 px-3">
          <span className="mx-auto truncate rounded-md bg-card px-3 py-0.5 font-mono text-xs text-ink-muted">{url}</span>
        </div>
        <div className="relative" style={{ aspectRatio: `${width} / ${height}` }}>
          {steps.map((step, i) => (
            <Image
              key={step.id}
              src={step.shot.src}
              alt={step.shot.alt}
              width={step.shot.width}
              height={step.shot.height}
              loading="lazy"
              sizes="(min-width: 1024px) 60vw, 100vw"
              className={cn("absolute inset-0 h-full w-full object-cover object-top", i !== active && "invisible")}
            />
          ))}
        </div>
      </div>

      <div className="mt-5 grid">
        {steps.map((step, i) => (
          <div
            key={step.id}
            role="tabpanel"
            id={`${id}-panel-${step.id}`}
            aria-labelledby={`${id}-tab-${step.id}`}
            className={cn("max-w-2xl [grid-area:1/1]", i !== active && "invisible")}
          >
            <p className="label text-ink-muted">
              <span className="text-accent">{step.stage}</span> · Screen {i + 1} of {steps.length} · {source}
            </p>
            <h3 className="title-item mt-2 text-ink">{step.title}</h3>
            <p className="mt-1.5 text-support text-ink-soft">{step.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
