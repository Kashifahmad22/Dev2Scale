import { FounderPortraitCard } from "@/components/story/FounderPortraitCard";
import { founder, principles } from "@/data/founder";

/** Founder card, narrative and the four working principles (/about). */
export function FounderNote() {
  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <FounderPortraitCard className="w-full max-w-[24rem] self-start lg:col-span-4" />
      <div className="lg:col-span-8">
        {founder.story.length ? (
          <div className="mb-8 space-y-3 text-lead text-ink-soft">
            {founder.story.map((p) => (
              <p key={p}>{p}</p>
            ))}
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
