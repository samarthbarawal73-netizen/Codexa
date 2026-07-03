# Codexa Design System

Single source of truth for every visual and interaction decision in the
product. Tokens live in `src/app/globals.css`; components live in
`src/components/ui` and `src/components/shared`. Nothing below should be
recreated ad hoc in a page file — if a page needs something new, it
belongs here first.

---

## 1. Color palette

Semantic tokens, light/dark pair. Never reference raw hex in components —
use the Tailwind utility (`bg-primary`, `text-muted-foreground`, etc.).

| Token | Light | Dark | Use |
|---|---|---|---|
| `background` / `foreground` | `#F6F5F2` / `#0C0E16` | `#0C0E16` / `#F6F5F2` | Page base |
| `card` / `card-foreground` | `#FFFFFF` | `#131622` | Raised surfaces |
| `primary` | `#5B4FE8` | `#8078F2` | Brand, links, primary actions, focus ring |
| `secondary` | `#ECEBFB` | `#1A1D2B` | Quiet fills (badges, hover states) |
| `muted` / `muted-foreground` | `#ECEBE6` / `#5A5F72` | `#161926` / `#9A9EB4` | Secondary surfaces, de-emphasized text |
| `accent` | `#FF6B4A` | `#FF8062` | High-intent CTAs and highlights **only** — never a large surface |
| `success` | `#1A9D6C` | `#34C98C` | Positive status |
| `warning` | `#B5790A` | `#E6A53D` | Caution status |
| `destructive` | `#D92D20` | `#FF6961` | Errors, destructive actions |
| `border` / `input` | `#E3E1DB` | `#232739` | Dividers, field borders |
| `ring` | `#5B4FE8` | `#8078F2` | Focus outline |

## 2. Typography

Three roles, three font files, loaded once in `src/lib/fonts.ts`:

- **Space Grotesk** (`font-display`) — all headings. Geometric, technical, used with restraint.
- **Inter** (`font-body`) — body copy and UI text. Default on `<body>`.
- **JetBrains Mono** (`font-mono`) — eyebrows, labels, stats, badges. A literal nod to Codexa being engineering-led.

Fluid type scale (clamps between mobile and desktop, no breakpoint jump):

| Utility | Range | Use |
|---|---|---|
| `text-hero` | 2.75rem → 5.5rem | Hero H1 only |
| `text-display` | 2.25rem → 3.75rem | Section H2 |
| `text-title` | 1.5rem → 2.25rem | Card/subsection H3 |

Standard Tailwind `text-sm` / `text-base` / `text-lg` etc. cover everything else.

## 3. Buttons — `components/ui/button.tsx`

One component, six variants, four sizes, via `class-variance-authority`.

| Variant | Use |
|---|---|
| `primary` | Default — main CTA per view |
| `secondary` | Supporting action |
| `accent` | Rare, highest-intent conversion moment (e.g. closing CTA) |
| `outline` | Secondary action next to a primary button |
| `ghost` | Low-emphasis, toolbar-style actions |
| `link` | Inline text-style action |

Sizes: `sm` / `default` / `lg` / `icon`. Supports `asChild` to render as a
`<Link>` without losing styling (via Radix `Slot`).

## 4. Cards — `components/ui/card.tsx`

Composable primitives: `Card`, `CardHeader`, `CardTitle`, `CardDescription`,
`CardContent`, `CardFooter`. Combine with `.hover-lift` for interactive
cards. `GradientBorder` (below) wraps any `Card` for a featured/emphasis
treatment.

## 5. Inputs & Forms

| Component | File |
|---|---|
| `Input` | `ui/input.tsx` — text/email/tel/password, `invalid` prop |
| `Textarea` | `ui/textarea.tsx` |
| `Select` | `ui/select.tsx` — Radix-based, keyboard accessible |
| `Checkbox` | `ui/checkbox.tsx` |
| `Switch` | `ui/switch.tsx` |
| `Label` | `ui/label.tsx` |
| `FormField` | `shared/form-field.tsx` — composes Label + one control + helper/error text, auto-wires `id`/`aria-invalid`/`aria-describedby` |

Build every form field with `FormField`, not hand-arranged `Label` + `Input`.

## 6. Badges — `components/ui/badge.tsx`

