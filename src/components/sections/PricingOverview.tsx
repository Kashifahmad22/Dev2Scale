import Link from "next/link";
import { Spotlight } from "@/components/motion/Spotlight";
import { ArrowUpRight } from "lucide-react";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import {
  customAutomationOffer,
  performancePackages,
  websitePackages,
} from "@/content/agency";

const site = websitePackages.find((p) => p.id === "digital-presence")!;
const store = websitePackages.find((p) => p.id === "ecommerce-growth")!;
const ads = performancePackages.find((p) => p.id === "performance-launch")!;

const rows = [
  {
    service: "Websites",
    price: `From ${site.price.split("–")[0]}`,
    basis: "One-time project fee",
    note: "Three packages up to ₹30,000. Paid 50 / 30 / 20 across milestones.",
    href: "/services/websites",
  },
  {
    service: "eCommerce stores",
    price: store.price,
    basis: "One-time project fee",
    note: "Platform subscriptions, apps and gateway charges billed separately.",
    href: "/services/ecommerce",
  },
  {
    service: "Performance marketing",
    price: `From ${ads.price.split("–")[0]}/mo`,
    basis: "Monthly management fee",
    note: "Advertising spend is separate and paid from your own ad account.",
    href: "/services/performance-marketing",
  },
  {
    service: "Automation & AI systems",
    price: customAutomationOffer.price,
    basis: "Project quote after scoping",
    note: "Fixed project fee in the proposal. AI / messaging usage billed to your accounts.",
    href: "/services/automation",
  },
];

/** Pricing as a price sheet: four columns, large figures, the basis of each fee. */
export function PricingOverview() {
  return (
    <div>
      <RevealGroup
        as="ul"
        className="grid gap-px overflow-hidden rounded-xl border bg-ink/10 sm:grid-cols-2 xl:grid-cols-4"
      >
        {rows.map((r) => (
          <RevealItem as="li" key={r.service} className="bg-card">
            <Spotlight className="h-full">
              <Link
                href={r.href}
                className="group flex h-full flex-col p-5 sm:p-7"
              >
                <h3 className="text-support flex items-start justify-between gap-3 font-semibold text-ink">
                  {r.service}
                  <ArrowUpRight
                    size={18}
                    aria-hidden
                    className="flex-none text-ink-muted transition-all duration-200 ease-clean group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  />
                </h3>
                <p className="mt-4 whitespace-nowrap font-display text-[1.75rem] font-semibold leading-tight tracking-[-0.025em] text-ink sm:mt-8">
                  {r.price}
                </p>
                <p className="mt-2 text-sm font-medium text-accent">
                  {r.basis}
                </p>
                <p className="mt-4 border-t pt-4 text-sm leading-relaxed text-ink-soft sm:mt-6">
                  {r.note}
                </p>
              </Link>
            </Spotlight>
          </RevealItem>
        ))}
      </RevealGroup>
      <p className="mt-5 text-sm text-ink-muted">
        All prices in Indian rupees. Exact scope and price are fixed in a
        written proposal before any payment.
      </p>
    </div>
  );
}
