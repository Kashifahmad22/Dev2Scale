import { Globe, Megaphone, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * About-page illustration: the three parts of a business that usually work
 * alone (site, inbox, ad account), joined into one record of each customer.
 * Decorative — the caller labels it.
 */

const PARTS = [
  { icon: Globe, name: "Website", before: "Built once, rarely updated", bar: "bg-accent" },
  { icon: MessageCircle, name: "WhatsApp & inbox", before: "Answered when someone is free", bar: "bg-signal" },
  { icon: Megaphone, name: "Ad account", before: "Judged on clicks and reach", bar: "bg-ink" },
];

export function ConnectedParts({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("relative", className)}>
      <ul className="grid gap-3">
        {PARTS.map((p) => {
          const Icon = p.icon;
          return (
            <li key={p.name} className="relative flex items-center gap-3.5 rounded-xl border border-line bg-card px-4 py-3.5 shadow-soft sm:mr-16">
              <span className={cn("absolute inset-y-3 left-0 w-[3px] rounded-r", p.bar)} />
              <span className="flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-paper text-ink">
                <Icon size={17} />
              </span>
              <span className="min-w-0">
                <span className="block text-[0.9375rem] font-semibold text-ink">{p.name}</span>
                <span className="block text-xs text-ink-muted line-through decoration-ink/30">{p.before}</span>
              </span>
            </li>
          );
        })}
      </ul>
      <div className="mx-auto my-3 h-8 w-px bg-ink/25 sm:ml-[calc(50%-2rem)]" />
      <div className="rounded-xl border border-brand-sky/40 bg-[#081634] p-4 text-white sm:ml-16">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-signal-bright">Connected</p>
        <p className="mt-1.5 text-[0.9375rem] font-medium leading-snug">
          One record of every customer — from the ad they saw to the reply they got and the sale.
        </p>
      </div>
    </div>
  );
}
