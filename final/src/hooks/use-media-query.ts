"use client";

import { useEffect, useState } from "react";

/**
 * SSR-safe media query hook. Returns `false` on the server and during
 * first client render (avoiding hydration mismatches), then updates once
 * mounted. Prefer Tailwind responsive classes for layout — reach for this
 * hook only when a decision has to be made in JS (e.g. swapping a desktop
 * nav for a mobile sheet component entirely, not just restyling it).
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mediaQueryList = window.matchMedia(query);
    const listener = () => setMatches(mediaQueryList.matches);

    listener();
    mediaQueryList.addEventListener("change", listener);
    return () => mediaQueryList.removeEventListener("change", listener);
  }, [query]);

  return matches;
}
