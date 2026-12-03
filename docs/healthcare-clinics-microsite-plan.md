# Clinics microsite: plan (version 3, replaces the filter page)

Status: plan and pilot content for approval. Nothing here is built. It replaces the three dropdown filters on `/solutions/healthcare-new/clinics`.

Decisions so far: one page; the selection is kept in the URL as `?for=<view>`; a dedicated header with a Healthcare switcher on the right; imagery, icons and screens that change with the selection; pilot first (Dental, Solo, Front desk); "New" means a clinic about to open; six main specialties plus a shared "More specialities" view; no demo app to read, so the sample data is ours.

## 1. What went wrong with the current page

- The three dropdowns do not read as links, so nobody picks one and every combination still looks like one generic page.
- The picks combine (type, size and role), so no view is a clear "this is for me" page.
- The header is the overview's Healthcare menu, which says nothing about clinic types.
- The page is long, with screens trimmed to fit and a role launcher that needs a click to show its value.

## 2. What SimplePractice does (checked on the live site)

- One "Who we're for" panel with a photo and a line, then "By practice type" and "By speciality" as plain links. Each link opens a page on a shared template (hero, how it helps, feature rows, cross links, quotes, numbers, plans, closing) where the headline, collage, button, features, stat tiles and questions change.
- Kept: the menu is the choice, and the layout never changes. Not copied: wording, panel layout, numbers, quotes.

## 3. One page, the choice kept in the URL

- One address: `/solutions/healthcare-new/clinics`. The view is a query, `?for=dental`, so the microsite has one link to manage. No `for` shows the overview.
- Views: `new`, `solo`, `small`, `group` (practice type); `general`, `dental`, `aesthetics`, `dermatology`, `physiotherapy`, `multi-specialty`, `more-specialities` (specialty); `owner`, `practice-manager`, `provider`, `front-desk`, `marketing` (role).
- **First paint:** the page reads the query on the server (`searchParams`), so a shared link such as `?for=dental` opens on the dental view with no flash of the overview. The title and description are set per view. Because the page reads the query it is rendered per request, not prebuilt. It stays small and fast, and it is noindex while in review.
- **Choosing a view:** the panel's items are real links. Choosing one swaps the content in place (all views live in one content file in the page), returns to the top, cross fades the hero, and pushes the new `?for=` onto the address bar, so Back works.
- One choice at a time. The old combinations go away. Old links such as `?type=dental&size=solo&role=owner` redirect to `?for=dental`.

## 4. The header

```
[Healthcare logo] Clinics    Who it's for  v                         [ Healthcare v ]
```

- **Left:** the Healthcare logo with "Clinics", linking to the overview, then "Who it's for" opening one panel.
- **Right:** a pill with the Healthcare mark and the word Healthcare, opening a list: **Overview** (the Healthcare overview page), **For clinics** (ticked as the current page) and **For hospitals**. It follows the pattern of the Patient Relationships header (grid mark, label, chevron, list with a tick), with only these three destinations.
- Request a demo stays in the main EVOQ header above. The header is sticky (the compact copy already built). On phones the panel becomes an accordion with three sections and 44px targets.
- **The panel (our own layout):**

```
 BY PRACTICE TYPE             BY SPECIALTY                       BY ROLE
 [icon] New clinics           [tooth] Dental   [lotus] Aesthetics (face) Owner
        About to open         [skin] Dermatology [limb] Physio    (face) Practice manager
 [icon] Solo practice         [heart] General  [layers] Multi     (face) Provider
 [icon] Small clinic          More specialities >                 (face) Front desk
 [icon] Group practice                                            (face) Marketing
```

Practice types are icon rows with a line each, specialties are pills with their own icon, roles use the app's avatar portraits. The current view is marked, and a bottom strip returns to the overview.

## 5. The template: what changes and what stays

