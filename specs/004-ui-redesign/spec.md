# 004 — UI/UX redesign and NestFeed rebrand

**Status:** Approved by owner (2026-12-19) · **Branch:** `feat/ui-redesign-nestfeed`

## Goal

Make the web app (landing, public pages, auth, dashboard and settings) look and
feel like a deliberate, modern product instead of a generated template, and
rename the visible brand from "Groupify" to "NestFeed" (domain, e-mails and
repos already use nestfeed).

## Decisions (owner)

1. **Brand:** visible name is **NestFeed**. Internal keys stay as they are:
   the `groupify` theme class (persisted user preference), extension/store
   URLs and IDs, cookie/localStorage keys.
2. **No invented social proof:** fake stats (10K+ users, 99.9% uptime) and
   placeholder testimonials are removed and replaced with honest content
   (how it works, platforms, open source).
3. **Visual direction:** sober, Linear-like tool aesthetic.

## Scope

- Design tokens (`src/styles/app.css`), UI primitives (`components/ui/*`).
- Every route under `src/routes/` and the components they render.
- Copy for new/changed strings in `components/translations/{en,pt,es}.ts`.

Out of scope: API contracts, routing structure, data hooks behaviour (except
bug fixes listed below), blog post bodies beyond the brand rename.

## Bugs fixed along the way

- Geist font was referenced but never loaded (fell back to system UI).
- `dark:` variants followed the OS, not the in-app theme (missing
  `@custom-variant`); `tailwindcss-animate` was not loaded, so Radix
  enter/exit animations never ran; Tailwind v3 `w-[--var]` syntax was a no-op.
- Dashboard "New group" button did nothing unless the user was at the plan
  limit; the "Shared" tab was always empty.
- Sidebar passed `dataTour` instead of `data-tour`, so onboarding steps that
  target nav links could not find them.
- Breadcrumb component was defined but never rendered.
- `useUser` awaited Microsoft Clarity; with an ad-blocker the user query failed.
- Marketing header links (`#features`) broke on non-home pages.
- Every blog post page threw (`localGuides` not imported); post markdown was
  unstyled (`prose` without the typography plugin); share buttons were no-ops.
- Animes change-group page referenced hooks that don't exist; channel edit page
  showed hard-coded fake channels and saved nothing.
- Groups table: "no results" showed a literal `{search}`; ad row colSpan was
  wrong; in-table 1200px ads caused horizontal scroll on mobile.
- Group videos: toolbar unmounted on every query (search lost focus).
- Share page: permission labels weren't linked to their radios; changing the
  permission kept the old link.
- Billing: the Free plan was never marked as current; "next billing" date was
  invented (today + 30d). Group settings "Save" never persisted.
- Password-reset success sent users to a screen that said "we sent a link to
  new-password".
- Ad slots left empty boxes without consent / with blockers; they now collapse
  (`.ad-slot` + `html.ads-ready`).
- Landing plan names (Pro/Business) didn't match the real plans (Basic/Pro).
- `/dashboard/settings` rendered an empty panel; it now redirects to billing.

## Removed dead code

Unused components that rendered hard-coded mock data: `main-navbar`,
`shared-groups-overview`, `recent-activity`, `top-channels-table`,
`recommendation-cards`, `charts/*`, `youtube-connect-modal`.

---

## Design system (rules every screen follows)

### Principles
- **Neutral first, one accent.** Warm greys carry the UI. Green (`primary`) is
  only for the primary action on a screen, focus rings, "active/selected"
  states and success. Never decorate with it.
- **No decorative gradients, glows, blurs, gradient text or emoji icons.**
  (`bg-gradient-*`, `bg-clip-text`, `blur-*` glows, `animate-pulse` dots,
  `hover:scale-*` / `hover:rotate-*` on cards are banned.)
- **Depth from hairlines.** `border` + `shadow-xs` at most for cards;
  `shadow-lg/xl` only for floating layers (popovers, dialogs, previews).
- **Density of a tool.** Compact controls (h-8/h-9), 13–14px body in tables,
  tabular numbers for counts (`tabular` utility).
- **Honest content.** No fake numbers, fake people or "trusted by thousands".

### Tokens (use these, never raw palette colours)
`background, foreground, card, muted, muted-foreground, accent, border, input,
ring, primary, primary-foreground, destructive, success, warning, sidebar-*`.
Raw Tailwind colours (`red-600`, `blue-500`, `green-500`, `orange-*`,
`emerald-*`, `slate-*`, `text-white` on primary…) are not allowed; map them:
- errors → `text-destructive`, `bg-destructive/10`, `border-destructive/30`
- success / positive → `text-primary` or `Badge variant="success"`
- warning / limits → `Badge variant="warning"`, `text-warning`
- links in text → `text-foreground underline underline-offset-4` or
  `text-primary hover:underline`
- text on primary → `text-primary-foreground` (never `text-white`)

### Type
Geist Variable (sans) and Geist Mono. Page title `text-2xl font-semibold
tracking-tight`; section/card title `text-sm font-semibold`; body `text-sm`;
meta `text-xs text-muted-foreground`. Eyebrows on marketing pages:
`font-mono text-xs uppercase tracking-[0.14em] text-primary`.

### Building blocks
- `DashboardHeader` (`components/dashboard-header.tsx`): `title`,
  `description`, `actions` — every dashboard page starts with it; primary
  action is the right-most button.
- `EmptyState` (`components/empty-state.tsx`) for zero data / no results.
- `Skeleton` rows for loading (not centered spinners) in lists and tables.
- Section card pattern: `rounded-xl border bg-card shadow-xs` with a header
  row `flex items-center justify-between border-b px-4 py-3` and
  `text-sm font-semibold` title.
- Icons: lucide, `size-4`, `text-muted-foreground` unless active.
- Buttons: `default` for the single primary action, `outline` for secondary,
  `ghost` for tertiary/toolbar, `destructive` only inside confirm dialogs.
  Don't override button colours with `!` utilities.
- Badges: `rounded-md`, variants `secondary | outline | success | warning |
  destructive`.
- Logo: `Logo` / `LogoMark` from `components/logo.tsx`.

### Accessibility
Visible focus (`focus-visible:ring-2 ring-ring`), labels on icon-only buttons
(`aria-label`), hit targets ≥ 32px, AA contrast (muted-foreground on
background passes), respect `prefers-reduced-motion`.
