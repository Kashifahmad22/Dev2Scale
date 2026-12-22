import { CalendarDays, Check, Mail, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/sections/ContactForm";
import { EngagementModels } from "@/components/sections/EngagementModels";
import { directChannels } from "@/components/sections/FinalCTA";
import { FounderPortraitCard } from "@/components/story/FounderPortraitCard";
import { TextLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { credibilityPoints, homeCta } from "@/data/home";
import { founder } from "@/data/founder";
import { getWhatsAppUrl, siteConfig } from "@/config/site";

/** How to work with us, who you deal with, and the enquiry card. */
export function ContactFinale() {
  const whatsapp = getWhatsAppUrl("Hi Dev2Scale, I’d like to discuss a project.");
  const { calendly, email } = siteConfig.contact;
  const channels = [
    calendly && { label: "Book a call", href: calendly, icon: CalendarDays },
    whatsapp && { label: "WhatsApp us", href: whatsapp, icon: MessageCircle },
    email && { label: "Email", href: `mailto:${email}`, icon: Mail },
  ].filter(Boolean) as { label: string; href: string; icon: typeof Mail }[];

  return (
    <Section tone="void" scene="streams" id="contact" spacing="compact" aria-labelledby="models-title" className="theme-dark">
      <Eyebrow tone="dark">Working together</Eyebrow>
      <h2 id="models-title" className="mt-3 text-[clamp(1.75rem,1.35rem+1.6vw,2.625rem)] leading-[1.08] tracking-[-0.035em]">
        Three ways to start. <span className="text-white/65">One team throughout.</span>
      </h2>
      <EngagementModels className="mt-5 lg:mt-7" />

      <div className="mt-4 grid gap-4 lg:mt-5 lg:grid-cols-12 lg:gap-5">
        <FounderPortraitCard compact className="lg:col-span-5" />
        <div className="flex flex-col justify-center border border-line bg-card p-4 sm:p-6 lg:col-span-7">
          <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {credibilityPoints.map((c) => (
              <li key={c.title} className="flex gap-2.5">
                <Check size={17} strokeWidth={2.5} aria-hidden className="mt-1 flex-none text-brand-sky" />
                <p className="text-sm leading-relaxed text-ink-muted">
                  <span className="block text-support font-semibold text-ink">{c.title}</span>
                  {c.body}
                </p>
              </li>
            ))}
          </ul>
          {founder.story[0] ? <p className="mt-4 text-support text-ink-soft">{founder.story[0]}</p> : null}
          <TextLink href="/about" tone="light" className="mt-3 min-h-11 self-start text-support">
            More about us
          </TextLink>
        </div>
      </div>

      <div id="enquiry" className="mt-8 grid scroll-mt-20 border border-line lg:mt-12 lg:grid-cols-[5fr_7fr]">
        <div className="relative flex flex-col justify-between gap-6 overflow-hidden bg-[radial-gradient(70%_55%_at_100%_0%,#FA5A1E,transparent_75%),linear-gradient(165deg,#8C2507_0%,#5E1C0C_45%,#070D1F_100%)] p-5 sm:p-8 lg:p-10">
          <h2 className="max-w-[13ch] text-[clamp(1.875rem,1.4rem+2vw,3.25rem)] font-bold leading-[1.02] tracking-[-0.04em] text-white">
            {homeCta.title} <span className="text-white/80">{homeCta.accent}</span>
          </h2>
          <div>
            <p className="max-w-md text-support text-white/85 max-lg:hidden">{homeCta.body}</p>
            <ul className="flex flex-wrap gap-2 lg:mt-6">
              {channels.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="inline-flex min-h-11 items-center gap-2 rounded border border-white/35 bg-void/30 px-4 text-sm font-medium text-white transition-colors duration-200 hover:border-white hover:bg-void/60"
                  >
                    <Icon size={16} aria-hidden /> {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <ContactForm channels={directChannels()} compact />
      </div>
    </Section>
  );
}
