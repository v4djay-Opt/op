# 02 — Design System Reuse

The campaign page introduces **no new design tokens**. Everything below is
already defined in `app/globals.css` / existing components.

## Palette (Tailwind v4 `@theme` tokens)

| Token | Value | Usage |
|-------|-------|-------|
| `background` | `#F5F2EC` | page background |
| `surface` | `#FFFFFF` | cards, inputs |
| `surface-alt` | `#E8F0E4` | alternating sections, mockup chrome |
| `text` / `text-secondary` / `muted` | `#1A2E1E` / `#3D5444` / `#7A9282` | copy |
| `accent` / `accent-hover` | `#2D6A4F` / `#235A41` | primary CTAs, links, icons |
| `accent-light` | `#D8E8D4` | badges |
| `highlight` / `highlight-light` | `#E8A838` / `#FFF7E6` | price pills, "Most Popular" |
| `border` / `border-light` | `#E2EDE0` / `#EBF2E7` | card/input borders |
| (literal) | `#1e5040`, `#1a4a3a`, `#1a3c2e` | dark sections, footer, menu |
| (literal) | `#c9a84c`, `#e8c96a` | gold accents on dark sections |
| WhatsApp | `#25d366` family | WhatsApp CTAs (matches contact page) |

## Typography

- Display: **Playfair Display** (`font-display`) — h1/h2/h3, prices
- Body: **DM Sans** — everything else
- Section heading: `SectionHeading` component — 11px uppercase `tracking-[2px]`
  accent label + `font-display` h2 with italic `<em>` accent

## Shape, depth, motion

- Radii: `rounded-xl` inputs, `rounded-2xl` cards, `rounded-full` buttons/pills
- Shadows: `shadow-card`, `shadow-card-hover`, `shadow-glow`, `shadow-xl`
- Hover: `hover:-translate-y-1 hover:shadow-card-hover` on cards
- Buttons: `bg-accent rounded-full px-7 py-3.5 text-sm font-semibold text-white`
  primary; `border-accent/30 bg-white/70` secondary; `border-border` ghost
- Background effects: `blob-1/2/3`, `animate-mesh`, `animate-blob-float`,
  `animate-float` — same keyframes as the homepage
- Reveal: `FadeIn` (framer-motion, 24px rise, `viewport once`) everywhere
- `prefers-reduced-motion`: FadeIn self-disables; CSS animations are suppressed
  by the media query added in `globals.css`

## Layout

- Container `mx-auto max-w-7xl px-4 sm:px-6 lg:px-8` (sections use `px-4`)
- Section rhythm `py-12 lg:py-20`; alternate `bg-surface-alt` bands
- Grids: portfolio `sm:2 / lg:3`; segments & features `sm:2 / lg:4`;
  pricing `md:2 / xl:4`
- Fixed header `h-16 lg:h-20`, transparent → `#f0ede6` + border on scroll
  (`scroll-mt-24` on anchored sections compensates)

## Component reuse map

| Existing component | Campaign usage |
|---|---|
| `FadeIn` | every section reveal |
| `SectionHeading` | all section headers |
| `FAQ` (sections/FAQ.tsx) | FAQ accordion + expand tracking wrapper |
| `Testimonials` | rendered as-is (contains the real-estate quote) |
| Hero/blob/CTA visual language | HeroSection, FinalCTA, CampaignHeader/Footer |
| Contact form input classes | EnquiryForm fields |
| `app/api/contact` Resend pattern | `app/api/real-estate-enquiry` |
