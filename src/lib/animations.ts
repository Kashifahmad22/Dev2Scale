import type { Variants, Transition } from "framer-motion";

/**
 * Shared Framer Motion variants.
 *  - Entrance: fade + short rise, clean ease, ~0.6s, once.
 *  - Stagger: 0.08s between children.
 *  - No springs/bounce. Reduced motion handled by getMotionProps.
 */
export const EASE_CLEAN: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const baseTransition: Transition = { duration: 0.65, ease: EASE_CLEAN };

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: baseTransition },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: baseTransition },
};

export const staggerContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.04 } },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: baseTransition },
};

export const viewportOnce = { once: true, amount: 0.15 } as const;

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
