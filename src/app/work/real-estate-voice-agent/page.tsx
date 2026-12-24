import { ChevronDown } from "lucide-react";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { VoiceAgentDemo } from "@/components/sections/demos/VoiceAgentDemo";
import { SystemDiagramSlot } from "@/components/story/SystemDiagramSlot";
import { Button, TextLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { StatusTag } from "@/components/ui/DeviceFrame";
import { JsonLd } from "@/components/ui/JsonLd";
import { Section } from "@/components/ui/Section";
import { Eyebrow, SectionHeading } from "@/components/ui/SectionHeading";
import { TranscriptLine } from "@/components/ui/TranscriptLine";
import { primaryCta } from "@/config/site";
import { voiceAgentSystem } from "@/data/systems";
import {
  callSteps,
  callTranscript,
  films,
  realEstateUses,
} from "@/data/voice-demo";
import { voiceAgent } from "@/data/work";
import { breadcrumbSchema, videoSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

const path = voiceAgent.summary.href;

export const metadata = buildMetadata({
  title: "AI Voice Agent for Real Estate: Hindi Demo Call",
  description:
    "Watch an AI calling agent phone a property enquiry in Hindi, ask need, budget and timeline, agree a visit time and hand the lead to your sales team.",
  path,
});

const crumbs = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Real estate voice agent", href: path },
];

export default function RealEstateVoiceAgentPage() {
  return (
    <main id="main">
      <JsonLd
        data={[
          breadcrumbSchema(crumbs),
          videoSchema(films.reel),
          videoSchema(films.call),
        ]}
      />

      <section className="relative overflow-hidden bg-night pb-12 pt-[calc(var(--header-height)+2.5rem)] text-white lg:pb-16 lg:pt-[calc(var(--header-height)+3.5rem)]">
        <Container className="relative">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <StatusTag status="prototype" />
                <Eyebrow>AI voice agent · Real estate</Eyebrow>
              </div>
              <h1 className="mt-6 font-display text-display-lg font-semibold">
                An AI voice agent that calls
                <span className="block text-white/65">
                  every property enquiry back.
                </span>
              </h1>
            </div>
            <p className="text-lead text-white/70 lg:col-span-5">
              {voiceAgent.summary.dek}
            </p>
          </div>
          <div className="mt-10 lg:mt-12">
            <VoiceAgentDemo link={false} priority />
          </div>
        </Container>
      </section>

      <Section spacing="compact">
        <SectionHeading
          size="compact"
          index="01"
          eyebrow="The call"
          title="Under 90 seconds."
          accent="Four useful things."
        />
        <ol className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
          {callSteps.map((s, i) => (
            <li key={s.title} className="border-t border-ink/15 py-5">
              <p className="label text-accent">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="title-item mt-2 text-ink">{s.title}</h3>
              <p className="text-support mt-1.5 text-ink-soft">{s.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section spacing="compact">
        <SectionHeading
          size="compact"
          index="02"
          eyebrow="Who it’s for"
          title="Built for teams"
          accent="who sell property."
        />
        <ul className="border-t border-ink/15">
          {realEstateUses.map((u) => (
            <li
              key={u.who}
              className="grid gap-2 border-b border-ink/15 py-4 sm:grid-cols-12 sm:gap-8"
            >
              <h3 className="title-item text-ink sm:col-span-5">{u.who}</h3>
              <p className="text-body text-ink-soft sm:col-span-7">{u.what}</p>
            </li>
          ))}
        </ul>
        <p className="text-support mt-6 text-ink-soft">
          The same agent can take the first call for clinics, coaching centres
          or showrooms, with different questions.{" "}
          <TextLink href="/services/ai-systems">About AI systems</TextLink>
        </p>
      </Section>

      <Section spacing="compact" id="system">
        <SectionHeading
          size="compact"
          index="03"
          eyebrow="After the call"
          title="From enquiry to site visit,"
          accent="with your team in charge."
          description="When the buyer agrees, a WhatsApp assistant can take over: share the details, answer questions and remind them of the visit."
        />
        <SystemDiagramSlot diagram={voiceAgentSystem} />
        <TextLink
          href="/solutions?demo=whatsapp#demos"
          className="text-support mt-4 min-h-11"
        >
          Try the WhatsApp assistant
        </TextLink>
      </Section>

      <Section spacing="compact" id="transcript">
        <SectionHeading
          size="compact"
          index="04"
          eyebrow="Transcript"
          title="Every line,"
          accent="in Hindi and English."
        />
        <details className="group rounded border border-line bg-card">
          <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 px-4 font-medium text-ink sm:px-6">
            Read the full call ({callTranscript.length} lines)
            <ChevronDown
              size={18}
              aria-hidden
              className="flex-none transition-transform duration-200 group-open:rotate-180"
            />
          </summary>
          <ol className="gap-x-12 border-t border-line px-4 py-1.5 sm:px-6 lg:columns-2 [&>li]:break-inside-avoid">
            {callTranscript.map((l, i) => (
              <TranscriptLine
                key={i}
                who={l.who === "agent" ? "AI agent" : "Customer"}
                lead={l.who === "agent"}
              >
                <span lang="hi">{l.hi}</span>
                <span className="block text-ink-muted">{l.en}</span>
              </TranscriptLine>
            ))}
          </ol>
        </details>
        <div className="mt-6 grid gap-6 rounded border border-dashed border-ink/25 p-5 sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <p className="label text-ink-muted">What this is, and isn’t</p>
            <p className="text-body mt-3 text-ink-soft">
              This is a demo call we recorded ourselves, so we don’t claim
              results for it. The visit was not a real booking. For your
              business, we write the questions with you, set it up to call
              people who have enquired with you, and test it together before it
              speaks to a customer.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Button href={voiceAgent.summary.ctaHref}>
              {primaryCta.label}
            </Button>
          </div>
        </div>
      </Section>

      <FinalCTA
        title="Which enquiries is nobody calling back?"
        accent="Let’s look at them together."
        body="Tell us where your property enquiries come from and who calls them today. We’ll tell you whether a voice agent is the right fix, or something simpler."
        ctaHref={voiceAgent.summary.ctaHref}
      />
    </main>
  );
}
