import { CaseNav, type ChapterLink } from "@/components/sections/work/CaseNav";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Container } from "@/components/ui/Container";
import { PhoneFrame, StatusTag } from "@/components/ui/DeviceFrame";
import { Eyebrow } from "@/components/ui/SectionHeading";
import type { Decision, Figure, ProjectSummary, Shot } from "@/data/work";
import { cn } from "@/lib/utils";

/** Shared parts of the client case studies (/work/gharbeyond, psh-sarees, patna-fashion). */

export function CaseHero({
  crumbs,
  summary,
  title,
  accent,
  badge,
  tone = "light",
  children,
  visual,
}: {
  crumbs: { label: string; href: string }[];
  summary: ProjectSummary;
  title: string;
  accent: string;
  /** Status pill beside the client tag, e.g. "Built · launching soon". */
  badge?: string;
  tone?: "light" | "dark";
  /** Links or the reported result, under the intro. */
  children?: React.ReactNode;
  visual: React.ReactNode;
}) {
  const dark = tone === "dark";
  return (
    <section
      className={cn(
        "relative overflow-hidden pb-12 pt-[calc(var(--header-height)+2rem)] lg:pb-16",
        dark ? "bg-night text-white" : "bg-canvas text-ink",
      )}
    >
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]",
          dark ? "grid-paper-dark" : "grid-paper",
        )}
      />
      <Container className="relative">
        <Breadcrumbs items={crumbs} tone={tone} />
        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3">
              <StatusTag status={summary.status} tone={tone} />
              {badge ? (
                <span className="rounded-full border border-ember/40 px-3 py-1 text-xs font-medium text-ember">{badge}</span>
              ) : null}
            </div>
            <h1 className="mt-5 font-display text-display-lg font-semibold">
              {title}
              <span className={cn("block text-display-sm", dark ? "text-white/70" : "text-ink-muted")}>{accent}</span>
            </h1>
            <p className={cn("mt-5 max-w-xl text-body", dark ? "text-white/75" : "text-ink-soft")}>{summary.dek}</p>
            {children}
          </div>
          <div className="lg:col-span-6">{visual}</div>
        </div>
      </Container>
    </section>
  );
}

