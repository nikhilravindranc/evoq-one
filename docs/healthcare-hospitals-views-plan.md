# For hospitals: pages by setting, and the three sections

> Dropped on 2026-12-04: the decision is to keep a single Hospitals page and improve its three sections (see `docs/healthcare-hospitals-sections-plan.md`). Kept for reference only.

Status: plan for approval. Nothing here is built yet. It changes the final plan in `docs/healthcare-hospitals-final-plan.md` for the Hospitals page only. The Security & Data Protection section on the main page stays as built.

## 1. What you asked

1. Improve the UI of "Pick the problem to start with", "Pilot, extend, connect" and the final call to action.
2. Give each "Who it is for" setting its own page, like the Clinics page, with `?for=` at the end of the address.

## 2. Short answer

Yes to both, and they are one piece of work. The Clinics page already has everything needed: a choose page, and a page for each view with a hero, a journey with photos, an explorer of solutions and features with real app screens, a "beside your system" block, questions and a closing with three app screens. Building the hospital pages on the same template gives the three weak sections the Clinics look without designing anything new.

## 3. Addresses

| Address | Page |
|---|---|
| `/solutions/healthcare/hospitals` | Choose page: three cards, one for each setting |
| `/solutions/healthcare/hospitals?for=hospitals` | Hospitals and networks |
| `/solutions/healthcare/hospitals?for=diagnostic-centres` | Diagnostic centres |
| `/solutions/healthcare/hospitals?for=multi-location-groups` | Multi location groups |

Same behaviour as Clinics: a shared link opens on the right view with its own page title and description, and changing view inside the page changes the address without a reload. The sitemap keeps the one hospitals address, as for clinics. The header's hospital menu links each setting to its page.

## 4. What replaces the three sections

| Today | On the new pages |
|---|---|
| Pick the problem to start with (a plain list of rows) | The explorer: pick a solution, then a feature, and the app screen changes with it. Solutions carry "Begin here" or "Add when you want it", which is how the pilot idea shows. |
| Pilot, extend, connect (three plain cards in a box) | A "How you start" column inside the "Beside your system" block, next to "What EVOQ does" and "What stays in your system". |
| Final call to action (a plain gradient box) | The Clinics closing: the heading, the button, and three real app screens for that setting. |

The Who it is for cards move to the choose page, where each card opens its setting. The hero, questions and closing exist on every page.

## 5. Choose page

- Eyebrow: Hospitals
- Title: Find the page for your setting.
- Line: Choose hospitals and networks, diagnostic centres or groups with several locations, and the page shows the journey, the screens and the questions that fit.
- Three cards, each with an icon, a name, a line and an arrow to its page:
  - Hospitals and networks: Referrals and schedules across departments.
  - Diagnostic centres: Referrals followed until the test is booked and paid.
  - Multi location groups: The schedule filtered by location, with rooms and roles set for your sites. (The words "and roles" come out, see section 8.)
- Closing: Show us how your hospital runs today. Tell us your departments, your locations and the system you run, and we will walk through EVOQ Healthcare with that in mind.

## 6. Content for each setting

Each setting page has these parts, in this order: hero with a card from the app, the journey (five steps, each with a photo and a small piece of app screen), the explorer, "Beside your system", questions, closing. Features and their lines come from the library already approved on the Clinics pages, so a feature reads the same everywhere.

### 6.1 Hospitals and networks (`?for=hospitals`)

- **Title in the browser:** EVOQ for hospitals and networks | Referrals, schedules and follow ups
- **Description:** Referrals, department schedules, reminders and booking beside the system your hospital runs. Request a demo.
- **Headline:** Departments, schedules and follow ups, beside your hospital system.
- **Line:** EVOQ tracks the referral, coordinates the schedule and follows the patient up, while your hospital system stays the record.
- **Hero card (Needs attention, from the app):** overdue follow ups, cancellations to rebook, and schedule gaps listed by the Appointment Agent.
- **Journey, five steps:** Referral (recorded with its source and next step) → Schedule (provider schedules side by side, with gaps listed) → Visit (who has arrived, who is waiting, who is next) → Payment (invoices with payments recorded) → Follow up (a type, a due date and an owner).
- **Explorer:**
  - Patient Relationships, Begin here: Referrals, Enquiries, Follow ups
  - Practice Operations, Begin here: Calendar by provider, Today
  - Patient Access & Payments, Add when you want it: Online booking, Billing
  - Patient Engagement, Add when you want it: Campaigns, Campaign audience, Recall list
  - Growth and Insights, Add when you want it: Analytics, Marketing Insights
- **Beside your system:** Title: Your hospital system stays the record. Line: Connecting is a project we scope with you, using the standards your system supports.
  - What EVOQ does: referrals, schedules, reminders, booking and invoices
  - What stays in your system: admissions, discharge and billing data
  - How you start: Pilot, a department and a solution. Extend, more departments and solutions. Connect, more locations onto EVOQ. We plan the rollout with you during the demo.
- **Questions:** Does EVOQ replace our hospital system? How does it connect to our system? Can we start with a department? Can you connect to our call centre and insurer systems? (the answers already approved)
- **Closing:** Show us how your hospital runs today.

### 6.2 Diagnostic centres (`?for=diagnostic-centres`)