| # | Section | Changes with the view | Stays |
| --- | --- | --- | --- |
| 1 | Hero | Headline, line, photograph, icon cluster, app chips | Layout, one button (Request a demo), a link to the features |
| 2 | Outcomes (or first tasks on a role view) | Three cards | Card style |
| 3 | The path (optional) | A short story row in plain words, no feature names | Step row |
| 4 | Features explorer (7d) | The solutions shown and their order, the features inside each, their lines, screens and chips, with sample data that fits the view | Left group list, card, two column feature list |
| 5 | Beside your systems (where it applies) | One honest line | Panel style |
| 6 | Questions | Four answers | Accordion |
| 7 | Next | Links to neighbouring views | Card row |
| 8 | Closing | Title and line for the view | Banner |

The footer is shared. There is no Connected section on these views for now.

## 6. Imagery, icons and screens per selection

Each view carries its own set: one photograph, an icon cluster, app chips and screens.

| View | Photograph | Icons | App chips | Screens (sample data fitted) |
| --- | --- | --- | --- | --- |
| Dental | Dental room | Tooth, mouth mirror, calendar | Recall list, rooms and providers with clashes flagged | Calendar by room and provider, Follow ups (recall), patient record with a treatment plan |
| Aesthetics and wellness | Consultation and treatment room | Lotus, droplet, sparkle | Consent on file, photos on the record | Enquiries, patient record with photos and consent, Campaigns |
| Dermatology | Skin consultation | Skin patch, magnifier, calendar | Review visits with due dates, photos and notes | Patient record, Follow ups (review), Calendar |
| Physiotherapy | Treatment room with a patient | Limb, repeat arrows, calendar | Programme on the record, missed appointments reviewed | Calendar, patient record (care history), Follow ups |
| General | Consultation room | Heart with a plus, calendar, message | Enquiry owners, patients due back | Enquiries, Calendar, Follow ups |
| Multi specialty | Corridor or reception | Layers, building, people | Provider schedules across services, referrals as a source | Calendar by provider, Enquiries, Analytics |
| New (about to open) | Empty treatment room | Door, calendar, receipt | Booking page, first schedule, invoices | Online booking, Calendar, Billing |
| Solo | A practitioner at a desk | Person, calendar, receipt | Today, the booking page | Today, Online booking, Follow ups |
| Small | A small team at reception | People, message, bell | Enquiries, follow ups, campaigns | Enquiries, Follow ups, Campaigns |
| Group | Reception of a large clinic | Map pin, shield, chart | Locations, roles and permissions | Analytics, Calendar by provider, Roles |
| Roles (five) | The app's avatar | Role mark | First tasks, access | The role's first screen |

Rules:

- **Screens stay honest.** There is no demo theme for dental or aesthetics yet, so the screens are drawn by us with sample names and services that fit the view (for example Dental consultation, Treatment plan, Recall, Chair or Room 2). They show only what the app does today (the app check in `healthcare-landing-plan.md` 5b). Charting, imaging and insurance claims are not drawn. When you add the themes to the app, each screen is checked against the real one and replaced where it differs.
- **Icons:** one consistent stroke set, drawn once, used in the panel, the hero cluster and the section markers. No stethoscope clichés.
- **Photographs:** fresh, full resolution, one per view, no repeats across views, no crops beyond about 10 percent. Unsplash first, shown before saving.

## 7. Content and the rules

**Rules for every line:**

- No exaggeration or invented proof: no numbers, customers, quotes, awards or rankings.
- No "one", "every", "each", "all", "same", "always", "never", "only", "best", "seamless", "single", "easy", "simply", "just", "powerful", "smart", and never the word "software".
- No em or en dashes, no spaced hyphens, no hyphen compounds in site copy (write "follow up" and "multi specialty").
- No counts in headlines. A headline names the subject, and the line under it does not reuse the headline's words.
- Titles do not repeat openers or lean on filler verbs (see, know, get, make, give, take, find, bring).
- Name who does what. No disclaimer captions.
- Honest about capabilities: campaigns, reminders and payments are switched on with the clinic's own email, SMS and payment setup. Agents surface items for review and never change a record until a person approves. Ask EVI summarizes documented records and does not diagnose.

**How it is enforced:**

1. One content file for all views, with fixed fields and length limits.
2. A claims register: each feature, chip and answer names the app screen or setting behind it. A line without a source does not go in.
3. A check script (`scripts/check-healthcare-copy.mjs`) scans the content file for the banned words, dashes, hyphen compounds, counts in headlines, repeated headline words and length limits. It runs before every commit.
4. Options first for headlines, as here.

