# Healthcare landing plan (final)

Scope, in build order. This run: the main healthcare page (`/solutions/healthcare-new`) and the new Solutions page. Next run: the Clinics page. Run after that: the Hospitals page. The plan below covers all three so nothing is missed; phases are marked. Hospitals and other audiences follow with the same method. Nothing here is built yet.

## 1. Settled decisions

- **The pages are marketing and sales support first.** Visitors reach them from the menu, from sales conversations and from shared links, so the job is to explain, convince and support a demo conversation. Lead capture is optimised for later: one call to action now, with a campaign version of the page for paid traffic when it is needed.
- Pabau and SimplePractice are references for ideas only. Layout, components, names and style are EVOQ's own.
- Both demo apps are front end prototypes with the backend in progress. Features shown in them are safe to show on the site, and campaigns and reminders may be described as working. Wording for combining products follows the app exactly ("Recall and Follow-up agents hand patient lists to Campaigns", "Billing becomes the financial source of truth when connected") and makes no broader claim.
- Site solution names stay as they are. Adapted site screens have no sidebar, so the app's own group headings never show.
- Patient Engagement includes reminders and two way messaging.
- We sell solutions, not apps. No "Powered by" or product names appear in the solution content on the main page, the Solutions page or the Clinics page. Products stay on their own product pages, in the app and in sales conversations.
- Records: clinics, EVOQ keeps the clinic's patient record (care history, photos, documents and forms, consent, treatment plans). Hospitals, the hospital's EHR stays and EVOQ works beside it through integrations. This replaces "clinical records are not part of the offer".
- AI: ready are the Follow-up, Appointment, Recall, Visit Preparation, No-show and Practice Insights agents, plus the EVI chat. AI Scribe, AI Receptionist and Patient Engagement Agent are marked "not available yet" in the app and stay out.
- The app's sample portraits and sample names are used in site screens, so the site matches the demo. No before and after face photos.
- Roles, clinic size and extra specialities live only inside the Clinics page: never separate pages, never on the main page or the hospitals page.
- Tebra style tab section stays, with five tabs: Patient Relationships, Practice Operations, Patient Engagement, Patient Access & Payments, Growth and Insights. One common button under the tabs goes to the Solutions page.
- Solutions is a dedicated page with all five solutions, not a menu dropdown. The three solutions that have their own pages today (Patient Relationships, Practice Operations, Patient Engagement) move onto it with the other two.
- AI is a feature, not a solution. It is the last tab of a new feature section on the main page, which replaces the AI section.
- The feature section's features come from the EVOQ app (https://healthcare-unified-platform.vercel.app/).
- Decisions 1 to 3 in section 5b are approved: campaigns, reminders and payments are described as capabilities the clinic switches on with its own provider setup; Marketing is a fifth role tile and Staff stays out; reminders stay under Patient Engagement, worded as reminders and messages through your email or SMS provider.

## 2. One call to action everywhere

Today the main site header has "Get Started" (it opens a general form) and our sub menu had its own "Request a demo" (it opens the healthcare form). Two buttons, two different forms.

- The sub menu button is removed.
- On healthcare pages the header button reads "Request a demo" and opens the healthcare form, with the page's context filled in (clinic type, size, role). Every other "Request a demo" button goes to the same form. No inline form competes with the page's story.
- The form is built once as a shared component with two looks: the modal now, and an inline look kept ready for the campaign version of the page (section 5).

## 3. Menu (our own design)

| Item | Behaviour |
|---|---|
| Overview | The main page |
| Who we're for | Panel with a photo card, a Clinics card and a Hospitals card |
| Solutions | A plain link to the Solutions page (section 4a). No dropdown and no listing in the menu. |
| Resources, Pricing | Reserved, hidden until ready |

Removed from the menu: "How the solutions work together", "Works with your systems" (the section stays on the main page), and the sub menu demo button.

**Who we're for panel, Clinics card (deep links into the Clinics page, no separate pages):**
- By clinic type: General, Dental, Aesthetics and wellness, Dermatology, Physiotherapy, Multi-specialty
- By role: Owner, Practice manager, Provider, Front desk, Marketing (roles the app defines; the app also has a generic Staff role, left out)
- By size: Solo practitioner, Small clinic, Group practice

**Hospitals card:** Hospitals and networks, Diagnostic centres, Multi-location groups (built later). On a phone the panel is an accordion.

**Run 1 behaviour:** the Who we're for panel is built now, but until Run 2 the Clinics card links to the current Clinics review page and the type, role and size deep links are added with the Clinics page. The Hospitals card links to the current Hospitals review page until Run 3. The header "Request a demo" opens the form without clinic type, size and role prefill until Run 2.

