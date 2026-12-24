# Shared Design Standard

Every web and mobile UI in this repo follows this standard. Each project may pick its own accent colour and personality, but the craft rules below are fixed.

## Direction

Calm, precise, Apple-grade product UI. Think Linear, Things 3, Apple Settings, Vercel dashboard, Raycast. Content first, chrome second. Nothing decorative that does not carry information.

## Hard bans (these read as "AI-generated")

- Emojis anywhere in the UI. Use real icons: **lucide-react** / **lucide** (web), **lucide-react-native** or **@expo/vector-icons (Ionicons / SF-style)** (mobile), or inline SVG.
- Purple/blue gradient backgrounds, gradient text, glows, neon shadows, glassy blobs, floating orbs.
- "✨ New", "🚀", sparkles, rocket metaphors, "Supercharge your…" copy, "Unlock the power of…".
- Uppercase letter-spaced eyebrow labels above every heading.
- Cards inside cards inside cards. Every section in a rounded box with a border AND a shadow.
- Pulsing dots, bouncing elements, gratuitous hover scale.
- Lorem ipsum or obviously fake placeholder copy. Write real, specific product copy and realistic seed data.
- Centre-aligned everything. Hero sections on app screens.

## Foundations

**Type**: System stack first: `-apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", "Segoe UI", system-ui, sans-serif`. Inter (Google Fonts, `font-feature-settings: "cv11","ss01"`) is the fallback. Mono: `"SF Mono", "JetBrains Mono", ui-monospace, monospace`.
- Scale (px): 12 / 13 / 14 (UI body) / 15 / 17 / 20 / 24 / 32 / 40. Line-height 1.45 body, 1.15 display.
- Headings get negative tracking (-0.01em to -0.025em). Body is 0. Small labels +0.01em.
- Weight: 400 body, 500 UI labels, 600 headings. Avoid 700+ except big numbers.
- `font-variant-numeric: tabular-nums` on every number in tables, stats and timers.

**Colour**: Neutral greys carry 95% of the UI; one accent per app.
- Light: bg `#FFFFFF`, subtle bg `#F5F5F7`, border `rgba(0,0,0,0.08)`, text `#1D1D1F`, secondary `#6E6E73`, tertiary `#8E8E93`.
- Dark: bg `#0B0B0C`, elevated `#161618`, border `rgba(255,255,255,0.08)`, text `#F5F5F7`, secondary `#A1A1A6`.
- Status: success `#30A46C`, warning `#F5A524`, danger `#E5484D`, info `#0A84FF`. Use them in low-alpha tints for badges (`bg: color/12%`, `text: color`).
- Support dark mode via `prefers-color-scheme` plus a manual toggle where it makes sense.

**Spacing**: 4px grid: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64. Be consistent; don't use arbitrary values.

**Radius**: 6 (inputs, small buttons), 10 (cards, menus), 14 (sheets, modals). Pills only for tags and segmented controls.

**Elevation**: Prefer 1px hairline borders over shadows. Shadows only on floating layers (menus, popovers, modals, toasts): `0 1px 2px rgba(0,0,0,.06), 0 8px 24px rgba(0,0,0,.08)`.

**Motion**: 150–250ms, `cubic-bezier(0.2, 0, 0, 1)` (ease-out) for entrances, springs for drag and sheets. Animate only `transform` and `opacity`. Respect `prefers-reduced-motion`. Use motion for feedback and spatial continuity, never for decoration.

## Components

- Buttons: 32px (default) / 28px (small) / 40px (large). Primary = solid accent; secondary = subtle bg + hairline border; ghost = text only. Visible `:focus-visible` ring (2px accent at 40% alpha, offset 2px).
- Inputs: 32–36px high, hairline border, accent ring on focus, inline validation text under the field.
- Tables: sticky header, 40px rows, right-aligned numbers, zebra off, hover row tint.
- Empty states: one icon (24px, secondary colour), one sentence, one action. No illustrations of people.
- Loading: skeletons that match the final layout. No spinners for page loads.
- Toasts: bottom-right (web) via `sonner` where React is used.
- Navigation: sidebar (220–240px) for apps with more than 3 sections, otherwise a top bar with a segmented control.
- Keyboard: `Cmd/Ctrl+K` command menu on dashboard-type apps where it helps; all controls reachable by Tab.

## Accessibility

WCAG AA contrast, real `<button>`/`<a>` elements, labelled inputs, `aria-live` for async results, focus traps in modals, hit targets of 44px or more on mobile.

## Each project README must include

A one-paragraph pitch, a feature list, the stack, an architecture note, setup steps, environment variables, how to run the tests, and a `docs/screenshot.png` placeholder reference.
