# EVOQ Healthcare microsite plan

> Current plan for the main page, the Solutions page, the feature section and the Clinics page: `healthcare-landing-plan.md`. Where the two differ, that plan wins (five solutions, a dedicated Solutions page, AI as a feature, no "Powered by" lines, clinic filters). All review pages stay `noindex` and out of the sitemap until go live.

Status: copy approved and all three pages built for review at `/solutions/healthcare-new` (router), `/solutions/healthcare-new/clinics` and `/solutions/healthcare-new/hospitals`, all noindex and out of the sitemap. Remaining: your review of the hospitals page, then go-live (section 8, step 6).

Decisions taken after the first version of this plan: the router has three sections and no trust line; the sub-menu is Overview, For clinics, For hospitals and Request a demo (no app links); Billing and Campaigns are on the hospitals problem table; the multi-specialty line is option A; hospitals may be told information is exchanged "with the system you already run"; clinical records are not part of the offer.

Router redesigned (second review). Order: split hero with two path cards ("Which one are you?", each with links for the types it covers; each photo carries three small activity cards saying what happens in that setting, with made up names: clinics show a new enquiry, a booking and a reminder; hospitals show a referral received, scheduled and tracked), the patient's path (six numbered cards in a row with a small arrow between them, in one color; the before, during and after grouping and the icon circles were removed as too complicated; each card holds a small view of the app doing that step, using real portraits as avatars, with made up names; the cards fade in one after another on scroll), outcomes under the live heading "What would you like to improve?", six result-led cards (turn enquiries into appointments; keep patients coming back; run a smoother day; book online and collect payments; follow referrals to the first visit; see what is working) whose titles avoid "Patient" and "Practice" and whose descriptions keep the earlier names for search, each opening the solutions section with its related solutions marked, solutions, titled "Choose where to start.", in the Tebra pattern (four pill tabs, one large card per solution with a description, four points, a Learn more button, a "Powered by" product line and a drawn view, with the next card peeking in; the four solutions are Patient Relationships, Practice Operations, Patient Engagement and Patient Access & Payments, and the products behind them are EVOQ CRM, EVOQ Practice Management, EVOQ Campaigns, and EVOQ Bookings with EVOQ Billing; see docs/healthcare-terminology-map.md), the existing AI section, the existing "Built to work across healthcare systems" section (standards and integrations) right after it, and a closing section with a team photo and app chips. Removed from the router: "ways to get EVOQ" (one line under the solutions title says "Use them together as a platform, or one at a time"), the FAQ and "How it starts". The scope statement about clinical records now lives only on the clinics and hospitals pages. The sample names and figures in the drawn app views are made up. Content is audience neutral.

Code: `components/healthcare/Hn*.tsx` (shell, router, path cards, router sections, apps, clinics, hospitals, shared UI and icons) and `hnData.ts` (apps, base URL `BASE`, shared CSS). To go live, change `BASE` in `hnData.ts`, move the three route folders to `app/solutions/healthcare`, remove `noindex` from the three `lib/seo.tsx` entries and add the pages to `app/sitemap.ts`.

## 1. Goal

A healthcare microsite where a clinic owner or a hospital buyer understands in under a minute what EVOQ Healthcare does for them, how they can get it, and how to ask for a demo.

## 2. Decisions made

| Topic | Decision |
|---|---|
| Audiences | Two: clinics and hospitals. Each sees only its own content. |
| Clinics include | General clinics, dental, aesthetics, wellness, multi-specialty clinics (option A, chosen). |
| Hospitals include | Hospitals, diagnostic centres, multi-location groups. |
| Offer | Unified platform, or individual apps (one or several). The site does not explain how logins or dashboards work; that matters only after the sale. |
| Platform name | EVOQ Healthcare. |
| Apps (five) | Practice Management, Patient Relationships (CRM), Bookings, Billing, Campaigns. Surveys and Loyalty are not built yet and are folded into Campaigns for now. Campaigns copy mentions email and SMS only. |
| Clinics | Full platform is the default offer, because new clinics may have no system. Individual apps are the secondary route. |
| Hospitals | EVOQ works beside the existing system and does not replace it. Default start is one app as a pilot; the platform is the option for every department. |
| Pricing | None on the site. Demo on request. One line: "Pricing depends on what you need. Request a demo and we will go through it with you." |
| Hospital rollout | Pilot a department, extend, connect locations (confirmed). |
| CRM name | Patient Relationships (confirmed). |

## 3. Positioning

EVOQ Healthcare is the front desk and patient relationship side of care.

