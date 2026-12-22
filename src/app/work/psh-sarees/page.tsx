import { FinalCTA } from "@/components/sections/FinalCTA";
import { JourneyStrip } from "@/components/sections/work/JourneyStrip";
import { ScreenGallery } from "@/components/sections/work/ScreenGallery";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button, TextLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { BrowserFrame, EvidenceShot, PhoneFrame, StatusTag } from "@/components/ui/DeviceFrame";
import { JsonLd } from "@/components/ui/JsonLd";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Eyebrow, SectionHeading } from "@/components/ui/SectionHeading";
import { patnaFashion, pshFrameUrl, pshLinkLabel, pshLinkText, pshStore as ps } from "@/data/work";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "PSH Sarees & Ethnic Wear — eCommerce Store Case Study",
  description:
    "How Dev2Scale built the online store for PSH Sarees & Ethnic Wear: shop by occasion, fabric and budget, Razorpay checkout and a store admin, plus verified calls from PSH’s Meta ads.",
  path: "/work/psh-sarees",
});

const crumbs = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "PSH Sarees", href: "/work/psh-sarees" },
];

export default function PshSareesPage() {
  const s = ps.summary;
  const pf = patnaFashion.summary;
  return (
    <main id="main">
      <JsonLd data={breadcrumbSchema(crumbs)} />

      {/* Hero: the store itself, large */}
      <section className="relative overflow-hidden bg-canvas pb-16 pt-[calc(var(--header-height)+2.5rem)] lg:pb-24">
        <div aria-hidden className="grid-paper pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />
        <Container className="relative">
          <Breadcrumbs items={crumbs} />
          <div className="mt-10 grid gap-10 sm:mt-14 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3">
                <StatusTag status={s.status} />
                <span className="rounded-full border border-ember/40 px-3 py-1 font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-ember">
                  {ps.launchStatus}
                </span>
                <Eyebrow>Case study · {s.category}</Eyebrow>
              </div>
              <h1 className="mt-6 font-display text-display-xl font-semibold text-ink">
                PSH Sarees
                <span className="block text-ink-muted">Browse to checkout, no DMs.</span>
              </h1>
            </div>
            <div className="motion-safe:animate-fade-up lg:col-span-4 lg:pb-3">
              <p className="text-lead text-ink-soft">{s.dek}</p>
              <div className="mt-7 flex flex-col items-start gap-2">
                <Button href={ps.previewUrl} variant="secondary" arrow="external">
                  {pshLinkText}
                </Button>
                {!ps.domainLive ? <p className="text-sm text-ink-muted">{pshLinkLabel}</p> : null}
              </div>
            </div>
          </div>

          <div className="relative mt-14 lg:mt-20">
            <BrowserFrame shot={ps.hero.desktop} url={pshFrameUrl} priority sizes="(min-width: 1280px) 1100px, 100vw" className="lg:mr-[12%]" />
            <PhoneFrame
              shot={ps.hero.mobile}
              crop
              sizes="(min-width: 1024px) 240px, 30vw"
              className="absolute -bottom-10 right-0 hidden w-[19%] max-w-[15rem] sm:block"
            />
          </div>

          <dl className="mt-16 grid gap-x-8 gap-y-5 border-t border-ink/15 pt-6 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
            {ps.facts.map((f) => (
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
              {ps.context}
            </p>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-6 lg:col-start-7">
            <Eyebrow index="02">The challenge</Eyebrow>
            <ol className="mt-6 divide-y divide-ink/15 border-y border-ink/15">
              {ps.challenge.map((c, i) => (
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
          title="Six screens,"
          accent="one path to checkout."
          description="Real screens from the store, captured from its preview deployment. Each one answers the question a buyer has at that point, and moves them one step closer to paying."
        />
        <ScreenGallery id="psh" steps={ps.walkthrough} url={pshFrameUrl} source={ps.captureSource} />
      </Section>

      {/* Mobile */}
      <Section tone="night">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-4">
            <Eyebrow index="04" tone="dark">
              On the phone
            </Eyebrow>
            <h2 className="mt-6 font-display text-display-md font-semibold text-white">
              The same store,
              <span className="block text-white/45">sized for a thumb.</span>
            </h2>
            <p className="mt-5 text-body text-white/70">
              Filters open in a drawer, product photos swipe, and the price with Add to cart and Buy now stays on screen while
              the buyer reads.
            </p>
          </Reveal>
          <div className="grid grid-cols-3 gap-3 sm:gap-5 lg:col-span-8">
            {ps.mobile.map((shot, i) => (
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

      {/* The admin behind the store */}
      <Section tone="canvas">
        <SectionHeading
          index="05"
          eyebrow="Behind the storefront"
          title="An admin the owner runs,"
          accent="without calling a developer."
          description={ps.admin.intro}
        />
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            {ps.admin.desktop.map((shot, i) => (
              <Reveal key={shot.src} delay={i * 0.08}>
                <figure>
                  <BrowserFrame shot={shot} url={`${ps.displayDomain} · admin`} sizes="(min-width: 1024px) 60vw, 100vw" />
                  <figcaption className="mt-3 text-sm text-ink-muted">{shot.caption}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
          <div className="grid grid-cols-2 content-start gap-4 sm:gap-6 lg:col-span-4">
            {ps.admin.mobile.map((shot, i) => (
              <Reveal key={shot.src} delay={i * 0.08}>
                <figure>
                  <PhoneFrame shot={shot} crop sizes="(min-width: 1024px) 180px, 45vw" />
                  <figcaption className="mt-3 text-center font-mono text-[0.625rem] uppercase tracking-[0.12em] text-ink-muted">
                    {shot.caption}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* Grow: PSH's own Meta ads, verified */}
      <Section tone="paper">
        <SectionHeading
          index="06"
          eyebrow="Build + Grow, one owner"
          title="The ads bring in calls."
          accent="The store takes the order."
          description="We’ve run Meta campaigns for PSH and for Patna Fashion, the same owner’s menswear showroom. The store gives the next campaign somewhere to send buyers who will never visit the shop."
        />
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="label text-ink-muted">Verified in Meta Ads Manager · PSH ad account · {ps.ads.period}</p>
            <dl className="mt-4 grid grid-cols-3 gap-4 border-t border-ink pt-5">
              {ps.ads.figures.map((f) => (
                <div key={f.label}>
                  <dt className="sr-only">{f.label}</dt>
                  <dd>
                    <span className="block font-display text-[clamp(1.75rem,1.2rem+1.6vw,2.75rem)] font-semibold tracking-[-0.03em] text-ink">
                      {f.value}
                    </span>
                    <span className="mt-1 block text-sm leading-snug text-ink-soft">{f.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <table className="mt-8 w-full border-collapse text-left text-support">
              <caption className="sr-only">Calls placed, cost per call and spend for the three PSH ad sets shown</caption>
              <thead>
                <tr className="border-b border-ink/15 font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-ink-muted">
                  <th scope="col" className="py-2 pr-3 font-normal">Ad set</th>
                  <th scope="col" className="py-2 pr-3 text-right font-normal">Calls</th>
                  <th scope="col" className="hidden py-2 pr-3 text-right font-normal sm:table-cell">Per call</th>
                  <th scope="col" className="py-2 text-right font-normal">Spent</th>
                </tr>
              </thead>
              <tbody>
                {ps.ads.rows.map((r) => (
                  <tr key={r.name} className="border-b border-ink/10">
                    <th scope="row" className="py-3 pr-3 font-normal text-ink">{r.name}</th>
                    <td className="py-3 pr-3 text-right tabular-nums text-ink">{r.calls}</td>
                    <td className="hidden py-3 pr-3 text-right tabular-nums text-ink-soft sm:table-cell">{r.cost}</td>
                    <td className="py-3 text-right tabular-nums text-ink-soft">{r.spent}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-5 text-sm text-ink-muted">{ps.ads.caveat}</p>
            <EvidenceShot shot={ps.ads.shot} className="mt-8" sizes="(min-width: 1024px) 55vw, 100vw" />
            <a
              href={ps.ads.shot.src}
              target="_blank"
              rel="noopener"
              className="mt-2 inline-flex min-h-11 items-center text-sm font-medium text-accent underline-offset-4 hover:underline"
            >
              Open the screenshot full size
            </a>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <ol className="divide-y divide-ink/15 border-y border-ink/15">
              <li className="py-6">
                <p className="label text-ember">Grow · PSH Chhath Puja campaign</p>
                <p className="mt-3 text-support text-ink-soft">{ps.ads.chhath}</p>
              </li>
              <li className="py-6">
                <p className="label text-ember">Grow · Patna Fashion showroom</p>
                <p className="mt-3 text-body text-ink">{patnaFashion.outcomeSentence}</p>
                <p className="mt-2 text-sm text-ink-muted">
                  <strong className="font-semibold text-ink-soft">Business-reported, for the showroom’s Durga Puja campaign. </strong>
                  {patnaFashion.attributionNote}
                </p>
                <div className="mt-4">
                  <TextLink href={pf.href}>Read the campaign case study</TextLink>
                </div>
              </li>
              <li className="py-6">
                <p className="label text-accent">Build · PSH store</p>
                <p className="mt-3 text-body text-ink">
                  A page per festival and per budget, and payment at checkout, so the next campaign can send buyers to an order
                  instead of a phone call.
                </p>
                <p className="mt-2 text-sm text-ink-muted">No store sales to report yet: it’s built and launching soon.</p>
              </li>
            </ol>
          </div>
        </div>
      </Section>

      {/* Decisions, with the festive collection that shows the first one */}
      <Section tone="canvas">
        <SectionHeading index="07" eyebrow="Implementation decisions" title="Small choices" accent="that decide whether people buy." />
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:sticky lg:top-28 lg:col-span-6 lg:self-start">
            <figure>
              <BrowserFrame shot={ps.festive} url={pshFrameUrl} sizes="(min-width: 1024px) 45vw, 100vw" />
              <figcaption className="mt-3 text-sm text-ink-muted">{ps.festive.caption}</figcaption>
            </figure>
          </Reveal>
          <ol className="lg:col-span-5 lg:col-start-8">
            {ps.decisions.map((d, i) => (
              <li key={d.title} className="border-t border-ink/15 py-6 first:pt-0 first:border-t-0 lg:first:pt-6 lg:first:border-t">
                <p className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="title-item mt-3 text-ink">{d.title}</h3>
                <p className="mt-2 text-support text-ink-soft">{d.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* What it demonstrates */}
      <Section tone="paper">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow index="08">What this shows</Eyebrow>
            <h2 className="mt-6 font-display text-display-md font-semibold text-ink">
              A store is where
              <span className="block text-ink-muted">the campaign should land.</span>
            </h2>
            <JourneyStrip lit={s.touchpoints} className="mt-10 max-w-md" />
            <p className="mt-4 text-sm text-ink-muted">This project strengthens Discover, Visit and Enquire.</p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <ul className="divide-y divide-ink/15 border-y border-ink/15">
              {ps.demonstrates.map((d) => (
                <li key={d} className="py-5 text-body text-ink">
                  {d}
                </li>
              ))}
            </ul>
            <p className="mt-6 rounded-xl border border-ink/15 bg-card p-5 text-support text-ink-soft">
              <strong className="font-semibold text-ink">About results. </strong>
              {ps.honesty}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button href={s.cta.href} className="max-sm:h-auto max-sm:min-h-12 max-sm:whitespace-normal max-sm:py-3 max-sm:text-center">
                {s.cta.label}
              </Button>
              <TextLink href="/services/ecommerce">How we build stores</TextLink>
            </div>
          </div>
        </div>
      </Section>

      <FinalCTA
        title="Selling through DMs and want a proper store?"
        accent="Let’s discuss it."
        body="Tell us what you sell, how many products and how buyers order today. We’ll scope a store that takes the order and the payment."
        ctaHref="/contact?need=ecommerce"
      />
    </main>
  );
}
