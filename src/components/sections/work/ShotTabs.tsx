"use client";

import Image from "next/image";
import { useState } from "react";
import { FRAME } from "@/components/ui/DeviceFrame";
import type { Shot } from "@/data/work";
import { onTabListKeyDown } from "@/lib/tabs";
import { cn } from "@/lib/utils";

/**
 * Supporting screenshots of mixed shapes (desktop and phone), one
 * at a time in one frame, each whole and with its own caption.
 */
export function ShotTabs({
  id,
  label,
  tabs,
}: {
  id: string;
  label: string;
  tabs: { tab: string; shot: Shot }[];
}) {
  const [active, setActive] = useState(0);
  const { shot } = tabs[active];
  const tall = shot.height > shot.width;
  return (
    <div>
      <div
        role="tablist"
        aria-label={label}
        onKeyDown={(e) => onTabListKeyDown(e, active, setActive)}
        className="flex flex-wrap gap-2"
      >
        {tabs.map(({ tab }, i) => (
          <button
            key={tab}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${id}-panel`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={cn(
              "min-h-11 flex-none rounded border px-4 text-sm font-medium transition-colors duration-200",
              i === active
                ? "border-ink bg-ink text-obsidian"
                : "border-strong text-ink-soft hover:border-ink hover:text-ink",
            )}
          >
            {tab}
          </button>
        ))}
      </div>
      {/* Only the chosen shot is in the page: nothing hidden is downloaded or left empty. */}
      <figure
        role="tabpanel"
        id={`${id}-panel`}
        aria-labelledby={`${id}-tab-${active}`}
        className={cn(FRAME, "mt-4", tall && "w-fit")}
      >
        <Image
          key={shot.src}
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          sizes={tall ? "(min-width: 640px) 240px, 100vw" : "(min-width: 1024px) 870px, 100vw"}
          className={cn("block", tall ? "h-[28rem] w-auto" : "h-auto w-full")}
        />
        <figcaption className="border-t border-line px-4 py-3 text-sm text-ink-muted">
          {shot.caption}
        </figcaption>
      </figure>
    </div>
  );
}
