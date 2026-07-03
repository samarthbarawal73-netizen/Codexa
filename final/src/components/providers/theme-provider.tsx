"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

/**
 * Thin wrapper around next-themes. Kept as its own file (rather than
 * inlined in providers.tsx) because next-themes must be a client
 * component boundary, and isolating it here keeps that boundary as
 * small as possible.
 */
export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
