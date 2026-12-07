import { Check } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { FAQSection } from "@/components/sections/FAQSection";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { PricingCard } from "@/components/ui/PricingCard";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  customAutomationOffer,
  feeTypes,
  paymentTerms,
  performancePackages,
  websitePackages,
} from "@/content/agency";
import type { FaqItem } from "@/content/home";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Pricing — Website, eCommerce & Ads Management Costs",
  description:
    "Transparent Dev2Scale pricing in INR: business websites from ₹15,000, eCommerce stores ₹40,000–₹50,000, ads management from ₹12,000/month (ad spend separate), automation quoted per project.",
  path: "/pricing",
});

const crumbs = [
  { label: "Home", href: "/" },
  { label: "Pricing", href: "/pricing" },
];

const pricingFaqs: FaqItem[] = [
  {
    question: "Why are prices shown as ranges?",
    answer:
      "The final price depends on the number of pages, features and integrations. We fix an exact figure in the written proposal before any payment — the range tells you where it will land.",
  },
  {
    question: "Is advertising spend included in the management fee?",
    answer:
      "No. The management fee pays for our work. Your ad budget is paid directly to Meta or Google from an ad account you own.",
  },
  {
    question: "What isn’t included in a website project?",
    answer:
      "Domain and hosting, paid platform subscriptions, themes or apps, payment-gateway and shipping charges, professional photography or video, extra product uploads and major features added after approval.",
  },
  {
    question: "How are automation and AI systems priced?",
    answer:
      "After a free scoping call we quote a fixed project fee for the workflow. AI, telephony and messaging usage is billed by those providers to your accounts, and we estimate it up front.",
  },
];

const site = websitePackages.find((p) => p.id === "digital-presence")!;
const store = websitePackages.find((p) => p.id === "ecommerce-growth")!;
const ads = performancePackages.find((p) => p.id === "performance-launch")!;

const startingPoints = [
  { label: "Websites", basis: "One-time project", price: `From ${site.price.split("–")[0]}`, href: "#websites" },
  { label: "eCommerce store", basis: "One-time project", price: store.price, href: "#websites" },
  { label: "Ads management", basis: "Monthly · ad spend separate", price: `From ${ads.price.split("–")[0]}/mo`, href: "#marketing" },
  { label: "Automation & AI", basis: "Fixed quote after scoping", price: customAutomationOffer.price, href: "#automation" },
];

export default function PricingPage() {
  return (
    <main id="main">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Pricing"
        title="Clear prices,"
        accent="clear scope."
        intro="Prices are published so the first conversation can be about your business, not about guessing what things cost. All figures in Indian rupees; the exact scope and price are fixed in a written proposal."
        aside={
          <nav aria-label="Starting prices" className="rounded-xl border bg-card p-2 shadow-soft">
            <p className="label px-4 pb-2 pt-3 text-ink-muted">Starting points</p>
            <ul>
              {startingPoints.map((sp) => (
                <li key={sp.label} className="border-t first:border-t-0">
                  <a href={sp.href} className="group flex items-baseline justify-between gap-4 rounded-lg px-4 py-4 transition-colors hover:bg-canvas">
                    <span>
                      <span className="block font-medium text-ink">{sp.label}</span>
                      <span className="block text-sm text-ink-muted">{sp.basis}</span>
                    </span>
                    <span className="text-right font-display text-lg font-semibold tracking-tight text-ink group-hover:text-accent">
                      {sp.price}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        }
      />

      <Section tone="paper">
        <SectionHeading
          index="01"
          eyebrow="How fees work"
          title="Four kinds of cost."
          accent="Never mixed together."
          description="Knowing which is which makes every quote easy to compare."
        />
        <RevealGroup as="ul" className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
          {feeTypes.map((f, i) => (
            <RevealItem as="li" key={f.id} className="border-t border-ink/15 py-6">
              <p className="label text-accent">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="title-item mt-3 text-ink">{f.label}</h3>
              <p className="label mt-1 text-ink-muted">{f.applies}</p>
              <p className="mt-3 text-support text-ink-soft">{f.body}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <Section tone="canvas" id="websites">
        <SectionHeading
          index="02"
          eyebrow="Build · one-time project fees"
          title="Websites & eCommerce."
          description={`Paid in three milestones: ${paymentTerms.website.join(" · ")}. Includes 30 days of post-launch support.`}
        />
        <div className="grid gap-5 lg:grid-cols-3">
          {websitePackages.map((p) => (
            <Reveal key={p.id}>
              <PricingCard pkg={p} />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="paper" id="marketing">
        <SectionHeading
          index="03"
          eyebrow="Grow · monthly management fees"
          title="Performance marketing."
          accent="Ad spend separate."
          description={`${paymentTerms.performance} ${paymentTerms.advertising}`}
        />
        <div className="grid gap-5 lg:grid-cols-3">
          {performancePackages.map((p) => (
            <Reveal key={p.id}>
              <PricingCard pkg={p} />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="night" id="automation">
        <SectionHeading
          index="04"
          tone="dark"
          eyebrow="Automate · custom project quotes"
          title={customAutomationOffer.name}
          accent="— scoped, then fixed."
          description={customAutomationOffer.description}
        />
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="label text-white/55">Typical systems</p>
            <ul className="mt-4 divide-y divide-white/10 border-y border-line-dark">
              {customAutomationOffer.systems.map((s) => (
                <li key={s} className="py-3 text-white/85">
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <p className="label text-white/55">How we quote</p>
            <ol className="mt-4 space-y-4">
              {customAutomationOffer.howWeQuote.map((step, i) => (
                <li key={step} className="flex gap-4 text-lg leading-relaxed text-white/85">
                  <span className="font-mono text-sm leading-7 text-accent-bright">{String(i + 1).padStart(2, "0")}</span>
                  {step}
                </li>
              ))}
            </ol>
            <div className="mt-8">
              <Button href="/contact" variant="inverse" size="lg">
                {customAutomationOffer.cta}
              </Button>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="paper">
        <SectionHeading index="05" eyebrow="Terms" title="Support, payment" accent="and exclusions." />
        <div className="grid gap-10 lg:grid-cols-3">
          <div>
            <h3 className="font-sans text-lg font-semibold text-ink">Support included</h3>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft">
              <strong className="font-medium text-ink">Websites:</strong> {paymentTerms.support.website}
            </p>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft">
              <strong className="font-medium text-ink">Marketing:</strong> {paymentTerms.support.performance}
            </p>
          </div>
          <div>
            <h3 className="font-sans text-lg font-semibold text-ink">Payment schedule</h3>
            <ul className="mt-3 space-y-2">
              {paymentTerms.website.map((t) => (
                <li key={t} className="flex gap-2.5 text-[0.9375rem] text-ink-soft">
                  <Check size={16} aria-hidden className="mt-1 flex-none text-accent" />
                  {t}
                </li>
              ))}
              <li className="flex gap-2.5 text-[0.9375rem] text-ink-soft">
                <Check size={16} aria-hidden className="mt-1 flex-none text-accent" />
                Marketing: {paymentTerms.performance.toLowerCase()}
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-sans text-lg font-semibold text-ink">Billed separately if needed</h3>
            <ul className="mt-3 space-y-1.5">
              {paymentTerms.exclusions.map((e) => (
                <li key={e} className="text-[0.9375rem] text-ink-soft">
                  {e}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <FAQSection items={pricingFaqs} index="06" title="Pricing questions." />
      <FinalCTA
        title="Want an exact number?"
        accent="Tell us what you need."
        body="Share a few details and we’ll come back with the right package — or a fixed quote for anything custom."
      />
    </main>
  );
}
