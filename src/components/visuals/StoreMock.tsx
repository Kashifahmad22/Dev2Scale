import { Check, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * eCommerce illustration: a product page for a fictional store (Studio Arc)
 * with an order moving from payment to shipping and the WhatsApp update the
 * customer receives. Decorative — the caller labels it.
 */

const ORDER = [
  { label: "Paid · UPI", done: true },
  { label: "Packed", done: true },
  { label: "Shipped", done: true },
  { label: "Delivered", done: false },
];

export function StoreMock({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("relative pb-12 sm:pb-10 sm:pr-10", className)}>
      <div className="overflow-hidden rounded-2xl border border-line bg-card shadow-soft">
        <div className="flex items-center gap-1.5 border-b border-line bg-paper/70 px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-[#F26B5B]" />
          <span className="h-2 w-2 rounded-full bg-[#F5BE4F]" />
          <span className="h-2 w-2 rounded-full bg-[#5CC46B]" />
          <span className="mx-auto rounded-md bg-card px-3 py-0.5 font-mono text-[0.625rem] text-ink-muted">studioarc.in/linen-throw</span>
        </div>
        <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
          <span className="font-display text-[0.875rem] font-semibold tracking-tight text-ink">Studio Arc</span>
          <span className="flex gap-3 text-[0.625rem] text-ink-soft">
            <span>Home</span>
            <span>Bedding</span>
            <span>Gifts</span>
            <span className="rounded-full bg-ink px-2 text-white">Cart · 1</span>
          </span>
        </div>
        <div className="grid grid-cols-[1fr_1.1fr] gap-4 p-4">
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#EFE6DA]">
            <div className="absolute inset-x-[12%] bottom-0 top-[14%] rounded-t-[2.5rem] bg-[#D9C3A5]" />
            <div className="absolute inset-x-[18%] bottom-0 h-[38%] rounded-t-2xl bg-[#B98E63]" />
            <div className="absolute inset-x-[18%] bottom-[38%] h-2 bg-[#A57B52]/50" />
          </div>
          <div className="flex flex-col">
            <p className="font-mono text-[0.5625rem] uppercase tracking-[0.12em] text-ink-muted">Handwoven in Jaipur</p>
            <p className="mt-1 text-[0.9375rem] font-semibold leading-tight text-ink">Linen throw, oat</p>
            <p className="mt-1 text-[0.875rem] text-ink">₹2,450</p>
            <div className="mt-3 flex gap-1.5">
              <span className="h-4 w-4 rounded-full bg-[#D9C3A5] ring-2 ring-ink ring-offset-1" />
              <span className="h-4 w-4 rounded-full bg-[#8A9A7B]" />
              <span className="h-4 w-4 rounded-full bg-[#3E4A5C]" />
            </div>
            <span className="mt-4 rounded-lg bg-ink py-2 text-center text-[0.6875rem] font-medium text-white">Add to cart</span>
            <span className="mt-1.5 rounded-lg border border-line py-2 text-center text-[0.6875rem] font-medium text-ink">Buy now</span>
            <p className="mt-auto pt-3 text-[0.5625rem] leading-snug text-ink-muted">UPI · Cards · Cash on delivery · Ships in 2 days</p>
          </div>
        </div>
      </div>

      {/* Order status */}
      <div className="absolute -bottom-1 right-0 w-[58%] max-w-[15rem] rounded-xl border border-line bg-card p-3 shadow-[0_30px_60px_-25px_rgba(11,21,51,0.5)]">
        <p className="flex items-center justify-between text-[0.6875rem] font-semibold text-ink">
          Order #1042
          <span className="font-mono text-[0.5625rem] font-normal text-ink-muted">Admin</span>
        </p>
        <ol className="mt-2.5 grid grid-cols-4 gap-1">
          {ORDER.map((o) => (
            <li key={o.label}>
              <span className={cn("block h-1 rounded-full", o.done ? "bg-accent" : "bg-ink/10")} />
              <span className={cn("mt-1.5 block text-[0.5rem] leading-tight", o.done ? "text-ink" : "text-ink-muted")}>{o.label}</span>
            </li>
          ))}
        </ol>
        <p className="mt-3 flex items-center gap-1.5 rounded-md bg-[#E7F6EC] px-2 py-1.5 text-[0.5625rem] text-[#1B6B34]">
          <MessageCircle size={11} />
          WhatsApp sent: “Your order has shipped”
          <Check size={11} className="ml-auto" />
        </p>
      </div>
    </div>
  );
}
