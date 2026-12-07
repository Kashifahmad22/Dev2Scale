"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

export interface AccordionItem {
  question: string;
  answer: string;
}

/**
 * Single-open disclosure list. Native buttons with aria-expanded/controls;
 * height animates with a CSS grid-rows transition (no JS measurement).
 */
export function Accordion({
  items,
  defaultOpen = 0,
  className,
}: {
  items: AccordionItem[];
  defaultOpen?: number | null;
  className?: string;
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const baseId = useId();

  return (
    <div className={cn("border-t", className)}>
      {items.map((item, i) => {
        const isOpen = open === i;
        const buttonId = `${baseId}-q-${i}`;
        const panelId = `${baseId}-a-${i}`;
        return (
          <div key={item.question} className="border-b">
            <h3 className="font-sans text-base font-medium sm:text-lg">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-start justify-between gap-6 py-5 text-left text-ink transition-colors hover:text-accent sm:py-6"
              >
                <span>{item.question}</span>
                <span
                  aria-hidden
                  className={cn(
                    "mt-0.5 flex h-7 w-7 flex-none items-center justify-center rounded-full border transition-all duration-300 ease-clean",
                    isOpen ? "rotate-45 border-accent bg-accent text-white" : "border-strong text-ink-soft group-hover:border-accent",
                  )}
                >
                  <Plus size={15} />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={cn(
                "grid transition-[grid-template-rows] duration-300 ease-clean",
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              {/* Answers are plain text (nothing focusable), so aria-hidden suffices when closed. */}
              <div className="overflow-hidden" aria-hidden={!isOpen}>
                <p className="max-w-prose pb-6 pr-10 text-[0.9375rem] leading-relaxed text-ink-soft">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
