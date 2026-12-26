# Vektor Labs

Next.js 16 (App Router) + Tailwind CSS v4 project. Design tokens and shared styles live in `src/app/globals.css`.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

Copy `.env.example` to `.env.local` and adjust as needed (`.env.local` is git-ignored). In development, Next.js reloads when the file changes; restart `next dev` if a value does not seem to apply.

| Variable | Purpose | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_CAL_BOOKING_URL` | Live Cal.com booking page used by every booking button (`href`) and by the desktop popup modal (its event slug is taken from the URL path, e.g. `vektorlabs/15-min-meet`). | `https://cal.com/vektorlabs/15-min-meet` |

## Styling Conventions

- **Fonts:** `Poppins` is the default for everything (body, nav, buttons, UI) and is mapped to `font-sans` / `font-body`. `Unbounded` is used only for headings (section headings, card headings) and is mapped to `font-display` / `font-heading`.
- **Colors & typography tokens:** defined only in `src/app/globals.css` under `:root` and mapped to Tailwind utilities via `@theme inline`.
- **Layout:** global horizontal padding comes from `--page-gutter` on `body`; use `.sectionwidth` (max-width `1400px`, centered) inside sections and the navbar.
- **Shared CSS:** typography, button, card, and badge primitives live in the `@layer components` block of `src/app/globals.css`.
- **Component/section-specific CSS:** colocate uncommon styles as `Component.module.css` next to `Component.tsx`.
- **Never use raw hex values** in components or module CSS — reference tokens (e.g. `var(--primary)`, `bg-primary`, `text-foreground`, `border-border`).

### Color Roles

| Role | Token | Value |
| --- | --- | --- |
| Background | `--background` | `#FFFFFF` |
| Surface / Cards | `--surface` | `#F8FAFC` |
| Borders / Lines | `--border` | `#E2E8F0` |
| Primary Text | `--foreground` | `#0B0F17` |
| Secondary Text | `--muted` | `#475569` |
| Primary Accent | `--primary` | `#2563EB` |
| Accent Hover | `--primary-hover` | `#1D4ED8` |
| Status / Proof Tint | `--primary-tint` | `#EFF6FF` |

### Typography Utilities

`text-display`, `text-h1`, `text-h2`, `text-h3`, `text-h4`, `text-lead`, `text-body`, `text-body-sm`, `text-caption` — fluid, responsive sizes via `clamp()`.

Matching classes: `heading-display`, `heading-1`, `heading-2`, `heading-3`, `heading-4`, `lead`, `body-text`, `body-small`, `caption`.
