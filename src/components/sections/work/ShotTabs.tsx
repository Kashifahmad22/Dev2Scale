"use client";

import Image from "next/image";
import { useState } from "react";
import type { Shot } from "@/data/work";
import { onTabListKeyDown } from "@/lib/tabs";
import { cn } from "@/lib/utils";

/**
 * Supporting screenshots of mixed shapes (desktop and phone) in one fixed
 * stage. Each keeps its full frame and its own caption, caveats included.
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
  return (
    <div>
      <div
        role="tablist"
        aria-label={label}
        onKeyDown={(e) => onTabListKeyDown(e, active, setActive)}
        className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 py-0.5 sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {tabs.map(({ tab }, i) => (
          <button
            key={tab}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${id}-panel-${i}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={cn(
              "min-h-11 flex-none rounded-full border px-4 text-sm font-medium transition-colors duration-200",
              i === active
                ? "border-ink bg-ink text-white"
                : "border-strong text-ink-soft hover:border-ink hover:text-ink",
            )}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className="mt-4 grid">
        {tabs.map(({ tab, shot }, i) => (
          <figure
            key={tab}
            role="tabpanel"
            id={`${id}-panel-${i}`}
            aria-labelledby={`${id}-tab-${i}`}
            className={cn("[grid-area:1/1]", i !== active && "invisible")}
          >
            <div className="relative h-60 rounded-xl border border-line bg-paper sm:h-[25rem]">
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                loading="lazy"
                sizes="(min-width: 1024px) 860px, 100vw"
                className="object-contain p-3 sm:p-5"
              />
            </div>
            <figcaption className="mt-2.5 text-sm text-ink-muted">
              {shot.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
