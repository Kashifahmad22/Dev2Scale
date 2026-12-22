import { FounderPortraitCard } from "@/components/story/FounderPortraitCard";
import { TextLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { founder } from "@/data/founder";
import { aboutContent } from "@/data/home";

/** Who is behind it, in one glance. The full story is on /about. */
export function FounderSnapshot() {
  return (
    <Section tone="paper" id="about" spacing="compact" aria-labelledby="about-title">
      <div className="grid items-center gap-5 lg:grid-cols-12 lg:gap-14">
        <FounderPortraitCard compact className="lg:col-span-5" />
        <div className="lg:col-span-7">
          <Eyebrow>About Dev2Scale</Eyebrow>
          <h2 id="about-title" className="mt-3 font-display text-[1.625rem] font-semibold leading-[1.1] tracking-[-0.03em] text-ink lg:text-[2.25rem]">
            {aboutContent.title} <span className="text-ink-muted">{aboutContent.accent}</span>
          </h2>
          <p className="mt-3 max-w-2xl text-body text-ink-soft">{aboutContent.body}</p>
          {founder.story[0] ? <p className="mt-3 max-w-2xl text-body text-ink-soft">{founder.story[0]}</p> : null}
          <TextLink href="/about" className="mt-1 lg:mt-3">
            More about us
          </TextLink>
        </div>
      </div>
    </Section>
  );
}
