import { Accordion } from "@/components/ui/Accordion";
import { JsonLd } from "@/components/ui/JsonLd";
import { Reveal } from "@/components/ui/Reveal";
import { Section, type SectionTone } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/Button";
import type { FaqItem } from "@/content/home";
import { faqSchema } from "@/lib/schema";

/**
 * FAQ section with FAQPage JSON-LD for exactly the questions rendered.
 */
export function FAQSection({
  items,
  index,
  title = "Questions we’re asked before every project.",
  tone = "canvas",
  withSchema = true,
}: {
  items: FaqItem[];
  index?: string;
  title?: string;
  tone?: SectionTone;
  withSchema?: boolean;
}) {
  return (
    <Section tone={tone} id="faq" aria-labelledby="faq-title">
      {withSchema ? <JsonLd data={faqSchema(items)} /> : null}
      <div className="grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <Eyebrow index={index}>FAQ</Eyebrow>
          <h2 id="faq-title" className="mt-5 text-display-sm text-ink">
            {title}
          </h2>
          <p className="mt-5 text-[0.9375rem] leading-relaxed text-ink-soft">Something else on your mind? Ask us directly.</p>
          <TextLink href="/contact" className="mt-4">
            Ask a question
          </TextLink>
        </Reveal>
        <div className="lg:col-span-8">
          <Accordion items={items} />
        </div>
      </div>
    </Section>
  );
}
