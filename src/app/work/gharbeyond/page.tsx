import { FinalCTA } from "@/components/sections/FinalCTA";
import { JourneyStrip } from "@/components/sections/work/JourneyStrip";
import { ScreenGallery } from "@/components/sections/work/ScreenGallery";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button, TextLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { BrowserFrame, PhoneFrame, StatusTag } from "@/components/ui/DeviceFrame";
import { JsonLd } from "@/components/ui/JsonLd";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Eyebrow, SectionHeading } from "@/components/ui/SectionHeading";
import { gharbeyond as gb } from "@/data/work";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Ghar Beyond — Travel Agency Website Case Study",
  description:
    "How Dev2Scale designed and built gharbeyond.com for a travel agency in Begusarai: destinations and packages with prices, itinerary pages, and a trip planner that sends a complete enquiry to WhatsApp.",
  path: "/work/gharbeyond",
});

const crumbs = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Ghar Beyond", href: "/work/gharbeyond" },
];

export default function GharBeyondPage() {
  const s = gb.summary;
  return (
    <main id="main">
      <JsonLd data={breadcrumbSchema(crumbs)} />

      {/* Hero: the work itself, large */}
      <section className="relative overflow-hidden bg-canvas pb-16 pt-[calc(var(--header-height)+2.5rem)] lg:pb-24">
        <div aria-hidden className="grid-paper pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
        <Container className="relative">
          <Breadcrumbs items={crumbs} />
          <div className="mt-10 grid gap-10 sm:mt-14 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3">
                <StatusTag status={s.status} />
                <Eyebrow>Case study · {s.category}</Eyebrow>
              </div>
              <h1 className="mt-6 font-display text-display-xl font-semibold text-ink">
                Ghar Beyond
                <span className="block text-ink-muted">Browsing, turned into a planned enquiry.</span>
              </h1>
            </div>
            <div className="motion-safe:animate-fade-up lg:col-span-4 lg:pb-3">
              <p className="text-lead text-ink-soft">{s.dek}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button href={gb.liveUrl} variant="secondary" arrow="external">
                  Visit gharbeyond.com
                </Button>
              </div>
            </div>
          </div>

          <div className="relative mt-14 lg:mt-20">
            <BrowserFrame shot={gb.hero.desktop} url="gharbeyond.com" priority sizes="(min-width: 1280px) 1100px, 100vw" className="lg:mr-[12%]" />
            <PhoneFrame
              shot={gb.hero.mobile}
              crop
              sizes="(min-width: 1024px) 240px, 30vw"
              className="absolute -bottom-10 right-0 hidden w-[19%] max-w-[15rem] sm:block"
            />
          </div>

          <dl className="mt-16 grid gap-x-8 gap-y-5 border-t border-ink/15 pt-6 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
            {gb.facts.map((f) => (
              <div key={f.label}>
                <dt className="label text-ink-muted">{f.label}</dt>
                <dd className="mt-1.5 text-support text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Context + challenge */}
      <Section tone="paper">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <Eyebrow index="01">The business</Eyebrow>
            <p className="mt-6 font-display text-[clamp(1.5rem,1.1rem+1.4vw,2.25rem)] font-medium leading-snug tracking-[-0.02em] text-ink">
              {gb.context}
            </p>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-6 lg:col-start-7">
            <Eyebrow index="02">The challenge</Eyebrow>
            <ol className="mt-6 divide-y divide-ink/15 border-y border-ink/15">
              {gb.challenge.map((c, i) => (
                <li key={c} className="grid grid-cols-[2.5rem_1fr] gap-2 py-5">
                  <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-body text-ink-soft">{c}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </Section>

      {/* Walkthrough */}
      <Section tone="canvas" spacing="tight" className="pt-section">
        <SectionHeading
          index="03"
          eyebrow="What we designed and built"
          title="Five screens,"
          accent="one path to an enquiry."
          description="Real screens from the live site. Each one answers the question a traveller has at that point — and moves them one step closer to asking."
        />
        <ScreenGallery id="gb" steps={gb.walkthrough} url="gharbeyond.com" source={gb.captureSource} />
      </Section>

      {/* Mobile */}
      <Section tone="night">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-4">
            <Eyebrow index="04" tone="dark">
              On the phone
            </Eyebrow>
            <h2 className="mt-6 font-display text-display-md font-semibold text-white">
              The same journey,
              <span className="block text-white/45">sized for a thumb.</span>
            </h2>
            <p className="mt-5 text-body text-white/70">
              Every page is designed for small screens: stacked cards, readable prices, a menu that stays out of the way, and
              WhatsApp one tap away from anywhere on the site.
            </p>
          </Reveal>
          <div className="grid grid-cols-3 gap-3 sm:gap-5 lg:col-span-8">
            {gb.mobile.map((shot, i) => (
              <Reveal key={shot.src} delay={i * 0.08}>
                <figure>
                  <PhoneFrame shot={shot} crop sizes="(min-width: 1024px) 260px, 32vw" />
                  <figcaption className="mt-3 text-center font-mono text-[0.625rem] uppercase tracking-[0.12em] text-white/50">
                    {shot.caption}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Decisions */}
      <Section tone="paper">
        <SectionHeading
          index="05"
          eyebrow="Implementation decisions"
          title="Small choices"
          accent="that decide whether people ask."
        />
        <ol className="grid gap-x-12 md:grid-cols-2">
          {gb.decisions.map((d, i) => (
            <li key={d.title} className="border-t border-ink/15 py-7">
              <p className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="title-item mt-3 text-ink">{d.title}</h3>
              <p className="mt-2 text-support text-ink-soft">{d.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* What it demonstrates */}
      <Section tone="canvas">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow index="06">What this shows</Eyebrow>
            <h2 className="mt-6 font-display text-display-md font-semibold text-ink">
              A website is one stage
              <span className="block text-ink-muted">of a longer journey.</span>
            </h2>
            <JourneyStrip lit={s.touchpoints} className="mt-10 max-w-md" />
            <p className="mt-4 text-sm text-ink-muted">This project strengthens Visit, Enquire and Reply.</p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <ul className="divide-y divide-ink/15 border-y border-ink/15">
              {gb.demonstrates.map((d) => (
                <li key={d} className="py-5 text-body text-ink">
                  {d}
                </li>
              ))}
            </ul>
            <p className="mt-6 rounded-xl border border-ink/15 bg-card p-5 text-support text-ink-soft">
              <strong className="font-semibold text-ink">About results. </strong>
              {gb.honesty}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button href={s.cta.href} className="max-sm:h-auto max-sm:min-h-12 max-sm:whitespace-normal max-sm:py-3 max-sm:text-center">{s.cta.label}</Button>
              <TextLink href="/services/websites">How we build websites</TextLink>
            </div>
          </div>
        </div>
      </Section>

      <FinalCTA
        title="Need a website that presents your business professionally?"
        accent="Let’s discuss it."
        body="Tell us what you sell and how customers reach you today. We’ll tell you what the site should do — and what it shouldn’t."
        ctaHref="/contact?need=websites"
      />
    </main>
  );
}
