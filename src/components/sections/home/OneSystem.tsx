import { SystemFlow } from "@/components/sections/home/SystemFlow";
import { TextLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Scattered tools in, one connected system out. */
export function OneSystem() {
  return (
    <Section id="system" spacing="compact" aria-labelledby="system-title">
      <SectionHeading
        id="system-title"
        eyebrow="How it works"
        title="Scattered tools in."
        accent="One connected system out."
        action={<TextLink href="/services">What we build</TextLink>}
        size="compact"
      />
      <SystemFlow />
    </Section>
  );
}
