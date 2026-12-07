import { CalendarCheck, Check, Clock, MessageCircle, Phone, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * A believable business website for a fictional clinic: desktop browser,
 * the same site on a phone, and an "enquiry received" notification. Real
 * copy instead of skeleton bars. Illustration only.
 */
export function WebsiteMock({ withStore = false, className }: { withStore?: boolean; className?: string }) {
  return (
    <div aria-hidden className={cn("relative pb-12 pr-10 sm:pb-16 sm:pr-16", className)}>
      {/* Desktop browser */}
      <div className="overflow-hidden rounded-xl border border-ink/10 bg-card shadow-[0_30px_60px_-30px_rgba(11,21,51,0.35)]">
        <div className="flex items-center gap-1.5 border-b bg-paper px-3 py-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
          <span className="mx-auto rounded-md bg-card px-10 py-0.5 font-mono text-[0.625rem] text-ink-muted">lakesidedental.in</span>
        </div>
        <div className="flex items-center justify-between border-b px-5 py-3">
          <span className="flex items-center gap-1.5 text-[0.75rem] font-semibold text-ink">
            <span className="h-3.5 w-3.5 rounded-full bg-signal" /> Lakeside Dental
          </span>
          <span className="hidden gap-4 text-[0.625rem] text-ink-soft sm:flex">
            <span>Treatments</span>
            <span>Our team</span>
            <span>Visit us</span>
          </span>
          <span className="rounded-full bg-ink px-2.5 py-1 text-[0.5625rem] font-medium text-white">Book a visit</span>
        </div>
        <div className="grid gap-4 p-5 sm:grid-cols-5">
          <div className="sm:col-span-3">
            <p className="font-mono text-[0.5625rem] uppercase tracking-[0.14em] text-signal">Family dentistry</p>
            <p className="mt-1.5 font-display text-[1.5rem] font-semibold leading-[1.05] tracking-[-0.03em] text-ink">
              Gentle dental care, open till 9&nbsp;pm.
            </p>
            <p className="mt-2 text-[0.6875rem] leading-relaxed text-ink-soft">
              Check-ups, cleaning and same-week emergency appointments — book online or message us.
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <span className="inline-flex h-6 items-center gap-1 rounded-full bg-accent px-2.5 text-[0.5625rem] font-medium text-white">
                <CalendarCheck size={10} /> Book a visit
              </span>
              <span className="inline-flex h-6 items-center gap-1 rounded-full border border-ink/15 px-2.5 text-[0.5625rem] font-medium text-ink">
                <MessageCircle size={10} /> WhatsApp
              </span>
              <span className="inline-flex h-6 items-center gap-1 rounded-full border border-ink/15 px-2.5 text-[0.5625rem] font-medium text-ink">
                <Phone size={10} /> Call
              </span>
            </div>
          </div>
          <div className="space-y-2 sm:col-span-2">
            <div className="rounded-lg border bg-canvas p-2.5">
              <p className="flex items-center gap-1 text-[0.5625rem] text-ink-muted">
                <Clock size={9} /> Next available
              </p>
              <p className="mt-0.5 text-[0.75rem] font-semibold text-ink">Tomorrow, 10:30 am</p>
            </div>
            <div className="rounded-lg border bg-canvas p-2.5">
              <p className="text-[0.5625rem] text-ink-muted">Open today</p>
              <p className="mt-0.5 text-[0.75rem] font-semibold text-ink">9:00 am – 9:00 pm</p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-4 border-t bg-paper/60 text-center text-[0.5625rem] font-medium text-ink-soft">
          {["Check-ups", "Cleaning", "Braces", "Emergencies"].map((t, i) => (
            <span key={t} className={cn("py-2.5", i > 0 && "border-l")}>
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Phone */}
      <div className="absolute bottom-0 right-0 w-[37%] max-w-[11rem] overflow-hidden rounded-[1.4rem] border-[4px] border-ink bg-canvas shadow-[0_30px_60px_-25px_rgba(11,21,51,0.5)]">
        <div className="mx-auto mt-1.5 h-1 w-8 rounded-full bg-ink/20" />
        <div className="p-3">
          <p className="text-[0.5rem] font-semibold text-ink">Lakeside Dental</p>
          <p className="mt-1.5 font-display text-[0.8125rem] font-semibold leading-[1.05] tracking-tight text-ink">Gentle dental care, open till 9&nbsp;pm.</p>
          <div className="mt-2 h-5 rounded-full bg-accent text-center text-[0.5rem] font-medium leading-5 text-white">Book a visit</div>
          <div className="mt-1 h-5 rounded-full border border-ink/15 text-center text-[0.5rem] font-medium leading-5 text-ink">WhatsApp us</div>
          <div className="mt-2 flex items-center gap-1 rounded-md bg-success-soft px-1.5 py-1 text-[0.5rem] font-medium text-success">
            <Check size={9} strokeWidth={3} /> Enquiry received
          </div>
        </div>
      </div>

      {withStore ? (
        <div className="absolute -bottom-2 left-10 hidden w-[42%] max-w-[13rem] rounded-xl border bg-card p-2.5 shadow-[0_30px_60px_-25px_rgba(11,21,51,0.45)] sm:block">
          <div className="flex gap-2.5">
            <div className="h-14 w-14 flex-none rounded-lg bg-[#e7dccb]">
              <div className="mx-auto mt-3 h-8 w-8 rounded-t-full bg-[#b9926a]" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-[0.5625rem] text-ink-muted">Studio Arc · Store</p>
              <p className="truncate text-[0.6875rem] font-semibold text-ink">Handwoven linen throw</p>
              <p className="text-[0.6875rem] font-semibold text-ink">₹2,450</p>
            </div>
          </div>
          <div className="mt-2 flex h-6 items-center justify-center gap-1 rounded-full bg-ink text-[0.5625rem] font-medium text-white">
            <ShoppingBag size={10} /> Add to cart
          </div>
        </div>
      ) : null}
    </div>
  );
}
