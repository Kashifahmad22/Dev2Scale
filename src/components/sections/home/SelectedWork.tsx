import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button, TextLink } from "@/components/ui/Button";
import { StatusTag } from "@/components/ui/DeviceFrame";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WorldSlot } from "@/components/world/WorldSlot";
import { galleryImages, gharbeyond, patnaFashion, receptionist, type ProjectSummary, type Shot } from "@/data/work";

/**
 * Selected work: two real projects side by side, then the gap the campaign
 * opened (calls that need answering). Teasers only; the evidence and its
 * caveats live on /work/*, and the reported result keeps its attribution
 * note even here.
 */
export function SelectedWork() {
  const [, creative] = patnaFashion.creatives;
  return (
    <Section tone="night" id="work" spacing="compact" className="theme-dark">
      <SectionHeading
        tone="dark"
        eyebrow="Selected work"
        title="We’ve closed these gaps"
        accent="for real businesses."
        action={<TextLink href="/work">All work, including the PSH Sarees store</TextLink>}
        size="compact"
      />

      <WorldSlot scene="gallery" images={galleryImages} className="world-only h-56 sm:h-80 lg:-mt-6 lg:h-[27rem]" />

      <div className="world-rise grid gap-3 lg:grid-cols-2 lg:gap-6">
        <WorkCard project={gharbeyond.summary} shot={gharbeyond.walkthrough[4].shot} cta="See the website">
          <ul className="mt-4 flex flex-wrap gap-2 border-t border-line pt-4 max-sm:hidden">
            {gharbeyond.summary.capabilities.map((c) => (
              <li key={c} className="rounded border border-line px-3 py-1 text-sm text-ink-soft">
                {c}
              </li>
            ))}
          </ul>
        </WorkCard>
        <WorkCard project={patnaFashion.summary} shot={creative} cta="See the campaign" portrait>
          <p className="mt-3 border-t border-line pt-3 text-support font-medium text-ink">{patnaFashion.outcomeSentence}</p>
          <p className="mt-1.5 text-sm text-ink-muted">{patnaFashion.attributionNote}</p>
        </WorkCard>
      </div>

      <div className="mt-3 flex flex-col gap-3 rounded-2xl border border-line bg-card p-4 sm:p-6 lg:mt-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
        <p className="max-w-3xl text-sm text-ink-soft sm:text-support">
          <strong className="font-display text-xl font-semibold tracking-[-0.015em] text-ink">
            445 calls placed. Every one needs answering.
          </strong>
          <span className="mt-1 block">
            That’s Patna Fashion’s whole ad account, across 11 campaigns, verified in Meta Ads Manager. Next: how an AI
            receptionist handles a call, shown as a labelled prototype.
          </span>
        </p>
        <Button href={receptionist.summary.href} variant="secondary" className="flex-none">
          Step through a call
        </Button>
      </div>
    </Section>
  );
}

function WorkCard({
  project: p,
  shot,
  cta,
  portrait = false,
  children,
}: {
  project: ProjectSummary;
  shot: Shot;
  cta: string;
  /** Tall phone creative instead of a desktop screen. */
  portrait?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <article data-tilt className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-card transition-colors duration-200 hover:border-ink/40">
      <div className={portrait ? "relative h-44 overflow-hidden bg-night sm:h-72 lg:h-[21rem]" : "relative h-44 overflow-hidden bg-paper sm:h-72 lg:h-[21rem]"}>
        {portrait ? (
          <Image
            src={shot.src}
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            sizes="(min-width: 1024px) 320px, 60vw"
            className="mx-auto mt-6 h-auto w-[52%] max-w-[17rem] rounded-t-xl ring-1 ring-white/15"
          />
        ) : (
          <Image
            src={shot.src}
            alt={shot.alt}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-top"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-ink-muted">
          <span className="max-sm:hidden">{p.category}</span>
          <StatusTag status={p.status} />
        </div>
        <h3 className="mt-2 font-display text-[clamp(1.75rem,1.4rem+1.6vw,2.75rem)] font-bold leading-none tracking-[-0.04em] text-ink">
          <Link href={p.href} className="after:absolute after:inset-0">
            {p.client}
          </Link>
        </h3>
        <p className="mt-2 text-support text-ink-soft">{p.headline}</p>
        {children}
        <span aria-hidden className="mt-auto inline-flex items-center gap-1.5 pt-3 text-support font-medium text-accent sm:pt-4">
          {cta} <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5" />
        </span>
      </div>
    </article>
  );
}
