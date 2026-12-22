import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SystemFlow } from "@/components/sections/home/SystemFlow";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { capabilities } from "@/data/home";

/** Scattered tools in, one connected system out; then what we build, by name. */
export function OneSystem() {
  return (
    <Section tone="void" id="system" spacing="compact" aria-labelledby="system-title">
      <SectionHeading
        id="system-title"
        tone="dark"
        eyebrow="How it works"
        title="Scattered tools in."
        accent="One connected system out."
        layout="stacked"
        size="compact"
      />
      <SystemFlow />
      <ul className="mt-6 grid border-l border-t border-line-dark sm:grid-cols-2 lg:mt-9 lg:grid-cols-5">
        {capabilities.map((c) => (
          <li key={c.href} className="border-b border-r border-line-dark max-lg:last:col-span-full">
            <Link href={c.href} className="group flex h-full flex-col p-4 transition-colors duration-200 hover:bg-night-soft lg:p-5">
              <span className="flex items-start justify-between gap-2">
                <span className="text-lg font-semibold leading-snug tracking-[-0.02em] text-white">{c.title}</span>
                <ArrowUpRight size={17} aria-hidden className="mt-1 flex-none text-white/50 transition-colors group-hover:text-brand-sky" />
              </span>
              <span className="mt-1 text-support text-white/70">{c.body}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