## 7b. Logic review (added after the first pilot draft failed it)

Style rules catch words. They do not catch sense. Version 2 of the pilot content was checked against these questions, and every line carries the assumption behind it.

1. **Who acts?** Patients book appointments with a dentist or a provider for a service. A clinic schedules rooms, providers and visits. Patients never "book a room". Every verb needs the right subject.
2. **Does the order match the real journey?** For example, a treatment plan is made at a check up or consultation, and its steps are done in later visits. A recall is a patient invited back, not something a team "follows up".
3. **Do the words match how the specialty speaks?** Dental: check up, hygiene visit, dentist, hygienist, treatment plan, recall. Rooms appear only when the page talks about the clinic's own schedule.
4. **Is the claim true today?** Each line names the app screen or setting behind it. Anything unverified is left out, not softened. The demo app needs a sign in and I do not have one in this session, so claims that need a check (such as clashes being flagged) are removed until you or the app confirm them.
5. **Can the thing do what the verb says?** The platform does not "add" modules as a clinic grows. The clinic adds them. Agents list items for review. Nothing "books itself".
6. **Is the reader consistent?** Pages speak to "you" and "your" clinic or team, never a mix of "I" and "the front desk".
7. **Outcome or task?** An outcome is a result for the clinic or the patient. A task is something a person does. Role views show first tasks and say so; specialty and practice type views show outcomes.
8. **Does it imply a feature the app does not have?** No dental charting, imaging, insurance claims or similar unless the app shows them.

**Process change.** Before copy, each view gets a **domain brief** of about six lines (who reads it, who the patient is, what the patient books, the real visit flow, the vocabulary, what the product can truly do). You confirm or correct the brief first. Then I write the copy and run the logic review, and I list the assumptions I made. You review exceptions, not a blank page.

## 7c. Choosing the features for a page

A page lists features in the order of the audience's journey, not in the order of our modules. Each feature has to pass four tests.

1. **Journey.** It belongs to a step the audience really goes through (for dental: booking, check up, treatment plan, recall, invoice).
2. **Expectation.** Buyers in that specialty look for it. This comes from what the market lists, so the page answers the questions buyers arrive with.
3. **Truth.** The app has it today (the app check in `healthcare-landing-plan.md` 5b), or it is honestly "through your own provider" or "through a connected tool".
4. **Evidence on screen.** A drawn screen can show it with sample data, using only what the app does.

A feature that buyers expect but the app does not have is **not shown and not implied**. It goes into one honest "works beside" line and one answer in the questions, so a buyer is never surprised in the demo.

**Steps:** map the audience's journey, list what buyers expect at each step, mark each item against the app (Have, Partial, Through a provider, Not in the app), show the Have and Partial items that matter most (five or six), and handle the rest in the "works beside" line.

### Market check for dental

I looked at CareStack's public site (a dental platform) only to learn what dental buyers expect. Its feature list covers online scheduling, appointment reminders and notifications, charting, clinical notes, digital imaging, electronic prescriptions, treatment planning, insurance verification and claims management, lab case management, implant tracking, membership and payment plans, financing, online payments, statements, online forms, patient portal, referral management, analytics and reporting. It serves startups, single offices, groups and DSOs, and several dental specialities (implants and oral surgery, periodontics, pediatric dentistry, endodontics, orthodontics). Nothing is copied; this only shows the buyer's checklist.

| What a dental buyer expects | EVOQ today | On the dental page |
| --- | --- | --- |
| Online scheduling | Have: booking page with services, providers and rules | Show |
| Appointment reminders and notifications | Through your own email or SMS provider | Show, worded that way |
| Clinical notes | Have: written inside the visit | Show |
| Treatment planning | Have: a plan with steps recorded as completed, on the patient record | Show |
| Online forms and consent | Have: documents and forms, signed consent on file | Show |
| Analytics and reporting | Have, with a note on how each figure is worked out | Show |
| Patient referral tracking | Partial: patient referral is an enquiry source with a next step. Internal referrals between departments are not in the app | Show the source only |
| Online payments and card processing | Partial: invoices with payments recorded; online payments can be added on top of invoices | Show, worded that way |
| Groups and several locations | Have: location filters and roles and permissions | Group view |
| Recall | Have: a recall follow up type, and the Recall agent lists patients due back for review | Show |
| Charting, digital imaging, implant tracker, lab case management, electronic prescriptions | Not in the app | Not shown. "Works beside" |
| Insurance verification and claims | Not in the app | Not shown. "Works beside" |
| Membership plans, payment plans, financing, pay by text, statements, kiosk | Not in the app | Not shown |
| Patient portal | Not confirmed | Not shown until confirmed |

