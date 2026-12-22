import Link from "next/link";
import { ArrowDown, ArrowUpRight, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

const STEPS = [
  { job: "Brings the right visitors", services: [{ label: "Performance Marketing", href: "/services/performance-marketing" }], bar: "bg-ember-bright" },
  {
    job: "Turns visits into enquiries and orders",
    services: [
      { label: "Websites", href: "/services/websites" },
      { label: "eCommerce", href: "/services/ecommerce" },
    ],
    bar: "bg-accent-bright",
  },
  { job: "Answers and books, day or night", services: [{ label: "AI Systems", href: "/services/ai-systems" }], bar: "bg-signal-bright" },
  { job: "Records, routes and follows up", services: [{ label: "Automation", href: "/services/automation" }], bar: "bg-signal-bright" },
];

/** /services hero: the five services as one loop, each step feeding the next. */
export function EcosystemDiagram() {
  return (
    <figure className="rounded-2xl bg-night p-5 text-white shadow-lift sm:p-6">
      <figcaption className="text-sm font-medium text-white/75">How the five services connect</figcaption>
      <ol className="mt-4">
        {STEPS.map((s, i) => (
          <li key={s.job}>
            {i > 0 ? <ArrowDown size={14} aria-hidden className="my-1.5 ml-5 text-white/50" /> : null}
            <div className="relative rounded-lg border border-white/15 bg-night-soft py-2.5 pl-5 pr-3">
              <span aria-hidden className={cn("absolute inset-y-2.5 left-0 w-[3px] rounded-r", s.bar)} />
              <p className="text-sm text-white/75">{s.job}</p>
              <p className="flex flex-wrap gap-x-5">
                {s.services.map((l) => (
                  <Link key={l.href} href={l.href} className="inline-flex min-h-8 items-center gap-1 font-display text-lg font-semibold tracking-[-0.015em] hover:text-signal-bright">
                    {l.label} <ArrowUpRight size={14} aria-hidden className="text-white/60" />
                  </Link>
                ))}
              </p>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-4 flex items-start gap-2.5 border-t border-white/10 pt-4 text-sm text-white/80">
        <RotateCcw size={15} aria-hidden className="mt-0.5 flex-none text-ember-bright" />
        What sold goes back to the campaign, so the next budget follows real customers.
      </p>
    </figure>
  );
}
