"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { BrowserFrame } from "@/components/ui/DeviceFrame";
import type { Shot } from "@/content/work";
import { cn } from "@/lib/utils";

export interface WalkthroughStep {
  id: string;
  stage: string;
  title: string;
  body: string;
  shot: Shot;
}

/**
 * A case-study walkthrough of real screens. Desktop: the text steps scroll
 * past a sticky browser frame that cross-fades to the matching screenshot.
 * Mobile: each step carries its own screenshot. Reduced motion: the swap is
 * instant (motion-reduce). No scroll-jacking — the page scrolls normally.
 */
export function ScreenWalkthrough({ steps, url }: { steps: WalkthroughStep[]; url: string }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const ratio = `${steps[0].shot.width} / ${steps[0].shot.height}`;

  return (
    <div className="lg:grid lg:grid-cols-12 lg:gap-12">
      <ol className="lg:col-span-5">
        {steps.map((step, i) => (
          <li
            key={step.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            data-index={i}
            className={cn(
              "border-t py-10 transition-colors duration-300 motion-reduce:transition-none lg:flex lg:min-h-[72vh] lg:flex-col lg:justify-center lg:py-0",
              // Current step: accent rule + full-ink heading. Others stay readable (≥4.5:1) — no opacity fade.
              i === active ? "border-ink/15 lg:border-accent" : "border-ink/15",
            )}
          >
            <p className="flex items-center gap-3 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-ink-muted">
              <span className="text-accent">{String(i + 1).padStart(2, "0")}</span>
              <span aria-hidden className="h-px w-6 bg-ink/20" />
              Journey stage: {step.stage}
            </p>
            <h3
              className={cn(
                "mt-4 font-display text-[clamp(1.5rem,1.1rem+1.3vw,2.25rem)] font-semibold leading-tight tracking-[-0.02em] text-ink transition-colors duration-300",
                i !== active && "lg:text-ink-muted",
              )}
            >
              {step.title}
            </h3>
            <p className="mt-4 max-w-[34rem] text-body text-ink-soft">{step.body}</p>
            <BrowserFrame shot={step.shot} url={url} className="mt-8 lg:hidden" sizes="100vw" />
          </li>
        ))}
      </ol>

      <div className="hidden lg:col-span-7 lg:block">
        <div className="sticky top-[calc(var(--header-height)+3rem)]">
          <div className="overflow-hidden rounded-xl border border-ink/10 bg-card shadow-soft">
            <div className="flex h-9 items-center gap-3 border-b border-ink/10 bg-paper/70 px-3" aria-hidden>
              <span className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
              </span>
              <span className="mx-auto rounded-md bg-card px-3 py-0.5 font-mono text-[0.6875rem] text-ink-muted">{url}</span>
              <span className="w-[2.6rem]" />
            </div>
            <div className="relative" style={{ aspectRatio: ratio }}>
              {steps.map((step, i) => (
                <Image
                  key={step.id}
                  src={step.shot.src}
                  alt={i === active ? step.shot.alt : ""}
                  aria-hidden={i !== active}
                  fill
                  sizes="(min-width: 1024px) 58vw, 1px"
                  className={cn(
                    "object-cover object-top transition-opacity duration-500 ease-clean motion-reduce:transition-none",
                    i === active ? "opacity-100" : "opacity-0",
                  )}
                />
              ))}
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between gap-4 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-ink-muted">
            <span>
              Screen {active + 1} of {steps.length} · live site, captured Dec 2026
            </span>
            <span className="flex gap-1.5" aria-hidden>
              {steps.map((s, i) => (
                <span key={s.id} className={cn("h-1 w-5 rounded-full transition-colors", i === active ? "bg-accent" : "bg-ink/15")} />
              ))}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
