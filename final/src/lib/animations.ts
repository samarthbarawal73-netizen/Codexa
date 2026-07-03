import type { Variants } from "framer-motion";

/**
 * Global Framer Motion variants. Defined once, imported everywhere, so
 * every scroll reveal / page transition in the product feels like it
 * belongs to the same system instead of each component inventing its
 * own timing curve.
 *
 * Consume these through <AnimatedReveal> (src/components/shared) rather
 * than importing motion directly in feature components — that keeps
 * `prefers-reduced-motion` handling in exactly one place.
 */

const easeOut = [0.16, 1, 0.3, 1] as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easeOut },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5, ease: easeOut } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: easeOut },
  },
};

/** Wrap a group of children in this to stagger their entrance. */
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.04 },
  },
};

export const staggerItem: Variants = fadeUp;

/**
 * Interaction presets for Framer Motion's `whileHover` / `whileTap` props.
 * Reach for these on motion.* elements; for plain CSS hover (no JS state
 * needed) prefer the .hover-lift / .hover-glow / .hover-scale utility
 * classes in globals.css instead — cheaper and works without JS.
 */
export const interactiveTap = {
  whileTap: { scale: 0.97 },
};

export const interactiveLift = {
  whileHover: { y: -4 },
  whileTap: { scale: 0.98 },
  transition: { duration: 0.2, ease: easeOut },
};
