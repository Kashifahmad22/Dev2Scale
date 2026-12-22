"use client";

import { useEffect, useRef, useState } from "react";
import { demoSystems } from "@/data/systems";
import { DualLensShowcase } from "@/components/story/DualLensShowcase";
import { SystemDiagramSlot } from "@/components/story/SystemDiagramSlot";
import { demoMeta, OPEN_DEMO_EVENT, type DemoId } from "@/data/demos";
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
 * Pass `ids` to show a subset; one id renders without tabs. `lens` adds the
 * customer view / "How it's wired" toggle. `?demo=<id>` opens that demo.
 */
export function InteractiveDemos({
  ids,
  tone = "dark",
  lens = false,
}: {
  ids?: DemoId[];
  tone?: "dark" | "light";
  lens?: boolean;
}) {
  const list = ids ? demoMeta.filter((d) => ids.includes(d.id)) : demoMeta;
  const [active, setActive] = useState<DemoId>(list[0].id);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const meta = list.find((d) => d.id === active) ?? list[0];
  const Widget = WIDGETS[meta.id];
  const dark = tone === "dark";

  useEffect(() => {
    const wanted = demoMeta.find((d) => d.id === new URLSearchParams(window.location.search).get("demo"));
    if (wanted && (!ids || ids.includes(wanted.id))) setActive(wanted.id);
    const onOpen = (e: Event) => setActive((e as CustomEvent<DemoId>).detail);
    window.addEventListener(OPEN_DEMO_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_DEMO_EVENT, onOpen);
    // Deep link read once on load; later requests on the same page arrive as events.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
        <div role="tablist" aria-label="Demonstrations" className="flex flex-wrap gap-2">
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
                <span className="font-mono text-xs opacity-80">{String(i + 1).padStart(2, "0")}</span>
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
        className={cn("grid gap-8 lg:grid-cols-12 lg:gap-12", list.length > 1 && "mt-8")}
      >
        <div className="min-w-0 lg:col-span-4">
          <h3 className={cn("text-display-sm", dark ? "text-white" : "text-ink")}>{meta.title}</h3>
          <p className={cn("mt-4 text-support", dark ? "text-white/70" : "text-ink-soft")}>{meta.summary}</p>
          <div className="mt-6">
            <TextLink href={meta.serviceHref} tone={dark ? "light" : "accent"}>
              How we build this · {meta.serviceLabel}
            </TextLink>
          </div>
        </div>
        <div className="min-w-0 lg:col-span-8">
          {lens ? (
            <DualLensShowcase
              key={meta.id}
              business={<Widget />}
              system={<SystemDiagramSlot diagram={demoSystems[meta.id]} dense />}
            />
          ) : (
            <Widget key={meta.id} />
          )}
        </div>
      </div>
    </div>
  );
}
