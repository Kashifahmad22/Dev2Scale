import Link from "next/link";
import { ArrowUpRight, Check, ChevronDown } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { InteractiveDemos } from "@/components/sections/demos/InteractiveDemos";
import { FAQSection } from "@/components/sections/FAQSection";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { SystemDiagramSlot } from "@/components/story/SystemDiagramSlot";
import { attributionSystem, automationSystem, demoSystems, type SystemDiagram } from "@/data/systems";
import { VideoWalkthroughFrame } from "@/components/story/VideoWalkthroughFrame";
import { walkthroughs } from "@/data/media";
import { ServiceHeroVisual } from "@/components/sections/services/ServiceHeroVisual";
import { ServiceScope } from "@/components/sections/services/ServiceScope";
import { Button, TextLink } from "@/components/ui/Button";
import { CaseStudyFeature } from "@/components/ui/CaseStudyFeature";
import { JsonLd } from "@/components/ui/JsonLd";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { Section, type SectionTone } from "@/components/ui/Section";
import { Eyebrow, SectionHeading } from "@/components/ui/SectionHeading";
import { engagementModels, engagementTerms, workItems, type EngagementModel } from "@/data/agency";
import { getService, services, type ServiceContent, type ServiceSlug } from "@/data/services";
import { BrowserFrame, PhoneFrame, StatusTag } from "@/components/ui/DeviceFrame";
import { gharbeyond, pshFrameUrl, pshLinkText, pshStore, type ProjectSummary, type Shot } from "@/data/work";
import { primaryCta } from "@/config/site";
import { pillarStyles } from "@/lib/pillars";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";
import { cn } from "@/lib/utils";

/** Which engagement model each service runs on (data/agency.ts). */
const ENGAGEMENT: Record<ServiceSlug, EngagementModel["id"]> = {
  websites: "build",
  ecommerce: "build",
  automation: "automation",
  "ai-systems": "automation",
  "performance-marketing": "retainer",
};

/** Section order per service: demo-led pages show the system before the scope. */
type Block = "problem" | "scope" | "feature" | "useCases" | "engagement";
const ORDER: Record<ServiceSlug, Block[]> = {
  websites: ["problem", "scope", "feature", "useCases", "engagement"],
  ecommerce: ["problem", "scope", "feature", "useCases", "engagement"],
  automation: ["problem", "feature", "scope", "useCases", "engagement"],
  "ai-systems": ["problem", "feature", "scope", "useCases", "engagement"],
  "performance-marketing": ["problem", "scope", "feature", "useCases", "engagement"],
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

/** Full service page assembled from data/services.ts. */
export function ServicePage({ slug }: { slug: ServiceSlug }) {
  const s = getService(slug);
  const path = `/services/${s.slug}`;
  const crumbs = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: s.name, href: path },
  ];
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
          <Section key={block} spacing="compact" tone={nextTone()}>
            <SectionHeading size="compact" index={nextIndex()} eyebrow="The problem" title={s.problem.title} description={s.problem.intro} />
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
          <Section key={block} spacing="compact" tone={nextTone()} id="scope">
            <SectionHeading size="compact"
              index={nextIndex()}
              eyebrow="Scope"
              title={s.deliverables.title}
              accent={SCOPE_ACCENT[s.slug]}
            />
            <ServiceScope service={s} />
          </Section>
        );
      case "feature":
        return <Feature key={block} service={s} index={nextIndex()} tone={isDemo ? "night" : nextTone()} />;
      case "useCases":
        return (
          <Section key={block} spacing="compact" tone={nextTone()}>
            <SectionHeading size="compact" index={nextIndex()} eyebrow="Use cases" title={s.useCases.title} />
            <RevealGroup as="ul" className="border-t border-ink/15">
              {s.useCases.items.map((u) => (
                <RevealItem as="li" key={u.who} className="grid gap-2 border-b border-ink/15 py-4 sm:grid-cols-12 sm:gap-8">
                  <h3 className="title-item text-ink sm:col-span-5">{u.who}</h3>
                  <p className="text-body text-ink-soft sm:col-span-7">{u.what}</p>
                </RevealItem>
              ))}
            </RevealGroup>
          </Section>
        );
      case "engagement":
        return <EngagementTeaser key={block} service={s} index={nextIndex()} tone={nextTone()} />;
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
              {primaryCta.label}
            </Button>
            <Button href={isDemo ? "#demo" : "#scope"} size="lg" variant={heroDark ? "outline-inverse" : "secondary"}>
              {isDemo ? "Try the demo" : "See what’s included"}
            </Button>
          </>
        }
        aside={<ServiceHeroVisual slug={s.slug} dark={heroDark} />}
      />

      {blocks}

      <FAQSection items={s.faqs} index={faqIndex} title={`${s.name}: common questions.`} tone={faqTone} />

      <RelatedServices current={s} tone={faqTone === "paper" ? "canvas" : "paper"} />

      <FinalCTA title={s.cta.title} accent="" body={s.cta.body} ctaHref={`/contact?need=${s.slug}`} />
    </main>
  );
}

