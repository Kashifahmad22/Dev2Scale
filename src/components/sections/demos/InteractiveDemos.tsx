"use client";

import { useRef, useState } from "react";
import { demoMeta, type DemoId } from "@/content/demos";
import { TextLink } from "@/components/ui/Button";
import { ReceptionistDemo } from "@/components/sections/demos/ReceptionistDemo";
import { WhatsAppDemo } from "@/components/sections/demos/WhatsAppDemo";
import { FollowUpDemo } from "@/components/sections/demos/FollowUpDemo";
import { CrmDemo } from "@/components/sections/demos/CrmDemo";
import { cn } from "@/lib/utils";

const WIDGETS: Record<DemoId, () => JSX.Element> = {
  receptionist: ReceptionistDemo,
  whatsapp: WhatsAppDemo,
  "follow-up": FollowUpDemo,
  crm: CrmDemo,
};

/**
 * Tabbed interactive demonstrations (WAI-ARIA tabs pattern with arrow keys).
 * Pass `ids` to show a subset (service pages); one id renders without tabs.
 */
export function InteractiveDemos({ ids, tone = "dark" }: { ids?: DemoId[]; tone?: "dark" | "light" }) {
  const list = ids ? demoMeta.filter((d) => ids.includes(d.id)) : demoMeta;
  const [active, setActive] = useState<DemoId>(list[0].id);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const meta = list.find((d) => d.id === active) ?? list[0];
  const Widget = WIDGETS[meta.id];
  const dark = tone === "dark";

  function onKeyDown(e: React.KeyboardEvent, index: number) {
    const keys = ["ArrowRight", "ArrowLeft", "Home", "End"];
    if (!keys.includes(e.key)) return;
    e.preventDefault();
    const next =
      e.key === "Home" ? 0 : e.key === "End" ? list.length - 1 : (index + (e.key === "ArrowRight" ? 1 : -1) + list.length) % list.length;
    setActive(list[next].id);
    tabs.current[next]?.focus();
  }

  return (
    <div>
      {list.length > 1 ? (
        <div role="tablist" aria-label="Demonstrations" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0">
          {list.map((d, i) => {
            const selected = d.id === active;
            return (
              <button
                key={d.id}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                role="tab"
                id={`demo-tab-${d.id}`}
                aria-selected={selected}
                aria-controls={`demo-panel-${d.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(d.id)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={cn(
                  "flex flex-none items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition-colors",
                  dark
                    ? selected
                      ? "border-white bg-white text-ink"
                      : "border-white/20 text-white/70 hover:border-white/50 hover:text-white"
                    : selected
                      ? "border-ink bg-ink text-white"
                      : "border-strong text-ink-soft hover:border-ink hover:text-ink",
                )}
              >
                <span className="font-mono text-[0.6875rem] opacity-80">{String(i + 1).padStart(2, "0")}</span>
                {d.tab}
              </button>
            );
          })}
        </div>
      ) : null}

      <div
        role={list.length > 1 ? "tabpanel" : undefined}
        id={`demo-panel-${meta.id}`}
        aria-labelledby={list.length > 1 ? `demo-tab-${meta.id}` : undefined}
        className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-12"
      >
        <div className="lg:col-span-4">
          <h3 className={cn("text-display-sm", dark ? "text-white" : "text-ink")}>{meta.title}</h3>
          <p className={cn("mt-4 text-[0.9375rem] leading-relaxed", dark ? "text-white/70" : "text-ink-soft")}>{meta.summary}</p>
          <div className="mt-6">
            <TextLink href={meta.serviceHref} tone={dark ? "light" : "accent"}>
              How we build this · {meta.serviceLabel}
            </TextLink>
          </div>
        </div>
        <div className="lg:col-span-8">
          <Widget key={meta.id} />
        </div>
      </div>
    </div>
  );
}
