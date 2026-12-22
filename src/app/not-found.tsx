import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/SectionHeading";

export const metadata = { title: "Page not found", robots: { index: false, follow: true } };

const links = [
  { label: "Services", href: "/services" },
  { label: "Solutions & demos", href: "/solutions" },
  { label: "Process", href: "/process" },
  { label: "Work", href: "/work" },
];

export default function NotFound() {
  return (
    <main id="main" data-gl="scatter" className="theme-dark relative flex min-h-[80svh] items-center overflow-hidden bg-void pb-20 pt-[calc(var(--header-height)+3rem)]">
      <div aria-hidden className="grid-paper-dark pointer-events-none absolute inset-0 [mask-image:radial-gradient(60%_60%_at_50%_40%,black,transparent_80%)]" />
      <Container className="relative">
        <Eyebrow index="404">Page not found</Eyebrow>
        <h1 className="mt-6 max-w-3xl text-display-lg text-ink">
          This page didn’t make it <span className="text-accent">to launch.</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-ink-soft">
          The link may be old or mistyped. Here are the places most people are looking for.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href="/" size="lg">
            Back to home
          </Button>
          <Button href="/contact" size="lg" variant="secondary">
            Contact us
          </Button>
        </div>
        <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t pt-6">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="font-medium text-ink hover:text-accent">
                {l.label} →
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </main>
  );
}
