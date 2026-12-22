import { PageHero } from "@/components/layout/PageHero";
import { ClientFeedback } from "@/components/sections/ClientFeedback";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { JourneyStrip } from "@/components/sections/work/JourneyStrip";
import { Button, TextLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { BrowserFrame, PhoneFrame, StatusTag } from "@/components/ui/DeviceFrame";
import { JsonLd } from "@/components/ui/JsonLd";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { callAgent, gharbeyond, patnaFashion, pshFrameUrl, pshLinkText, pshStore, receptionist, type ProjectSummary } from "@/data/work";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const metadata = buildMetadata({
  title: "Work & Case Studies",
  description:
    "Dev2Scale’s real projects, shown with their evidence: the Ghar Beyond travel website, the PSH Sarees online store, Patna Fashion’s festive Meta campaign and AI call agent, and a clearly labelled AI receptionist prototype.",
  path: "/work",
});

const crumbs = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
];

const standards = [
  { title: "Source next to every number", body: "Each figure says whether it’s verified in a platform, reported by the client, or an estimate." },
  { title: "Caveats in plain language", body: "If a number includes things we didn’t cause, we say so on the page." },
  { title: "Prototypes are labelled", body: "Demonstrations are never presented as client deployments, and never come with results." },
];

function ProjectMeta({ n, p, tone = "light" }: { n: number; p: ProjectSummary; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-3 border-t py-4 font-mono text-xs font-medium uppercase tracking-[0.14em]",
        dark ? "border-white/30 text-white/70" : "border-ink text-ink-muted",
      )}
    >
      <span>
        {String(n).padStart(2, "0")} · {p.category}
      </span>
      <StatusTag status={p.status} tone={tone} />
    </div>
  );
}

