"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export interface ChapterLink {
  id: string;
  label: string;
}

/**
 * Chapter jump-nav for a case study: a list in the sticky sidebar on desktop,
 * a scrolling row on phones. Plain anchors, so it works without JavaScript;
 * the highlight is an enhancement.
 */
export function CaseNav({ chapters }: { chapters: ChapterLink[] }) {
  const [active, setActive] = useState(chapters[0]?.id);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      // A chapter is current while it crosses the band just below the header.
      { rootMargin: "-20% 0px -70% 0px" },
    );
    chapters.forEach((c) => {
      const el = document.getElementById(c.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [chapters]);

  return (
    <nav aria-label="Chapters">
      <ol className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:px-0 lg:block">
        {chapters.map((c, i) => {
          const on = c.id === active;
          return (
            <li key={c.id} className="flex-none">
              <a
                href={`#${c.id}`}
                aria-current={on ? "location" : undefined}
                className={cn(
                  "flex min-h-11 items-center gap-2.5 whitespace-nowrap text-sm font-medium transition-colors duration-200 max-lg:rounded-full max-lg:border max-lg:border-strong max-lg:px-4 lg:min-h-10 lg:border-l-2 lg:pl-4",
                  on ? "text-ink lg:border-accent" : "text-ink-muted hover:text-ink lg:border-ink/15",
                )}
              >
                <span className="font-mono text-xs text-ink-muted">{String(i + 1).padStart(2, "0")}</span>
                {c.label}
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