## 4. Main page

Order: hero, Journey, Outcomes, Solutions tabs (five), feature section (new, replaces the AI section), Built to work across healthcare systems, closing.

### Solutions tabs (five, Tebra style, kept as they are)

| # | Tab | One line (your wording) | The adapted screen shows |
|---|---|---|---|
| 1 | Patient Relationships | Enquiries, referrals and follow ups, with a named owner. | Enquiries by source and status, a compact flow; follow-ups due and overdue |
| 2 | Practice Operations | Provider schedules, appointments and visit details. | Day overview with needs attention; schedule by provider |
| 3 | Patient Engagement | Email and SMS to patient segments. | Campaigns by channel, status and audience eligibility |
| 4 | Patient Access & Payments | Online booking, invoices and payments. | Booking page rules; invoices with payments and balances |
| 5 | Growth and Insights | See where enquiries come from and how many become appointments. | Analytics with figures explained; conversion by source |

Each tab pairs a photograph backdrop with its adapted screen, as today. Under the tabs sits one common button, "Explore all solutions", to the Solutions page (the Request a demo call to action stays in the header). The outcome cards that jump to a tab use the new five tab order; Growth and Insights is tab 5.

Settled lines: tab 1 loses "each" (any line that breaks the copy rules is changed without asking); tab 4 keeps "payments" because billing can be extended with payments from the EVOQ Billing app, so no payment processing screen is drawn, only invoices with payments recorded and balances; tab 5 uses the Marketing Insights line.

### Feature section (new, replaces the AI section)

Purpose: show the product itself. The pattern comes from the Pabau home page: a row of pill tabs under the headline (Calendar, Online Booking, EMR, Workflows, Payments, Marketing) with a large screen. Ours differs: a left column with the feature's title, a short description and three or four points, and the screen on the right. Pill tabs scroll sideways on a phone, the screen stacks under the text.

Heading (eyebrow "Features"): "What you can do in EVOQ Healthcare." The alternative I drafted uses "one", a banned word, so it is dropped.

Tabs (eight, AI last; all taken from screens in the app):

| # | Tab | Description and points (from the app) | Screen on the right |
|---|---|---|---|
| 1 | Calendar | Day, week, provider and room views. Patient flow from Scheduled to Completed. Gaps, cancellations and no shows surface in Needs attention. | Day view by provider, with the Appointment Agent's schedule gaps |
| 2 | Online booking | A public booking page with the services people can book and the providers who offer them. Notice and how far ahead people can book are set by you. Times follow working hours, provider days and time off. A booking becomes an ordinary appointment in Calendar and Patients. A snippet puts the page on your website. | The booking page and its settings |
| 3 | Patient records | Overview, appointments, care history, photos, documents and forms, financials. Alerts, medical information on file, signed consent and a treatment plan with steps. Clinical notes written inside the visit. | The patient record (no faces) |
| 4 | Enquiries | Enquiries from website form, phone call, walk in, patient referral, social media, campaign and online booking, in list, board or flow views, with a status, an owner and a next follow up. | Enquiries flow |
| 5 | Follow-ups | Due today, overdue, upcoming and completed, by type (post treatment, routine review, treatment continuation, recall), with an owner. Open the patient, schedule an appointment or mark complete. | Follow-up list |
| 6 | Campaigns | Plan email or SMS campaigns, see how many patients are eligible before you schedule, and keep marketing to people who agreed to it. Drafts, scheduled and run states. Through your own email and SMS provider. | Campaigns list and audience |
| 7 | Analytics | Clinic, Patients, Acquisition, Services, Capacity and Financials, each figure explained. Marketing Insights shows conversion by source, service and campaign. | Conversion tables |
| 8 | AI (last) | Ask EVI, plus six agents: Follow-up, Appointment, Recall, Visit Preparation, No-show and Practice Insights. Agents surface items for review and never change a record without a person approving it. | Ask EVI and agent list |

Rules: screens here differ from the Solutions tab screens so a visitor never sees the same view twice in one scroll; no before and after faces; no figures the app does not show; nothing marked "not available yet" (AI Scribe, AI Receptionist, Patient Engagement Agent, Inventory analytics). Billing, Forms and consent, Inventory and Team and permissions appear on the Solutions page, not as feature tabs. The section is the page's deep navy moment only on the AI tab; the other tabs sit on a light panel.

### 4a. Solutions page (new, dedicated)

One Solutions page only. The individual solution pages are removed and their content is combined into this page, along with the two new solutions. Route (review): `/solutions/healthcare-new/solutions`; at go live it takes the place of the current solution pages. The menu item Solutions and the tabs' common button both go here.

