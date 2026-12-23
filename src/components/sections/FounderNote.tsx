import { FounderPortraitCard } from "@/components/story/FounderPortraitCard";
import { founder, principles } from "@/data/founder";
import { evidenceLabels } from "@/data/agency";
import { patnaFashion as pf } from "@/data/work";
import { TextLink } from "@/components/ui/Button";

/** Founder card, story, one campaign's numbers, narrative and the four working principles (/about). */
export function FounderNote() {
  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <FounderPortraitCard className="w-full max-w-[24rem] self-start lg:col-span-4" />
      <div className="lg:col-span-8">
        {founder.story.length ? (
          <div className="mb-10">
            <div className="max-w-2xl space-y-4 text-body text-ink-soft">
              {founder.story.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <blockquote className="mt-6 max-w-[34ch] border-l-2 border-brand-orange pl-5 text-display-sm font-semibold text-ink">
              “{founder.belief}”
            </blockquote>
            <ul className="mt-8 grid gap-x-8 gap-y-5 sm:grid-cols-3">
              {founder.expertise.map((e) => (
                <li key={e.title} className="border-t border-ink/15 pt-3">
                  <p className="font-semibold text-ink">{e.title}</p>
                  <p className="mt-1 text-support text-ink-soft">{e.body}</p>
                </li>
              ))}
            </ul>
            <CampaignProof />
          </div>
        ) : null}
        <h3 className="max-w-[26ch] text-display-sm text-ink">{founder.whyUnified.title}</h3>
        <div className="mt-4 max-w-2xl space-y-3 text-body text-ink-soft">
          {founder.whyUnified.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <ul className="mt-10 grid gap-x-10 gap-y-7 sm:grid-cols-2">
          {principles.map((p, i) => (
            <li key={p.title} className="border-t border-ink/15 pt-4">
              <p className="label text-accent">{String(i + 1).padStart(2, "0")}</p>
              <h4 className="mt-2 text-lg font-semibold text-ink">{p.title}</h4>
              <p className="mt-1.5 text-support text-ink-soft">{p.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** One real campaign in three figures, each with its source. */
function CampaignProof() {
  const figures = [pf.outcome[0], ...pf.campaign.figures.filter((f) => f.onAbout)];
  return (
    <figure className="mt-8 border border-line bg-card p-5 sm:p-6">
      <p className="font-semibold text-ink">One campaign, in numbers: Patna Fashion</p>
      <dl className="mt-4 grid gap-5 sm:grid-cols-3">
        {figures.map((f) => (
          <div key={f.label} className="flex flex-col">
            <dt className="order-2 mt-1.5 text-support text-ink-soft">{f.label}</dt>
            <dd className="font-display text-4xl font-semibold leading-none tracking-[-0.04em] text-ink">{f.value}</dd>
            <dd className="order-3 mt-1 text-sm text-ink-muted">{evidenceLabels[f.evidence]}</dd>
          </div>
        ))}
      </dl>
      <figcaption className="mt-4 text-sm text-ink-muted">
        {pf.attributionNote} Results from one client campaign; outcomes vary by business, market and campaign.{" "}
        <TextLink href={pf.summary.href}>See the case study</TextLink>
      </figcaption>
    </figure>
  );
}
