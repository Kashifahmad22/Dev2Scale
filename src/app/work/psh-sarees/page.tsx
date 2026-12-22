import { ChevronDown } from "lucide-react";
import { FinalCTA } from "@/components/sections/FinalCTA";
import {
  CaseBody,
  CaseHero,
  Chapter,
  ContextBlock,
  DecisionCallouts,
  FigureRow,
  PhoneRow,
  Statements,
} from "@/components/sections/work/CaseStudy";
import { JourneyStrip } from "@/components/sections/work/JourneyStrip";
import { ScreenGallery } from "@/components/sections/work/ScreenGallery";
import { SystemDiagramSlot } from "@/components/story/SystemDiagramSlot";
import { VerifiedQuoteSlot } from "@/components/story/VerifiedQuoteSlot";
import { Button, TextLink } from "@/components/ui/Button";
import { BrowserFrame, EvidenceShot, PhoneFrame } from "@/components/ui/DeviceFrame";
import { JsonLd } from "@/components/ui/JsonLd";
import { pshSystem } from "@/data/systems";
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

const chapters = [
  { id: "context", label: "Context" },
  { id: "screens", label: "Storefront" },
  { id: "system", label: "System & admin" },
  { id: "decisions", label: "Key decisions" },
  { id: "ads", label: "Ads & evidence" },
  { id: "results", label: "What this shows" },
];

