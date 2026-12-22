"use client";

import { useId, useState } from "react";
import { onTabListKeyDown } from "@/lib/tabs";
import { cn } from "@/lib/utils";

export type Lens = "business" | "system";

const LENSES: { id: Lens; label: string }[] = [
  { id: "business", label: "Business View" },
  { id: "system", label: "System Architecture" },
];

/** The segmented control on its own, for hosts that render the panels themselves. */
export function LensToggle({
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
      className={cn("inline-flex rounded-full border border-white/20 bg-night p-1", className)}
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
            "min-h-10 whitespace-nowrap rounded-full px-4 text-sm max-[359px]:px-2.5 font-medium transition-colors duration-200",
            l.id === lens ? "bg-white text-ink" : "text-white/75 hover:text-white",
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
