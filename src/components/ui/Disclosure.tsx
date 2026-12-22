"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

/** Native disclosure whose contents mount on first open, so nothing inside loads before it is wanted. */
export function Disclosure({ summary, children, className = "" }: { summary: string; children: React.ReactNode; className?: string }) {
  const [opened, setOpened] = useState(false);
  return (
    <details onToggle={(e) => e.currentTarget.open && setOpened(true)} className={`group rounded border border-line bg-card ${className}`}>
      <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-4 px-5 py-3 font-medium text-ink">
        {summary}
        <ChevronDown size={18} aria-hidden className="flex-none transition-transform duration-200 group-open:rotate-180" />
      </summary>
      {opened ? <div className="border-t border-line px-5 pb-3 pt-4">{children}</div> : null}
    </details>
  );
}
