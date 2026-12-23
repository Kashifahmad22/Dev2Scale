import { Container } from "@/components/ui/Container";

interface LegalShellProps {
  title: string;
  updated: string;
  intro: React.ReactNode;
  children: React.ReactNode;
}

/** Shared layout for Privacy and Terms. */
export function LegalShell({ title, updated, intro, children }: LegalShellProps) {
  return (
    <main id="main" className="bg-canvas pb-24 pt-[calc(var(--header-height)+2.5rem)] lg:pt-[calc(var(--header-height)+3.5rem)]">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h1 className="text-display-md text-ink">{title}</h1>
            <p className="label mt-4 text-ink-muted">Last updated · {updated}</p>
          </div>
          <div className="lg:col-span-8">
            <div className="max-w-prose text-[1.0625rem] leading-relaxed text-ink-soft">{intro}</div>
            <div className="mt-12 max-w-prose space-y-10">{children}</div>
          </div>
        </div>
      </Container>
    </main>
  );
}

export function LegalSection({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <section className="border-t pt-8">
      <h2 className="text-xl font-semibold text-ink">{heading}</h2>
      <div className="mt-3 space-y-3 text-[0.9375rem] leading-relaxed text-ink-soft [&_a]:text-accent [&_a]:underline [&_a]:underline-offset-2 [&_li]:ml-5 [&_ul]:list-disc [&_ul]:space-y-1.5">
        {children}
      </div>
    </section>
  );
}
