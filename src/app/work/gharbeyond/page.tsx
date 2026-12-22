import { FinalCTA } from "@/components/sections/FinalCTA";
import {
  CaseBody,
  CaseHero,
  Chapter,
  ContextBlock,
  DecisionCallouts,
  PhoneRow,
  Statements,
} from "@/components/sections/work/CaseStudy";
import { JourneyStrip } from "@/components/sections/work/JourneyStrip";
import { ScreenGallery } from "@/components/sections/work/ScreenGallery";
import { BeforeAfterCompare } from "@/components/story/BeforeAfterCompare";
import { SystemDiagramSlot } from "@/components/story/SystemDiagramSlot";
import { VerifiedQuoteSlot } from "@/components/story/VerifiedQuoteSlot";
import { Button, TextLink } from "@/components/ui/Button";
import { BrowserFrame, PhoneFrame } from "@/components/ui/DeviceFrame";
import { JsonLd } from "@/components/ui/JsonLd";
import { comparisons } from "@/data/media";
import { gharBeyondSystem } from "@/data/systems";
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

const chapters = [
  { id: "context", label: "Context" },
  { id: "screens", label: "Screens" },
  { id: "system", label: "How it works" },
  { id: "decisions", label: "Key decisions" },
  { id: "results", label: "What this shows" },
];

export default function GharBeyondPage() {
  const s = gb.summary;
  return (
    <main id="main">
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <CaseHero
        crumbs={crumbs}
        summary={s}
        title="Ghar Beyond"
        accent="Browsing, turned into a planned enquiry."
        visual={
          <div className="relative">
            <BrowserFrame shot={gb.hero.desktop} url="gharbeyond.com" priority sizes="(min-width: 1024px) 600px, 100vw" className="lg:mr-[10%]" />
            <PhoneFrame shot={gb.hero.mobile} crop sizes="160px" className="absolute -bottom-6 right-0 hidden w-[22%] sm:block" />
          </div>
        }
      >
        <Button href={gb.liveUrl} variant="secondary" arrow="external" className="mt-6">
          Visit gharbeyond.com
        </Button>
      </CaseHero>

      <CaseBody chapters={chapters} facts={gb.facts}>
        <Chapter id="context" index={1} label="Context" title="The business," accent="and the challenge.">
          <ContextBlock context={gb.context} challenge={gb.challenge} />
        </Chapter>

        <Chapter
          id="screens"
          index={2}
          label="What we designed and built"
          title="Five screens,"
          accent="one path to an enquiry."
          intro="Real screens from the live site. Each one answers the question a traveller has at that point, and moves them one step closer to asking."
        >
          <ScreenGallery id="gb" steps={gb.walkthrough} url="gharbeyond.com" source={gb.captureSource} />
          <PhoneRow
            title="The same journey, sized for a thumb."
            body="Every page is designed for small screens: stacked cards, readable prices, a menu that stays out of the way, and WhatsApp one tap away from anywhere on the site."
            shots={gb.mobile}
          />
        </Chapter>

        <Chapter id="system" index={3} label="How it works" title="One planner," accent="one complete message.">
          <SystemDiagramSlot diagram={gharBeyondSystem} />
          <BeforeAfterCompare comparison={comparisons.gharbeyondEnquiry} className="mt-8" />
        </Chapter>

        <Chapter id="decisions" index={4} label="Key decisions" title="Small choices" accent="that decide whether people ask.">
          <DecisionCallouts decisions={gb.decisions} />
        </Chapter>

        <Chapter id="results" index={5} label="What this shows" title="A website is one stage" accent="of a longer journey.">
          <Statements items={gb.demonstrates} />
          <p className="mt-5 rounded-xl border border-ink/15 bg-card p-5 text-support text-ink-soft">
            <strong className="font-semibold text-ink">About results. </strong>
            {gb.honesty}
          </p>
          <JourneyStrip lit={s.touchpoints} className="mt-8 max-w-xl" />
          <TextLink href="/services/websites" className="mt-6">
            How we build websites
          </TextLink>
        </Chapter>
      </CaseBody>

      <VerifiedQuoteSlot href={s.href} />
      <FinalCTA
        title="Need a website that presents your business professionally?"
        accent="Let’s discuss it."
        body="Tell us what you sell and how customers reach you today. We’ll tell you what the site should do, and what it shouldn’t."
        ctaHref={s.ctaHref}
      />
    </main>
  );
}
