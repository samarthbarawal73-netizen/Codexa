import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";

/**
 * Global typography system — three roles, three files, nowhere else.
 *
 *  - fontDisplay (Space Grotesk): headings only. Geometric + technical,
 *    used with restraint (font-display is applied to h1–h4 in globals.css).
 *  - fontBody (Inter): all paragraph/UI copy. Optimized for legibility.
 *  - fontMono (JetBrains Mono): eyebrows, labels, stats, code — a
 *    deliberate nod to Codexa being an engineering-led agency, not decoration.
 *
 * next/font self-hosts + subsets these at build time (no external request,
 * no layout shift) and exposes each as a CSS variable consumed in
 * app/layout.tsx and mapped again in globals.css → @theme.
 */
export const fontDisplay = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
  display: "swap",
});

export const fontBody = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const fontVariables = `${fontDisplay.variable} ${fontBody.variable} ${fontMono.variable}`;
