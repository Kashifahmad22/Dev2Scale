import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TextLink } from "@/components/ui/Button";
import { CardMedia, StatusTag } from "@/components/ui/DeviceFrame";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { gharbeyond, patnaFashion, receptionist, type ProjectSummary, type Shot } from "@/data/work";

/**
 * Two real projects: one line on the outcome, one line of caveat. The full
 * evidence and disclaimers live on /work/*.
 */
export function SelectedWork() {
  return (
    <Section id="work" spacing="compact">
      <SectionHeading
        eyebrow="Selected work"
        title="We’ve closed these gaps"
        accent="for real businesses."
        action={<TextLink href="/work">All work</TextLink>}
        size="compact"
      />

      <div className="grid gap-3 lg:grid-cols-2 lg:gap-6">
        <WorkCard
          project={gharbeyond.summary}
          shots={[gharbeyond.walkthrough[4].shot]}
          cta="See the website"
          outcome={gharbeyond.summary.headline}
          caveat="Live site. No traffic or booking numbers shared."
        />
        <WorkCard
          project={patnaFashion.summary}
          shots={patnaFashion.creatives}
          cta="See the campaign"
          outcome={patnaFashion.outcomeSentence}
          caveat={patnaFashion.attributionShort}
        />
      </div>

      <TextLink href={receptionist.summary.href} className="mt-3 min-h-11 text-support lg:mt-4">
        Ads make phones ring. See our AI receptionist prototype take a call
      </TextLink>
    </Section>
  );
}

function WorkCard({
  project: p,
  shots,
  cta,
  outcome,
  caveat,
}: {
  project: ProjectSummary;
  /** One desktop screen, or two tall creatives. */
  shots: Shot[];
  cta: string;
  outcome: string;
  caveat: string;
}) {
  return (
    <article className="rise group relative flex flex-col overflow-hidden rounded border border-line bg-card transition-[border-color,translate] duration-300 ease-clean hover:border-ink/40 motion-safe:hover:[translate:0_-4px]">
      <CardMedia shots={shots} className="lg:!aspect-[2/1]" />
      <div className="flex flex-1 flex-col p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-[clamp(1.625rem,1.4rem+1.1vw,2.25rem)] font-bold leading-none tracking-[-0.04em] text-ink">
            <Link href={p.href} className="after:absolute after:inset-0">
              {p.client}
            </Link>
          </h3>
          <StatusTag status={p.status} />
        </div>
        <p className="mt-3 text-support font-medium text-ink">{outcome}</p>
        <p className="mt-1 text-sm text-ink-muted">{caveat}</p>
        <span aria-hidden className="mt-auto inline-flex items-center gap-1.5 pt-4 text-support font-medium text-accent">
          {cta} <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5" />
        </span>
      </div>
    </article>
  );
}
