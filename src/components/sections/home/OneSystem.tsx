import { SystemFlow } from "@/components/sections/home/SystemFlow";
import { TextLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * Scattered tools in, one connected system out. On tablets and desktops the
 * section holds still for a short scroll while the drawing completes
 * (`.flow-runway` in globals.css); phones draw it as they scroll past.
 */
export function OneSystem() {
  return (
    <Section id="system" spacing="compact" aria-labelledby="system-title">
      <div className="flow-runway">
        <div className="flow-stage">
          <SectionHeading
            id="system-title"
            eyebrow="How it works"
            title="Scattered tools in."
            accent="One connected system out."
            action={<TextLink href="/services">What we build</TextLink>}
            size="compact"
          />
          <SystemFlow />
        </div>
      </div>
    </Section>
  );
}
