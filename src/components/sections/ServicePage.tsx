import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { InteractiveDemos } from "@/components/sections/demos/InteractiveDemos";
import { FAQSection } from "@/components/sections/FAQSection";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { LoomWalkthrough } from "@/components/sections/LoomWalkthrough";
import { ServiceHeroVisual } from "@/components/sections/services/ServiceHeroVisual";
import { ServiceScope } from "@/components/sections/services/ServiceScope";
import { Button, TextLink } from "@/components/ui/Button";
import { CaseStudyFeature } from "@/components/ui/CaseStudyFeature";
import { JsonLd } from "@/components/ui/JsonLd";
import { PricingCard } from "@/components/ui/PricingCard";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Section, type SectionTone } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  customAutomationOffer,
  paymentTerms,
  performancePackages,
  websitePackages,
  workItems,
} from "@/content/agency";
import { getService, services, type ServiceContent, type ServiceSlug } from "@/content/services";
import { BrowserFrame, PhoneFrame, StatusTag } from "@/components/ui/DeviceFrame";
import { pshFrameUrl, pshLinkText, pshStore } from "@/content/work";
import { pillarStyles } from "@/lib/pillars";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";
import { cn } from "@/lib/utils";

const PRICE_SUMMARY: Record<ServiceSlug, { price: string; basis: string }> = {
  websites: { price: "₹15,000–₹30,000", basis: "One-time project fee" },
  ecommerce: { price: "₹40,000–₹50,000", basis: "One-time project fee" },
  automation: { price: "Custom scope", basis: "Quoted after a scoping call" },
  "ai-systems": { price: "Custom scope", basis: "Quoted after a scoping call" },
  "performance-marketing": { price: "₹12,000–₹30,000 / mo", basis: "Management fee · ad spend separate" },
};

/** Section order per service: demo-led pages show the system before the scope. */
type Block = "problem" | "scope" | "feature" | "useCases" | "approach";
const ORDER: Record<ServiceSlug, Block[]> = {
  websites: ["problem", "scope", "feature", "useCases", "approach"],
  ecommerce: ["problem", "scope", "feature", "useCases", "approach"],
  automation: ["problem", "feature", "scope", "useCases", "approach"],
  "ai-systems": ["problem", "feature", "scope", "useCases", "approach"],
  "performance-marketing": ["problem", "scope", "feature", "useCases", "approach"],
};

const SCOPE_ACCENT: Record<ServiceSlug, string> = {
  websites: "— section by section.",
  ecommerce: "— from catalogue to checkout.",
  automation: "— step by step.",
  "ai-systems": "— and what each one does.",
  "performance-marketing": "— before and after launch.",
};

/** Each service gets its own hero surface; automation-led pages go dark. */
const HERO_TONE: Record<ServiceSlug, "canvas" | "paper" | "night"> = {
  websites: "canvas",
  ecommerce: "paper",
  automation: "night",
  "ai-systems": "night",
  "performance-marketing": "canvas",
};

