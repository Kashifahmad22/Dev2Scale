import { Globe, Megaphone, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * About-page illustration: the three parts of a business that usually work
 * alone (site, inbox, ad account), joined into one record of each customer.
 * Decorative — the caller labels it.
 */

const PARTS = [
  { icon: Globe, name: "Website", before: "Built once, rarely updated", bar: "bg-accent-bright" },
  { icon: MessageCircle, name: "WhatsApp & inbox", before: "Answered when someone is free", bar: "bg-signal-bright" },
  { icon: Megaphone, name: "Ad account", before: "Judged on clicks and reach", bar: "bg-ember-bright" },
];

export function ConnectedParts({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("theme-dark overflow-hidden rounded border border-line bg-card", className)}>
      <ul className="divide-y divide-line">
        {PARTS.map((p) => {
          const Icon = p.icon;
          return (
            <li key={p.name} className="relative flex items-center gap-4 px-5 py-4">
              <span className={cn("absolute inset-y-0 left-0 w-[3px]", p.bar)} />
              <Icon size={20} className="flex-none text-ink-soft" />
              <span className="min-w-0">
                <span className="block text-base font-semibold text-ink">{p.name}</span>
                <span className="block text-sm text-ink-muted line-through decoration-ink/40">{p.before}</span>
              </span>
            </li>
          );
        })}
      </ul>
      <div className="border-t border-line bg-[radial-gradient(80%_140%_at_0%_100%,rgba(250,90,30,0.18),transparent),radial-gradient(80%_140%_at_100%_0%,rgba(7,87,242,0.3),transparent)] p-5">
        <p className="label text-signal">Connected</p>
        <p className="mt-2 text-lg font-medium leading-snug text-ink">
          One record of every customer — from the ad they saw to the reply they got and the sale.
        </p>
      </div>
    </div>
  );
}
