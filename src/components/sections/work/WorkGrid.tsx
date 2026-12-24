"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CardMedia, StatusTag } from "@/components/ui/DeviceFrame";
import { workFilters, type WorkCard, type WorkFilter } from "@/data/work";
import { cn } from "@/lib/utils";

type Filter = "All" | WorkFilter;

/**
 * Filterable two-column portfolio. Every card carries its evidence note, and
 * prototypes keep a dashed frame so they never read as client work.
 */
export function WorkGrid({ cards }: { cards: WorkCard[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const shown = cards.filter((c) => filter === "All" || c.filters.includes(filter));

  // Text-only cards take a full row, so they never stretch beside a tall one.
  const withShots = shown.filter((c) => c.shots);

  return (
    <div>
      <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
        {(["All", ...workFilters] as Filter[]).map((f) => {
          const on = f === filter;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(f)}
              className={cn(
                "min-h-11 flex-none rounded border px-4 text-sm font-medium transition-colors duration-200",
                on ? "border-ink bg-ink text-obsidian" : "border-strong text-ink hover:border-ink",
              )}
            >
              {f}
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        {shown.length} {shown.length === 1 ? "project" : "projects"} shown
      </p>

      <ul className="mt-6 grid gap-5 lg:grid-cols-2 lg:gap-6">
        {shown.map((c) => (
          <Card key={c.project.slug} card={c} wide={shown.length > 1 && (!c.shots || (withShots.length % 2 === 1 && c === withShots[0]))} />
        ))}
      </ul>
    </div>
  );
}

function Card({ card, wide }: { card: WorkCard; wide: boolean }) {
  const { project: p, shots, figure, note, external } = card;
  const prototype = p.status === "prototype";
  return (
    <li
      className={cn(
        "group relative flex flex-col overflow-hidden rounded border bg-card transition-colors duration-200 hover:border-ink/40",
        prototype ? "border-dashed border-ink/35" : "border-line",
        wide && "lg:col-span-2",
        wide && shots && "lg:flex-row",
      )}
    >
      {shots ? (
        <CardMedia shots={shots} className={wide ? "lg:aspect-auto lg:w-[58%] lg:border-b-0 lg:border-r" : undefined} />
      ) : null}
      <div className="flex flex-1 flex-col p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-ink-muted">{p.category}</p>
          <StatusTag status={p.status} />
        </div>
        <h2 className="mt-3 font-display text-display-sm font-semibold text-ink">
          <Link href={p.href} className="after:absolute after:inset-0">
            {p.client}
          </Link>
        </h2>
        <p className="mt-2 text-body text-ink">{p.headline}</p>
        {figure ? (
          <div className="mt-4 flex items-start gap-4 border-t border-line pt-4">
            <p className="font-display text-4xl font-semibold leading-none tracking-[-0.04em] text-ink">{figure.value}</p>
            <p className="text-support text-ink">{figure.sentence}</p>
          </div>
        ) : null}
        <p className="mt-3 text-sm leading-relaxed text-ink-muted">{note}</p>
        <div className="mt-auto flex min-h-[3.75rem] flex-wrap items-center gap-x-6 gap-y-1 pt-4 text-support font-medium">
          <span aria-hidden className="inline-flex items-center gap-1.5 text-accent">
            {card.link} <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5" />
          </span>
          {external ? (
            <a href={external.href} target="_blank" rel="noopener noreferrer" className="relative z-10 inline-flex min-h-11 items-center gap-1 text-ink hover:text-accent">
              {external.label} <ArrowUpRight size={14} aria-hidden />
            </a>
          ) : null}
        </div>
      </div>
    </li>
  );
}