What happens to the old addresses: pages you remove would show a "page not found" error to anyone with a bookmark, an old email link or a search result pointing at them. A redirect is a small setting that sends those visitors straight to the matching section of this page instead (`/solutions/healthcare/patient-relationships`, `/solutions/healthcare/practice-management`, `/solutions/healthcare/patient-engagement`, and the Patient Relationships features page). Visitors never see it, no page remains, and search ranking carries over. Patient Access & Payments and Growth and Insights are new sections; the Bookings product page stays a product page.

Purpose: marketing and sales support. A salesperson can send the link for a solution, so each of the five has its own anchor (for example `#patient-engagement`).

Sections, in order:
1. Hero: headline (options first), one line, Request a demo, and a link to the five.
2. The five at a glance: five cards (icon, name, your one line) that scroll to their sections.
3. Five solution sections, alternating layout (text left, screen right, then the reverse). Each has the name, the one line, three or four points from the app, an adapted screen and a Request a demo button.
4. Built to work across healthcare systems (the existing section, reused).
5. Closing.

Draft section content (checked against the app, decision 1 wording):

| Solution | Points | Screen |
|---|---|---|
| Patient Relationships | Enquiries from every source in one list, board or flow. Status from New to Appointment booked, with an owner and next follow up. Follow-ups by type with due dates. | Enquiries board |
| Practice Operations | Day, week, provider and room views. Patient flow from Scheduled to Completed. Needs attention for overdue follow ups, cancellations, no shows and gaps. Visit details and care history on the patient record. Team and providers with roles and permissions, inventory with low stock alerts, and forms and consent. | Today |
| Patient Engagement | Plan email and SMS campaigns by audience, with eligibility shown before scheduling. Marketing only to people who agreed to it. Recall Agent lists patients due back for outreach. Reminders and messages through your email or SMS provider. | Campaigns |
| Patient Access & Payments | A public booking page with your services, providers and rules, embeddable on your website. Bookings appear in Calendar and Patients. Invoices with payments recorded and balances; payments can be added through EVOQ Billing. | Booking page and invoices |
| Growth and Insights | Analytics for the clinic, patients, acquisition, services, capacity and financials, with every figure explained. Marketing Insights: which sources bring enquiries and how many become appointments. | Analytics and conversion |


## 5. Clinics page: marketing and sales support first

**Purpose:** a page a visitor can explore alone and a salesperson can send or open during a conversation. It tells the clinic story, shows the product through screens, lets the visitor see their own situation (type, size, role), and sets up the demo. There is no in page navigation bar and no form up front; the only navigation is the global menu, and there is one call to action.

**Personalisation, no extra pages.** Three small selectors tailor the page: clinic type, clinic size and your role. A deep link such as `/clinics?type=dental&size=solo&role=frontdesk` opens the same page with those chosen. The menu items use these links. Sales can send a link tailored to the prospect, and ads and emails can target a type. A small "Copy link to this view" control sits beside the selectors for exactly that. Defaults are General, no size and no role.

**Filter experience (analysis and rules).** Three filters is the right number: type changes the content, size changes the starting solutions, role changes the screens. More would feel like a form, fewer would lose the reason to have them. The risks and how the design handles them:

| Risk | Rule |
|---|---|
| A visitor must choose before seeing value | Nothing is required. The page is complete with defaults (General clinic, no size, no role). Choosing only refines it. |
| Controls feel like a quiz or a gate | One slim row of three dropdown style chips in the hero, labelled "Clinic type", "Clinic size", "Your role", each with a plain "Any" state. No wizard, no popups, no steps. |
| Change happens somewhere the visitor does not see | The tailored sections (2, 3 and 6) show a small line such as "Showing: Dental, Small clinic, Front desk" with a "Reset" link. A subtle highlight marks content that just changed. The page does not jump or scroll by itself. |
| The row is lost once the visitor scrolls | The same three chips repeat compactly at the top of sections 2 and 6, always in step with the hero (one state, two places). No sticky bar over the content. |
| Role is picked twice (filter and the team launcher) | One role state. The hero chip and the launcher tile are the same control, so picking either updates both. |
| Mobile | Chips wrap into a stacked list of three full width selects in a bottom sheet style picker; tap targets 44px or more; the Request a demo button stays reachable. |
| Keyboard and screen readers | Native select semantics or a proper listbox, visible focus, changes announced ("Showing Dental, Small clinic"), no content hidden behind choices only. |
| Search engines and speed | The default view is fully rendered on the server. Filters only swap content on the client, and deep links render the chosen view. Choices are never stored silently; a visitor shares a view by the link. |
| Combinations with no special content (e.g. Aesthetics with Owner) | Every combination resolves to a sensible default for the missing part, never an empty state. Content is written per type, per size and per role, then combined, not per combination. |
| Visitors who do not recognise themselves | An "Other healthcare" option inside clinic type shows the General view. |

