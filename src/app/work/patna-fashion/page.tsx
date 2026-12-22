import Image from "next/image";
import { FinalCTA } from "@/components/sections/FinalCTA";
import {
  CaseBody,
  CaseHero,
  Chapter,
  ContextBlock,
  DecisionCallouts,
  FigureRow,
  Statements,
} from "@/components/sections/work/CaseStudy";
import { JourneyStrip } from "@/components/sections/work/JourneyStrip";
import { SystemDiagramSlot } from "@/components/story/SystemDiagramSlot";
import { VerifiedQuoteSlot } from "@/components/story/VerifiedQuoteSlot";
import { Button, TextLink } from "@/components/ui/Button";
import { EvidenceShot, PhoneFrame } from "@/components/ui/DeviceFrame";
import { JsonLd } from "@/components/ui/JsonLd";
import { evidenceLabels } from "@/data/agency";
import { callsSystem } from "@/data/systems";
import { callAgent, patnaFashion as pf, pshStore, receptionist } from "@/data/work";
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

const chapters = [
  { id: "context", label: "Context" },
  { id: "strategy", label: "Key decisions" },
  { id: "ads", label: "The ads" },
  { id: "outcome", label: "Outcome & caveats" },
  { id: "call-agent", label: "The next gap" },
  { id: "results", label: "What this shows" },
];

const facts = [
  { label: "Client", value: "Patna Fashion, menswear showroom · Begusarai, Bihar" },
  { label: "What we did", value: pf.summary.capabilities.join(", ") },
  { label: "Platform", value: "Meta Ads, optimised for calls" },
  { label: "Evidence", value: "Sales business-reported; account totals verified in Ads Manager" },
];

