import { CalendarCheck } from "lucide-react";
import { cn } from "@/lib/utils";

const MESSAGES = [
  { from: "customer", text: "Hi, can I come in tomorrow?" },
  { from: "business", text: "Hi Riya! 10:30 am or 6 pm tomorrow?" },
  { from: "customer", text: "10:30 please" },
  { from: "business", text: "Booked ✓ See you at 10:30 am." },
];

/** One enquiry, answered and booked on WhatsApp. Fictional clinic, static. */
export function BookedEnquiry() {
  return (
    <figure>
      <div className="overflow-hidden rounded-2xl bg-card text-ink">
        <div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
          <span aria-hidden className="grid h-9 w-9 flex-none place-items-center rounded-full bg-[#0E7C86] text-sm font-semibold text-white">
            LD
          </span>
          <p className="text-sm font-semibold leading-snug">
            Lakeside Dental
            <span className="block font-normal text-ink-muted">WhatsApp · 8:42 pm, after closing</span>
          </p>
        </div>
        <ul className="grid gap-2 bg-[#ECE5DD] p-3 sm:p-4">
          {MESSAGES.map((m) => (
            <li
              key={m.text}
              className={cn(
                "max-w-[85%] rounded-lg px-3 py-2 text-sm leading-snug",
                m.from === "business" ? "ml-auto bg-[#DCF8C6]" : "bg-white",
              )}
            >
              <span className="sr-only">{m.from === "business" ? "Automatic reply: " : "Customer: "}</span>
              {m.text}
            </li>
          ))}
        </ul>
        <p className="flex items-center gap-3 px-4 py-3 text-sm">
          <CalendarCheck size={20} aria-hidden className="flex-none text-success" />
          <span>
            <span className="block font-semibold">Riya Mehta · tomorrow, 10:30 am</span>
            <span className="text-ink-muted">Came from your Instagram ad</span>
          </span>
        </p>
      </div>
      <figcaption className="mt-3 text-support text-white/80">
        Booked after closing time. You keep the customer, and nobody stayed late.
        <span className="text-white/65"> (Example with a fictional clinic.)</span>
      </figcaption>
    </figure>
  );
}