- **Title in the browser:** EVOQ for diagnostic centres | Referrals followed until the test is paid
- **Description:** Referral tracking, test booking, reminders and invoices beside your lab or imaging system. Request a demo.
- **Headline:** Referrals followed until the test is booked and paid.
- **Line:** EVOQ records the referral, books the test and tracks the invoice, while orders, samples and reports stay in your lab or imaging system.
- **Hero card (Conversion by source, from the app):** where referrals come from and how many become bookings.
- **Journey, five steps:** Referral (from a doctor or a partner, with its source) → Booking (the test booked on a booking page, with the test as a service) → Reminder (email, SMS and WhatsApp through your own provider) → Payment (invoices with payments recorded) → Repeat test (a follow up with a due date and an owner).
- **Explorer:**
  - Patient Relationships, Begin here: Referrals, Enquiries, Follow ups
  - Patient Access & Payments, Begin here: Online booking, Billing
  - Patient Engagement, Add when you want it: Campaigns, Campaign audience
  - Growth and Insights, Add when you want it: Marketing Insights, Analytics
  - Practice Operations, Add when you want it: Calendar
- **Beside your system:** Title: Your lab or imaging system stays the record. Line: Connecting is a project we scope with you, using the standards your system supports.
  - What EVOQ does: referrals, test booking, reminders and invoices
  - What stays in your system: orders, samples, results and reports
  - How you start: the same three steps
- **Questions:** Does EVOQ replace our lab or imaging system? Where do results and reports stay? How are tests booked? Can we track referring doctors and partners?
- **Closing:** Show us how your diagnostic centre runs today.

### 6.3 Multi location groups (`?for=multi-location-groups`)

- **Title in the browser:** EVOQ for multi location groups | The schedule across locations
- **Description:** The schedule filtered by location, with rooms and hours set for your sites, beside the system at your locations. Request a demo.
- **Headline:** The schedule across locations, with rooms and hours set for your sites.
- **Line:** Filter the schedule by location, provider, service and room, and keep your own system in place at your sites.
- **Hero card (Today at one location, from the app).**
- **Journey, five steps:** Locations (a location filter on the schedule) → Rooms (rooms with their own hours, set per location) → Schedules (provider schedules side by side) → Follow ups (a type, a due date and an owner) → Sources (where enquiries come from, and how many become appointments).
- **Explorer:**
  - Practice Operations, Begin here: Locations, Calendar by provider, Today
  - Patient Relationships, Add when you want it: Enquiries, Referrals, Follow ups
  - Patient Access & Payments, Add when you want it: Online booking, Billing
  - Patient Engagement, Add when you want it: Campaigns
  - Growth and Insights, Add when you want it: Analytics, Marketing Insights
- **Beside your system:** Title: Your own system stays in place at your locations. Line: Connecting is a project we scope with you, using the standards your systems support.
  - What EVOQ does: the schedule by location, rooms, follow ups and booking
  - What stays in your system: the data your own system holds at your sites
  - How you start: the same three steps
- **Questions:** Can I look at a location on its own? Do locations have their own hours and rooms? Does my own system stay in place at my locations? Can we add locations later?
- **Closing:** Show us how your group runs today.

## 7. What each page uses and does not claim

- Only app features confirmed in the demo: the Calendar with its location, provider, service and room filters, locations and rooms with their own hours, referral sources, Today and Needs attention, the Appointment Agent's schedule gaps, booking, billing, campaigns and analytics.
- Reminders by email, SMS and WhatsApp through the customer's own provider, as you confirmed.
- Not claimed: roles limited to a location, patients shared across locations, reports by location, a test matched to a room, orders, samples or reports handled in EVOQ.
- No product names, no logos, no certification claims, no security cards. The Roles and permissions feature is left out of these pages, because the audit log is part of that screen and you asked for no security content on the hospital pages for now.
- Copy checks run on every line before the build, as before.

## 8. One thing to remove on the choose page and the old page

The current Hospitals page has the line "Roles and permissions that set who sees what" in the multi location card. It comes out with the rest of that page, and the new choose card has no mention of roles.

Separately, the Clinics group view says "reports by location", and Analytics by location is not confirmed in the app. That is a Clinics line, so I have not changed it. Say if you want it softened.

## 9. Photos

Each setting page needs five fresh, full resolution journey photos plus a hero photo. Some can come from the existing set (a photo on at most two views). The rest I fetch as candidates, as before, and show you on a contact sheet. Nothing goes live until you approve the picks.

## 10. How it is built

1. The Clinics template gets a small "scope" setting: which views, which address, which choose page. The Clinics pages use their own scope and do not change.
2. A new data file holds the three hospital views and the choose page, in the same shape as the Clinics views, using the existing feature library.
3. The Hospitals route reads `?for=` like the Clinics route and sets the page title and description per view.
4. The header's hospital menu links each setting to its page.
5. The old simple Hospitals page sections are removed.
6. Checks: the 16 Clinics views run through the screen and content audits again to prove nothing changed; the three hospital views run through the same audits; widths at 1440, 1024, 768 and 375; text wrapping; the copy rules; `tsc`, lint and the build with the dev server stopped first. Commit and push to master only when you ask.

## 11. Decisions

1. Build the pages by setting on the Clinics template (recommended), or only restyle the three sections on the single page.
2. "How you start" as a column inside the Beside your system block (recommended, simplest), or as its own timeline section.
3. The choose card for multi location groups without the words "and roles".
4. Roles and permissions left out of the hospital pages for now.
5. Photos: I fetch candidates and show a contact sheet for approval.