- Clinics: the full platform for enquiries, appointments, billing and patient follow ups from day one.
- Hospitals: tools that sit beside the system they already run, started with one app as a pilot.

Scope limit: the five apps do not include clinical notes or prescriptions. Clinic copy must not say it runs the whole clinic. (To confirm with the product team.)

## 4. Competitor findings

| Provider | Audience | How sold | Routing |
|---|---|---|---|
| Pabau | Private clinics, med spas | One platform, all features on every plan, priced by users, optional add ons | Menu of 35+ speciality pages and role and size lists |
| CharmHealth | Hospitals, clinics, patient groups | Separate modules | Three audience tabs, each opening its own page |
| Practo | Doctors, clinics, hospitals | Separate products per audience | Three audience entries |
| Tebra | Independent private practices | One platform, "one login, one platform" | No audience split |
| Jane | Health and wellness clinics | One connected system, plans visible | No audience split |
| KareXpert | Large hospitals, government, international | Pre-integrated platform, demo on request | Four audience tabs |
| Zoho for Healthcare | Clinics, multi-specialty clinics, hospitals and groups | Suite, "start with what you need and connect more as you grow", works with existing HIS/HMS | Three audience entries |
| Salesforce for Healthcare | Providers, payers, public sector | Enterprise platform, analyst rankings | Audience separation |

Lessons:

1. Vendors serving more than one audience split the page by audience. Vendors serving one audience do not.
2. Clinic sites sell time back and a fuller calendar. Hospital sites sell integration, standards and scale.
3. Zoho is the closest model: it works beside existing systems and says "start with what you need and connect more as you grow".
4. Hospital sites lean on credentials and big numbers. EVOQ has none to show, so it competes on clarity, scope, a rollout plan and standards stated exactly.
5. Avoid unsourced statistics, "AI-powered" headlines with no stated job, and any compliance or certification claim that has not been verified.

## 5. Information architecture

```
/solutions/healthcare                      Router
├── /solutions/healthcare/clinics          Clinics page
├── /solutions/healthcare/hospitals        Hospitals page
└── App detail pages (existing)
    ├── /solutions/healthcare/patient-relationships
    │   └── /solutions/healthcare/patient-relationships/features
    ├── /solutions/healthcare/practice-management
    ├── /solutions/healthcare/patient-engagement      (Campaigns)
    ├── /products/bookings/appointments               (Bookings, product page)
    └── /products/billing                             (Billing, product page)
```

In review the first three live at `/solutions/healthcare-new`, `/solutions/healthcare-new/clinics` and `/solutions/healthcare-new/hospitals`, all noindex and out of the sitemap. After approval they replace the live URLs, the noindex flag comes off and the audience pages join the sitemap.

Levels: route (router), persuade (clinics, hospitals), detail (app pages). A visitor never needs the detail level to request a demo.

### Navigation

- Global header: Solutions, then Healthcare, opens the router.
- Microsite sub-header: Overview, For clinics, For hospitals, Request a demo. The app links leave the main menu (open decision 5 in section 9).
- Cross-links in the body only: "Run a hospital? See EVOQ for hospitals" on clinics, and the reverse.
- Footer: existing footer in `#1F62B3`.

### Page contents

**Router**: hero with two door cards; one line on what EVOQ Healthcare is; closing demo section.

**Clinics**:
1. Hero
2. What changes in your clinic
3. EVOQ Healthcare platform (primary offer, five apps inside)
4. Already have some tools? Start with the app for your gap (problem and app table)
5. Your speciality (general clinics, dental, aesthetics, wellness, multi-specialty clinics)
6. Closing demo section

**Hospitals**:
1. Hero ("works beside your existing system")
2. Standards and integration
3. What changes for a hospital
4. Which part needs help first (problem and app table)
5. Rollout: pilot, extend, connect
6. Individual apps or the platform
7. Settings (hospitals, diagnostic centres, multi-location groups), then closing demo section

### Link map

| From | To |
|---|---|
| Door "For clinics" | Clinics page |
| Door "For hospitals" | Hospitals page |
| Platform card (clinics) | Detail pages of the five apps |
| Problem table rows | The matching app page |
| Any "Request a demo" | Enquiry form, audience pre-selected |
| Any app detail page | Back to its audience page, plus the demo button |
| Multi-specialty line | Hospitals page, "Already have a system? See how EVOQ works beside it" |

### Enquiry form and tracking

- Existing enquiry modal on every page. Types on clinics: Clinics and practices, Dental, Aesthetics and wellness, Multi-specialty clinics. Types on hospitals: Hospitals, Diagnostics, Multi-location groups. Blank on the router.
- Events: door click (audience), demo request (audience and button), app detail click. Reuse `lib/track.ts`.

