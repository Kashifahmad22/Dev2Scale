import Link from "next/link";
import { Check } from "lucide-react";
import { VerifiedQuoteSlot } from "@/components/story/VerifiedQuoteSlot";
import { PageHero } from "@/components/layout/PageHero";
import { ConnectedParts } from "@/components/visuals/ConnectedParts";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { FounderNote } from "@/components/sections/FounderNote";
import { PillarsTriptych } from "@/components/sections/home/Pillars";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/ui/JsonLd";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { primaryCta, siteConfig } from "@/config/site";
import { credibilityPoints } from "@/data/home";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About Dev2Scale",
  description:
    "Dev2Scale is a founder-led team building connected web, automation and growth systems for D2C brands, SMEs and scaling businesses in India and beyond — combining web development, automation and performance marketing.",
  path: "/about",
});

const crumbs = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
];

const notThis = [
  "We don’t sell AI for its own sake. If a simple form and a spreadsheet solve it, we’ll say so.",
  "We don’t report reach and impressions as success. We report enquiries, sales and cost per result.",
  "We don’t lock you in. Accounts, code and data are set up in your name.",
  "We don’t publish numbers we can’t source.",
];

export default function AboutPage() {
  return (
    <main id="main">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="About"
        title="We connect the parts of a business"
        accent="that usually work alone."
        intro={`${siteConfig.name} combines web development, automation and performance marketing for D2C brands, growing SMEs and ambitious service businesses — primarily in India, and open to clients anywhere. Our view is simple: the website, the inbox and the ad account are usually built by different people who never talk to each other, and the business loses customers in between.`}
        actions={
          <Button href="/contact" size="lg" variant="ember">
            {primaryCta.label}
          </Button>
        }
        aside={
          <figure aria-label="Illustration: a website, a WhatsApp inbox and an ad account joined into one customer record">
            <ConnectedParts />
            <figcaption className="label mt-4 text-white/70">Illustration · what we connect</figcaption>
          </figure>
        }
      />

      <Section spacing="compact">
        <SectionHeading size="compact"
          index="01"
          eyebrow="How we work"
          title="Founder-led,"
          accent="hands‑on, accountable."
          description="You work directly with the people building your system."
        />
        <FounderNote />
        <ul className="mt-12 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
          {credibilityPoints.map((c) => (
            <li key={c.title} className="border-t border-ink/15 py-4">
              <h3 className="flex items-center gap-2 text-lg font-semibold text-ink">
                <Check size={17} strokeWidth={2.5} aria-hidden className="flex-none text-accent" />
                <Link href={c.href} className="tap underline-offset-4 hover:underline">
                  {c.title}
                </Link>
              </h3>
              <p className="mt-1.5 text-support text-ink-soft">{c.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section spacing="compact">
        <SectionHeading size="compact"
          index="02"
          eyebrow="What we bring"
          title="Three disciplines that"
          accent="rarely share a room."
          description="Development, automation and marketing are usually separate vendors. Having them together means the campaign, the landing page and the follow-up are designed as one journey."
        />
        <PillarsTriptych />
      </Section>

      <Section spacing="compact">
        <SectionHeading size="compact" index="03" eyebrow="What we don’t do" title="A few things" accent="we’ll never do." />
        <RevealGroup as="ul" className="grid gap-x-12 md:grid-cols-2">
          {notThis.map((t, i) => (
            <RevealItem as="li" key={t} className="flex gap-5 border-t border-ink/15 py-5">
              <span className="font-mono text-xs text-ink-muted">{String(i + 1).padStart(2, "0")}</span>
              <p className="font-display text-xl font-medium leading-snug tracking-[-0.015em] text-ink sm:text-[1.375rem]">{t}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <VerifiedQuoteSlot />
      <FinalCTA />
    </main>
  );
}
