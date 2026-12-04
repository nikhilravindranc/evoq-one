# No-character plan: one EVI, no mascots, fewer agents

Basis: the research PDF "SaaS AI Fatigue & The Universal Single-Assistant Blueprint" (Dec 2026).
Goal: remove the character images and the roster of named agents. Show EVI as one assistant with the EVOQ AI logo, and
show work as outcomes (Ask, Plan, Approve), not as bot personas.

Status: PLAN ONLY. Nothing below has been changed in code yet.

## 1. Rules applied everywhere

1. **No faces on AI.** EVI and every "agent" is shown with the EVOQ AI logo (or a plain icon), never a person or cartoon.
2. **One assistant.** The surface says "EVI". "Sales Agent", "Dispatch Agent" and similar names are retired.
3. **Name by outcome.** Dispatch Recovery, Quote Follow-up, Invoice Collection, Waitlist Fill, Meeting Brief. These are
   capabilities or tasks that EVI does, not people.
4. **Plan card before action.** Where a screen shows an agent doing something, show it as an EVI plan card: intent, steps,
   source links, risk badge, Approve / Edit / Dismiss.
5. **Keep real people.** Photos of customers, patients and staff (Dana the manager, the healthcare avatars, Mia, Sam, team
   photos) are not AI characters and stay. Only AI characters go.

## 2. The logo (replaces the characters)

- **Already in the repo and used on the EVOQ AI page:** `public/ai/ai-logo-icon.png` (rounded-square app icon, via
  `AIBadge`) and the SVG ring-and-sparkle `AIMark` in `components/ai/AIMark.tsx`.
- Plan: reuse these now. If you send a final logo file, drop it in as `public/ai/evi-logo.png` (or .svg) and change only
  `AIBadge` / `AIMark`; every place below goes through them, so it is a one-file swap.
- New shared component `components/shared/EviMark.tsx` (replaces `EviTile.tsx`): same sizes and ring styling, but renders
  the logo instead of a character photo. All `EviTile` callers keep working.

## 3. What gets replaced, by area

### A. Home page (`/`)

| File | Today | Change |
| --- | --- | --- |
| `components/hero/HeroSection.tsx` | EVI avatar chip in the tab row (`/evoq-ai/evi-avatar.webp`); 6 tabs each paired with a named agent | Logo chip. Keep the 6 tabs as business areas. Show one EVI panel per tab |
| `hero/OverviewCastCharactersStory.tsx` (the first view) | Cast of 4 agent cards (Quote Follow-up, Intake, Dispatch, Collections) with 3D character faces | Replace with one EVI plan card in the "Ask, Plan, Approve" frame plus a short before/after strip. Retire `cast3d/*` |
| `hero/GrowthStory`, `OpsStory`, `PeopleStory`, `FinanceStory`, `PlatformStory`, `AiStory` | EVI plus Ava, Kai, Sana, Rohan, Leo as the "agent" on each tab | One EVI plan card per tab, same layout, area data swapped in. Agent names become outcome titles |
| `components/sections/SectionPlatform.tsx` | Agent avatars (`characters/agents/*`), "Support Agent" | EVI mark plus outcome rows |
| `components/sections/AiSequence.tsx` | "Quote Follow-up Agent" with character | Plan card with the logo |
| `components/sections/SolutionApps.tsx` | EVI panel in each solution tab (`characters/evi.webp`, `person` images) | Logo panel |
| `components/sections/eviAgent.tsx`, `AgentContextStage.tsx`, `SectionWorkContext*.tsx` | EVI character, "agent" copy | Logo and one-assistant copy |

### B. EVOQ AI page (`/products/ai`)

| File | Today | Change |
| --- | --- | --- |
| `components/evoq-ai/EvoqAIPage.tsx` | `evi.webp`, `evi-avatar.webp`, `agents/collections.webp`, "Collections Agent", a customer photo (James) | Logo for EVI; collections shown as the outcome "Invoice Collection" in a plan card; keep real customer photo |
| `evoq-ai/CrossSystemVisual.tsx`, `HeroWindow.tsx` | Already use the logo / a customer photo | Mostly keep. Check copy for "agent" wording |
| `components/products/AiModes.tsx`, `ProductsGrid.tsx`, `ProductsHeroVisual.tsx` | Already use the logo | Keep |

### C. Product pages