**What this means for positioning.** EVOQ is the front desk, patient relationship and practice operations layer for a dental clinic. It is not a complete dental practice system, and the dental page must not read as one. The page says so in one positive line (see 8.1). This is a decision for you (section 10).

## 7d. The features section: a grouped explorer (version 2, replaces the journey stages idea)

**What the reference does, exactly.** A "Features" section with four parts:

1. A short heading and one line.
2. A vertical list of groups on the left, each with an icon, one active at a time (Practice Growth, Patient Experience, Practice Operations, Clinical Workflows, Revenue Cycle Management, Analytics and Compliance). The groups are job areas, so they work like solutions.
3. One large card for the active group: the group name, a visual (a screen with floating tiles), and a dark panel at the bottom holding that group's features as a two column list of names with arrows.
4. A call to action at the bottom of the list.

The idea is a one level deeper look: the solution is the group, the features are what sits inside it. That is the part I missed. I treated grouping by solution as the thing to avoid, when it is the pattern you asked for.

**How it becomes EVOQ's, and why it is not redundant.** The groups are our five solutions (Patient Relationships, Practice Operations, Patient Engagement, Patient Access \& Payments, Growth and Insights). It does not repeat the overview, because:

- the overview shows each solution as one card with a line and a screen. This section goes one level deeper, to the features inside each solution, each with its own screen;
- the groups are ordered and filled for the audience (a dental clinic opens on Practice Operations and Patient Access \& Payments, a group practice on Growth and Insights), and the feature names, lines and sample data use the specialty's vocabulary;
- a feature appears once on the page, in this explorer only.

**The UI**

```
FEATURES                                              (Request a demo)
Heading + one line

 [icon] Practice Operations     +-----------------------------------------------+
 [icon] Patient Access &        |  Group name + the selected feature's one line |
        Payments                |  [ screen with sample data + two app chips ]   |
 [icon] Patient Engagement      |-----------------------------------------------|
 [icon] Patient Relationships   |  Calendar            >     Today            >  |
 [icon] Growth and Insights     |  Patient record      >     Treatment plan   >  |
                                +-----------------------------------------------+
```

- The left list is the groups, with our own icon set (tooth, lotus and so on for specialty icons stay in the hero and chips).
- The bottom panel lists three or four features. Choosing a feature does not leave the page: it swaps the screen and the one line in the card. The first feature is selected by default.
- On a phone the groups become a horizontal scroll row and the feature list stacks.
- The first two groups carry a small "Begin here" mark where the view is about adoption (practice types), and the "Begin with" section is dropped.

**What we leave out of the reference.** The rating and subscriber tiles (they are invented proof for us), "all the major functions" and "best in class" claims, and tabs for areas the app does not have (clinical and revenue cycle).

**Dental example (for review).** Order and features, with sample data that fits dental:

- **Practice Operations.** Calendar (provider and room views). Today (arrivals and who is waiting). Patient record (treatment plan, notes, consent and history).
- **Patient Access \& Payments.** Online booking (your dentists, services and rules). Billing (invoices, payments recorded and balances). Online payments (can be added on top of invoices).
- **Patient Engagement.** Recall list (the Recall agent lists patients due back, for your team to review). Campaigns (email and SMS by audience, with eligibility checked). Messages (through your own email or SMS provider).
- **Patient Relationships.** Enquiries (a source, a status and an owner). Follow ups (recall, review and other types, with a due date and an owner). Referrals (a patient referral recorded with its source and next step).
- **Growth and Insights.** Analytics (reports with a note under the figure on how it is worked out). Marketing Insights (which sources bring enquiries and how many become appointments). Filters (date range and location).