Variants: `default`, `outline`, `accent`, `success`, `warning`. Mono font,
uppercase, tracked — used for status, categories, and tags site-wide.

## 7. Icons

`lucide-react` throughout. Bare icons are never dropped onto a page —
wrap them in `IconBadge` (`shared/icon-badge.tsx`) for a consistent
container: sizes `sm`/`md`/`lg`, tones `primary`/`accent`/`neutral`/`inverted`.

## 8. Shadows

Layered, ink-tinted (not flat gray), defined once and re-exposed as
Tailwind utilities:

`shadow-xs` · `shadow-sm` · `shadow-md` · `shadow-lg` · `shadow-xl` · `shadow-glow` (brand-colored, for primary hover states)

## 9. Border radius

| Utility | Value |
|---|---|
| `rounded-sm` | `radius - 4px` |
| `rounded-md` | `radius - 2px` |
| `rounded-lg` | `radius` (0.75rem) — default for cards, inputs, buttons use `rounded-full` |
| `rounded-xl` | `radius + 4px` |
| `rounded-2xl` | `radius + 12px` — feature panels, portfolio tiles |

## 10. Grid system — `shared/grid.tsx`

`<Grid cols={3} gap="md">` — cols accepts `1 | 2 | 3 | 4 | 6 | 12`, each
with its responsive breakpoint steps built in (mobile always starts at 1
or 2 columns). `<GridItem span={2|3|4}>` spans a cell across columns.

## 11. Container sizes — `shared/container.tsx`

| Size | Max width | Use |
|---|---|---|
| `narrow` | 48rem (768px) | FAQ, long-form text |
| `default` | 72rem (1152px) | Standard section content |
| `wide` | 80rem (1280px) | Wide grids, portfolio |
| `full` | none | Full-bleed media |

## 12. Spacing system

Standard Tailwind 4px base scale (`1`=4px … `24`=96px) — no custom
overrides. Vertical section rhythm is controlled centrally via
`<Section spacing="sm|md|lg">` (`py-12/16` · `py-16/24` · `py-24/32`), so
no page hand-writes section padding.

## 13. Animation rules — `lib/animations.ts`

Framer Motion variants defined once: `fadeUp` (default), `fadeIn`,
`scaleIn`, `staggerContainer` + `staggerItem`. Consumed through
`<AnimatedReveal>` (`shared/animated-reveal.tsx`), which:
- triggers on scroll into view, once
- **always** collapses to a static render when `prefers-reduced-motion` is set

Never import `motion` directly in a feature component for a scroll
reveal — use `AnimatedReveal`.

## 14. Hover effects (`globals.css` utility layer)

| Class | Effect | Use |
|---|---|---|
| `.hover-lift` | Translate up 4px + deepen shadow | Default for cards, tiles |
| `.hover-glow` | Brand-colored glow + slight lift | Primary buttons |
| `.hover-scale` | Scale 1.05 | Icons, chips, small controls |

## 15. Glassmorphism — `shared/glass-panel.tsx`

`.glass` utility (frosted blur + translucent fill + soft border) wrapped
as `<GlassPanel>`. Needs a backdrop (image/gradient/color) behind it to
read as glass. Used sparingly — floating chrome and callouts over
imagery, not default card backgrounds.

## 16. Gradient system

- `--gradient-brand` — violet → coral diagonal, the signature brand gradient
- `--gradient-brand-soft` — low-opacity wash, for section backdrops
- `--gradient-radial-glow` — radial primary glow, used behind hero/CTA
- `.gradient-text` — applies the brand gradient as text fill
- `<GradientBorder>` (`shared/gradient-border.tsx`) — 1px brand-gradient
  border around any card via the padding trick (Safari-safe, unlike
  `border-image`); pass `hoverOnly` to reveal the gradient only on hover

---

## Component index

```
components/ui/        button · card · badge · input · textarea · label ·
                       select · checkbox · switch · accordion · tooltip ·
                       skeleton
components/shared/     container · section · grid · animated-reveal ·
                       eyebrow · icon-badge · marquee · glass-panel ·
                       gradient-border · form-field
```

Both directories export a barrel (`index.ts`) — `import { Button, Card } from "@/components/ui"`.
