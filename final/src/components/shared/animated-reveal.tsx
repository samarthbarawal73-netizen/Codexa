"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";

import { fadeUp } from "@/lib/animations";

interface AnimatedRevealProps {
  children: React.ReactNode;
  variants?: Variants;
  className?: string;
  /** Delay in seconds — use sparingly, mainly for hand-tuned hero sequences. */
  delay?: number;
  as?: "div" | "li";
}

/**
 * The single scroll-reveal wrapper for the site. Wraps children in a
 * whileInView animation driven by src/lib/animations.ts, and — critically
 * — collapses to a no-op when the user has requested reduced motion.
 * Feature components should reach for this instead of importing `motion`
 * directly, so that guarantee holds everywhere automatically.
 */
export function AnimatedReveal({
  children,
  variants = fadeUp,
  className,
  delay = 0,
  as = "div",
}: AnimatedRevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const MotionTag = as === "li" ? motion.li : motion.div;

  if (shouldReduceMotion) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={variants}
      transition={{ delay }}
    >
      {children}
    </MotionTag>
  );
}