/** Sticky spec sidebar + chapters. */
export function CaseBody({
  chapters,
  facts,
  children,
}: {
  chapters: ChapterLink[];
  facts: { label: string; value: string }[];
  children: React.ReactNode;
}) {
  return (
    <div className="border-t border-line bg-canvas">
      <Container className="py-10 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <aside aria-label="Project overview" className="min-w-0 lg:col-span-3">
            <div className="flex flex-col gap-6 lg:sticky lg:top-24">
              <CaseNav chapters={chapters} />
              <dl className="grid gap-x-6 gap-y-3.5 border-t border-ink/15 pt-5 sm:grid-cols-2 lg:grid-cols-1">
                {facts.map((f) => (
                  <div key={f.label}>
                    <dt className="text-sm text-ink-muted">{f.label}</dt>
                    <dd className="mt-0.5 text-sm font-medium leading-relaxed text-ink">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
          <div className="min-w-0 space-y-14 lg:col-span-9 lg:space-y-14">{children}</div>
        </div>
      </Container>
    </div>
  );
}

export function Chapter({
  id,
  index,
  label,
  title,
  accent,
  intro,
  children,
}: {
  id: string;
  index: number;
  label: string;
  title: string;
  accent?: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24">
      <Eyebrow index={String(index).padStart(2, "0")}>{label}</Eyebrow>
      <h2 id={`${id}-title`} className="mt-3 max-w-[30ch] text-display-sm text-ink">
        {title} {accent ? <span className="text-ink-muted">{accent}</span> : null}
      </h2>
      {intro ? <p className="mt-3 max-w-3xl text-body text-ink-soft">{intro}</p> : null}
      <div className="mt-6">{children}</div>
    </section>
  );
}

/** The business and the challenge, side by side. */
export function ContextBlock({ context, challenge }: { context: string; challenge: string[] }) {
  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
      <p className="text-lead text-ink">{context}</p>
      <NumberedList items={challenge} />
    </div>
  );
}

export function NumberedList({ items }: { items: string[] }) {
  return (
    <ol className="divide-y divide-ink/15 border-y border-ink/15">
      {items.map((c, i) => (
        <li key={c} className="grid grid-cols-[1.75rem_1fr] gap-2 py-3.5">
          <span className="font-mono text-xs leading-6 text-accent">{String(i + 1).padStart(2, "0")}</span>
          <p className="text-support text-ink-soft">{c}</p>
        </li>
      ))}
    </ol>
  );
}

/** Three phone screens on night, with the one thing to notice. */
export function PhoneRow({ title, body, shots }: { title: string; body: string; shots: Shot[] }) {
  return (
    <div className="mt-8 grid gap-8 rounded-2xl bg-night p-5 text-white sm:p-6 lg:grid-cols-12 lg:items-center">
      <div className="lg:col-span-4">
        <h3 className="font-display text-xl font-semibold tracking-[-0.015em]">{title}</h3>
        <p className="mt-2 text-support text-white/75">{body}</p>
      </div>
      <div className="grid grid-cols-3 gap-3 lg:col-span-6 lg:col-start-7 lg:gap-5">
        {shots.map((shot) => (
          <figure key={shot.src}>
            <PhoneFrame shot={shot} crop sizes="(min-width: 1024px) 180px, 30vw" />
            <figcaption className="mt-2.5 text-center text-xs text-white/75">{shot.caption}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

/**
 * Decisions with a recorded alternative as Decision · Alternative · Why
 * cards; the rest as short notes underneath.
 */
export function DecisionCallouts({ decisions }: { decisions: Decision[] }) {
  const callouts = decisions.filter((d) => d.alternative);
  const notes = decisions.filter((d) => !d.alternative);
  return (
    <div>
      <ol className="space-y-3">
        {callouts.map((d) => (
          <li key={d.title} className="grid gap-4 rounded-xl border border-line bg-card p-5 sm:grid-cols-12 sm:gap-6 sm:p-6">
            <div className="sm:col-span-4">
              <p className="text-sm font-medium text-accent">Decision</p>
              <h3 className="title-item mt-1 text-ink">{d.title}</h3>
            </div>
            <div className="sm:col-span-3">
              <p className="text-sm font-medium text-ink-muted">Alternative</p>
              <p className="mt-1 text-support text-ink-soft">{d.alternative}</p>
            </div>
            <div className="sm:col-span-5">
              <p className="text-sm font-medium text-signal">Why</p>
              <p className="mt-1 text-support text-ink-soft">{d.body}</p>
            </div>
          </li>
        ))}
      </ol>
      {notes.length ? (
        <ul className="mt-6 grid gap-x-10 gap-y-5 sm:grid-cols-2">
          {notes.map((d) => (
            <li key={d.title}>
              <h3 className="font-semibold text-ink">{d.title}</h3>
              <p className="mt-1 text-support text-ink-soft">{d.body}</p>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

/** Figures in a row; the source line above them is supplied by the caller. */
export function FigureRow({ source, figures }: { source: string; figures: Figure[] }) {
  return (
    <div>
      <p className="text-sm font-medium text-ink-muted">{source}</p>
      <dl className="mt-3 grid grid-cols-3 gap-4 border-t border-ink pt-4">
        {figures.map((f) => (
          <div key={f.label} className="flex flex-col-reverse justify-end">
            <dt className="mt-1 text-sm leading-snug text-ink-soft">
              {f.label}
              <span className="mt-1 hidden text-xs leading-snug text-ink-muted sm:block">{f.note}</span>
            </dt>
            <dd className="font-display text-[clamp(1.75rem,1.2rem+1.6vw,2.5rem)] font-semibold tracking-[-0.03em] text-ink">{f.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** Closing chapter: what the work shows, beside the note on what we can't claim. */
export function ResultsBlock({ items, noteTitle, children }: { items: string[]; noteTitle: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-6 lg:grid-cols-2 lg:gap-10">
      <ul className="divide-y divide-ink/15 border-y border-ink/15">
        {items.map((d) => (
          <li key={d} className="py-3 text-support text-ink">
            {d}
          </li>
        ))}
      </ul>
      <div className="self-start rounded-xl border border-ink/15 bg-card p-5 text-support text-ink-soft">
        <p className="mb-1 font-semibold text-ink">{noteTitle}</p>
        {children}
      </div>
    </div>
  );
}
