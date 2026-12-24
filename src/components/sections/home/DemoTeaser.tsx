import { VoiceAgentDemo } from "@/components/sections/demos/VoiceAgentDemo";
import { TextLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { demoMeta } from "@/data/demos";

/** One demo to play here; the other three open in the lab on /solutions. */
export function DemoTeaser() {
  const others = demoMeta.filter((d) => d.id !== "voice-agent");
  return (
    <Section id="demos" spacing="compact">
      <SectionHeading eyebrow="See it working" title="Don’t take our word for it." accent="Hear it for yourself." size="compact" />
      <div className="rise">
        <VoiceAgentDemo />
      </div>
      <ul className="mt-3 flex flex-wrap items-center gap-x-8 text-support">
        {others.map((d) => (
          <li key={d.id}>
            <TextLink href={`/solutions?demo=${d.id}#demos`} className="min-h-11">
              {d.tab}
            </TextLink>
          </li>
        ))}
      </ul>
    </Section>
  );
}