**The rest of the page, so nothing repeats.**

- Outcomes (three cards): results for the clinic, not features.
- The path (A dental patient's path): kept only as a slim story row of five steps with names and no feature words, or removed. Your call.
- "Begin with": removed. Its job moves to the "Begin here" mark and one line under the groups.
- Questions: answer doubts (booking, recalls, reminders, working beside the dental system), and never restate a feature.
- "Beside your dental systems": stays as one line (decision pending).

## 8. Pilot content for review (version 4, full page with the features explorer)

Each view is written from the hero to the closing, with section titles, lines and screen captions. The page order is: hero, outcomes (or first tasks), an optional slim path, the features explorer (7d), beside your systems (where it applies), questions, next, closing. Each view first has its domain brief. The slim path uses story words only, with no feature names, so nothing repeats the explorer. A feature appears once on the page, in the explorer.

### 8.1 Dental (specialty)

**Domain brief (confirm or correct)**

- Reader: a dentist who owns the clinic, or its practice manager, choosing a platform.
- Patient: books a check up, a hygiene visit or a consultation with a dentist or hygienist. Rooms are the clinic's own scheduling concern.
- Real flow: enquiry or booking, check up or consultation, treatment plan proposed by the dentist, treatment visits over time, recall (invited back for the next check up), invoice.
- Vocabulary to use: dentist, hygienist, check up, treatment plan, recall, patients due back. Avoid "book the room", and anything clinical the app does not show.
- Product truth: see the market check in 7c. Not claimed: charting, imaging, insurance, clash flagging (unverified).

**Page meta.** Title: EVOQ for dental clinics \| Dental care, from the check up to the recall. Description: EVOQ Healthcare offers online booking with your dentists, treatment plans on the patient record and a list of patients due back.

**1. Hero**

- Eyebrow: Dental clinics.
- Headline options: A. Dental care, from the check up to the recall. B. Check ups, treatment plans and recalls, kept in order. C. A dental clinic platform for appointments, treatment plans and recalls.
- Line (with A): EVOQ Healthcare offers online booking with your dentists, treatment plans on the patient record and a list of patients due back.
- Button: Request a demo. Link: Explore the features.
- Chips: Booking page: your dentists, services and rules. Recall agent: patients due back, listed for review.
- Visual: dental room photograph, tooth, mouth mirror and calendar icons.

**2. Outcomes.** Title: Outcomes for a dental clinic.

- Online booking with a dentist. Patients pick a check up or consultation from your booking page.
- Treatment plans in view. The patient record shows which steps are done.
- Patients due back, listed. Follow ups carry a due date and an owner.

**3. The path (optional, story words only).** Title: A dental patient's path.

1. Booking. A patient books an appointment with a dentist.
2. Check up. The dentist examines the patient and records notes.
3. Treatment plan. The dentist proposes the steps of treatment.
4. Recall. The clinic invites the patient back for the next check up.
5. Invoice. The clinic invoices the patient and records the payment.

**4. Features explorer.** Title: The features dental clinics use, by solution. Line: Pick a solution, then a feature, and the screen changes with it. Button at the foot of the list: Request a demo. Groups open in this order, with "Begin here" on the first two (5a: Dental starts with Practice Operations and Patient Engagement).

*Practice Operations (Begin here).* Chips: Calendar: provider and room views. Treatment plan: 3 of 5 steps done (sample).

- Calendar. Day, week and month views by provider and room, so the schedule shows who is where. Screen: Calendar by provider.
- Today. Arrivals, who is waiting and who is next, with shortcuts for check in and check out. Screen: Today.
- Patient record. The treatment plan, notes, consent and history sit together. Screen: a patient record with a crown treatment plan and its completed steps.

*Patient Engagement (Begin here).* Chips: Recall agent: patients due back, for review. Campaign: eligibility checked before scheduling.

- Recall list. The Recall agent lists patients due back, and your team reviews the list. Screen: Agents and Ask EVI.
- Campaigns. Email and SMS campaigns by audience, with eligibility checked before you schedule, sent through your own email or SMS provider. Screen: Campaigns.
- Campaign audience. The audience shows who agreed to hear from you and who is left out. Screen: Campaign audience.

*Patient Access \& Payments.* Chips: Booking page: dentists, services and rules. Invoice: partially paid (sample).

- Online booking. A booking page with your dentists, services and rules, which can sit on your website. Screen: Online booking with Check up, Hygiene visit and Consultation.
- Billing. Invoices with payments recorded and balances, with online payments added on top. Screen: Billing.

*Patient Relationships.* Chips: Follow up: recall, due Thursday (sample). Enquiry source: website form.

- Enquiries. Enquiries carry a source, a status and an owner. Screen: Enquiries board.
- Follow ups. Recall, review and other types, with a due date and an owner. Overdue ones show in Needs attention. Screen: Follow ups with recalls.
- Referrals. A patient referral is recorded with its source and next step. Screen: Enquiries flow.

*Growth and Insights.* Chips: Enquiry to appointment, by source. A note under the figure.

- Analytics. Reports with a note under the figure on how it is worked out. Screen: Analytics.
- Marketing Insights. Which sources send enquiries and how many become appointments. Screen: Conversion.

**5. Beside your dental systems.** Title: Beside the systems you already use. Line: EVOQ covers the front desk, the schedule, patient relationships and reports. Clinical tools such as charting and imaging stay in the dental system you use today, and EVOQ works beside it. (Needs your approval, section 10.)

**6. Questions.** Title: Questions from dental clinics.

- Can patients book with a dentist online? Yes. A booking page lists your services, providers and rules, and it can sit on your website. Bookings appear in the Calendar.
- How are patients due back found? Follow ups include a recall type with a due date and an owner, and the Recall agent lists patients due back for your team to review.
- Does EVOQ send appointment reminders? Through your own email or SMS provider, once it is connected. EVOQ plans the messages and shows who agreed to hear from you.
- Does EVOQ replace our dental system? No. It works beside it, exchanging health information through standards such as HL7 and FHIR. The EVOQ team confirms what applies in your country.

**7. Next.** Title: Explore other clinics and roles. Cards: Solo practice (the day and the booking page), Small clinic (enquiries and follow ups), Group practice (locations and permissions), Aesthetics and wellness.

**8. Closing.** Title: Show us how your dental clinic runs today. Line: Tell us how patients book, how treatment plans run and how you call patients back, and we will walk through EVOQ Healthcare with that in mind. Button: Request a demo.

### 8.2 Solo practice (practice type)

**Domain brief (confirm or correct)**

- Reader: a practitioner who is the front desk, the provider and the owner, with few or no staff and little time for admin.
- Patient: books with the practitioner directly.
- Real day: patients arrive, the practitioner sees them and writes notes, then invoices and follow ups happen between visits or after hours.
- Vocabulary: your day, your patients, your practice. Avoid anything that assumes a team ("assign", "call patients through").
- Product truth: Today, Calendar, booking page, patient record with notes, billing; follow ups, enquiries, campaigns and reports added when the clinic chooses to. The Owner role has full access; colleagues can be added later.

**Page meta.** Title: EVOQ for solo practices \| A calendar, a booking page and follow ups. Description: Start with the day: appointments, who is waiting and who is next. Enquiries, campaigns and reports can be added when you want them.

**1. Hero**

- Eyebrow: Solo practice.
- Headline options: A. A calendar, a booking page and follow ups, built for a solo practitioner. B. A solo practice, with the day and the bookings in order. C. For the practitioner who is the front desk, the provider and the owner.
- Line (with A): Start with the day: appointments, who is waiting and who is next. Enquiries, campaigns and reports can be added when you want them.
- Button: Request a demo. Link: Explore the features.
- Chips: Today: appointments, who is waiting, who is next. Booking page: your services and rules.
- Visual: a practitioner at a desk, person and calendar icons.

**2. Outcomes.** Title: Outcomes for a solo practice.

- Your day on Today. The appointments, who is waiting and who is next are listed.
- Bookings from your website. Patients pick an open slot on your booking page.
- Overdue work in view. Overdue follow ups and cancellations show in Needs attention.

**3. The path (optional, story words only).** Title: A day in a solo practice.

1. Open the day. You review who is coming in.
2. Run the visit. You see the patient and write notes.
3. Close the day. You invoice and record payments.

**4. Features explorer.** Title: The features a solo practice uses, by solution. Line: Pick a solution, then a feature, and the screen changes with it. Button at the foot of the list: Request a demo. The first two groups carry "Begin here". The last three carry "Add when you want it".

*Practice Operations (Begin here).* Chips: Today: who is waiting. Calendar: day, week and month.

- Today. The day's appointments, who has arrived, who is waiting and who is next. Needs attention lists overdue follow ups and cancellations. Screen: Today.
- Calendar. Day, week and month views of your schedule. Screen: Calendar.
- Patient record. Notes are written inside the visit and stay on the record, with consent and history. Screen: patient record.

*Patient Access \& Payments (Begin here).* Chips: Booking page: services and rules. Invoice: paid (sample).

- Online booking. A booking page with your services and rules, which can sit on your website. Screen: Online booking.
- Billing. Invoices with payments recorded and balances. Screen: Billing.

*Patient Relationships (Add when you want it).* Chips: Enquiry source: website form. Follow up: due Thursday (sample).

- Enquiries. Enquiries carry a source, a status and an owner. Screen: Enquiries board.
- Follow ups. A type and a due date for follow ups, with overdue ones in Needs attention. Screen: Follow ups.

*Patient Engagement (Add when you want it).* Chips: Campaign: eligibility checked before scheduling.

- Campaigns. Email and SMS campaigns by audience, sent through your own email or SMS provider, with eligibility checked before you schedule. Screen: Campaigns.

*Growth and Insights (Add when you want it).* Chips: A note under the figure.

- Analytics. Reports with a note under the figure on how it is worked out. Screen: Analytics.

**5. Questions.** Title: Questions from solo practices.

- Do I need staff to use EVOQ? No. You use it as the Owner, with full access, and you can add colleagues later.
- Can patients book without calling me? Yes. Patients pick an open slot on your booking page, and the times follow your working hours, days off and buffers between visits.
- How do I keep track of who needs a follow up? Follow ups list who is due, with a type and a due date. Overdue ones appear in Needs attention.
- Can I add more later? Yes. The solutions work together or separately, so enquiries, campaigns and reports can be added when you want them.

**6. Next.** Title: Explore other practice types and specialties. Cards: New clinic (about to open), Small clinic, Group practice, Dental, Aesthetics and wellness.

**7. Closing.** Title: Show us how your practice runs today. Line: Tell us how you manage the day on your own, and we will walk through EVOQ Healthcare with that in mind. Button: Request a demo.

### 8.3 Front desk (role)

**Domain brief (confirm or correct)**

- Reader: a practice manager or owner choosing tools for the front desk, or the front desk team itself. The page speaks to "your front desk".
- Real flow: patients arrive or walk in, are checked in, wait, are called, and are checked out after the visit. The desk also books the next appointment.
- Vocabulary: front desk, arrivals, walk ins, check in, check out, waiting. Avoid "call in", which reads as a phone call.
- Product truth: Today shows the day's patient flow with shortcuts for walk in, new patient, check in, call patient and check out; Calendar; Patients; Follow ups; booking. What a user sees depends on role settings, which the owner sets.

**Page meta.** Title: EVOQ for the front desk \| Check in, call patients and check out. Description: In EVOQ Healthcare your front desk works from the day's flow, the schedule and the follow up list, with access set by role.

**1. Hero**

- Eyebrow: For the front desk.
- Headline options: A. Check in, call patients and check out from Today. B. A workspace for your front desk. C. Your front desk, with the day's flow in view.
- Line (with A): In EVOQ Healthcare your front desk works from the day's flow, the schedule and the follow up list, with access set by role.
- Button: Request a demo. Link: Explore the features.
- Chips: Waiting: patients with their wait time. Shortcuts: walk in, new patient, check in, call patient and check out.
- Visual: the front desk avatar and a Today screen, calendar and people icons.

**2. First tasks.** Title: First tasks at the desk. (A role view shows tasks, not outcomes.)

- Check in. Walk ins and arrivals are checked in.
- Call. Waiting patients are called.
- Check out. Completed visits are checked out.

**3. The path (optional, story words only).** Title: A front desk day.

1. Arrivals. Patients arrive or walk in.
2. Waiting. Patients wait to be seen.
3. Leaving. Patients leave after the visit.
4. Next. The next appointment is booked.

**4. Features explorer.** Title: The features at the desk, by solution. Line: Pick a solution, then a feature, and the screen changes with it. Button at the foot of the list: Request a demo. Only the solutions the role uses are shown; what a user sees depends on the role settings.

*Practice Operations.* Chips: Waiting: patients with their wait time. Check in and check out shortcuts.

- Today. Appointments, who has arrived and who is waiting, with shortcuts for walk in, new patient, check in, call patient and check out. Screen: Today.
- Calendar. Day, week and month views, with new appointments booked from it. Screen: Calendar.
- Patients. Search a patient and open the record. Screen: patient record.

*Patient Access \& Payments.* Chips: Bookings appear in the Calendar and in Patients.

- Online booking. Bookings from your website appear in the Calendar and in Patients. Screen: Online booking.

*Patient Relationships.* Chips: Follow up: due Thursday (sample).

- Follow ups. Follow ups carry a due date and an owner. Whoever owns a follow up can open the patient, schedule an appointment or mark it complete. Screen: Follow ups.

**5. Access.** Title: What your front desk can access. Line: Owners set who can see what in Roles and permissions: patient data, clinical notes, photos, financials, refunds, inventory, reports, exports, settings, AI actions, enquiries, bookings and campaigns.

**6. Questions.** Title: Questions about the front desk.

- What does my front desk see first? Today: the day's appointments, who has arrived and who is waiting, with shortcuts for walk in, new patient, check in, call patient and check out.
- Can I limit what front desk staff see? Yes. Roles and permissions control access to patient data, clinical notes, photos, financials, refunds, reports and more. Settings changes are written to an audit log.
- Do online bookings show on the front desk calendar? Yes. Bookings appear in the Calendar and in Patients like any other appointment.
- Who follows up with patients? A follow up is assigned to a team member with a due date. Whoever owns it can open the patient, schedule an appointment or mark it complete.

**7. Next.** Title: Explore other roles. Cards: Practice manager, Provider, Owner, Marketing.

**8. Closing.** Title: Show us how your front desk runs today. Line: Tell us how patients arrive, wait and leave, and we will walk through Today with that in mind. Button: Request a demo.

## 9. Phases

1. **Approve this plan, the domain briefs and the pilot content** (you are here): confirm each brief, then the headlines, lines and fields in section 8.
2. **Header and panel:** the Clinics header with the panel and the Healthcare switcher, sticky, mobile accordion, keyboard checks.
3. **Template, data and the one route:** the content file, the claims register, the check script, the `?for=` read on the server, the in place swap with the cross fade, redirects from the old query links.
4. **Pilot build:** Dental, Solo and Front desk, with photographs, icons and screens drawn with our sample data, reviewed at 1440 and 375.
5. **Remaining views:** the other 13 and the overview, then QA (four widths, keyboard, build) and commit.
6. **Later:** the same system for the Hospitals microsite, and checking the screens against the app once its themes exist.

## 10. Decisions needed

1. **Dental positioning.** Is it right to present EVOQ as the front desk, patient relationship and operations layer that works beside the clinic's dental system (no charting, imaging or insurance claimed)? If EVOQ is meant to replace the dental system, the product has gaps to close first.
2. **"Works beside" section.** Keep it on the dental page (recommended), or move it to the questions only?
3. **Clash flagging** and the **patient portal:** are they real in the app? Until confirmed they are left out.
4. **Dental sub specialities** (orthodontics, periodontics, pediatric dentistry, endodontics, oral surgery): one shared "More specialities" view, or their own views later?
5. **Feature explorer (7d):** approve the grouped explorer in the reference's style (groups are our five solutions, features inside, screen swaps on selection)? And keep a slim path row, or drop it?
6. **Confirm the three domain briefs** (8.1, 8.2, 8.3), then pick a headline per view.
