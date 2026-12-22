import Link from "next/link";
import { ArrowUpRight, RotateCcw } from "lucide-react";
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
    <figure className="overflow-hidden rounded border border-line-dark bg-night-soft text-white">
      <figcaption className="border-b border-line-dark px-5 py-3.5 text-sm font-medium text-white/75">How the five services connect</figcaption>
      <ol className="divide-y divide-line-dark">
        {STEPS.map((s) => (
          <li key={s.job}>
            <div className="relative px-5 py-3.5">
              <span aria-hidden className={cn("absolute inset-y-0 left-0 w-[3px]", s.bar)} />
              <p className="text-sm text-white/75">{s.job}</p>
              <p className="flex flex-wrap gap-x-5">
                {s.services.map((l) => (
                  <Link key={l.href} href={l.href} className="inline-flex min-h-11 items-center lg:min-h-8 gap-1 font-display text-lg font-semibold tracking-[-0.015em] hover:text-signal-bright">
                    {l.label} <ArrowUpRight size={14} aria-hidden className="text-white/60" />
                  </Link>
                ))}
              </p>
            </div>
          </li>
        ))}
      </ol>
      <p className="flex items-start gap-2.5 border-t border-line-dark px-5 py-4 text-sm text-white/80">
        <RotateCcw size={15} aria-hidden className="mt-0.5 flex-none text-ember-bright" />
        What sold goes back to the campaign, so the next budget follows real customers.
      </p>
    </figure>
  );
}