| File | Today | Change |
| --- | --- | --- |
| `components/crm/CrmJobStories.tsx` | Renewal, Quote Follow-up, Meeting Brief, Lead agents | Four capability names (Renewal Watch, Quote Follow-up, Meeting Brief, Lead Triage), no "Agent", no faces |
| `components/serviceops/ServiceOpsHome.tsx` | Risk Flags, Quote Follow-up, Intake, Dispatch, Collections, Coaching agents | Same treatment; trim to the 3 or 4 that matter |
| `components/bookings/space/SpaceAi.tsx`, `SpaceFeatures.tsx`, `appointments/ApptHome.tsx` | EVI face and Kai face (`evi-face-*.png`, `kai`, `agents/bookings.webp`) | Logo icon on cards and lists |
| `components/sync-v1/Shell.tsx`, `SyncV1.tsx`, `SyncV1Features.tsx`, `Visuals.tsx` | `agents/sync.webp`, `evi-head.webp`, `sync-pose-5.webp`, 19 plus 10 agent mentions | Logo and "Sync" capability wording |
| `components/construction/cnData.ts`, `field-service/fsData.ts`, `FsStage.tsx`, `CnStage.tsx` | Already the logo; some "agent" copy | Copy pass only |
| `components/bookings/BookingCategories.tsx`, `BookingsPage.tsx` | `healthcare/avatars/*` (customer-style faces) | Keep (real-people style, not AI) |

### D. Healthcare microsite

Uses `healthcare/avatars/*` for patients and staff in app screens (`HnScreens*`, `HnClinicsView`, `HnJourney`, `HnHeader`).
These are not AI characters, so keep. Pass needed: check `HnScreensMore.tsx` (10 mentions) and `hcData.ts` for "agent" labels and
replace with EVI plan cards. Unused earlier files (`HnFaces`, `HnPath`, etc.) can be deleted.

### E. Copy and SEO

`lib/seo.tsx`, `components/legal/legal-content.ts`, `app/robots.ts` and page metadata mention "agent". Pass to align wording
(EVI assistant, approval-first). Legal text changes go to you for sign-off.

## 4. Assets

Delete after the code changes (confirm nothing imports them with a final grep):

- `public/characters/agents/*` (7 agent tiles), `public/characters/cast3d/*` (10 files)
- `public/characters/ava|kai|sana|leo|rohan|evi*.webp/png`, `kai-*.png`, `evi-bun*`, `evi-half*`, `evi-new*`
- `public/evoq-ai/evi-avatar.webp`, `public/ai-assist-mascot.svg`
- `public/team/agent-*.png` (7 files) if unused
- Docs: `docs/handoff-2026-11-13-characters.md`, `docs/narrator-character-brief.md` become obsolete (mark superseded)

Keep: `dana*.webp`, `mia`, `sam`, `marcus`, `healthcare/avatars/*`, `healthcare/stock/*`, `team/*` photos.

## 5. Order of work

1. Add `EviMark` and swap `EviTile` to use the logo. This one change removes EVI's face everywhere at once.
2. Home page: hero tabs and the first view, then `SectionPlatform`, `AiSequence`, `SolutionApps`.
3. EVOQ AI page.
4. Product pages (CRM, ServiceOps, Bookings, Sync).
5. Healthcare screens and copy pass.
6. Delete the unused assets and files, then grep for leftovers (`characters/`, `Agent`, `Ava|Kai|Sana|Leo`).
7. Run `npm run lint` and `npm run build`; check each page in the browser at desktop and mobile width.

## 6. Open decisions for you

1. **Logo:** reuse `ai-logo-icon.png` as is, or will you supply the final file? (Plan works either way.)
2. **"Agent" word:** drop it completely from public copy, or allow it only in the Admin / Automation Studio sections?
3. **Home hero tabs:** keep the 6 tabs (Growth, Operations, People, Finance, Platform, AI) with one EVI plan card each?
   Recommended: yes.
4. **Names:** approve the outcome names above (Invoice Collection, Dispatch Recovery, Quote Follow-up, Meeting Brief, Waitlist Fill,
   Renewal Watch, Lead Triage), or give your own.
5. **Legal copy:** are you happy for me to propose edits, with your sign-off before they go in?
6. **Before/after strip and "Built for Control" section** from the PDF: add them on the home page in this pass, or later?
