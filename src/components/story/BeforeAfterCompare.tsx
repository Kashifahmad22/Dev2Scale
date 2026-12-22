"use client";

import Image from "next/image";
import { useState } from "react";
import type { Comparison } from "@/data/media";

/**
 * Before and after, from real material only: two screenshots under a
 * draggable divider (a native range input, so keyboard and touch work), or
 * the steps of a manual workflow beside the system that replaced it.
 * Null when there is nothing to compare.
 */
export function BeforeAfterCompare({ comparison, className }: { comparison: Comparison | null; className?: string }) {
  const [split, setSplit] = useState(50);
  if (!comparison) return null;
  const { title, note } = comparison;

  return (
    <figure className={className}>
      <figcaption className="title-item text-ink">{title}</figcaption>
      {comparison.kind === "screens" ? (
        <div className="relative mt-4 overflow-hidden rounded-xl border border-ink/10 focus-within:ring-2 focus-within:ring-accent">
          <Image
            src={comparison.after.src}
            alt={`After: ${comparison.after.alt}`}
            width={comparison.after.width}
            height={comparison.after.height}
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="block h-auto w-full"
          />
          <Image
            src={comparison.before.src}
            alt={`Before: ${comparison.before.alt}`}
            width={comparison.before.width}
            height={comparison.before.height}
            sizes="(min-width: 1024px) 60vw, 100vw"
            style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
            className="absolute inset-0 h-full w-full object-cover object-top"
          />
          <span aria-hidden style={{ left: `${split}%` }} className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow" />
          <input
            type="range"
            min={0}
            max={100}
            value={split}
            onChange={(e) => setSplit(Number(e.target.value))}
            aria-label="Compare before and after"
            className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
          />
        </div>
      ) : (
        <div className="mt-4 grid gap-px overflow-hidden rounded-xl border border-ink/10 bg-ink/10 sm:grid-cols-2">
          <Steps label="Before" steps={comparison.before} muted />
          <Steps label="After" steps={comparison.after} />
        </div>
      )}
      {note ? <p className="mt-3 text-sm text-ink-muted">{note}</p> : null}
    </figure>
  );
}

function Steps({ label, steps, muted = false }: { label: string; steps: string[]; muted?: boolean }) {
  return (
    <div className="bg-card p-5 sm:p-6">
      <p className={muted ? "text-sm font-semibold text-danger" : "text-sm font-semibold text-signal"}>
        {label}
      </p>
      <ol className="mt-3 space-y-2.5">
        {steps.map((s, i) => (
          <li key={s} className="flex gap-3 text-support text-ink-soft">
            <span className="font-mono text-xs leading-6 text-ink-muted">{i + 1}</span>
            {s}
          </li>
        ))}
      </ol>
    </div>
  );
}