export default function WorkPage() {
  const gb = gharbeyond.summary;
  const ps = pshStore.summary;
  const pf = patnaFashion.summary;
  const ca = callAgent.summary;
  const rc = receptionist.summary;

  return (
    <main id="main">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Work"
        title="Real businesses, real work."
        accent="Shown with its evidence."
        intro="A travel agency’s website, a saree store and the festive campaign we ran for its owner’s menswear showroom, the calls that campaign produced, and a prototype we’re open about being a prototype. Each one closes a different gap in the same customer journey."
      />

      {/* 01 — GharBeyond: the website, large */}
      <Section tone="canvas" spacing="tight">
        <article aria-labelledby="w-gb">
          <ProjectMeta n={1} p={gb} />
          <div className="grid gap-10 pt-8 lg:grid-cols-12 lg:gap-12 lg:pt-12">
            <Reveal className="lg:col-span-4">
              <h2 id="w-gb" className="font-display text-display-md font-semibold text-ink">
                {gb.client}
              </h2>
              <p className="mt-4 text-xl font-medium leading-snug text-ink">{gb.headline}</p>
              <p className="mt-4 text-body text-ink-soft">{gb.dek}</p>
              <JourneyStrip lit={gb.touchpoints} className="mt-8" />
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Button href={gb.href}>Read the case study</Button>
                <TextLink href={gharbeyond.liveUrl}>Visit the live site</TextLink>
              </div>
            </Reveal>
            <Reveal delay={0.08} className="relative lg:col-span-8">
              <BrowserFrame shot={gharbeyond.walkthrough[1].shot} url="gharbeyond.com/destinations" sizes="(min-width: 1024px) 60vw, 100vw" className="lg:mr-[10%]" />
              <PhoneFrame shot={gharbeyond.mobile[1]} crop sizes="200px" className="absolute -bottom-8 right-0 hidden w-[22%] max-w-[13rem] sm:block" />
            </Reveal>
          </div>
        </article>
      </Section>

      {/* 02 — PSH store: mirrored split, screens left */}
      <Section tone="paper" className="mt-section-tight">
        <article aria-labelledby="w-ps">
          <ProjectMeta n={2} p={ps} />
          <div className="grid gap-10 pt-8 lg:grid-cols-12 lg:gap-12 lg:pt-12">
            <Reveal className="relative order-2 lg:order-1 lg:col-span-8">
              <BrowserFrame shot={pshStore.walkthrough[4].shot} url={pshFrameUrl} sizes="(min-width: 1024px) 60vw, 100vw" className="lg:ml-[10%]" />
              <PhoneFrame shot={pshStore.mobile[1]} crop sizes="200px" className="absolute -bottom-8 left-0 hidden w-[22%] max-w-[13rem] sm:block" />
            </Reveal>
            <Reveal delay={0.08} className="order-1 lg:order-2 lg:col-span-4">
              <h2 id="w-ps" className="font-display text-display-md font-semibold text-ink">
                {ps.client}
              </h2>
              <p className="mt-4 text-xl font-medium leading-snug text-ink">{ps.headline}</p>
              <p className="mt-4 text-body text-ink-soft">{ps.dek}</p>
              <p className="mt-4 text-sm text-ink-muted">
                {pshStore.launchStatus}: no store sales yet. PSH’s own Meta ads: {pshStore.ads.figures[0].value} calls placed across
                three ad sets, verified in Ads Manager.
              </p>
              <JourneyStrip lit={ps.touchpoints} className="mt-8" />
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Button href={ps.href}>Read the case study</Button>
                <TextLink href={pshStore.previewUrl}>
                  {pshLinkText}
                </TextLink>
              </div>
            </Reveal>
          </div>
          <p className="mt-16 border-t border-ink/15 pt-5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-ink-muted">
            Same owner ↓ The campaign we ran for the menswear showroom
          </p>
        </article>
      </Section>

      {/* 03 — Patna Fashion campaign: creatives on night */}
      <section aria-labelledby="w-pf" className="bg-night py-section text-white">
        <Container>
          <ProjectMeta n={3} p={pf} tone="dark" />
          <div className="grid gap-12 pt-8 lg:grid-cols-12 lg:items-center lg:pt-12">
            <Reveal className="order-2 grid grid-cols-2 gap-4 lg:order-1 lg:col-span-5">
              {patnaFashion.creatives.map((c, i) => (
                <PhoneFrame key={c.src} shot={c} sizes="(min-width: 1024px) 220px, 45vw" className={i === 1 ? "mt-12" : undefined} />
              ))}
            </Reveal>
            <Reveal delay={0.08} className="order-1 lg:order-2 lg:col-span-6 lg:col-start-7">
              <h2 id="w-pf" className="font-display text-display-md font-semibold">
                {pf.client}
              </h2>
              <p className="mt-4 text-xl font-medium leading-snug text-white">{pf.headline}</p>
              <div className="mt-8 border-y border-white/15 py-6">
                <p className="font-display text-[clamp(3rem,2rem+3vw,4.5rem)] font-semibold leading-none tracking-[-0.04em]">₹2L+</p>
                <p className="mt-3 text-white/80">{patnaFashion.outcomeSentence}</p>
                <p className="mt-3 text-sm text-white/70">
                  <strong className="font-semibold text-white/80">Business-reported. </strong>
                  {patnaFashion.attributionNote}
                </p>
              </div>
              <p className="mt-5 text-sm text-white/65">
                Verified in Ads Manager: <span className="text-white">445 calls placed</span> across the account’s 11 campaigns
                ({patnaFashion.account.period}).
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Button href={pf.href} variant="inverse">
                  Read the case study
                </Button>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 04 — Patna Fashion call agent: the next gap, text-led */}
      <Section tone="canvas">
        <article aria-labelledby="w-ca">
          <ProjectMeta n={4} p={ca} />
          <div className="grid gap-10 pt-8 lg:grid-cols-12 lg:pt-12">
            <h2 id="w-ca" className="font-display text-[clamp(2rem,1.3rem+2.6vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-ink lg:col-span-7">
              {ca.headline}
            </h2>
            <div className="lg:col-span-4 lg:col-start-9">
              <p className="text-body text-ink-soft">{ca.dek}</p>
              <p className="mt-4 text-sm text-ink-muted">{callAgent.pendingNote}</p>
              <div className="mt-6">
                <TextLink href={ca.href}>Where the calls come from</TextLink>
              </div>
            </div>
          </div>
        </article>
      </Section>

      {/* 05 — Prototype: visibly different */}
      <Section tone="paper">
        <article aria-labelledby="w-rc" className="rounded-2xl border border-dashed border-ink/30 p-6 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-ink-muted">
            <span>05 · {rc.category}</span>
            <StatusTag status={rc.status} />
          </div>
          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2 id="w-rc" className="font-display text-display-sm font-semibold text-ink">
                {rc.headline}
              </h2>
              <p className="mt-4 text-body text-ink-soft">{rc.dek}</p>
              <JourneyStrip lit={rc.touchpoints} className="mt-8 max-w-lg" />
            </div>
            <div className="flex flex-col gap-3 lg:col-span-4 lg:col-start-9 lg:items-end">
              <Button href={rc.href} variant="secondary">
                Step through the call
              </Button>
              <p className="text-sm text-ink-muted lg:text-right">Not a client deployment. No results are claimed.</p>
            </div>
          </div>
        </article>
      </Section>

      <ClientFeedback tone="canvas" />

      <Section tone="canvas">
        <SectionHeading
          eyebrow="How we present work"
          title="Our standard for"
          accent="every case study."
          description="Agency websites are full of numbers nobody can verify. We hold ourselves to three rules instead."
        />
        <ol className="grid gap-x-10 md:grid-cols-3">
          {standards.map((s, i) => (
            <li key={s.title} className="border-t border-ink/15 py-6">
              <p className="label text-accent">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="title-item mt-3 text-ink">{s.title}</h3>
              <p className="mt-2 text-support text-ink-soft">{s.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-sm text-ink-muted">
          Are you a past client happy to be featured? <TextLink href="/contact">Let us know</TextLink>
        </p>
      </Section>

      <FinalCTA />
    </main>
  );
}