/** Full service page assembled from content/services.ts. */
export function ServicePage({ slug }: { slug: ServiceSlug }) {
  const s = getService(slug);
  const pillar = pillarStyles[s.pillar];
  const path = `/services/${s.slug}`;
  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: s.name, href: path },
  ];
  const price = PRICE_SUMMARY[s.slug];
  const isDemo = s.feature.startsWith("demo");
  const heroDark = HERO_TONE[s.slug] === "night";

  // Light sections alternate canvas/paper in order; dark (demo) sections sit outside the rhythm.
  let light = HERO_TONE[s.slug] === "paper" ? 1 : 0;
  const nextTone = (): SectionTone => (light++ % 2 === 0 ? "paper" : "canvas");
  let count = 0;
  const nextIndex = () => String(++count).padStart(2, "0");

  const blocks = ORDER[s.slug].map((block) => {
    switch (block) {
      case "problem":
        return (
          <Section key={block} tone={nextTone()}>
            <SectionHeading index={nextIndex()} eyebrow="The problem" title={s.problem.title} description={s.problem.intro} />
            <RevealGroup as="ol" className="grid gap-x-10 md:grid-cols-3">
              {s.problem.points.map((p, i) => (
                <RevealItem as="li" key={p.title} className="border-t border-ink/15 pb-2 pt-6">
                  <p className="font-mono text-xs text-ink-muted">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="title-item mt-3 text-ink">{p.title}</h3>
                  <p className="mt-2 text-support text-ink-soft">{p.body}</p>
                </RevealItem>
              ))}
            </RevealGroup>
          </Section>
        );
      case "scope":
        return (
          <Section key={block} tone={nextTone()} id={isDemo ? "included" : "scope"}>
            <SectionHeading
              index={nextIndex()}
              eyebrow="Scope"
              title={s.deliverables.title}
              accent={SCOPE_ACCENT[s.slug]}
              layout="stacked"
            />
            <ServiceScope service={s} />
          </Section>
        );
      case "feature":
        return <Feature key={block} service={s} index={nextIndex()} tone={isDemo ? "night" : nextTone()} />;
      case "useCases":
        return (
          <Section key={block} tone={nextTone()}>
            <SectionHeading index={nextIndex()} eyebrow="Use cases" title={s.useCases.title} />
            <RevealGroup as="ul" className="border-t border-ink/15">
              {s.useCases.items.map((u) => (
                <RevealItem as="li" key={u.who} className="grid gap-2 border-b border-ink/15 py-6 sm:grid-cols-12 sm:gap-8 lg:py-7">
                  <h3 className="title-item text-ink sm:col-span-5">{u.who}</h3>
                  <p className="text-body text-ink-soft sm:col-span-7">{u.what}</p>
                </RevealItem>
              ))}
            </RevealGroup>
          </Section>
        );
      case "approach": {
        const tone = nextTone();
        return (
          <Section key={block} tone={tone}>
            <SectionHeading
              index={nextIndex()}
              eyebrow="Our approach"
              title={s.approach.title}
              action={<TextLink href="/process">How every project runs</TextLink>}
            />
            <RevealGroup as="ol" className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-5">
              {s.approach.steps.map((step, i) => (
                <RevealItem as="li" key={step.title} className="relative border-t border-ink/15 pb-8 pt-7 lg:pb-0">
                  <span
                    aria-hidden
                    className={cn(
                      "absolute -top-[5px] left-0 h-[9px] w-[9px] rounded-full border-2",
                      pillar.border,
                      i === 0 ? pillar.dot : tone === "paper" ? "bg-paper" : "bg-canvas",
                    )}
                  />
                  <p className="font-display text-[2.75rem] font-medium leading-none tracking-[-0.04em] text-ink-muted">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="title-item mt-4 text-ink">{step.title}</h3>
                  <p className="mt-2 text-support text-ink-soft">{step.body}</p>
                </RevealItem>
              ))}
            </RevealGroup>
          </Section>
        );
      }
    }
  });
  const faqTone = nextTone();
  const faqIndex = nextIndex();

  return (
    <main id="main">
      <JsonLd
        data={[
          serviceSchema({ name: s.metaTitle, description: s.metaDescription, path, serviceType: s.name }),
          breadcrumbSchema(crumbs),
        ]}
      />
      <PageHero
        tone={HERO_TONE[s.slug]}
        wideAside
        breadcrumbs={crumbs}
        eyebrow={s.hero.eyebrow}
        title={s.hero.title}
        accent={s.hero.accent}
        intro={s.hero.intro}
        actions={
          <>
            <Button href={`/contact?need=${s.slug}`} size="lg" variant={heroDark ? "inverse" : "primary"}>
              {s.cta.label}
            </Button>
            <Button href="#scope" size="lg" variant={heroDark ? "outline-inverse" : "secondary"}>
              {isDemo ? "Try the demo" : "See what’s included"}
            </Button>
          </>
        }
        facts={[
          { label: "Investment", value: price.price },
          { label: "Basis", value: price.basis },
        ]}
        aside={<ServiceHeroVisual slug={s.slug} dark={heroDark} />}
      />

      {blocks}

      <FAQSection items={s.faqs} index={faqIndex} title={`${s.name}: common questions.`} tone={faqTone} />

      <RelatedServices current={s} tone={faqTone === "paper" ? "canvas" : "paper"} />

      <FinalCTA title={s.cta.title} accent="" body={s.cta.body} ctaLabel={s.cta.label} ctaHref={`/contact?need=${s.slug}`} />
    </main>
  );
}