## 6. Copy status

Copy options were sent for every section; the user has not chosen yet. Items waiting on a decision:

- Router hero (A: "Enquiries followed up, appointments organized, patients kept in touch." B: "Software for clinics and hospitals." C: "One platform for clinics and hospitals, or one app at a time.")
- Ways to get EVOQ title, apps and problem table titles, closing lines
- Clinics hero (A: "Everything for your front desk, in one platform." B: "Appointments, enquiries, billing and follow ups in one place." C: "Set up your clinic's front desk with one platform.")
- Platform section title (A: "Start with everything." B: "EVOQ Healthcare, the full platform.")
- Hospitals hero (A: "Works beside the hospital system you already run." B: "Referrals, schedules and locations, alongside your existing system." C: "Add referral and scheduling tools without replacing your hospital system.")
- Standards title, rollout title, multi-specialty line (A: "Provider schedules and appointments across specialities, with referrals between them tracked." B: "Several specialities under one roof, on the same patient and appointment records.")

Door lines:

- Clinics: "Set up the front desk, the schedule and the follow ups."
- Hospitals: "Add referral and scheduling tools beside your hospital system."

Card lines:

- Platform (clinics): "All the apps together. Suits clinics that want every part of the practice in one place."
- Individual apps (clinics): "Take one app or several. Suits clinics with one clear gap to fix first."
- Individual apps (hospitals): "Take one app or several. Suits hospitals that want to pilot a department first."
- Platform (hospitals): "All the apps together. Suits hospitals that want every department on the same apps."

App lines:

| App | Line |
|---|---|
| Practice Management | Provider schedules, appointments and visit details. |
| Patient Relationships | Enquiries, referrals and follow ups, each with a named owner. |
| Bookings | Patients pick an open slot online. |
| Billing | Invoices raised and payments recorded. |
| Campaigns | Email and SMS to patient segments. |

Problem tables:

| Clinics: problem | App |
|---|---|
| Appointments take too much of the day | Practice Management with Bookings |
| Enquiries get lost | Patient Relationships |
| Payments are chased by hand | Billing |
| Patients do not come back | Campaigns |

| Hospitals: problem | App |
|---|---|
| Referrals get lost between departments | Patient Relationships |
| Schedules clash across departments | Practice Management |
| Patients cannot find an open slot | Bookings |

Rollout: 1 Pilot (start with one department and one app), 2 Extend (add more departments and more apps), 3 Connect (bring more locations onto the same records). Under it: "We plan the rollout with you during the demo."

Standards body: "HL7, FHIR and APIs for exchanging health information, with privacy and data protection requirements checked against your organization."

Copy rules apply: plain words, no dashes, no exaggeration, no unsupported proof, the repeat test on every sentence, and the competitor test. Copy is shown to the user as options before anything is built.

## 7. Avoid

- "Your whole clinic" or any clinical record claim.
- Naming hospital systems EVOQ connects to, until product confirms.
- Statistics, awards, certifications or customer names that cannot be sourced.
- "AI-powered" without the specific job.
- Surveys and Loyalty until built. The live Patient Engagement page still mentions them and needs review before go-live.

## 8. Build phases (each ends with a user review)

1. Sign-off: this plan and the copy choices. No code.
2. Shared pieces: routes, door cards, "ways to get EVOQ" component, sub-menu.
3. Router and clinics page. Review.
4. Hospitals page. Review.
5. QA at 1440 and 375px, production build, user approval.
6. Go-live: swap to `/solutions/healthcare`, drop noindex, update the sitemap, review the Patient Engagement page.

Reuse from the current draft: stock photos, standards and integrations content, AI section, closing component, enquiry modal with segment pre-selection, lead tracking. Drop: chooser, panel tabs, role row, "In your setup" tags.

## 9. Open decisions

1. Billing and Campaigns on the hospitals page: in or out? (Current hospital content lists only Patient Relationships, Practice Management and Bookings.)
2. Router: three sections enough, or add one trust line?
3. Confirm clinical records are not part of the offer.
4. May the hospitals page say information is exchanged "with the system you already run"? Without product confirmation it stays at "standards" wording.
5. Sub-menu: drop the app links as proposed, or keep them beside the two audiences?
6. Letters for all copy options in section 6.

Section eyebrows never repeat a word from their title. Clinics: "Who it's for" (specialities), "Everything together" (full platform). Hospitals: "Your existing system" (standards), "Where to start" (problem table), "Your options" (platform or individual apps), "Who it's for" (settings). Router: "Solutions" over "Choose where to start."
