import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge conditional class names and resolve Tailwind conflicts
 * (e.g. cn("px-2", condition && "px-4") → "px-4" wins, not both).
 * Used by every component in the design system — this is the one
 * utility nearly every file in /components imports.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
