"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { homeGaps } from "@/data/home";
import { PILLAR_TO_SERVICE, sendPrefill } from "@/lib/prefill";
import { cn } from "@/lib/utils";

const NOT_SURE = "Not sure yet";

/**
 * The six gaps as choices, all visible at every width. Picking one starts the
 * enquiry form's message in the visitor's terms; they can edit everything.
 */
export function GapPicker({ index, className }: { index: string; className?: string }) {
  const [picked, setPicked] = useState<string | null>(null);

  function pick(label: string) {
    setPicked(label);
    const gap = homeGaps.find((g) => g.short === label);
    sendPrefill(
      gap
        ? { service: PILLAR_TO_SERVICE[gap.pillar], message: `Where we lose customers: ${gap.short.toLowerCase()}. ` }
        : { service: "Not sure yet", message: "We’re not sure where we lose customers, and we’d like help finding out. " },
    );
  }

  return (
    <fieldset className={cn("min-w-0", className)}>
      <legend className="text-sm font-medium text-white">
        <span aria-hidden className="mr-2 font-mono text-xs text-brand-orange">[{index}]</span>
        Which problem sounds like yours? <span className="font-normal text-white/65">(optional)</span>
      </legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {[...homeGaps.map((g) => g.short), NOT_SURE].map((label) => {
          const on = picked === label;
          return (
            <button
              key={label}
              type="button"
              aria-pressed={on}
              onClick={() => pick(label)}
              className={cn(
                "inline-flex min-h-11 items-center gap-1.5 rounded border px-3.5 text-sm transition-colors duration-200 sm:px-4",
                "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal-bright",
                on ? "border-white bg-white text-obsidian" : "border-white/25 text-white/85 hover:border-white/60 hover:text-white",
              )}
            >
              {on ? <Check size={14} strokeWidth={3} aria-hidden /> : null}
              {label}
            </button>
          );
        })}
      </div>
      <p className={cn("mt-2 text-sm text-white/70", !picked && "sr-only")} aria-live="polite">
        {picked ? "We’ve started your message. Add a line or two in your own words." : ""}
      </p>
    </fieldset>
  );
}
