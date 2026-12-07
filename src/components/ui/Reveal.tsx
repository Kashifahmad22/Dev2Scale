"use client";

import { createContext, useContext } from "react";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";
import { motion, type Variants } from "framer-motion";
import { fadeUp, getMotionProps, staggerContainer, staggerItem } from "@/lib/animations";

/**
 * Entrance wrappers. **Static by default.** Content renders immediately, with no
 * fade and no rise; pass `enter` only where an entrance carries meaning (for
 * example a sequence whose order matters). See the motion-system skill: an entrance is a
 * deliberate choice per section, never the default treatment for headings,
 * paragraphs or cards. Under reduced motion `enter` also renders static.
 */

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  variants?: Variants;
  delay?: number;
  as?: "div" | "li" | "article";
  /** Opt in to a scroll-triggered entrance (once). */
  enter?: boolean;
}

export function Reveal({ children, className, variants = fadeUp, delay = 0, as = "div", enter = false }: RevealProps) {
  const reduce = useSafeReducedMotion();
  if (!enter) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }
  const Component = motion[as];
  return (
    <Component {...getMotionProps(reduce, variants)} transition={delay && !reduce ? { delay } : undefined} className={className}>
      {children}
    </Component>
  );
}

const GroupEnter = createContext(false);

/** List wrapper. With `enter`, staggers its <RevealItem> children once in view. */
export function RevealGroup({
  children,
  className,
  as = "div",
  enter = false,
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "ul" | "ol";
  enter?: boolean;
}) {
  const reduce = useSafeReducedMotion();
  if (!enter) {
    const Tag = as;
    return (
      <GroupEnter.Provider value={false}>
        <Tag className={className}>{children}</Tag>
      </GroupEnter.Provider>
    );
  }
  const Component = motion[as];
  return (
    <GroupEnter.Provider value={true}>
      <Component {...getMotionProps(reduce, staggerContainer)} className={className}>
        {children}
      </Component>
    </GroupEnter.Provider>
  );
}

export function RevealItem({
  children,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  const enter = useContext(GroupEnter);
  if (!enter) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }
  const Component = motion[as];
  return (
    <Component variants={staggerItem} className={className}>
      {children}
    </Component>
  );
}