export default function PshSareesPage() {
  const s = ps.summary;
  return (
    <main id="main">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <CaseHero
        crumbs={crumbs}
        summary={s}
        title="PSH Sarees"
        accent="Browse to checkout, no DMs."
        badge={ps.launchStatus}
        visual={
          <div className="relative">
            <BrowserFrame shot={ps.hero.desktop} url={pshFrameUrl} priority sizes="(min-width: 1024px) 600px, 100vw" className="lg:mr-[10%]" />
            <PhoneFrame shot={ps.hero.mobile} crop sizes="160px" className="absolute -bottom-6 right-0 hidden w-[22%] sm:block" />
          </div>
        }
      >
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
          <Button href={ps.previewUrl} variant="secondary" arrow="external">
            {pshLinkText}
          </Button>
          {!ps.domainLive ? <p className="text-sm text-ink-muted">{pshLinkLabel}</p> : null}
        </div>
      </CaseHero>

      <CaseBody chapters={chapters} facts={ps.facts}>
        <Chapter id="context" index={1} label="Context" title="The business," accent="and the challenge.">
          <ContextBlock context={ps.context} challenge={ps.challenge} />
        </Chapter>

        <Chapter
          id="screens"
          index={2}
          label="What we designed and built"
          title="Six screens,"
          accent="one path to checkout."
          intro="Real screens from the store, captured from its preview deployment. Each one answers the question a buyer has at that point, and moves them one step closer to paying."
        >
          <ScreenGallery id="psh" steps={ps.walkthrough} url={pshFrameUrl} source={ps.captureSource} />
          <PhoneRow
            title="The same store, sized for a thumb."
            body="Filters open in a drawer, product photos swipe, and the price with Add to cart and Buy now stays on screen while the buyer reads."
            shots={ps.mobile}
          />
        </Chapter>

        <Chapter
          id="system"
          index={3}
          label="Behind the storefront"
          title="An admin the owner runs,"
          accent="without calling a developer."
          intro={ps.admin.intro}
        >
          <SystemDiagramSlot diagram={pshSystem} />
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {ps.admin.desktop.map((shot) => (
              <figure key={shot.src}>
                <BrowserFrame shot={shot} url={`${ps.displayDomain} · admin`} sizes="(min-width: 1024px) 420px, 100vw" />
                <figcaption className="mt-2.5 text-sm text-ink-muted">{shot.caption}</figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-6 grid max-w-md grid-cols-2 gap-6">
            {ps.admin.mobile.map((shot) => (
              <figure key={shot.src}>
                <PhoneFrame shot={shot} crop sizes="200px" />
                <figcaption className="mt-2.5 text-center text-sm text-ink-muted">{shot.caption}</figcaption>
              </figure>
            ))}
          </div>
        </Chapter>

        <Chapter id="decisions" index={4} label="Key decisions" title="Small choices" accent="that decide whether people buy.">
          <DecisionCallouts decisions={ps.decisions} />
          <figure className="mt-8 max-w-2xl">
            <BrowserFrame shot={ps.festive} url={pshFrameUrl} sizes="(min-width: 1024px) 670px, 100vw" />
            <figcaption className="mt-2.5 text-sm text-ink-muted">{ps.festive.caption}</figcaption>
          </figure>
        </Chapter>

        <Chapter
          id="ads"
          index={5}
          label="Build + Grow, one owner"
          title="The ads bring in calls."
          accent="The store takes the order."
          intro="We’ve run Meta campaigns for PSH and for Patna Fashion, the same owner’s menswear showroom. The store gives the next campaign somewhere to send buyers who will never visit the shop."
        >
          <FigureRow source={`Verified in Meta Ads Manager · PSH ad account · ${ps.ads.period}`} figures={ps.ads.figures} />
          <p className="mt-5 max-w-3xl text-sm text-ink-soft">{ps.ads.caveat}</p>
          <details className="group mt-5 rounded-xl border border-line bg-card">
            <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-4 px-5 font-medium text-ink">
              Ad sets and the Ads Manager screenshot
              <ChevronDown size={18} aria-hidden className="flex-none transition-transform duration-200 group-open:rotate-180" />
            </summary>
            <div className="border-t border-line p-5">
            <table className="w-full border-collapse text-left text-support">
              <caption className="sr-only">Calls placed, cost per call and spend for the three PSH ad sets shown</caption>
              <thead>
                <tr className="border-b border-ink/15 text-sm text-ink-muted">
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
              <EvidenceShot shot={ps.ads.shot} className="mt-6" sizes="(min-width: 1024px) 800px, 100vw" />
              <a
                href={ps.ads.shot.src}
                target="_blank"
                rel="noopener"
                className="mt-2 inline-flex min-h-11 items-center text-sm font-medium text-accent underline-offset-4 hover:underline"
              >
                Open the screenshot full size
              </a>
            </div>
          </details>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 sm:gap-10">
            <div className="border-t border-ink/15 pt-4">
              <h3 className="font-semibold text-ink">PSH Chhath Puja campaign</h3>
              <p className="mt-1.5 text-support text-ink-soft">{ps.ads.chhath}</p>
            </div>
            <div className="border-t border-ink/15 pt-4">
              <h3 className="font-semibold text-ink">Patna Fashion showroom, Durga Puja campaign</h3>
              <p className="mt-1.5 text-support text-ink-soft">{patnaFashion.outcomeSentence}</p>
              <p className="mt-1.5 text-sm text-ink-muted">{patnaFashion.attributionNote}</p>
              <TextLink href={patnaFashion.summary.href} className="mt-3">
                Read the campaign case study
              </TextLink>
            </div>
          </div>
        </Chapter>

        <Chapter id="results" index={6} label="What this shows" title="A store is where" accent="the campaign should land.">
          <Statements items={ps.demonstrates} />
          <p className="mt-5 rounded-xl border border-ink/15 bg-card p-5 text-support text-ink-soft">
            <strong className="font-semibold text-ink">About results. </strong>
            {ps.honesty}
          </p>
          <JourneyStrip lit={s.touchpoints} className="mt-8 max-w-xl" />
          <TextLink href="/services/ecommerce" className="mt-6">
            How we build stores
          </TextLink>
        </Chapter>
      </CaseBody>

      <VerifiedQuoteSlot href={s.href} />
      <FinalCTA
        title="Selling through DMs and want a proper store?"
        accent="Let’s discuss it."
        body="Tell us what you sell, how many products and how buyers order today. We’ll scope a store that takes the order and the payment."
        ctaHref={s.ctaHref}
      />
    </main>
  );
}
