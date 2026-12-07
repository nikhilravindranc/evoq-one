# Final changes made on 2026-12-07 (to apply to the main repo)

Net result only. Steps that were tried and then replaced are left out.
Source: commits `67da154` to `b424e09` on `master` of `evoq-web-v1`, which sit on top of `4cc1412` (2026-12-04).
Ready made patch: `docs/changes-2026-12-07.patch` (25 files, no spreadsheet).

To apply in the main repo:

```
git apply --check docs/changes-2026-12-07.patch
git apply docs/changes-2026-12-07.patch
```

If the main repo has moved on, use `git cherry-pick 67da154 d23e63a d9faba2 80157fd b424e09` instead.

## Home page (/)
- Hero: EVI logo tiles are smaller in all six tabs and the overview (`components/hero/story/kit.tsx`).
- Hero: second button "Explore all products" next to "Book a demo", linking to /products (`components/hero/HeroSection.tsx`).

## Header and footer (all pages)
- Header Solutions menu: removed the "For clinics" and "For hospitals" sub-items under Healthcare (`components/hero/Topbar.tsx`).
- Footer Solutions column: removed the same two links (`components/sections/Footer.tsx`).
- AI menu sub-label is unchanged (kept as the original).

## /products/ai
- Removed "Meet EVOQ AI" and "One EVI, three places" (deleted `AiThreeSurfaces.tsx`). The page has five sections: hero, ask/assign/act, cross-system, industries, get started (`components/evoq-ai/EvoqAIPage.tsx`).

## /products/billing
- Removed the "EVI and agents match your invoices overnight" section (deleted `BillingEviAgents.tsx`).
- Last CTA section: bottom padding raised so the space above and below the box is equal (`BillingHomeContent.tsx`).

## /products/bookings/appointments (`ApptHome.tsx`, `ApptShell.tsx`)
- Page shortened from about 11,400px to about 5,900px.
- Booking: one compact booking page replaces the six step walkthrough.
- Appointment management and Availability merged into one section with two panes of equal height.
- Lifecycle: five stage cards in one row, no images.
- Industries: six in one row with an image, no descriptions.
- Integrations: short two column block with four tiles.
- Why EVOQ Appointments (three by two grid of cards) merged with Get started (six numbered steps).
- EVI and agents section removed from the page (component kept in the repo).
- Closing section: title "A clearer path from booking to completion.", deep green gradient background with white text and white buttons, 56px equal spacing above and below.
- Footer on the Appointments pages uses the same deep green gradient (`<Footer background=... />` in `ApptShell.tsx`).

## /solutions/healthcare (main page)
- Section order: hero, patient journey, outcomes, solutions (common content), who it's for, connected and protected, integrations, closing.
- Solutions: five solutions as plain word cards, same for clinics and hospitals (`HnSolutionsCommon.tsx`, `hnSolutionsData.ts`).
- New "Who it's for" section with two cards, For clinics and For hospitals, titled "Built around how clinics and hospitals work." (`HnWhoFor.tsx`).
- Connected and Trust merged into one section; `HnSecurity.tsx` renamed `HnTrust.tsx` (`HnConnected.tsx`).
- Hero buttons: "Book a Demo" (opens the demo form) and "See How It Works" (`HnHero.tsx`).
- Microsite header: logo, Overview and a "Who we're for" dropdown.
- EVI and background agents block removed (`HnRouter.tsx`).

## /solutions/healthcare/clinics (`HnClinicsView.tsx`, `HnFeatures.tsx`, `HnCarouselShowcase.tsx`, `HnListShowcase.tsx`, `HnSolutionsTabs.tsx`, `HnScreens.tsx`, `hnClinicsViews.ts`)
- Solutions (list and screen) and Features tabs moved here from the main page; the "Choose a practice type, a specialty or a role" section removed.
- Hero line points to the Who we're for menu; secondary button is "Explore the features".
- Feature section "Calendar, follow ups, campaigns and reports for your team.": full width, light gradient panel, tabs on one row, panel as tall as the screen.
- Tab order: Enquiries, Online booking, Calendar, Patient records, Follow ups, Campaigns, Reports (was Analytics), AI.
- Enquiries tab shows a list view (4 rows) instead of the flow screen.
- By specialty order: Aesthetics and wellness before Dental.
- Solutions and feature visuals use fixed window heights so they do not jump between tabs.

## Not changed
- /products/bookings overview, /products/crm and the other product pages were not touched today.
- Open items for sign-off are in the spreadsheet (rows on agent names, trust claims, legal copy, phone testing).

## Checks
- `npm run build` passes; `tsc` clean.
- Desktop checked in the in-app browser. Phone and tablet widths were only partly checked.
