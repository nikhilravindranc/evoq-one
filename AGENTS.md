<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# EVOQ Healthcare — Project Handover

## What this is

A Next.js microsite for **EVOQ Healthcare**, built on top of the EVOQ main-site
codebase (imported from `github.com/nikhilravindranc/evoq-one`). The main EVOQ
site (home, why-evoq, about, implementation, integrations, contact) is intact;
the healthcare microsite lives at the `/solutions/healthcare` route.

- Stack: Next.js 16 (App Router), React 19, Tailwind CSS 4, TypeScript
- Fonts: Figtree (`--font-display`), DM Sans (`--font-sans`) via next/font

## Commands

- `npm run dev` — dev server. Uses `scripts/dev.js`, a wrapper that resolves the
  port from `--port`/`-p` CLI args, then the `PORT` env var, then 3000, and
  forwards it to `next dev`. Keep this wrapper; the Kimi Work preview launcher
  depends on it.
- `npm run build` / `npm start` / `npm run lint` — standard Next.js scripts.

## Healthcare microsite structure

Routes (no `-new` suffix; the earlier `/solutions/healthcare-new/*` URLs and the older sub pages redirect in `next.config.ts`):

- `/solutions/healthcare` — `app/solutions/healthcare/page.tsx`, renders `HnRouter` (the "who is it for" router page)
- `/solutions/healthcare/clinics?for=<view>` — one route, 16 views (practice type, specialty, role). `resolveView`, `legacyView`
  and `viewHref` in `hnClinicsViews.ts` / `hnClinicsLinks.ts` handle the query
- `/solutions/healthcare/hospitals` — `HnHospitals` (still the older review version; a rebuild was tried and reverted on 2026-12-04, see `docs/healthcare-hospitals-*.md`)

Components live in `components/healthcare/` with an `Hn` prefix:

- `HnShell` (hero + sticky nav), `HnHeader` (shared header: logo, For clinics, For hospitals), `HnStickyNav`, `HnForm` (demo form)
- `hnData.ts` (`BASE`, `SOLUTIONS`, `PRODUCTS`), `hnNav.ts`, `hnTheme.ts`, `hcData.ts` (colour tokens), `HcUi`, `HcConnected`
- Clinics views: `hnClinicsKit.ts` (types, feature library), `hnClinicsViews.ts` (pilot views, merge, card images),
  `hnClinicsMore.ts` (the other 13 views), `HnClinicsView.tsx` (page body)
- Screens: `HnScreens.tsx`, `HnScreensMore.tsx` (app screens redrawn as code), `hnSampleTheme.ts` (swaps sample words per specialty)
- `HnSecurity.tsx`: the Security and data protection section, on the main page only (plain text cards, no logos or certification names; not on the Hospitals page for now)
- Photos in `public/healthcare/hn`, `public/healthcare/stock`; avatars in `public/healthcare/avatars`
- Plans and copy rules: `docs/healthcare-*.md`

Open items before launch: the demo form checks the fields and records an analytics event but sends no data; the Hospitals page is
still the older review version; `HnApps`, `HnSolutionsPage`, `HnSolutionsClose`, `HnPath`, `HnFaces`, `HnFeatureOptions` are earlier
iterations that nothing imports.

## Header (main site)

`components/hero/Topbar.tsx` — nav: Products dropdown, Why EVOQ?, **Solutions
dropdown** (contains Healthcare → `/solutions/healthcare`; `SOLUTIONS` array). The old
Implementation / Customers / Resources header links were removed per request
(they still exist in `Footer`).

## Healthcare palette

| Token | Hex |
|---|---|
| Deep navy (headlines) | `#102A43` |
| Deep teal | `#123B3A` |
| Healthcare teal (accents, active states) | `#0F766E` |
| EVOQ blue (primary CTA) | `#1777F0` |
| Aqua | `#2CB6A5` |
| Mint (icon tiles) | `#DDF5F0` |
| Blue mist | `#EEF6FF` |
| Healthcare pale (hero bg) | `#F4FBFA` |

Recommended hero gradient direction: deep navy → healthcare teal → EVOQ blue.

## Layout convention (important)

Containers must match the live evoq.one grid: **outer div carries horizontal
padding (`px-5 sm:px-6 lg:px-6`), inner div carries `max-w-[1300px] mx-auto`**.
Never put the padding inside the max-width box — that shifts content
on ≥lg screens (this bug was fixed once already). Note: `Topbar` also has a
`constrained` variant (`px-5 sm:px-[40px] lg:px-[60px]`, `max-w-[1200px]`) used
by about/contact/implementation/integrations/why-evoq — leave that one as-is.

## Pending work / roadmap

- Demo form sends no data yet (see Healthcare microsite structure)
- Rebuild the Hospitals page (plans in `docs/healthcare-hospitals-*.md`)
- Footer still lists legacy Resources/Customers links (awaiting decision)

## URL structure

Products live under `/products/<product>`, industry solutions under `/solutions/<industry>`; company pages stay at the root.
Old top-level URLs are 301-redirected in `next.config.ts` (exact paths only, because `public/` assets share the prefixes).
Full rules and a migration prompt for other teams: `docs/url-structure.md`.
