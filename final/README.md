# Codexa

Production architecture for the Codexa digital agency website.
Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · shadcn/ui ·
Framer Motion · lucide-react.

> **Phase 4 deliverable — fully built.** Architecture, design system, and
> every marketing page (Home, About, Services, Work + case studies, Blog
> + posts, Contact, Careers, legal stubs) are built and wired together.
> The contact form sends real email via Resend once `.env.local` is
> configured (see `.env.example`).

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in Resend credentials
npm run dev
```

Open http://localhost:3000.

## Contact form (Resend)

The `/contact` page posts to `src/app/api/contact/route.ts`, which validates
the submission and sends it via [Resend](https://resend.com):

1. Create a Resend account and API key.
2. Verify a sending domain in Resend (required — you can't send from an
   unverified domain).
3. Copy `.env.example` to `.env.local` and fill in `RESEND_API_KEY`,
   `CONTACT_FROM_EMAIL` (an address on your verified domain), and
   `CONTACT_TO_EMAIL` (where leads should land).
4. In production, set the same three variables in your host's environment
   variable settings (Vercel, etc.).

Until those variables are set, the route returns a clear `501` instead of
silently failing, so a missing config is obvious in dev and in logs rather
than losing leads quietly. The route also includes a honeypot field and a
lightweight in-memory rate limit (5 submissions / 10 minutes / IP).

## Scripts

| Command              | Purpose                                   |
| --------------------- | ------------------------------------------ |
| `npm run dev`          | Start the dev server (Turbopack)           |
| `npm run build`        | Production build                           |
| `npm run start`        | Serve the production build                 |
| `npm run lint`         | ESLint                                      |
| `npm run lint:fix`     | ESLint with autofix                         |
| `npm run format`       | Prettier — write                            |
| `npm run format:check` | Prettier — check only (CI)                  |
| `npm run typecheck`    | `tsc --noEmit`                              |

## Folder structure

```
src/
  app/                     App Router routes
    layout.tsx             Root shell: <html>/<body>, fonts, providers, JSON-LD
    globals.css            Design tokens, color system, base styles
    sitemap.ts             /sitemap.xml
    robots.ts              /robots.txt
    manifest.ts            Web app manifest
    not-found.tsx           Global 404
    (marketing)/           Route group: every public marketing page
      layout.tsx            Navbar + Footer shell for this group
      page.tsx               Homepage (placeholder — Phase 2 builds this out)

  components/
    ui/                     Design-system primitives (button, card, badge)
    shared/                 Cross-page layout primitives (Container, Section,
                             AnimatedReveal, Eyebrow)
    layout/
      navbar/               Navbar + its sub-parts (links, mobile menu, theme toggle)
      footer/               Footer + its sub-parts (columns, bottom bar)
    providers/              App-wide context providers (theme, and future ones)

  config/
    site.ts                 Site name, URL, description, social links
    nav.ts                  Nav + footer link data (single source of truth)

  lib/
    utils.ts                cn() class merge helper
    fonts.ts                next/font loaders (display / body / mono)
    seo.ts                  buildMetadata() + JSON-LD helper
    animations.ts           Shared Framer Motion variants

  types/                   Shared TypeScript types (NavItem, FooterSection, ...)
  hooks/                   Shared React hooks (useMediaQuery)

public/
  images/                  Static images, OG images, icons
  fonts/                   Reserved for any non-Google self-hosted fonts
```

## Adding a new page (Phase 2+)

1. Create `src/app/(marketing)/<route>/page.tsx`.
2. Export `metadata` via `buildMetadata({ title, description, path })` from `src/lib/seo.ts`.
3. Compose the page from `<Section>` blocks (`src/components/shared/section.tsx`),
   using `<Eyebrow>`, `<Button>`, `<Card>`, and `<AnimatedReveal>` as needed.
4. Add the route to `mainNav` or `footerNav` in `src/config/nav.ts` if it should
   appear in navigation, and to `src/app/sitemap.ts`.

This is the whole pattern — it holds at 6 pages and at 600.

## Design tokens

All color/typography/radius tokens are defined once in `src/app/globals.css`
and consumed everywhere via Tailwind utilities (`bg-primary`, `text-accent`,
`font-display`, `rounded-xl`, etc.) — never as raw hex values in component
files.

| Token       | Light      | Dark       | Use                                  |
| ----------- | ---------- | ---------- | ------------------------------------- |
| `background`/`foreground` | `#F6F5F2` / `#0C0E16` | `#0C0E16` / `#F6F5F2` | Page base |
| `primary`   | `#5B4FE8`  | `#8078F2`  | Brand, links, primary actions        |
| `accent`    | `#FF6B4A`  | `#FF8062`  | High-intent CTAs, highlights only    |
| `muted`     | `#ECEBE6`  | `#161926`  | Secondary surfaces (e.g. footer)     |

Fonts: **Space Grotesk** (display/headings), **Inter** (body/UI),
**JetBrains Mono** (eyebrows, labels, data — reflects Codexa's engineering
identity, not decorative).
