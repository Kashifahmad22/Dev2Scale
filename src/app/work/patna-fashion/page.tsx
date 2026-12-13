import Image from "next/image";
import { Info } from "lucide-react";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { JourneyStrip } from "@/components/sections/work/JourneyStrip";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button, TextLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { EvidenceShot, PhoneFrame, StatusTag } from "@/components/ui/DeviceFrame";
import { JsonLd } from "@/components/ui/JsonLd";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Eyebrow, SectionHeading } from "@/components/ui/SectionHeading";
import { evidenceLabels } from "@/content/agency";
import { callAgent, patnaFashion as pf, pshStore, receptionist } from "@/content/work";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Patna Fashion — Durga Puja Meta Ads Case Study",
  description:
    "A festive-season Meta “Call now” campaign for a menswear showroom in Begusarai: the creative strategy, the real ads, and a carefully qualified outcome — ₹2 lakh+ in business-reported sales alongside approximately ₹2,000 in ad spend.",
  path: "/work/patna-fashion",
});

const crumbs = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Patna Fashion", href: "/work/patna-fashion" },
];

export default function PatnaFashionPage() {
  const s = pf.summary;
  const [sales, spend] = pf.outcome;
  return (
    <main id="main">
      <JsonLd data={breadcrumbSchema(crumbs)} />

      {/* Hero — the creative is the visual focus */}
      <section className="relative overflow-hidden bg-night pb-16 pt-[calc(var(--header-height)+2.5rem)] text-white lg:pb-24">
        <div aria-hidden className="grid-paper-dark pointer-events-none absolute inset-0 [mask-image:radial-gradient(70%_70%_at_75%_40%,black,transparent_85%)]" />
        <Container className="relative">
          <Breadcrumbs items={crumbs} tone="dark" />
          <div className="mt-10 grid gap-12 sm:mt-14 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <StatusTag status={s.status} tone="dark" />
                <Eyebrow tone="dark">Case study · {s.category}</Eyebrow>
              </div>
              <h1 className="mt-6 font-display text-display-xl font-semibold">
                Patna Fashion
                <span className="block text-white/45">A festive campaign built to make the phone ring.</span>
              </h1>
              <p className="mt-7 max-w-xl text-lead text-white/70">{s.dek}</p>

              <div className="mt-10 grid max-w-xl gap-x-8 gap-y-3 sm:grid-cols-[auto_1fr] sm:items-end border-t border-white/15 pt-6">
                <p className="font-display text-[clamp(3.5rem,2rem+5vw,6rem)] font-semibold leading-[0.9] tracking-[-0.04em]">{sales.value}</p>
                <p className="text-white/80 sm:pb-2">
                  {sales.label}
                  <span className="block text-sm text-white/50">alongside {spend.value} in Meta ad spend</span>
                </p>
              </div>
              <p className="mt-5 flex max-w-xl items-start gap-2 text-sm text-white/60">
                <Info size={15} aria-hidden className="mt-0.5 flex-none text-white/45" />
                <span>
                  <strong className="font-semibold text-white">Business-reported.</strong> {pf.attributionNote}{" "}
                  <a href="#outcome" className="underline decoration-white/30 underline-offset-2 hover:text-white">
                    How to read this
                  </a>
                </span>
              </p>
            </div>
            <div className="relative mx-auto w-full max-w-[26rem] lg:col-span-5">
              <PhoneFrame shot={pf.creatives[1]} sizes="200px" className="absolute -left-2 top-10 w-[52%] -rotate-6 opacity-80 sm:-left-8" />
              <PhoneFrame shot={pf.creatives[0]} priority sizes="(min-width: 1024px) 280px, 60vw" className="relative ml-auto w-[68%] rotate-2" />
            </div>
          </div>
        </Container>
      </section>

      {/* A + B */}
      <Section tone="canvas">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <Eyebrow index="A">The business</Eyebrow>
            <p className="mt-6 font-display text-[clamp(1.5rem,1.1rem+1.4vw,2.25rem)] font-medium leading-snug tracking-[-0.02em] text-ink">
              {pf.context}
            </p>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-6 lg:col-start-7">
            <Eyebrow index="B">The challenge</Eyebrow>
            <ol className="mt-6 divide-y divide-ink/15 border-y border-ink/15">
              {pf.challenge.map((c, i) => (
                <li key={c} className="grid grid-cols-[2.5rem_1fr] gap-2 py-5">
                  <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-body text-ink-soft">{c}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </Section>

      {/* C — creative strategy, read off the real creative */}
      <Section tone="paper">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-[calc(var(--header-height)+2.5rem)]">
              <Eyebrow index="C">Creative strategy</Eyebrow>
              <h2 className="mt-6 font-display text-display-md font-semibold text-ink">
                Five decisions
                <span className="block text-ink-muted">in one frame.</span>
              </h2>
              <figure className="mt-8 max-w-[20rem]">
                <div className="overflow-hidden rounded-2xl border border-ink/10 shadow-soft">
                  <Image src={pf.creatives[0].src} alt={pf.creatives[0].alt} width={pf.creatives[0].width} height={pf.creatives[0].height} sizes="320px" className="block h-auto w-full" />
                </div>
                <figcaption className="mt-3 text-sm text-ink-muted">{pf.creatives[0].caption}</figcaption>
              </figure>
            </div>
          </div>
          <ol className="lg:col-span-6 lg:col-start-7">
            {pf.strategy.map((st, i) => (
              <Reveal as="li" key={st.title} className="border-t border-ink/15 py-8 first:border-t-0 first:pt-0 lg:first:pt-2">
                <p className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em] text-ink">{st.title}</h3>
                <p className="mt-3 text-body text-ink-soft">{st.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </Section>

      {/* D — execution gallery */}
      <Section tone="night">
        <SectionHeading
          index="D"
          tone="dark"
          eyebrow="Campaign execution"
          title="The ads, as people saw them."
          accent="Not mock-ups."
          description="The original creatives and Meta’s preview of the live placements. Phone numbers are redacted; nothing else is edited."
        />
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          {pf.creatives.map((c, i) => (
            <Reveal key={c.src} delay={i * 0.08} className="lg:col-span-3">
              <figure>
                <PhoneFrame shot={c} sizes="(min-width: 1024px) 300px, 70vw" className="mx-auto max-w-[17rem]" />
                <figcaption className="mt-4 text-center text-sm text-white/55">{c.caption}</figcaption>
              </figure>
            </Reveal>
          ))}
          <Reveal delay={0.16} className="lg:col-span-6">
            <figure>
              <div className="overflow-hidden rounded-xl bg-white p-2">
                <Image src={pf.placements.src} alt={pf.placements.alt} width={pf.placements.width} height={pf.placements.height} sizes="(min-width: 1024px) 600px, 100vw" className="block h-auto w-full" />
              </div>
              <figcaption className="mt-4 text-sm text-white/55">{pf.placements.caption}</figcaption>
            </figure>
          </Reveal>
        </div>
      </Section>

      {/* E — reported outcome + verified account evidence */}
      <Section tone="canvas" id="outcome">
        <SectionHeading
          index="E"
          eyebrow="Reported outcome"
          title="What happened —"
          accent="and how to read it."
        />
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-display text-[clamp(1.5rem,1.1rem+1.3vw,2.125rem)] font-medium leading-snug tracking-[-0.02em] text-ink">
              {pf.outcomeSentence}
            </p>
            <dl className="mt-8 divide-y divide-ink/15 border-y border-ink/15">
              {pf.outcome.map((f) => (
                <div key={f.label} className="grid gap-1 py-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
                  <dt className="font-display text-3xl font-semibold tracking-[-0.03em] text-ink">{f.value}</dt>
                  <dd>
                    <span className="block text-ink">{f.label}</span>
                    <span className="mt-1 block text-sm text-ink-muted">
                      <strong className="font-semibold text-ink-soft">{evidenceLabels[f.evidence]}</strong> · {f.note}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 rounded-xl border border-warning/40 bg-card p-5">
              <p className="label text-warning">Read with care</p>
              <p className="mt-2 text-support text-ink-soft">{pf.attributionNote}</p>
              <p className="mt-2 text-support text-ink-soft">
                We don’t express this as a return on ad spend: sales from walk-ins, regulars and festival footfall were not
                separated from sales the ads influenced.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="label text-ink-muted">Verified in Meta Ads Manager · whole account · {pf.account.period}</p>
            <dl className="mt-4 grid grid-cols-3 gap-4 border-t border-ink pt-5">
              {pf.account.figures.map((f) => (
                <div key={f.label}>
                  <dt className="sr-only">{f.label}</dt>
                  <dd>
                    <span className="block font-display text-[clamp(1.75rem,1.2rem+1.6vw,2.75rem)] font-semibold tracking-[-0.03em] text-ink">{f.value}</span>
                    <span className="mt-1 block text-sm leading-snug text-ink-soft">{f.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-sm text-ink-muted">{pf.account.caveat}</p>
            <EvidenceShot shot={pf.account.shot} className="mt-6" sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
        </div>
      </Section>

      {/* Bridge to the call agent — the journey continues */}
      <section id="call-agent" aria-labelledby="call-agent-title" className="scroll-mt-24 bg-night py-section text-white">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-3">
                <StatusTag status={callAgent.summary.status} tone="dark" />
                <Eyebrow tone="dark">The next gap · {callAgent.summary.category}</Eyebrow>
              </div>
              <h2 id="call-agent-title" className="mt-6 font-display text-display-md font-semibold">
                445 calls placed.
                <span className="block text-white/45">Every one needs answering.</span>
              </h2>
              <p className="mt-6 text-body text-white/70">{callAgent.summary.dek}</p>
              <JourneyStrip lit={["Discover", "Enquire", "Reply"]} tone="dark" className="mt-10 max-w-md" />
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <div className="rounded-xl border border-white/15 p-6">
                <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-white/50">Patna Fashion call agent</p>
                {callAgent.status ? <p className="mt-3 text-white">{callAgent.status}</p> : null}
                {callAgent.capabilities.length > 0 ? (
                  <ul className="mt-4 space-y-2">
                    {callAgent.capabilities.map((c) => (
                      <li key={c} className="text-sm text-white/80">
                        {c}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 text-sm leading-relaxed text-white/65">{callAgent.pendingNote}</p>
                )}
                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="text-sm text-white/65">Until then, see how an AI receptionist handles a call, moment by moment:</p>
                  <div className="mt-4">
                    <Button href={receptionist.summary.href} variant="inverse">
                      Watch the call workflow
                    </Button>
                  </div>
                  <p className="mt-3 text-xs text-white/45">A labelled prototype — not the Patna Fashion agent.</p>
                </div>
              </div>
              <p className="mt-6 text-sm text-white/65">
                Want to improve how your business handles incoming enquiries?{" "}
                <TextLink href={callAgent.summary.cta.href} className="text-white">
                  Explore what we can build
                </TextLink>
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* F — what it demonstrates */}
      <Section tone="paper">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow index="F">What this shows</Eyebrow>
            <h2 className="mt-6 font-display text-display-md font-semibold text-ink">
              Marketing that starts
              <span className="block text-ink-muted">from the business.</span>
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <ul className="divide-y divide-ink/15 border-y border-ink/15">
              {pf.demonstrates.map((d) => (
                <li key={d} className="py-5 text-body text-ink">
                  {d}
                </li>
              ))}
            </ul>
            <p className="mt-6 rounded-xl border border-ink/15 bg-card p-5 text-support text-ink-soft">
              <strong className="font-semibold text-ink">Same owner, online. </strong>
              We also built the store for {pshStore.summary.client}, the showroom’s saree and ethnic-wear sister brand. It’s
              launching soon; the result above is the showroom’s, not the store’s.{" "}
              <TextLink href={pshStore.summary.href}>See the store</TextLink>
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button href={s.cta.href} className="max-sm:h-auto max-sm:min-h-12 max-sm:whitespace-normal max-sm:py-3 max-sm:text-center">{s.cta.label}</Button>
              <TextLink href="/services/performance-marketing">How we run campaigns</TextLink>
            </div>
          </div>
        </div>
      </Section>

      <FinalCTA
        title="Looking to make your advertising accountable to business outcomes?"
        accent="Let’s talk."
        body="Tell us what you sell, where your customers are and what a good month looks like. We’ll tell you honestly whether paid ads are the right next step."
        ctaHref="/contact?need=marketing"
      />
    </main>
  );
}
