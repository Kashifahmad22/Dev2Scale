import { ArrowRight } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import type { ServiceContent } from "@/content/services";
import { pillarStyles } from "@/lib/pillars";
import { cn } from "@/lib/utils";

type Item = { title: string; body: string };

/**
 * "What we deliver", composed to suit each service:
 * websites/ecommerce → annotated wireframe · automation → pipeline ·
 * ai-systems → large-type index · performance → plan & launch / run & improve.
 */
export function ServiceScope({ service }: { service: ServiceContent }) {
  const items = service.deliverables.items;
  switch (service.slug) {
    case "websites":
      return <Anatomy items={items} kind="page" />;
    case "ecommerce":
      return <Anatomy items={items} kind="store" />;
    case "automation":
      return <Pipeline items={items} />;
    case "ai-systems":
      return <IndexList items={items} accent={pillarStyles[service.pillar].text} />;
    case "performance-marketing":
      return <Phases items={items} />;
  }
}

/* ------------------------------ Annotated wireframe ------------------------- */

function Anatomy({ items, kind }: { items: Item[]; kind: "page" | "store" }) {
  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <Reveal className="hidden lg:col-span-5 lg:block">
        <div className="sticky top-[calc(var(--header-height)+2rem)]">
          {kind === "page" ? <PageWireframe /> : <StoreWireframe />}
          <p className="label mt-4 text-ink-muted">Illustration · numbers match the list</p>
        </div>
      </Reveal>
      <RevealGroup as="ol" className="lg:col-span-7">
        {items.map((d, i) => (
          <RevealItem as="li" key={d.title} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-ink/15 py-7 sm:grid-cols-[4rem_1fr]">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent font-mono text-xs font-medium text-white">
              {i + 1}
            </span>
            <div>
              <h3 className="title-item text-ink">{d.title}</h3>
              <p className="mt-2 text-body text-ink-soft">{d.body}</p>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </div>
  );
}

function Marker({ n, className }: { n: number; className: string }) {
  return (
    <span
      className={cn(
        "absolute z-10 flex h-6 w-6 items-center justify-center rounded-full bg-accent font-mono text-[0.625rem] font-medium text-white ring-4 ring-canvas",
        className,
      )}
    >
      {n}
    </span>
  );
}

function PageWireframe() {
  return (
    <div aria-hidden className="relative rounded-xl border bg-card p-5 shadow-soft">
      <Marker n={1} className="-left-3 top-14" />
      <Marker n={2} className="-right-3 top-6" />
      <Marker n={3} className="-right-3 top-[8.5rem]" />
      <Marker n={4} className="-left-3 bottom-[7.5rem]" />
      <Marker n={5} className="-right-3 bottom-[4.5rem]" />
      <Marker n={6} className="-left-3 bottom-5" />
      <div className="flex items-center justify-between border-b pb-3">
        <div className="h-2.5 w-14 rounded-sm bg-ink/80" />
        <div className="flex gap-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-1.5 w-7 rounded-sm bg-ink/15" />
          ))}
        </div>
      </div>
      <div className="space-y-2 py-6">
        <div className="h-3.5 w-[80%] rounded-sm bg-ink/85" />
        <div className="h-3.5 w-[55%] rounded-sm bg-ink/85" />
        <div className="h-1.5 w-[70%] rounded-sm bg-ink/10" />
        <div className="flex gap-2 pt-3">
          <div className="h-6 w-20 rounded-full bg-accent" />
          <div className="h-6 w-20 rounded-full border border-ink/20" />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2 border-t py-5">
        {[0, 1, 2].map((i) => (
          <div key={i} className="space-y-1.5 rounded-md bg-paper p-2.5">
            <div className="h-1.5 w-3/4 rounded-sm bg-ink/50" />
            <div className="h-1 w-full rounded-sm bg-ink/10" />
          </div>
        ))}
      </div>
      <div className="flex items-end gap-1 border-t py-5">
        {[40, 55, 35, 70, 60, 85].map((h, i) => (
          <div key={i} className="flex-1 rounded-sm bg-accent/25" style={{ height: `${h * 0.4}px` }} />
        ))}
      </div>
      <div className="flex items-center justify-between rounded-lg bg-night px-3 py-2.5">
        <div className="h-1.5 w-24 rounded-sm bg-white/40" />
        <div className="h-5 w-14 rounded-full bg-white" />
      </div>
    </div>
  );
}

function StoreWireframe() {
  return (
    <div aria-hidden className="relative rounded-xl border bg-card p-5 shadow-soft">
      <Marker n={1} className="-left-3 top-4" />
      <Marker n={2} className="-right-3 bottom-16" />
      <Marker n={3} className="-left-3 top-24" />
      <Marker n={4} className="-right-3 top-4" />
      <Marker n={5} className="-left-3 bottom-16" />
      <Marker n={6} className="-right-3 bottom-3" />
      <div className="flex items-center justify-between border-b pb-3">
        <div className="h-2.5 w-14 rounded-sm bg-ink/80" />
        <div className="flex items-center gap-2">
          <div className="h-5 w-24 rounded-full border border-ink/15" />
          <div className="h-5 w-5 rounded-full bg-ink" />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3 py-5">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={i}>
            <div className="aspect-square rounded-md bg-paper" />
            <div className="mt-1.5 h-1.5 w-3/4 rounded-sm bg-ink/50" />
            <div className="mt-1 h-1.5 w-1/3 rounded-sm bg-ink/20" />
          </div>
        ))}
      </div>
      <div className="space-y-2 rounded-lg border bg-canvas p-3">
        <div className="flex justify-between">
          <div className="h-1.5 w-20 rounded-sm bg-ink/40" />
          <div className="h-1.5 w-10 rounded-sm bg-ink/40" />
        </div>
        <div className="flex gap-1.5">
          {["UPI", "Card", "COD"].map((m) => (
            <span key={m} className="rounded border bg-card px-1.5 py-0.5 font-mono text-[0.5625rem] text-ink-muted">
              {m}
            </span>
          ))}
        </div>
        <div className="flex h-7 items-center justify-center rounded-full bg-accent text-[0.625rem] font-medium text-white">Checkout</div>
      </div>
      <div className="mt-3 flex items-center gap-2 rounded-lg bg-night px-3 py-2.5">
        <span className="h-1.5 w-1.5 rounded-full bg-success" />
        <div className="h-1.5 w-28 rounded-sm bg-white/40" />
      </div>
    </div>
  );
}

