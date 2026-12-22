"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { journeyGaps } from "@/data/journey";
import { PILLAR_TO_SERVICE, sendPrefill } from "@/lib/prefill";
import { cn } from "@/lib/utils";

const NOT_SURE = "Not sure where it leaks";

/**
 * The six gaps return as choices. Picking one pre-fills
 * the enquiry form's support type and starts the challenge in the visitor's
 * terms; they can edit everything.
 */
export function GapPicker() {
  const [picked, setPicked] = useState<string | null>(null);

  function pick(title: string) {
    setPicked(title);
    const gap = journeyGaps.find((g) => g.problem.title === title);
    sendPrefill(
      gap
        ? { service: PILLAR_TO_SERVICE[gap.problem.fix], message: `Where we lose customers: ${gap.problem.title.toLowerCase()}. ` }
        : { service: "Not sure yet", message: "We’re not sure where we lose customers — we’d like help finding out. " },
    );
  }

  return (
    <fieldset className="min-w-0">
      <legend className="text-support font-medium text-white">
        Which gap sounds like your business?
      </legend>
      <div className="no-scrollbar -mx-5 mt-3 flex gap-2 overflow-x-auto px-5 py-0.5 sm:mx-0 sm:flex-wrap sm:px-0">
        {[...journeyGaps.map((g) => g.problem.title), NOT_SURE].map((title, i) => {
          const on = picked === title;
          return (
            <button
              key={title}
              type="button"
              aria-pressed={on}
              onClick={() => pick(title)}
              className={cn(
                "inline-flex min-h-[2.75rem] flex-none items-center gap-2 rounded-full border px-4 text-sm transition-colors duration-200",
                "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal-bright",
                on
                  ? "border-white bg-white text-ink"
                  : "border-white/20 text-white/80 hover:border-white/50 hover:text-white",
              )}
            >
              {on ? (
                <Check size={14} strokeWidth={3} aria-hidden />
              ) : i < journeyGaps.length ? (
                <span aria-hidden className="font-mono text-xs text-danger-bright">
                  {String(i + 1).padStart(2, "0")}
                </span>
              ) : null}
              {title}
            </button>
          );
        })}
      </div>
      <p className="mt-2 text-sm text-white/70" aria-live="polite">
        {picked ? "We’ve started your message — add a line or two in your own words." : "Pick one to start your message, or just write to us."}
      </p>
      {picked ? (
        <a
          href="#field-message"
          className="mt-3 inline-flex min-h-[2.75rem] items-center text-sm font-medium text-signal-bright underline-offset-4 hover:underline lg:hidden"
        >
          Continue to your message ↓
        </a>
      ) : null}
    </fieldset>
  );
}
