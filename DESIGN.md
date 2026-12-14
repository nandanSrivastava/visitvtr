# Visit VTR: design system

## Direction: "Terai dawn"

The page should feel like first light over the Gandak: sal forest going from dark to gold, mist on the river, and sikki grass in the foreground. It is a calm, premium travel brand that a family in Patna trusts and that a birder from Delhi finds credible. Two ideas lead it:

1. **The landscape is the hero.** An authored, layered illustration of the Someshwar hills, sal ridge, Gandak and sikki grass, which rises once on load. When real photos arrive, a photo takes the hero slot (set `hero.photo` in `src/content/site.ts`).
2. **Honesty is part of the look.** Official facts, official prices and "last verified" dates are set like a well-made field guide: tabular numbers, clear sources, no hype.

All the boldness goes into the hero. Everything below it stays quiet, generous and precise.

### Choices made against the generic defaults
- **Ground:** a cool stone white (`#F2F3EF`), not the warm cream that most generated pages use.
- **Accent:** champagne brass for the primary action, and an alpenglow rose (the colour of the hero's sunlit peaks) used only for focus rings, selected states and one fact marker, never as a wash.
- **Type:** Libre Caslon Display, a quiet high-contrast serif used only at large sizes, paired with Schibsted Grotesk, a crisp sans that includes the rupee sign (₹). No Inter, Playfair, Cormorant or Fraunces. (Revised 14 Dec 2026 from Rozha One and Anek Latin, for a calmer premium register.)
- **Labels:** no all-caps eyebrows, no "01 / 02 / 03" (numbering only where the content is a real sequence: safari booking steps and trip itineraries), no arrows in buttons, no middle-dot meta strings.
- **Composition:** each section has its own layout (an editorial index, a featured trip plus an accordion, a field-guide panel, a form with a sequence beside it). There is no identical card grid.

## Colour tokens

| Token | Hex | Role |
|---|---|---|
| `--sal-950` | `#0E1612` | Deepest ink, dark-section ground |
| `--sal-900` | `#131E19` | Body text on light, dark surfaces |
| `--sal-700` | `#24382E` | Primary brand surface |
| `--sal-500` | `#4A6656` | Secondary brand, icons |
| `--mist-50` | `#F2F3EF` | Page ground |
| `--mist-100` | `#E7E9E3` | Alternate section ground |
| `--mist-200` | `#D5D9D1` | Hairlines, input borders |
| `--mist-400` | `#AEB8B1` | Muted text on dark |
| `--ink-muted` | `#4C5852` | Muted text on light (6.5:1 on mist-50) |
| `--gandak-400` | `#8FB3AE` | River highlights in illustration |
| `--sikki-300` | `#DCC08A` | Champagne highlight on dark |
| `--sikki-400` | `#C9A86A` | Primary button ground, brass (sal-900 text: about 8:1) |
| `--sikki-500` | `#A98A4E` | Brass hover |
| `--magenta-600` | `#B4465E` | Alpenglow rose: focus ring on light, selected state |
| `--magenta-300` | `#E9A3A0` | Alpenglow rose: focus ring on dark |

Contrast checks: body `--sal-900` on `--mist-50` is about 15:1; muted text is ≥ 4.5:1 on every ground it sits on; gold is never used for text on a light ground.

There is no dark mode. Visitors mostly browse on phones in daylight from WhatsApp and Instagram links, so the page uses light grounds with two dark sections (Safari guide and the footer) for rhythm.

## Type

| Role | Face | Size | Notes |
|---|---|---|---|
| Display (h1) | Libre Caslon Display 400 | `clamp(2.75rem, 1.4rem + 5.4vw, 6rem)` | line-height 0.98, tracking −0.015em, `text-wrap: balance` |
| Section (h2) | Libre Caslon Display 400 | `clamp(2.1rem, 1.5rem + 2.4vw, 3.5rem)` | line-height 1.05 |
| Item (h3) | Schibsted Grotesk 600 | `1.3rem` | line-height 1.25 |
| Body | Schibsted Grotesk 400 | `1.0625rem` | line-height 1.6, measure ≤ 68ch |
| Small / meta | Schibsted Grotesk 500 | `0.875rem` | sentence case |
| Figures | Schibsted Grotesk 600 | as context | `lining-nums proportional-nums` (tabular figures widen the comma in this face) |

Copy is sentence case everywhere, written in the second person, warm and plain.

## Space, radius, depth

- **Spacing scale (px):** 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. Section padding is `clamp(72px, 10vw, 128px)`.
- **Layout:** max width 1200px, gutter `clamp(20px, 5vw, 48px)`, all content left-aligned, with equal left and right edges.
- **Radius by hierarchy:** 999px for buttons and chips, 12px for inputs, 20px for panels, 32px for large frames.
- **Shadow (offset, tinted, never a grey halo):**
  - `--shadow-1: 0 1px 2px rgb(19 38 29 / .06), 0 6px 16px -8px rgb(19 38 29 / .18)`
  - `--shadow-2: 0 2px 4px rgb(19 38 29 / .05), 0 24px 48px -20px rgb(19 38 29 / .32)`

## Motion

- **Easing:** `--ease-out: cubic-bezier(.16, 1, .3, 1)` (exponential ease-out).
- **Durations:** 140ms press, 220ms hover, 420ms disclosure, 1400ms hero sequence.
- **One authored moment:** the hero landscape rises layer by layer and the sun climbs, once, on load. Sections don't fade in as you scroll.
- **Responsive motion only after that:** buttons lift 1px on hover and press down on click, accordions open with a height transition, the header turns solid once you scroll past the hero.
- **`prefers-reduced-motion: reduce`:** all of the above becomes instant, and smooth scrolling is turned off.

## Interaction and quality floor

- Focus is a 3px magenta ring (light pink on dark grounds) with a 3px offset, shown only for `:focus-visible`.
- Touch targets are ≥ 44px. `touch-action: manipulation` is set, and tap highlights are replaced with real pressed states.
- On mobile, a fixed bottom bar offers WhatsApp and Call and respects `env(safe-area-inset-bottom)`. On desktop there's a floating WhatsApp button.
- The form validates inline, moves focus to the first error, uses `aria-live` for confirmation, and stores nothing. It opens WhatsApp with a pre-filled message.

## Security model

- Static export only: no server, no API routes, no database, no cookies.
- A strict Content-Security-Policy (`script-src 'self'`, no inline scripts, no `style` attributes) and the other security headers are in `public/_headers`. `scripts/verify-build.mjs` fails the build if any page would break that policy.
- Fonts are self-hosted at build time, so the site makes no third-party requests.
- Dependencies are pinned exactly, and install scripts are disabled (`.npmrc`).
