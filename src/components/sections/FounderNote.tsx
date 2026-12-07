import Image from "next/image";
import { Linkedin } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/config/site";

const principles = [
  {
    title: "You talk to the people doing the work",
    body: "The person who scopes your project stays involved in building it. No account-manager layer in between.",
  },
  {
    title: "Business problem first, tools second",
    body: "We start with where customers and time are being lost, then choose the website, workflow or campaign that fixes it.",
  },
  {
    title: "Honest about what we know",
    body: "Published prices, results shown with their source, demos labelled as demos — and a straight answer when something isn’t a fit.",
  },
  {
    title: "You own what we build",
    body: "Domains, ad accounts, code and automation tools are set up in your name, so you’re never locked in.",
  },
];

/**
 * Founder-led working model. Founder identity renders only when supplied in
 * siteConfig.founder — no invented biography.
 */
export function FounderNote() {
  const { founder } = siteConfig;
  const hasFounder = Boolean(founder.name);
  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <Reveal className="lg:col-span-5">
        {hasFounder ? (
          <figure>
            {founder.photo ? (
              <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-xl bg-paper">
                <Image src={founder.photo} alt={`${founder.name}, ${founder.role}`} fill sizes="(min-width: 1024px) 24rem, 90vw" className="object-cover" />
              </div>
            ) : null}
            <figcaption className="mt-6">
              <p className="font-display text-2xl font-semibold text-ink">{founder.name}</p>
              <p className="text-ink-muted">{founder.role}</p>
              {founder.linkedin ? (
                <a href={founder.linkedin} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline">
                  <Linkedin size={15} aria-hidden /> LinkedIn
                </a>
              ) : null}
            </figcaption>
            {founder.bio.length ? (
              <div className="mt-6 space-y-4 text-[1.0625rem] leading-relaxed text-ink-soft">
                {founder.bio.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            ) : null}
          </figure>
        ) : (
          <div>
            <p className="font-display text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)] font-medium leading-[1.12] tracking-[-0.02em] text-ink">
              A small, founder-led team. The person who understands your business is the person building for it.
            </p>
            <p className="label mt-6 text-ink-muted">How Dev2Scale works</p>
          </div>
        )}
      </Reveal>
      <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-7">
        {principles.map((p, i) => (
          <li key={p.title} className="border-t border-ink/15 pt-5">
            <p className="label text-accent">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="mt-3 font-sans text-lg font-semibold text-ink">{p.title}</h3>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">{p.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
