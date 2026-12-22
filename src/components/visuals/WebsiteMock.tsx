import { CalendarCheck, Check, MessageCircle, Phone } from "lucide-react";
import { FRAME, FrameBar } from "@/components/ui/DeviceFrame";
import { cn } from "@/lib/utils";

/**
 * A believable business website for a fictional clinic, on desktop and phone
 * in one flat dark frame, ending in the enquiry it produced. Illustration only.
 */
export function WebsiteMock({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("theme-dark", FRAME, className)}>
      <FrameBar url="lakesidedental.in" />
      <div className="grid sm:grid-cols-[minmax(0,1fr)_11.5rem]">
        <div className="flex flex-col">
          <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
            <span className="flex items-center gap-2 text-sm font-semibold text-ink">
              <span className="h-3 w-3 rounded-full bg-accent-bright" /> Lakeside Dental
            </span>
            <span className="text-xs text-ink-muted">Open till 9 pm</span>
          </div>
          <div className="flex-1 px-5 py-6 sm:py-8">
            <p className="text-xs font-medium text-signal">Family dentistry</p>
            <p className="mt-2 text-[1.625rem] font-semibold leading-[1.08] tracking-[-0.03em] text-ink">
              Gentle dental care, open till 9&nbsp;pm.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">Check-ups, cleaning and same-week emergency appointments.</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-ink">
              <span className="inline-flex h-8 items-center gap-1.5 rounded bg-accent px-3 text-white">
                <CalendarCheck size={13} /> Book a visit
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MessageCircle size={13} /> WhatsApp
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Phone size={13} /> Call
              </span>
            </div>
          </div>
          <dl className="grid grid-cols-2 divide-x divide-line border-t border-line">
            <div className="px-5 py-3">
              <dt className="text-xs text-ink-muted">Next available</dt>
              <dd className="mt-0.5 text-sm font-semibold text-ink">Tomorrow, 10:30 am</dd>
            </div>
            <div className="px-5 py-3">
              <dt className="text-xs text-ink-muted">Open today</dt>
              <dd className="mt-0.5 text-sm font-semibold text-ink">9:00 am – 9:00 pm</dd>
            </div>
          </dl>
        </div>
        {/* The same site at phone width */}
        <div className="flex flex-col border-l border-line max-sm:hidden">
          <p className="border-b border-line px-4 py-3.5 text-xs font-semibold leading-5 text-ink">Lakeside Dental</p>
          <div className="flex flex-1 flex-col px-4 py-6">
            <p className="text-lg font-semibold leading-[1.1] tracking-[-0.02em] text-ink">Gentle dental care, open till 9&nbsp;pm.</p>
            <span className="mt-5 rounded bg-accent py-2 text-center text-xs font-medium text-white">Book a visit</span>
            <span className="mt-2 py-1.5 text-center text-xs font-medium text-ink">WhatsApp us</span>
          </div>
        </div>
      </div>
      <p className="flex items-center gap-2 border-t border-line px-5 py-3.5 text-sm text-ink">
        <Check size={15} strokeWidth={3} className="text-ember-bright" /> New enquiry received
        <span className="ml-auto text-xs text-ink-muted">Just now</span>
      </p>
    </div>
  );
}