/** A real project we built for this service. Facts come from data/work.ts. */
function BuildShowcase({
  project,
  kicker,
  desktop,
  mobile,
  frameUrl,
  live,
}: {
  project: ProjectSummary;
  kicker: string;
  desktop: Shot;
  mobile: Shot;
  frameUrl: string;
  live: { label: string; href: string };
}) {
  return (
    <article aria-labelledby="build-proof">
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink py-4">
        <span className="label text-ink-muted">{kicker}</span>
        <StatusTag status={project.status} />
      </div>
      <div className="grid gap-10 pt-6 lg:grid-cols-12 lg:gap-12">
        <Reveal className="min-w-0 lg:col-span-4">
          <h2 id="build-proof" className="font-display text-display-md font-semibold text-ink">
            {project.client}
          </h2>
          <p className="mt-4 text-xl font-medium leading-snug text-ink">{project.headline}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {project.capabilities.map((c) => (
              <li key={c} className="rounded-full border border-ink/15 px-3 py-1 text-sm text-ink-soft">
                {c}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button href={project.href}>See the case study</Button>
            <TextLink href={live.href}>{live.label}</TextLink>
          </div>
        </Reveal>
        <Reveal className="relative min-w-0 lg:col-span-8">
          <BrowserFrame shot={desktop} url={frameUrl} sizes="(min-width: 1024px) 60vw, 100vw" className="lg:mr-[10%]" />
          <PhoneFrame shot={mobile} crop sizes="200px" className="absolute -bottom-8 right-0 hidden w-[22%] max-w-[13rem] sm:block" />
        </Reveal>
      </div>
    </article>
  );
}

/** The block that proves this particular service. */
function Feature({ service, index, tone }: { service: ServiceContent; index: string; tone: SectionTone }) {
  switch (service.feature) {
    case "website-proof":
      return (
        <Section tone={tone} spacing="compact" id="proof">
          <BuildShowcase
            project={gharbeyond.summary}
            kicker={`${index} / A website we built · live`}
            desktop={gharbeyond.walkthrough[4].shot}
            mobile={gharbeyond.mobile[0]}
            frameUrl="gharbeyond.com/plan-your-trip"
            live={{ label: "Visit gharbeyond.com", href: gharbeyond.liveUrl }}
          />
        </Section>
      );

    case "ecommerce-proof":
      return (
        <Section tone={tone} spacing="compact" id="proof">
          <BuildShowcase
            project={pshStore.summary}
            kicker={`${index} / A store we built · ${pshStore.launchStatus}`}
            desktop={pshStore.walkthrough[3].shot}
            mobile={pshStore.mobile[2]}
            frameUrl={pshFrameUrl}
            live={{ label: pshLinkText, href: pshStore.previewUrl }}
          />
        </Section>
      );

    case "demo-follow-up":
      return (
        <Section tone={tone} spacing="compact" id="demo">
          <SectionHeading size="compact"
            index={index}
            tone="dark"
            eyebrow="Demonstration"
            title="See an automation"
            accent="make the decision."
            description="Two workflows we commonly build. Change the inputs and watch what the system does. Fictional data; nothing is sent."
          />
          <InteractiveDemos ids={["follow-up", "crm"]} />
          <TechnicalDiagram diagram={automationSystem} />
        </Section>
      );

    case "demo-receptionist":
      return (
        <Section tone={tone} spacing="compact" id="demo">
          <SectionHeading size="compact"
            index={index}
            tone="dark"
            eyebrow="Demonstration"
            title="Hear how an AI agent"
            accent="handles the conversation."
            description="Step through an after-hours call, or play the customer in a WhatsApp qualification flow. Fictional businesses; runs in your browser."
          />
          <InteractiveDemos ids={["receptionist", "whatsapp"]} />
          {service.assurances ? <Assurances items={service.assurances} /> : null}
          <TechnicalDiagram diagram={demoSystems.receptionist} />
          <div className="mt-10 grid gap-8 border-t border-line-dark pt-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="label text-white/70">Recorded walkthrough</p>
              <h3 className="mt-3 text-2xl font-semibold text-white">A lead-qualification bot, start to finish.</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-white/70">
                A short screen recording of a qualification flow in action. It loads from Loom only when you press play.
              </p>
            </div>
            <div className="lg:col-span-7">
              <VideoWalkthroughFrame video={walkthroughs.aiSystems} />
            </div>
          </div>
        </Section>
      );

    case "performance":
      return (
        <Section tone={tone} spacing="compact" id="proof">
          <SectionHeading size="compact"
            index={index}
            eyebrow="Proof"
            title="A campaign we ran,"
            accent="with its caveats."
            description="Your advertising budget is always separate from our fee, and paid from your own ad account."
          />
          <SystemDiagramSlot diagram={attributionSystem} className="mb-8" />
          <Reveal>
            <CaseStudyFeature study={workItems[0]} showCta={false} />
          </Reveal>
          <p className="mt-5 text-sm text-ink-soft">
            Same owner, online: we also built the store for {pshStore.summary.client}, the showroom’s saree sister brand.{" "}
            <TextLink href={pshStore.summary.href}>See the store</TextLink>
          </p>
        </Section>
      );
  }
}

/** The wiring, for readers who want it. Closed by default. */
function TechnicalDiagram({ diagram }: { diagram: SystemDiagram }) {
  return (
    <details className="group mt-8 rounded-2xl border border-white/15">
      <summary className="flex min-h-[3.25rem] cursor-pointer list-none items-center justify-between gap-4 px-5 text-support font-medium text-white [&::-webkit-details-marker]:hidden">
        How it’s wired (for technical teams)
        <ChevronDown size={18} aria-hidden className="flex-none text-white/70 transition-transform duration-200 group-open:rotate-180" />
      </summary>
      <SystemDiagramSlot diagram={diagram} framed={false} className="rounded-b-2xl border-t border-white/15" />
    </details>
  );
}

/** What an owner asks before letting a machine talk to customers. */
function Assurances({ items }: { items: NonNullable<ServiceContent["assurances"]> }) {
  return (
    <dl className="mt-8 grid gap-6 rounded-2xl bg-card p-5 text-ink sm:p-7 md:grid-cols-3 md:gap-8">
      {items.map((a) => (
        <div key={a.title}>
          <dt className="font-display text-xl font-semibold tracking-[-0.015em]">{a.title}</dt>
          <dd className="mt-1.5 text-support text-ink-soft">{a.body}</dd>
        </div>
      ))}
    </dl>
  );
}

/** How this service runs and how it's agreed, in one compact block: details live on /process. */
function EngagementTeaser({ service, index, tone }: { service: ServiceContent; index: string; tone: SectionTone }) {
  const model = engagementModels.find((m) => m.id === ENGAGEMENT[service.slug])!;
  return (
    <Section tone={tone} spacing="compact" id="engagement">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <Eyebrow index={index}>{service.approach.title}</Eyebrow>
          <ol className="mt-6 border-t border-ink/15">
            {service.approach.steps.map((step, i) => (
              <li key={step.title} className="grid grid-cols-[2rem_1fr] gap-x-3 border-b border-ink/15 py-3.5 sm:grid-cols-[2rem_11rem_1fr]">
                <span className="pt-0.5 font-mono text-xs text-ink-muted">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-semibold text-ink">{step.title}</span>
                <span className="col-start-2 text-support text-ink-soft sm:col-start-3">{step.body}</span>
              </li>
            ))}
          </ol>
          <TextLink href="/process" className="mt-5">
            How every project runs
          </TextLink>
        </div>
        <div className="self-start rounded-xl border bg-card p-6 sm:p-8 lg:col-span-5">
          <p className="label text-ink-muted">How we engage</p>
          <h2 className="mt-3 text-display-sm text-ink">{model.name}</h2>
          <p className="mt-3 text-support text-ink-soft">{model.summary}</p>
          <ul className="mt-5 space-y-2">
            {engagementTerms.promises.map((p) => (
              <li key={p} className="flex gap-2.5 text-support text-ink">
                <Check size={16} aria-hidden className="mt-1 flex-none text-success" />
                {p}
              </li>
            ))}
          </ul>
          <TextLink href={`/contact?need=${service.slug}`} className="mt-6">
            Discuss scope
          </TextLink>
        </div>
      </div>
    </Section>
  );
}

function RelatedServices({ current, tone }: { current: ServiceContent; tone: SectionTone }) {
  const related = current.related.map((slug) => services.find((x) => x.slug === slug)!);
  return (
    <Section tone={tone} spacing="compact" aria-labelledby="related-title">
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
