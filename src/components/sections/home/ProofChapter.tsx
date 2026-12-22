import { ArrowDown } from "lucide-react";
import { JourneyStrip } from "@/components/sections/work/JourneyStrip";
import { Button, TextLink } from "@/components/ui/Button";
import { BrowserFrame, PhoneFrame, StatusTag } from "@/components/ui/DeviceFrame";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { gharbeyond, patnaFashion, receptionist } from "@/data/work";

/**
 * Homepage "Trust" chapter: proof that we've closed these gaps for real
 * businesses. Teasers only — the full evidence lives on /work/*. Ends on the
 * gap the campaign opened (calls that need answering), which hands over to
 * the interactive demos below.
 */
export function ProofChapter() {
  const gb = gharbeyond.summary;
  const pf = patnaFashion.summary;
  return (
    <Section tone="paper" id="work">
      <SectionHeading
        eyebrow="Work we’ve done"
        title="We’ve closed these gaps"
        accent="for real businesses."
        description="A travel agency’s website that turns visits into planned enquiries, and a showroom’s campaign that made the phone ring. The full evidence — and how to read it — is on each case study."
        action={<TextLink href="/work">All work</TextLink>}
      />

      {/* GharBeyond */}
      <article aria-labelledby="proof-gb" className="grid gap-10 border-t border-ink pt-8 lg:grid-cols-12 lg:gap-12 lg:pt-12">
        <Reveal className="lg:col-span-4">
          <div className="flex flex-wrap items-center gap-3">
            <StatusTag status={gb.status} />
            <span className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-ink-muted">{gb.category}</span>
          </div>
          <h3 id="proof-gb" className="mt-6 font-display text-display-sm font-semibold text-ink">
            {gb.client}
          </h3>
          <p className="mt-3 text-lead text-ink-soft">{gb.headline}</p>
          <JourneyStrip lit={gb.touchpoints} className="mt-8" />
          <div className="mt-8">
            <Button href={gb.href} variant="secondary">
              See the website
            </Button>
          </div>
        </Reveal>
        <Reveal delay={0.08} className="relative lg:col-span-8">
          <BrowserFrame shot={gharbeyond.walkthrough[4].shot} url="gharbeyond.com/plan-your-trip" sizes="(min-width: 1024px) 60vw, 100vw" className="lg:mr-[10%]" />
          <PhoneFrame shot={gharbeyond.mobile[0]} crop sizes="200px" className="absolute -bottom-8 right-0 hidden w-[21%] max-w-[13rem] sm:block" />
        </Reveal>
      </article>

      {/* Patna Fashion */}
      <article aria-labelledby="proof-pf" className="mt-24 grid gap-10 border-t border-ink pt-8 lg:mt-32 lg:grid-cols-12 lg:gap-12 lg:pt-12">
        <Reveal className="grid grid-cols-2 gap-4 sm:gap-6 lg:col-span-6">
          {patnaFashion.creatives.map((c, i) => (
            <PhoneFrame key={c.src} shot={c} sizes="(min-width: 1024px) 260px, 45vw" className={i === 1 ? "mt-10" : undefined} />
          ))}
        </Reveal>
        <Reveal delay={0.08} className="lg:col-span-5 lg:col-start-8 lg:self-center">
          <div className="flex flex-wrap items-center gap-3">
            <StatusTag status={pf.status} />
            <span className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-ink-muted">{pf.category}</span>
          </div>
          <h3 id="proof-pf" className="mt-6 font-display text-display-sm font-semibold text-ink">
            {pf.client}
          </h3>
          <p className="mt-3 text-lead text-ink-soft">{pf.headline}</p>
          <div className="mt-8 border-y border-ink/15 py-6">
            <p className="font-display text-[clamp(3rem,2rem+3vw,4.5rem)] font-semibold leading-none tracking-[-0.04em] text-ink">₹2L+</p>
            <p className="mt-3 text-ink">{patnaFashion.outcomeSentence}</p>
            <p className="mt-3 text-sm text-ink-muted">
              <strong className="font-semibold text-ink-soft">Business-reported. </strong>
              {patnaFashion.attributionNote}
            </p>
          </div>
          <div className="mt-8">
            <Button href={pf.href} variant="secondary">
              See the campaign
            </Button>
          </div>
        </Reveal>
      </article>

      {/* The next gap — hands over to the demos */}
      <div className="mt-24 grid gap-8 rounded-2xl border border-line bg-card p-6 sm:p-10 lg:mt-32 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-ink-muted">The gap after the ad</p>
          <p className="mt-4 font-display text-[clamp(1.75rem,1.2rem+2vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink">
            Patna Fashion’s ads have produced 445 calls placed.
            <span className="block text-ink-muted">Every one of them needs answering.</span>
          </p>
          <p className="mt-4 max-w-xl text-body text-ink-soft">
            Across the ad account’s 11 campaigns, verified in Meta Ads Manager. We built an AI call agent for Patna Fashion for exactly that moment. See how an AI receptionist handles a call — a
            labelled prototype — or try the demos below.
          </p>
        </div>
        <div className="flex flex-col gap-3 lg:col-span-4 lg:col-start-9 lg:items-end">
          <Button href={receptionist.summary.href}>Step through a call</Button>
          <a href="#demos" className="inline-flex items-center gap-1.5 text-sm font-medium text-ink hover:text-accent">
            Try the interactive demos <ArrowDown size={14} aria-hidden />
          </a>
        </div>
      </div>
    </Section>
  );
}