export default function PatnaFashionPage() {
  const s = pf.summary;
  const [sales, spend] = pf.outcome;
  return (
    <main id="main">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <CaseHero
        crumbs={crumbs}
        summary={s}
        tone="dark"
        title="Patna Fashion"
        accent="A festive campaign built to make the phone ring."
        visual={
          <div className="relative mx-auto w-full max-w-[21rem]">
            <PhoneFrame shot={pf.creatives[1]} sizes="180px" className="absolute left-0 top-8 w-[50%] -rotate-6 opacity-80" />
            <PhoneFrame shot={pf.creatives[0]} priority sizes="(min-width: 1024px) 230px, 60vw" className="relative ml-auto w-[66%] rotate-2" />
          </div>
        }
      >
        <div className="mt-7 flex max-w-xl flex-wrap items-end gap-x-6 gap-y-2 border-t border-white/15 pt-5">
          <p className="font-display text-[clamp(3rem,2rem+3vw,4.5rem)] font-semibold leading-[0.9] tracking-[-0.04em]">{sales.value}</p>
          <p className="text-white/85">
            {sales.label}
            <span className="block text-sm text-white/70">alongside {spend.value} in Meta ad spend</span>
          </p>
        </div>
        <p className="mt-4 max-w-xl text-sm text-white/75">
          <strong className="font-semibold text-white">Business-reported.</strong> {pf.attributionNote}{" "}
          <a href="#outcome" className="underline decoration-white/40 underline-offset-2 hover:text-white">
            How to read this
          </a>
        </p>
      </CaseHero>

      <CaseBody chapters={chapters} facts={facts}>
        <Chapter id="context" index={1} label="Context" title="The business," accent="and the challenge.">
          <ContextBlock context={pf.context} challenge={pf.challenge} />
        </Chapter>

        <Chapter id="strategy" index={2} label="Creative strategy" title="Five decisions" accent="in one frame.">
          <DecisionCallouts decisions={pf.strategy} />
        </Chapter>

        <Chapter
          id="ads"
          index={3}
          label="Campaign execution"
          title="The ads, as people saw them."
          accent="Not mock-ups."
          intro="The original creatives and Meta’s preview of the live placements. Phone numbers are redacted; nothing else is edited."
        >
          <div className="grid gap-6 rounded-2xl bg-night p-5 text-white sm:p-8 lg:grid-cols-12 lg:items-start">
            <div className="grid grid-cols-2 gap-4 lg:col-span-6">
              {pf.creatives.map((c) => (
                <figure key={c.src}>
                  <PhoneFrame shot={c} sizes="(min-width: 1024px) 200px, 45vw" />
                  <figcaption className="mt-2.5 text-sm text-white/75">{c.caption}</figcaption>
                </figure>
              ))}
            </div>
            <figure className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl bg-white p-2">
                <Image src={pf.placements.src} alt={pf.placements.alt} width={pf.placements.width} height={pf.placements.height} sizes="(min-width: 1024px) 420px, 100vw" className="block h-auto w-full" />
              </div>
              <figcaption className="mt-2.5 text-sm text-white/75">{pf.placements.caption}</figcaption>
            </figure>
          </div>
        </Chapter>

        <Chapter id="outcome" index={4} label="Reported outcome" title="What happened," accent="and how to read it.">
          <p className="max-w-3xl text-lead font-medium text-ink">{pf.outcomeSentence}</p>
          <dl className="mt-5 grid gap-x-10 border-t border-ink/15 sm:grid-cols-2">
            {pf.outcome.map((f) => (
              <div key={f.label} className="border-b border-ink/15 py-4">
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
          <div className="mt-5 rounded-xl border border-warning/40 bg-card p-5">
            <p className="font-semibold text-warning">Read with care</p>
            <p className="mt-1.5 text-support text-ink-soft">
              {pf.attributionNote} We don’t express this as a return on ad spend: sales from walk-ins, regulars and festival
              footfall were not separated from sales the ads influenced.
            </p>
          </div>
          <div className="mt-10">
            <FigureRow source={`Verified in Meta Ads Manager · whole account · ${pf.account.period}`} figures={pf.account.figures} />
            <p className="mt-5 max-w-3xl text-sm text-ink-soft">{pf.account.caveat}</p>
            <EvidenceShot shot={pf.account.shot} className="mt-5" sizes="(min-width: 1024px) 870px, 100vw" />
          </div>
        </Chapter>

        <Chapter
          id="call-agent"
          index={5}
          label={`The next gap · ${callAgent.summary.category}`}
          title="445 calls placed."
          accent="Every one needs answering."
          intro={callAgent.summary.dek}
        >
          <div className="rounded-xl border border-line bg-card p-5 text-support text-ink-soft">
            <h3 className="font-semibold text-ink">Patna Fashion call agent</h3>
            {callAgent.status ? <p className="mt-1.5 text-ink">{callAgent.status}</p> : null}
            {callAgent.capabilities.length > 0 ? (
              <ul className="mt-2 list-disc space-y-1 pl-5">
                {callAgent.capabilities.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            ) : (
              <p className="mt-1.5">{callAgent.pendingNote}</p>
            )}
          </div>
          <SystemDiagramSlot diagram={callsSystem} className="mt-5" />
          <p className="mt-3 text-sm text-ink-muted">A general pattern for handling ad calls, not a description of the Patna Fashion agent.</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button href={receptionist.summary.href} variant="secondary">
              Watch the call workflow
            </Button>
            <p className="text-sm text-ink-muted">A labelled prototype, not the Patna Fashion agent.</p>
          </div>
        </Chapter>

        <Chapter id="results" index={6} label="What this shows" title="Marketing that starts" accent="from the business.">
          <Statements items={pf.demonstrates} />
          <p className="mt-5 rounded-xl border border-ink/15 bg-card p-5 text-support text-ink-soft">
            <strong className="font-semibold text-ink">Same owner, online. </strong>
            We also built the store for {pshStore.summary.client}, the showroom’s saree and ethnic-wear sister brand. It’s launching
            soon; the result above is the showroom’s, not the store’s. <TextLink href={pshStore.summary.href}>See the store</TextLink>
          </p>
          <JourneyStrip lit={["Discover", "Enquire", "Reply"]} className="mt-8 max-w-xl" />
          <TextLink href="/services/performance-marketing" className="mt-6">
            How we run campaigns
          </TextLink>
        </Chapter>
      </CaseBody>

      <VerifiedQuoteSlot href={s.href} />
      <FinalCTA
        title="Looking to make your advertising accountable to business outcomes?"
        accent="Let’s talk."
        body="Tell us what you sell, where your customers are and what a good month looks like. We’ll tell you honestly whether paid ads are the right next step."
        ctaHref={s.ctaHref}
      />
    </main>
  );
}
