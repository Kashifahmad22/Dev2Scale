import type { Variants, Transition } from "framer-motion";

/**
 * Shared Framer Motion variants.
 *  - Entrance: fade + short rise, clean ease, 0.35s, once, as soon as 8% is in view.
 *  - Stagger: 0.05s between children.
 *  - No springs/bounce. Reduced motion handled by getMotionProps.
 */
export const EASE_CLEAN: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const baseTransition: Transition = { duration: 0.35, ease: EASE_CLEAN };

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: baseTransition },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: baseTransition },
};

export const staggerContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: baseTransition },
};

export const viewportOnce = { once: true, amount: 0.08 } as const;

/** Motion props that collapse to a static render under reduced motion. */
export function getMotionProps(reduced: boolean | null, variants: Variants) {
  if (reduced) {
    return { initial: false as const, animate: "show" as const, variants };
  }
  return {
    initial: "hidden" as const,
    whileInView: "show" as const,
    viewport: viewportOnce,
    variants,
  };
}