Size labels are final: **Solo practitioner, Small clinic, Group practice**.

**Sections, in order**

| # | Section | What it holds | UI |
|---|---|---|---|
| 1 | Hero | Breadcrumb (Who we're for / Clinics), headline, the type and size chips ("See EVOQ for your clinic"), the copy link control, and two buttons: Request a demo and See how it works | Full width clinic interior photograph under a light overlay, a floating activity card, soft glow |
| 2 | In your clinic | One panel that adapts to type and size: a photo, the typical services and visit steps for that type, the three outcomes, and which solutions to start with (a solo practitioner starts with the day and bookings; a group practice adds insights, locations and team permissions) | Large rounded tinted panel |
| 3 | Your team | The app drawer launcher (below) | Tiles on a mist surface |
| 4 | EVOQ Healthcare for a new clinic | The full platform: the Today screen in a refined frame, the five solutions as rows, pricing note | Blue mist panel, screen on the right |
| 5 | Already have some tools? Start with the solution for your gap | Tabs with screens: appointments (Calendar), enquiries (Enquiries), payments (Billing), patients not coming back (Follow-ups), cannot tell what is working (Analytics). A band: "Using an EHR already? Connect it." | Segmented tabs, screen beside a short line |
| 6 | What a demo covers | A short agenda that follows the chosen type, size and role, naming the screens the visitor would see (for a dental front desk: Today, the schedule, check in, follow-ups). It sets expectations and gives sales a script. | Numbered list beside a screen |
| 7 | Closing | "Show us how your clinic runs today." Request a demo, plus a link to the hospitals page | The gradient panel with a team photo |

**Your team launcher.** Like an app drawer on a Mac or iPhone: a grid of rounded tiles, one per role (Owner, Practice manager, Provider, Front desk, Marketing). Picking a tile opens a workspace panel beside it with that person's first screen and the three things they do first, and the URL carries `role=`. Roles come from the product (Roles & permissions in the app lists Owner, Practice manager, Provider, Front desk, Staff and Marketing, and controls access to patient data, clinical notes, photos, financials, refunds, inventory, reports, exports, settings, AI actions, CRM, bookings, campaigns and enquiries). First screens and first tasks, checked in the app with View as role, are in section 5a.

**Learning what sells:** the page records which clinic type, size and role visitors pick, which gap tab and role tile they open, and which Request a demo button they use, through the existing tracking, so marketing and sales can see what lands.

**Campaign version (later, not now):** the same page with the lead form inline in the hero, switched on by a link parameter for paid traffic, keeping the campaign source with the lead. It reuses the inline form look already built in the shared component.

**Sales map (small companion document):** one page listing the site's solution names against the app screens, the roles and sizes, and what to show first for each clinic type. It is generated from the same data file as the page, so it never drifts from the site.

## 5a. Content that changes with the filters (approved, with corrections from the app check in 5b)

| Section | Changes with | What changes |
|---|---|---|
| Hero | Type | The line under the headline names the clinic type |
| 2. In your clinic | Type and size | Photo, typical services, visit steps, three outcomes, solutions to start with |
| 3. Your team | Role | The chosen tile opens with its first screen and three first tasks |
| 6. What a demo covers | Type, size and role | The agenda and the screens it names |
| 4, 5, 7 | Nothing | Platform, gap tabs and closing stay fixed |

**By clinic type.** The app's own clinic type setting offers Medical aesthetics, Dermatology, Dental, Physiotherapy, Wellness, General medical and Other specialty, and says the type "changes defaults, terminology, templates and visit tabs" while shared core features stay available. Our six types follow it (Aesthetics and wellness merges two of its types; Multi-specialty maps to its Other specialty plus several providers).

| Type | Typical services and visit steps | Three outcomes (checked wording) | Start with |
|---|---|---|---|
| General | Consultation, follow up. Enquiry, booking, visit, invoice, follow up. | Enquiries get an owner. Appointments are organized. Patients due back are identified. | Patient Relationships, Practice Operations |
| Dental | Check up, treatment plan, recall. Booking, visit, treatment plan, recall. | Recalls get a due date. Treatment plans are followed up. Rooms and providers are scheduled with clashes flagged. | Practice Operations, Patient Engagement |
| Aesthetics and wellness | Consultation, treatment course, package. Enquiry, consultation, consent, treatment, follow up. | Enquiries are tracked through consultation. Consent and photos stay on the record. Patients due back are identified. | Patient Relationships, Patient Engagement |
| Dermatology | Consultation, treatment, review. Booking, visit, photos and notes, review. | Photos and notes sit on the patient's record. Review visits are given a due date. Patients due back are identified. | Practice Operations, Patient Engagement |
| Physiotherapy | Assessment, programme, review. Booking, assessment, sessions, review. | Programmes are tracked on the patient's record. Missed appointments are reviewed. Notes and care history sit on the record. | Practice Operations, Patient Engagement |
| Multi-specialty | Several providers and services under one roof. | Provider schedules are organized across services. Enquiries show where they came from, including patient referrals. Patients have a single record. | Practice Operations, Patient Relationships |

**More specialities (approved).** The type chip has the six types plus "More specialities", a short list that shows the General view with a line naming the speciality: Eye care, ENT, Pediatrics, Women's health and fertility, Orthopedics and chiropractic, Mental health and therapy, Ayurveda and traditional medicine, Other healthcare. They are not separate pages and the menu keeps the six types. A speciality moves up to a primary type when it has its own photo, screens and copy.

**By clinic size** (the "start with" line plus a short paragraph)
- Solo practitioner: start with the day and bookings. Practice Operations and online booking come first.
- Small clinic: add enquiries and follow ups. Patient Relationships and Patient Engagement join in.
- Group practice: add insights, locations and team permissions. Growth and Insights comes in. The app has location filters (Downtown, Westside) and Roles & permissions, so the line says roles control access to patient data, notes, photos, financials, refunds, reports and AI actions.

**By role** (first screens and tasks checked with View as role in the app)

| Role | First screen in the app | First three tasks (checked wording) |
|---|---|---|
| Owner | Today, practice overview, then Analytics | See what is working in Analytics. Review invoices and balances in Billing. Set who can see what in Roles & permissions. |
| Practice manager | Today, operations view, with Needs attention (overdue follow ups, cancellations, no shows, waiting patients, low stock, balances, schedule gaps) | Work through Needs attention. Follow up open enquiries. Check billing and plan campaigns. |
| Provider | Today, your clinical day: your appointments, who is waiting, next up | See who is waiting and start the visit. Add visit notes. Complete overdue follow ups. |
| Front desk | Today, patient flow: walk in, new patient, check in, call patient, check out | Check in walk ins and arrivals. Call waiting patients in. Check out completed visits. |
| Marketing (new tile, recommended) | Marketing Insights: where enquiries come from and how many become appointments, with no access to patient or appointment records | See which sources bring enquiries. Plan a campaign for patients who agreed to marketing. Compare conversion by source and service. |

Dropped from earlier drafts because the app does not support them: "Take payments" and "Send reminders" (Billing processes no payments and email and SMS need a connected provider), "Add notes" as a patient record edit (notes are written inside the visit).

**What a demo covers:** built from the three picks. Dental, Small clinic, Front desk gives: Today and the patient flow; check in and check out; recalls and follow ups. An Owner at a Group practice gets Analytics, locations and team permissions instead.

## 5b. Checked against the app (done)

Checked on the two demo apps with the demo account and "View as role": Today, Calendar rooms, Patients and a full patient record, Follow-ups, Enquiries, Campaigns, Online booking, Analytics and Marketing Insights, Billing, Settings (Practice profile, Roles & permissions, EVI & agents, Notifications). Sample data is marked "Demo" in the app.

**Confirmed, safe to show and state**
- A patient record with Overview, Appointments, Care history, Photos (including before and after compare), Documents & forms, Financials, alerts, medical information on file, signed consent, a treatment plan with steps, clinical notes and follow ups.
- Roles and permissions across six roles; the Marketing role has no access to patient and appointment information; owners always have full access; every settings change is written to an audit log.
- Enquiries with source, requested service, status (New, Contacted, Appointment booked, Closed, Not converted), owner and next follow up, in list, board and flow views.
- Follow-ups by type (Post-treatment, Routine review, Treatment continuation, Recall) with due dates and owners.
- Six agents ready (Follow-up, Appointment, Recall, Visit Preparation, No-show, Practice Insights) plus Ask EVI. The app states agents surface items for review and never change records without a person approving it. Visit Preparation "does not diagnose, prescribe or recommend treatment".
- Analytics: Clinic, Patients, Acquisition, Services, Capacity, Financials, with each figure explained, and Marketing Insights (enquiry sources and conversion by source, service and campaign).
- Multiple locations and rooms, and a clinic type setting that changes defaults, terminology and templates.

**Not live in the demo, so the site wording follows the app**
- Campaigns: "Nothing is sent from this screen. No email or SMS provider is connected." Campaigns are planned, scheduled and simulated; marketing goes only to people with explicit consent.
- Reminders and confirmations: email and SMS notifications require a connected provider; online booking "sends no confirmations" and lists reminder messages and live availability as needing a backend. The app also files appointment confirmations and reminders under Practice Management, not Patient Engagement.
- Payments: Billing shows invoices, balances and status, and says "nothing here processes a payment" and that EVOQ Billing is not connected in the demo.
- Marketing Insights has no return on spend, no delivery or response tracking for campaigns, and no time to contact.
- Not available yet: Inventory analytics, AI Scribe, AI Receptionist, Patient Engagement Agent. These stay off the site.
- The Agents page says: "Demo agents apply fixed rules to the demo records and surface items for your team. No AI model is connected. Nothing changes until a person approves it." The six agents are rule based in the demo. Site wording for the last feature tab follows it: agents that surface items for review, and Ask EVI that summarizes documented records. Whether the tab is labelled "AI" is a decision for you (see 11).

**Corrections to earlier plan and site wording**
- Roles: add Marketing; drop "Send reminders" and "Take payments" from role tasks.
- Aesthetics, Dermatology, General, Dental: "Patients are reminded to rebook" and "Patients get reminders" become "Patients due back are identified" (Recall Agent, Follow-ups).
- Dental: "Chairs and providers are scheduled without clashes" becomes "Rooms and providers are scheduled with clashes flagged".
- Physiotherapy: "Session series are booked together" is not in the app; it becomes "Programmes are tracked on the patient's record".
- Multi-specialty: "Referrals between departments are tracked" is not in the app; it becomes "Enquiries show where they came from, including patient referrals".
- Patient Access & Payments wording: "book online and track invoices and balances", not "collect payments" or "take payments".
- Do not use the Marketing Insights source tiles as a site screen: the app shows "132 booked" beside 13 enquiries. Use the conversion tables instead.

**Decisions (all three approved)**
1. Campaigns, reminders and payments: describe them as capabilities the clinic switches on with its own email, SMS and payment setup, because the screens a prospect sees in the demo say they are not connected. You earlier said all features can be used for marketing; this keeps that and avoids a prospect finding "not connected" after reading "sent automatically". Confirm or tell me to describe them as fully live.
2. Add Marketing as a fifth role tile. Staff stays out.
3. Patient Engagement and reminders: the app places reminders under Practice Management and Patient Engagement holds Online booking and Campaigns. Recommended: the site keeps reminders under Patient Engagement as your decision stated, worded as "reminders and messages through your email or SMS provider".

## 6. Visual direction

**What the references teach (principles only):** a warm, light filled photograph of a real practice space; alternating surfaces and large rounded tinted panels; tab controls that pair a photograph with a small product card; audience pages with a photo hero and feature blocks; menu panels with a photo card and more than one way in. We do not copy yellow accents, cream palettes, menu layouts or wording.

**Surfaces, from the live healthcare page's colors** (navy `#102A43`, primary blue `#2064B6`, cyan `#18B8D1`, mint `#6DCCC3`, mist `#F1F5F7`, pale `#F4FBFA`, blue mist `#EEF6FF`, footer blue `#1F62B3`, with the soft cyan and mint glows):

| Section | Surface |
|---|---|
| Hero | Clinic interior photograph, light mist to sky overlay, soft glow |
| Journey | White with a faint mint glow at the corners |
| Outcomes | Mint tint `#F1FAF8`, cards lifted with a soft shadow |
| Solutions | A large rounded panel (36px) on a blue mist gradient holding the tabs |
| Feature section | White page, a light rounded panel for the screen; the AI tab alone switches to a deep navy panel |
| Solutions page | Alternating white and blue mist sections, five large rounded panels, the same screen frames |
| Connected | Pale teal gradient |
| Closing | The blue to cyan gradient panel with a team photo |

**Imagery.** Sources, in order: the existing `/healthcare/stock` set; curated Unsplash photos (only `images.unsplash.com`); then, only where stock is not enough, images generated in ChatGPT in Edge (already signed in). I can drive only a browser with the Claude extension connected, and today that is Chrome, so before the first generated image I send a connection request and you click Connect in Edge. Generated images are for rooms and scenes, not close up faces, and I show each one before it is saved. Images you supply are always welcome.
Style: warm daylight, one color grade, real interiors (reception, consultation room, treatment suite, corridor), no stethoscope clichés, no logos or text. WebP, about 200KB or less, descriptive alt text, a scrim wherever text sits on a photo.
Stock shortlist for the two types with no photos yet (Unsplash, checked by search; I review each by eye and show you the final picks before anything is saved, and nothing is downloaded until the visual foundation phase):
- Dermatology: `doctor-consults-with-patient-in-modern-office-7-l5EL7YHI4`, `a-woman-getting-a-facial-peel-from-a-doctor-HtXyytr9304`, `a-close-up-of-a-person-looking-through-a-magnifying-glass-PNdOpC-6q-I`, plus a clinic interior search ("skin clinic", "dermatology room") if these are too close up.
- Physiotherapy: `a-man-getting-his-leg-examined-by-a-doctor-pbUWW-CBoqY`, `therapist-using-ultrasound-device-on-patients-arm-PBdLYkML-b0`, plus a bright physiotherapy room shot from the same search.
- More specialities (chiropractic and orthopedics share the physiotherapy shortlist; eye care, ENT, pediatrics, women's health, mental health and Ayurveda use the General view and photo).
Rules for all: warm daylight, no logos or text, minimal close up faces, WebP about 200KB or less, descriptive alt text, ChatGPT in Edge only if stock still falls short.
Shot list: main page hero cards (clinic reception, hospital corridor); five Solutions tab backdrops, Solutions page imagery; Clinics hero, six clinic type photos (Dermatology and Physiotherapy from the shortlist below), five role photos.

**UI polish:** 8pt grid, one type scale, 24 to 36px radii, three elevation levels, visible focus rings, 44px touch targets, AA contrast, subtle motion with reduced motion respected, consistent 1.75 stroke icons, text wrap checked at 1440, 1024, 768 and 375px.

## 7. Screens, adapted and never cropped

Reference captures are 1x JPEGs 1400px wide, so shown at about 500px they would be unreadable. Each screen is recomposed as a component:
- Our own light frame with a slim header (app name and page name), no sidebar.
- Page header, up to three summary chips, 4 to 5 rows, 3 to 4 columns, text 12px or larger, no clipped rows, real counts ("View all 20").
- Inter, the app's primary `#2867b2`, its status pills, its sample names and portraits (copied into the project).
- Built as code, crisp at any density, with desktop, tablet and phone layouts (not scaled), all in one data file so real 2x screenshots can replace any later.
- The Enquiries flow is redrawn as a legible compact chart. The feature section's eight screens and the five Solutions page screens use the same frame, and each screen appears once per page.
- First batch for approval before the rest: Today, Enquiries flow, Analytics, then the feature section screens (Calendar week, Booking page, Patient record, Follow-ups, Campaigns, Conversion tables, Ask EVI).

## 8. Copy updates

- New options for the Growth and Insights tab line, the feature section heading and its eight descriptions, the Solutions page hero and five sections, the clinic type and size panels, the role workspaces, the EHR band and the demo agenda. Your tab 1 and tab 4 lines: options in section 4.
- Records wording replaced as in section 1.
- Reminder mentions aligned to Patient Engagement (the Journey "Reminder" stop, the Patient Engagement card, the outcomes).
- Drawn stats the product does not show removed (campaign delivered and replied counts).
- The 14 lines using banned words ("one", "every", "each", "all", "same"), with options first.

## 9. Terminology map updates

Add Growth and Insights as the fifth solution; record AI as a feature (the last feature tab), not a solution; note that products are not shown in solution content (they stay on product pages); add "feature" as a term (a capability shown in the feature section, drawn from the app) beside "solution" and "product"; note the app's group names beside ours; point "See what is working" at Growth and Insights; add the product's roles (Owner, Practice manager, Provider, Front desk, Marketing; Staff left out) and the three sizes as Clinics only terms.

## 10. Full work list (each phase ends with your review; nothing starts before final approval)

Build order: Run 1 is Phases 1 to 8 (main page and Solutions page). Run 2 is Phase 9 (Clinics). Run 3 is Phase 10 (Hospitals). Each run ends with your review before the next begins.

**Done:** plan, filter content, app check (5b), stock shortlist, team changes (this version).

**Phase 1. Docs**
- [ ] Update `healthcare-terminology-map.md` (section 9) and `healthcare-microsite-plan.md` (point to this plan, noindex review pages).

**Phase 2. Visual foundation**
- [ ] Surface tokens and section backgrounds (section 6), three mood samples (hero photo, panel, screen frame) for your review.
- [ ] Images needed first: main page hero cards, five Solutions tab backdrops, Solutions page imagery; Clinics images in the Clinics phase. Stock first, ChatGPT in Edge only for gaps. WebP, alt text, scrims.
- [ ] Host the Caveat font locally for the Bookings screen.

**Phase 3. Menu, call to action, form**
- [ ] Menu (section 3): Overview, Who we're for panel, Solutions as a plain link; Resources and Pricing hidden.
- [ ] Remove the sub menu button; header button on healthcare pages reads "Request a demo" and opens the healthcare form; other pages keep Get Started.
- [ ] Shared form component (modal now, inline look ready), context prefill, tracking.

**Phase 4. Screen kit (adapted, never cropped, sample portraits and names from the app)**
- [ ] Frame component. Solutions screens: Enquiries board, Today, Campaigns, Booking page with invoices, Analytics with conversion.
- [ ] Feature screens: Calendar week, Booking page, Patient record, Enquiries flow, Follow-ups, Campaigns audience, Conversion tables, Ask EVI and agents.
- [ ] No figures the app does not show; no unsupported claims (5b); each screen once per page.

**Phase 5. Main page**
- [ ] Hero, Journey, Outcomes (jump links updated to the five tab order), five Solutions tabs with the common "Explore all solutions" button, the feature section (eight tabs, AI last), systems band, closing.
- [ ] Remove the sixth tab and the AI section, and any product names or product chips from solution content (solution icons stay).

**Phase 6. Solutions page**
- [ ] **Parked (by request):** the route `/solutions/healthcare-new/solutions`, its menu link, its SEO entry and the main page's Explore solutions button are removed. `HnSolutionsPage.tsx` and `HnSolutionsClose.tsx` stay for later; to bring the page back, add `app/solutions/healthcare-new/solutions/page.tsx` (shell with `HnSolutionsHero`, `HnSolutionsPage`, `HnSolutionsClose`), the Solutions link in `HnMenu`, the SEO entry and the tabs button.
- [x] Built for review at `/solutions/healthcare-new/solutions` (`HnSolutionsPage.tsx`): hero, five at a glance, five anchored sections (patient-relationships, practice-operations, patient-engagement, patient-access-payments, growth-and-insights), Connected, closing, Request a demo buttons with source tracking. Hero copy is a first proposal awaiting approval.
- [ ] Remove the individual solution pages and redirect their old addresses to the matching sections at go live; sitemap and noindex for the review route; menu and tab button links.

**Phase 7. Copy and corrections for the main page and Solutions page**
- [x] Done for both pages (see docs/healthcare-main-page-copy.md, section 7). Original scope: apply the 5b corrections, your tab 1 and tab 4 lines, the Growth and Insights line, the feature descriptions, the 14 lines with banned words, records and reminder wording; copy rules check.

**Phase 8. QA for the main page and Solutions page**
- [ ] 1440, 1024, 768 and 375 widths, text wrap check, keyboard and screen reader pass, tab and pill behaviour (swipe, snap, jump links), `npm run build`, lint, console clean, page weight, noindex and sitemap check.
- [ ] Commit and push only when you ask.

**Phase 9. Run 2: Clinics page (after Run 1 is approved)**
- [x] Built for review at `/solutions/healthcare-new/clinics`: `hnClinicsData.ts` (content), `HnClinicsCtx.tsx` (one filter state, URL sync, copy link, reset, announcements), `HnClinicsPage.tsx` and `hnClinicsCss.ts`. Open: menu links for the types (the Who we're for panel still shows two cards), role photos use the app avatars, the hero card pair and all copy await review.
- [x] Sections 1 to 7 of section 5, role launcher with five tiles, platform panel, gap tabs, demo agenda, closing, tracking events, Clinics images (Dermatology and Physiotherapy from the shortlist), QA, commit when asked.

**Phase 10. Run 3: Hospitals page (after Run 2 is approved)**
- [ ] Same method as Clinics: plan first, with its own menu items, content by setting, screens and checks against the app, then build.

**Later**
- [ ] Campaign version of the Clinics page (inline form, campaign source kept) and the sales map document.

## 11. Open items

Settled (last decision): the last feature tab keeps the label "AI", with careful wording. Rules for every line about it: say what the agents do (find overdue follow ups, watch the schedule for gaps and conflicts, prepare a summary of documented history, explain activity in plain language); say they surface items for review and never change a record until a person approves it; say Ask EVI summarizes documented records and does not diagnose or recommend treatment; never claim that they learn, predict, decide, diagnose or act on their own; never show AI Scribe, AI Receptionist or the Patient Engagement Agent. Also settled: header button "Request a demo", images from stock first, size labels, the More specialities list, decisions 1 to 3 of section 5b, the five tab lines, eight feature tabs (Billing, forms and consent, inventory, and team and permissions sit in the Solutions page sections), one Solutions page with redirects from the old addresses at go live, the feature heading, no "Powered by", three runs.
