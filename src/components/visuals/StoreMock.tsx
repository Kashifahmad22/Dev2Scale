import { Check, MessageCircle } from "lucide-react";
import { FRAME, FrameBar } from "@/components/ui/DeviceFrame";
import { cn } from "@/lib/utils";

/**
 * eCommerce illustration: a product page for a fictional store (Studio Arc)
 * and, under a hairline, the same order moving from payment to delivery.
 * Decorative — the caller labels it.
 */

const ORDER = [
  { label: "Paid · UPI", done: true },
  { label: "Packed", done: true },
  { label: "Shipped", done: true },
  { label: "Delivered", done: false },
];

/** Folded cloth in the logo's blue, drawn with gradients: no image request. */
export function ClothArt({ className }: { className?: string }) {
  return (
    <div className={cn("relative overflow-hidden bg-[linear-gradient(160deg,#16244a,#0a1226)]", className)}>
      <div className="absolute inset-x-[16%] bottom-0 top-[16%] bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.07)_0_1px,transparent_1px_5px),linear-gradient(100deg,#0a2f8a,#1668e8_45%,#0b4ad6_60%,#072569)]" />
      <div className="absolute inset-x-[16%] top-[58%] h-px bg-white/25" />
      <div className="absolute inset-x-[16%] bottom-0 h-[6%] bg-[linear-gradient(90deg,#ffa81f,#fa5a1e)]" />
    </div>
  );
}

export function StoreMock({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("theme-dark", FRAME, className)}>
      <FrameBar url="studioarc.in/linen-throw" />
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <span className="text-sm font-semibold text-ink">Studio Arc</span>
        <span className="flex gap-4 text-xs text-ink-soft">
          <span className="max-sm:hidden">Bedding</span>
          <span className="max-sm:hidden">Gifts</span>
          <span className="font-medium text-ink">Cart · 1</span>
        </span>
      </div>
      <div className="grid grid-cols-[1fr_1.15fr]">
        <ClothArt className="min-h-[15rem] border-r border-line" />
        <div className="flex flex-col p-5">
          <p className="text-xs text-ink-muted">Handwoven in Jaipur</p>
          <p className="mt-1.5 text-xl font-semibold leading-tight tracking-[-0.02em] text-ink">Linen throw, indigo</p>
          <p className="mt-1.5 text-base text-ink">₹2,450</p>
          <span className="mt-5 rounded bg-accent py-2.5 text-center text-xs font-medium text-white">Add to cart</span>
          <span className="mt-1 py-2 text-center text-xs font-medium text-ink">Buy now</span>
          <p className="mt-auto pt-4 text-xs leading-snug text-ink-muted">UPI · Cards · Cash on delivery</p>
        </div>
      </div>
      <div className="border-t border-line px-5 py-4">
        <p className="flex items-center justify-between text-sm font-semibold text-ink">
          Order #1042 <span className="text-xs font-normal text-ink-muted">Store admin</span>
        </p>
        <ol className="mt-3 grid grid-cols-4 gap-1.5">
          {ORDER.map((o) => (
            <li key={o.label}>
              <span className={cn("block h-1", o.done ? "bg-accent-bright" : "bg-ink/15")} />
              <span className={cn("mt-2 block text-xs leading-tight", o.done ? "text-ink-soft" : "text-ink-muted")}>{o.label}</span>
            </li>
          ))}
        </ol>
      </div>
      <p className="flex items-center gap-2 border-t border-line px-5 py-3 text-xs text-ink-soft">
        <MessageCircle size={14} className="flex-none text-signal" />
        WhatsApp sent: “Your order has shipped”
        <Check size={14} className="ml-auto flex-none text-signal" />
      </p>
    </div>
  );
}