/* ---------------------------------- Pipeline -------------------------------- */

function Pipeline({ items }: { items: Item[] }) {
  return (
    <RevealGroup as="ol" className="grid gap-x-6 gap-y-4 sm:grid-cols-2 sm:gap-y-10 lg:grid-cols-3">
      {items.map((d, i) => {
        const num = String(i + 1).padStart(2, "0");
        return (
          <RevealItem as="li" key={d.title} className="relative grid grid-cols-[2.5rem_1fr] gap-3 sm:flex sm:flex-col sm:gap-0">
            {/* Mobile: number on a vertical rail */}
            <div className="relative flex justify-center sm:hidden">
              <span className="relative z-10 flex h-9 w-9 items-center justify-center rounded-lg bg-signal font-mono text-xs font-medium text-white">
                {num}
              </span>
              {i < items.length - 1 ? <span aria-hidden className="absolute bottom-[-1rem] top-9 w-px bg-signal/30" /> : null}
            </div>
            {/* Tablet/desktop: number with a connector to the next step */}
            <div className="hidden items-center gap-3 sm:flex">
              <span className="flex h-10 w-10 flex-none items-center justify-center rounded-lg bg-signal font-mono text-xs font-medium text-white">
                {num}
              </span>
              <span aria-hidden className="h-px flex-1 bg-signal/30" />
              {(i + 1) % 3 !== 0 && i < items.length - 1 ? (
                <ArrowRight aria-hidden size={16} className="hidden flex-none text-signal lg:block" />
              ) : (
                <span aria-hidden className="hidden h-2 w-2 flex-none rounded-full bg-signal/40 lg:block" />
              )}
            </div>
            <div className="flex-1 rounded-xl border bg-card p-5 sm:mt-5">
              <h3 className="title-item text-ink">{d.title}</h3>
              <p className="mt-2 text-support text-ink-soft">{d.body}</p>
            </div>
          </RevealItem>
        );
      })}
    </RevealGroup>
  );
}

/* ------------------------------- Large-type index --------------------------- */

function IndexList({ items, accent }: { items: Item[]; accent: string }) {
  return (
    <RevealGroup as="ol" className="border-b border-ink/15">
      {items.map((d, i) => (
        <RevealItem as="li" key={d.title} className="grid gap-3 border-t border-ink/15 py-7 sm:grid-cols-12 sm:gap-8 lg:py-9">
          <span className={cn("font-mono text-xs sm:col-span-1 sm:pt-3", accent)}>{String(i + 1).padStart(2, "0")}</span>
          <h3 className="font-display text-[clamp(1.625rem,1.2rem+1.4vw,2.5rem)] font-medium leading-[1.05] tracking-[-0.03em] text-ink sm:col-span-6">
            {d.title}
          </h3>
          <p className="text-body text-ink-soft sm:col-span-5 sm:pt-2">{d.body}</p>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}

/* ---------------------------------- Phases ---------------------------------- */

function Phases({ items }: { items: Item[] }) {
  const phases = [
    { name: "Plan & launch", note: "Before spend starts", items: items.slice(0, 3) },
    { name: "Run & improve", note: "Every month", items: items.slice(3) },
  ];
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {phases.map((phase, p) => (
        <Reveal key={phase.name} delay={p * 0.08}>
          <section className={cn("h-full rounded-xl p-6 sm:p-9", p === 0 ? "border bg-card" : "bg-night text-white")}>
            <div className="flex items-baseline justify-between gap-4">
              <h3 className={cn("font-display text-2xl font-semibold tracking-tight", p === 0 ? "text-ink" : "text-white")}>{phase.name}</h3>
              <p className={cn("label", p === 0 ? "text-ink-muted" : "text-white/55")}>{phase.note}</p>
            </div>
            <ol className="mt-8 space-y-6">
              {phase.items.map((d, i) => (
                <li key={d.title} className={cn("grid grid-cols-[2.5rem_1fr] gap-3 border-t pt-5", p === 1 && "border-line-dark")}>
                  <span className={cn("font-mono text-xs", p === 0 ? "text-accent" : "text-accent-bright")}>
                    {String(p * 3 + i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className={cn("title-item", p === 0 ? "text-ink" : "text-white")}>{d.title}</p>
                    <p className={cn("mt-2 text-support", p === 0 ? "text-ink-soft" : "text-white/70")}>{d.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </Reveal>
      ))}
    </div>
  );
}
