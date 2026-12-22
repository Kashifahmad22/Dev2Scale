"use client";

import { useState } from "react";
import { TextLink } from "@/components/ui/Button";
import { demoMeta, OPEN_DEMO_EVENT } from "@/data/demos";
import { industries } from "@/data/home";
import { cn } from "@/lib/utils";

const ALL = "All";

/** Who we help. Pills narrow the list to one kind of business. */
export function Industries() {
  const [filter, setFilter] = useState(ALL);
  const shown = industries.filter((ind) => filter === ALL || ind.name === filter);

  return (
    <div>
      <div role="group" aria-label="Filter by industry" className="flex flex-wrap gap-2">
        {[ALL, ...industries.map((ind) => ind.name)].map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={name === filter}
            onClick={() => setFilter(name)}
            className={cn(
              "min-h-11 rounded-full border px-4 text-sm font-medium transition-colors duration-200",
              name === filter ? "border-ink bg-ink text-white" : "border-strong text-ink hover:border-ink",
            )}
          >
            {name}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {filter === ALL ? "All industries shown" : `Showing ${filter}`}
      </p>
      <ul className={cn("mt-6 grid gap-x-12", shown.length > 1 && "sm:grid-cols-2 lg:grid-cols-3")}>
        {shown.map((ind) => {
          const demo = demoMeta.find((d) => d.id === ind.demo);
          return (
            <li key={ind.name} className="border-t border-ink/15 pb-6 pt-4 sm:pb-8 sm:pt-5">
              <h3 className="font-display text-[1.5rem] font-medium leading-tight tracking-[-0.025em] text-ink sm:text-[1.75rem]">
                {ind.name}
              </h3>
              <p className="mt-2 max-w-2xl text-support text-ink-soft">{ind.need}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                <span className="font-medium text-ink">Often starts with: </span>
                {ind.typical.join(" · ")}
              </p>
              {shown.length === 1 ? (
                <p className="mt-4 flex flex-wrap gap-x-7 gap-y-1">
                  {demo ? (
                    <a
                      href="#demos"
                      onClick={() => window.dispatchEvent(new CustomEvent(OPEN_DEMO_EVENT, { detail: demo.id }))}
                      className="inline-flex min-h-11 items-center font-medium text-accent underline-offset-4 hover:underline"
                    >
                      Try the demo: {demo.tab}
                    </a>
                  ) : null}
                  <TextLink href={ind.service.href}>See the service: {ind.service.label}</TextLink>
                </p>
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