/** eCommerce: a real store we built (PSH), shown before the package. No store numbers exist. */
function StoreShowcase() {
  const s = pshStore.summary;
  return (
    <article aria-labelledby="store-built" className="mb-20 border-b border-ink/15 pb-16 lg:mb-24 lg:pb-20">
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink py-4 font-mono text-[0.75rem] uppercase tracking-[0.14em] text-ink-muted">
        <span>A store we built · {pshStore.launchStatus}</span>
        <StatusTag status={s.status} />
      </div>
      <div className="grid gap-10 pt-8 lg:grid-cols-12 lg:gap-12 lg:pt-10">
        <Reveal className="lg:col-span-4">
          <h2 id="store-built" className="font-display text-display-md font-semibold text-ink">
            {s.client}
          </h2>
          <p className="mt-4 text-xl font-medium leading-snug text-ink">{s.headline}</p>
          <p className="mt-4 text-body text-ink-soft">{s.dek}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {s.capabilities.map((c) => (
              <li key={c} className="rounded-full border border-ink/15 px-3 py-1 text-sm text-ink-soft">
                {c}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button href={s.href}>See the store, screen by screen</Button>
            <TextLink href={pshStore.previewUrl}>
              {pshLinkText}
            </TextLink>
          </div>
        </Reveal>
        <Reveal delay={0.08} className="relative lg:col-span-8">
          <BrowserFrame shot={pshStore.walkthrough[3].shot} url={pshFrameUrl} sizes="(min-width: 1024px) 60vw, 100vw" className="lg:mr-[10%]" />
          <PhoneFrame shot={pshStore.mobile[2]} crop sizes="200px" className="absolute -bottom-8 right-0 hidden w-[22%] max-w-[13rem] sm:block" />
        </Reveal>
      </div>
    </article>
  );
}

/** The block that proves this particular service. */
function Feature({ service, index, tone }: { service: ServiceContent; index: string; tone: SectionTone }) {
  switch (service.feature) {
    case "website-packages":
      return (
        <Section tone={tone} id="packages">
          <SectionHeading
            index={index}
            eyebrow="Packages"
            title="Three website packages."
            accent="Pick the one you need."
            description="One-time project fees. Domain and hosting are held in your name and paid separately."
          />
          <div className="grid gap-5 lg:grid-cols-2">
            {websitePackages
              .filter((p) => p.id !== "ecommerce-growth")
              .map((p) => (
                <Reveal key={p.id}>
                  <PricingCard pkg={p} />
                </Reveal>
              ))}
          </div>
          <PaymentNote />
          <p className="mt-4 text-sm text-ink-soft">
            Selling products online? See the <TextLink href="/services/ecommerce">eCommerce package</TextLink>
          </p>
        </Section>
      );

    case "ecommerce-package": {
      const store = websitePackages.find((p) => p.id === "ecommerce-growth")!;
      const scale = performancePackages.find((p) => p.id === "ecommerce-scale")!;
      return (
        <Section tone={tone} id="packages">
          <StoreShowcase />
          <SectionHeading
            index={index}
            eyebrow="Package"
            title="Build the store. Then grow it."
            description="The store is a one-time project. If you want us to run the advertising afterwards, that’s a separate monthly engagement — ad spend is always yours and separate."
          />
          <div className="grid gap-5 lg:grid-cols-2">
            <Reveal>
              <PricingCard pkg={store} />
            </Reveal>
            <Reveal delay={0.08}>
              <PricingCard pkg={scale} />
            </Reveal>
          </div>
          <Exclusions />
        </Section>
      );
    }

    case "demo-follow-up":
      return (
        <Section tone={tone} id="scope">
          <SectionHeading
            index={index}
            tone="dark"
            eyebrow="Demonstration"
            title="See an automation"
            accent="make the decision."
            description="Two workflows we commonly build. Change the inputs and watch what the system does. Fictional data; nothing is sent."
          />
          <InteractiveDemos ids={["follow-up", "crm"]} />
          <CustomQuote />
        </Section>
      );

    case "demo-receptionist":
      return (
        <Section tone={tone} id="scope">
          <SectionHeading
            index={index}
            tone="dark"
            eyebrow="Demonstration"
            title="Hear how an AI agent"
            accent="handles the conversation."
            description="Step through an after-hours call, or play the customer in a WhatsApp qualification flow. Fictional businesses; runs in your browser."
          />
          <InteractiveDemos ids={["receptionist", "whatsapp"]} />
          <div className="mt-16 grid gap-8 border-t border-line-dark pt-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="label text-white/55">Recorded walkthrough</p>
              <h3 className="mt-3 text-2xl font-semibold text-white">A lead-qualification bot, start to finish.</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-white/70">
                A short screen recording of a qualification flow in action. It loads from Loom only when you press play.
              </p>
            </div>
            <div className="lg:col-span-8">
              <LoomWalkthrough loomId="0dc081748b674312b101950c26ad8b1a" title="Lead qualification bot walkthrough" />
            </div>
          </div>
          <CustomQuote />
        </Section>
      );

    case "performance":
      return (
        <Section tone={tone} id="packages">
          <SectionHeading
            index={index}
            eyebrow="Proof & packages"
            title="A campaign we ran,"
            accent="and how we charge."
            description="Our management fee is monthly. Your advertising budget is separate and paid from your own ad account."
          />
          <Reveal>
            <CaseStudyFeature study={workItems[0]} showCta={false} />
          </Reveal>
          <p className="mt-5 text-sm text-ink-soft">
            Same owner, online: we also built the store for {pshStore.summary.client}, the showroom’s saree sister brand.{" "}
            <TextLink href={pshStore.summary.href}>See the store</TextLink>
          </p>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {performancePackages.map((p) => (
              <Reveal key={p.id}>
                <PricingCard pkg={p} />
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-sm text-ink-soft">{paymentTerms.performance} {paymentTerms.advertising}</p>
        </Section>
      );
  }
}

function PaymentNote() {
  return (
    <div className="mt-8 grid gap-6 rounded-xl border bg-card p-6 sm:grid-cols-3 sm:p-7">
      <p className="label text-ink-muted sm:col-span-1">How payment works</p>
      <ol className="grid gap-3 sm:col-span-2 sm:grid-cols-3">
        {paymentTerms.website.map((t) => (
          <li key={t} className="text-sm leading-relaxed text-ink">
            {t}
          </li>
        ))}
      </ol>
    </div>
  );
}

function Exclusions() {
  return (
    <div className="mt-8 rounded-xl border bg-card p-6 sm:p-7">
      <p className="label text-ink-muted">Not included — billed separately if needed</p>
      <ul className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2">
        {paymentTerms.exclusions.map((e) => (
          <li key={e} className="text-sm text-ink-soft">
            {e}
          </li>
        ))}
      </ul>
    </div>
  );
}

function CustomQuote() {
  return (
    <div className="mt-16 grid gap-8 rounded-xl border border-line-dark bg-night-soft p-6 sm:p-9 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <p className="label text-white/55">Pricing</p>
        <p className="mt-3 font-display text-3xl font-semibold text-white">{customAutomationOffer.price}</p>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-white/70">{customAutomationOffer.description}</p>
      </div>
      <div className="lg:col-span-7">
        <p className="label text-white/55">How we quote</p>
        <ol className="mt-4 space-y-3">
          {customAutomationOffer.howWeQuote.map((step, i) => (
            <li key={step} className="flex gap-4 text-[0.9375rem] text-white/85">
              <span className="font-mono text-sm text-accent-bright">{String(i + 1).padStart(2, "0")}</span>
              {step}
            </li>
          ))}
        </ol>
        <div className="mt-6">
          <Button href="/contact?need=automation" variant="inverse">
            {customAutomationOffer.cta}
          </Button>
        </div>
      </div>
    </div>
  );
}

function RelatedServices({ current, tone }: { current: ServiceContent; tone: SectionTone }) {
  const related = current.related.map((slug) => services.find((x) => x.slug === slug)!);
  return (
    <Section tone={tone} spacing="tight" aria-labelledby="related-title">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <h2 id="related-title" className="label text-ink-muted">
            Works well with
          </h2>
          <p className="mt-3 text-support text-ink-soft">Most clients connect two or more of these over time.</p>
        </div>
        <ul className="border-t border-ink/15 lg:col-span-9">
          {related.map((r) => (
            <li key={r.slug} className="border-b border-ink/15">
              <Link href={`/services/${r.slug}`} className="group grid items-center gap-2 py-5 sm:grid-cols-12 sm:gap-6">
                <span className="flex items-center gap-3 sm:col-span-5">
                  <span aria-hidden className={cn("h-1.5 w-1.5 rounded-[1px]", pillarStyles[r.pillar].dot)} />
                  <span className="font-display text-2xl font-medium tracking-[-0.02em] text-ink transition-colors group-hover:text-accent">
                    {r.name}
                  </span>
                </span>
                <span className="text-support text-ink-soft sm:col-span-6">{r.tagline}</span>
                <ArrowUpRight
                  size={20}
                  aria-hidden
                  className="hidden justify-self-end text-ink-muted transition-all duration-200 ease-clean group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent sm:block"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
