"use client";

import { useId, useState } from "react";
import { onTabListKeyDown } from "@/lib/tabs";
import { cn } from "@/lib/utils";

type Lens = "business" | "system";

const LENSES: { id: Lens; label: string }[] = [
  { id: "business", label: "What the customer sees" },
  { id: "system", label: "How it’s wired (for technical teams)" },
];

/** Segmented control; the two labels stack on phones. */
function LensToggle({
  lens,
  onChange,
  controls,
  className,
}: {
  lens: Lens;
  onChange: (lens: Lens) => void;
  /** Id prefix of the panels: `${controls}-business` and `${controls}-system`. */
  controls: string;
  className?: string;
}) {
  const active = LENSES.findIndex((l) => l.id === lens);
  return (
    <div
      role="tablist"
      aria-label="Choose a view"
      onKeyDown={(e) => onTabListKeyDown(e, active, (i) => onChange(LENSES[i].id))}
      className={cn("flex flex-col divide-y divide-white/20 overflow-hidden rounded border border-white/20 sm:inline-flex sm:flex-row sm:divide-x sm:divide-y-0", className)}
    >
      {LENSES.map((l) => (
        <button
          key={l.id}
          type="button"
          role="tab"
          id={`${controls}-${l.id}-tab`}
          aria-selected={l.id === lens}
          aria-controls={`${controls}-${l.id}`}
          tabIndex={l.id === lens ? 0 : -1}
          onClick={() => onChange(l.id)}
          className={cn(
            "min-h-11 px-4 text-sm font-medium transition-colors duration-200",
            l.id === lens ? "bg-white text-obsidian" : "text-white/75 hover:text-white",
          )}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}

/**
 * One system, two readings: what the customer sees, and how it is wired.
 * The business view stays mounted (hidden) so a half-finished demo survives a
 * look at the architecture.
 */
export function DualLensShowcase({
  business,
  system,
  className,
}: {
  business: React.ReactNode;
  system: React.ReactNode;
  className?: string;
}) {
  const id = useId();
  const [lens, setLens] = useState<Lens>("business");
  return (
    <div className={className}>
      <LensToggle lens={lens} onChange={setLens} controls={id} className="mb-4" />
      <div role="tabpanel" id={`${id}-business`} aria-labelledby={`${id}-business-tab`} hidden={lens !== "business"}>
        {business}
      </div>
      <div role="tabpanel" id={`${id}-system`} aria-labelledby={`${id}-system-tab`} hidden={lens !== "system"}>
        {system}
      </div>
    </div>
  );
}
