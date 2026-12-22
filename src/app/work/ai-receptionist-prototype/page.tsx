import { Check, Wrench } from "lucide-react";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { CallReplay } from "@/components/sections/work/CallReplay";
import { JourneyStrip } from "@/components/sections/work/JourneyStrip";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button, TextLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { StatusTag } from "@/components/ui/DeviceFrame";
import { SystemDiagramSlot } from "@/components/story/SystemDiagramSlot";
import { prototypeSystem } from "@/data/systems";
import { JsonLd } from "@/components/ui/JsonLd";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Eyebrow, SectionHeading } from "@/components/ui/SectionHeading";
import { receptionist as r } from "@/data/work";
import { primaryCta } from "@/config/site";
import { breadcrumbSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "AI Receptionist — Clinic Workflow Demonstration",
  description:
    "A prototype demonstration, built from a recorded test call: how an AI receptionist understands a caller, captures and confirms details, and ends with a clear next step — plus the rules we wrote for a dental practice.",
  path: "/work/ai-receptionist-prototype",
});

const crumbs = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "AI receptionist prototype", href: "/work/ai-receptionist-prototype" },
];

const problem = [
  { title: "The phone rings mid-appointment", body: "The front desk is with a patient in the chair, at the counter, or on another line." },
  { title: "The caller wants a next step", body: "An answer, an appointment, or to know someone will call back — not a ring-out." },
  { title: "A missed call is a gap", body: "In the journey we describe on our homepage, this is the gap between Enquire and Reply." },
];

export default function ReceptionistPrototypePage() {
  return (
    <main id="main">
      <JsonLd data={breadcrumbSchema(crumbs)} />

      <section data-gl="wave" className="relative overflow-hidden bg-night pb-12 pt-[calc(var(--header-height)+2.5rem)] text-white lg:pb-16">
        <div aria-hidden className="grid-paper-dark pointer-events-none absolute inset-0 [mask-image:radial-gradient(70%_70%_at_70%_30%,black,transparent_85%)]" />
        <Container className="relative">
          <Breadcrumbs items={crumbs} tone="dark" />
          <div className="mt-10 grid gap-10 sm:mt-14 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <StatusTag status="prototype" tone="dark" />
                <Eyebrow tone="dark">{r.summary.category} · workflow demonstration</Eyebrow>
              </div>
              <h1 className="mt-6 font-display text-display-lg font-semibold">
                One phone call,
                <span className="block text-white/65">handled from hello to next step.</span>
              </h1>
            </div>
            <div className="lg:col-span-5">
              <p className="text-lead text-white/70">
                Step through a real test call with an AI receptionist: what it understood, what it captured, and what happens
                after the caller hangs up.
              </p>
            </div>
          </div>

          <div className="mt-12 lg:mt-14">
            <CallReplay moments={r.moments} nextActions={r.nextActions} />
            <p className="mt-4 max-w-3xl text-sm text-white/70">{r.source}</p>
          </div>
        </Container>
      </section>

      {/* The problem */}
      <Section tone="canvas" spacing="tight">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow index="01">The problem it solves</Eyebrow>
            <h2 className="mt-6 font-display text-display-md font-semibold text-ink">
              Not “AI”.
              <span className="block text-ink-muted">A phone nobody could pick up.</span>
            </h2>
            <JourneyStrip lit={r.summary.touchpoints} className="mt-10 max-w-md" />
          </div>
          <ol className="lg:col-span-6 lg:col-start-7">
            {problem.map((p, i) => (
              <li key={p.title} className="grid grid-cols-[2.5rem_1fr] gap-2 border-t border-ink/15 py-6">
                <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="title-item block text-ink">{p.title}</span>
                  <span className="mt-1.5 block text-support text-ink-soft">{p.body}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section tone="night" spacing="tight" id="system">
        <SectionHeading
          index="02"
          size="compact"
          tone="dark"
          eyebrow="Under the hood"
          title="From ring to record,"
          accent="with a way out to a person."
        />
        <SystemDiagramSlot diagram={prototypeSystem} />
      </Section>

      {/* What the test showed */}
      <Section tone="paper" spacing="tight">
        <SectionHeading
          index="03"
          size="compact"
          eyebrow="What the test call showed"
          title="What worked,"
          accent="and what we’d change."
          description="A demonstration is only useful if you read it critically. This is ours."
        />
        <div className="grid gap-12 md:grid-cols-2">
          <Reveal>
            <p className="label flex items-center gap-2 text-signal">
              <Check size={15} aria-hidden /> Worked
            </p>
            <ul className="mt-4 divide-y divide-ink/15 border-y border-ink/15">
              {r.lessons.worked.map((l) => (
                <li key={l} className="py-4 text-body text-ink">
                  {l}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal>
            <p className="label flex items-center gap-2 text-warning">
              <Wrench size={15} aria-hidden /> We’d fix
            </p>
            <ul className="mt-4 divide-y divide-ink/15 border-y border-ink/15">
              {r.lessons.fixed.map((l) => (
                <li key={l} className="py-4 text-body text-ink">
                  {l}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      {/* Dental configuration */}
      <Section tone="canvas" spacing="tight">
        <SectionHeading
          index="04"
          size="compact"
          eyebrow="Configured for a dental practice"
          title="The rules we wrote"
          accent="for a dental front desk."
          description="From a receptionist configuration we prepared for a dental clinic. It shows what changes when the assistant answers for a real practice — and where it must stop and hand over."
        />
        <ol className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {r.dentalRules.map((rule, i) => (
            <li key={rule.title} className="border-t border-ink/15 py-6">
              <p className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="title-item mt-3 text-ink">{rule.title}</h3>
              <p className="mt-2 text-support text-ink-soft">{rule.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12 grid gap-8 rounded-xl border border-dashed border-ink/25 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <p className="label text-ink-muted">What this is — and isn’t</p>
            <p className="mt-3 text-body text-ink-soft">
              This is a prototype demonstration. It is not a deployment at a dental practice, and we don’t claim results for it.
              In a client build we connect the assistant to your calendar or to the people who confirm bookings, agree exactly
              what it may and may not say, and test it on real calls before it answers yours.
            </p>
          </div>
          <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
            <Button href={r.summary.ctaHref}>{primaryCta.label}</Button>
            <TextLink href="/services/ai-systems">About AI systems</TextLink>
          </div>
        </div>
      </Section>

      <FinalCTA
        title="See how an AI receptionist could support your customer experience."
        accent="Let’s look at your calls."
        body="Tell us how calls and enquiries reach you today and where they slip. We’ll tell you whether an AI receptionist is the right fix — or whether something simpler is."
        ctaHref="/contact?need=ai-systems"
      />
    </main>
  );
}
