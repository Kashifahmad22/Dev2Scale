"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { StatusTag } from "@/components/ui/DeviceFrame";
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

  return (
    <div>
      <div role="group" aria-label="Filter projects" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 py-0.5 sm:mx-0 sm:flex-wrap sm:px-0">
        {(["All", ...workFilters] as Filter[]).map((f) => {
          const on = f === filter;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(f)}
              className={cn(
                "min-h-11 flex-none rounded-full border px-4 text-sm font-medium transition-colors duration-200",
                on ? "border-ink bg-ink text-white" : "border-strong text-ink hover:border-ink",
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
          <Card key={c.project.slug} card={c} wide={shown.length % 2 === 1 && c === shown[0] && shown.length > 1} />
        ))}
      </ul>
    </div>
  );
}

function Card({ card, wide }: { card: WorkCard; wide: boolean }) {
  const { project: p, shot, portrait, figure, note, external } = card;
  const prototype = p.status === "prototype";
  return (
    <li
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border bg-card transition-colors duration-200 hover:border-ink/40",
        prototype ? "border-dashed border-ink/35" : "border-line shadow-soft",
        wide && shot && "lg:col-span-2 lg:flex-row",
      )}
    >
      {shot ? (
        <div className={cn("relative h-48 flex-none overflow-hidden sm:h-72", portrait ? "bg-night" : "bg-paper", wide && "lg:h-auto lg:min-h-[21rem] lg:w-[58%]")}>
          {portrait ? (
            <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes="280px" className="mx-auto mt-6 h-auto w-[50%] max-w-[17rem] rounded-t-xl ring-1 ring-white/15" />
          ) : (
            <Image src={shot.src} alt={shot.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-top" />
          )}
        </div>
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
        <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-1 pt-4 text-support font-medium">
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
