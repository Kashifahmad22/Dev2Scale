import { CalendarDays, Mail, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/sections/ContactForm";
import { directChannels } from "@/components/sections/FinalCTA";
import { FounderSnapshot } from "@/components/story/FounderPortraitCard";
import { Section } from "@/components/ui/Section";
import { homeCta } from "@/data/home";
import { getWhatsAppUrl, siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/** Who you deal with, and the enquiry card. Engagement models are on /process. */
export function ContactFinale() {
  const whatsapp = getWhatsAppUrl("Hi Dev2Scale, I’d like to discuss a project.");
  const { calendly, email } = siteConfig.contact;
  const channels = [
    calendly && { label: "Book a call", href: calendly, icon: CalendarDays },
    whatsapp && { label: "WhatsApp us", href: whatsapp, icon: MessageCircle },
    email && { label: "Email", href: `mailto:${email}`, icon: Mail },
  ].filter(Boolean) as { label: string; href: string; icon: typeof Mail }[];

  return (
    <Section id="contact" spacing="compact" aria-labelledby="contact-title">
      <FounderSnapshot />
      <div id="enquiry" className="mt-5 grid scroll-mt-20 border border-line lg:mt-7 lg:grid-cols-[5fr_7fr]">
        <div className="relative flex flex-col justify-between gap-6 overflow-hidden bg-[radial-gradient(70%_55%_at_100%_0%,#FA5A1E,transparent_75%),linear-gradient(165deg,#8C2507_0%,#5E1C0C_45%,#070D1F_100%)] p-5 sm:p-8">
          <h2 id="contact-title" className="max-w-[13ch] text-[clamp(1.875rem,1.4rem+2vw,3.25rem)] font-bold leading-[1.02] tracking-[-0.04em] text-white">
            {homeCta.title} <span className="text-white/80">{homeCta.accent}</span>
          </h2>
          <div>
            <p className="max-w-md text-support text-white/85 max-lg:hidden">{homeCta.body}</p>
            {/* A step below the white "Send enquiry": booking leads at full width, the other two sit under it. */}
            <ul className="grid grid-cols-[3fr_2fr] gap-2 sm:grid-cols-2 lg:mt-6 lg:max-w-md">
              {channels.map(({ label, href, icon: Icon }, i) => (
                <li key={label} className={cn(i === 0 && "col-span-2")}>
                  <a
                    href={href}
                    {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={cn(
                      "flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded border px-3 font-semibold sm:gap-2.5 sm:px-4 text-white transition-colors duration-200",
                      i === 0
                        ? "border-brand-amber/70 bg-brand-orange/40 hover:border-brand-amber hover:bg-brand-orange/55"
                        : "border-white/40 bg-white/10 text-support hover:border-white/70 hover:bg-white/20",
                    )}
                  >
                    <Icon size={18} aria-hidden className={cn("flex-none", i === 0 && "text-brand-amber")} /> {label}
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
