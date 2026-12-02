# Healthcare terminology map

One reference so a name means one thing. Applies to the healthcare microsite pages (`/solutions/healthcare-new`, clinics, hospitals) and, at go-live, to `/solutions/healthcare`.

## The layers

| Layer | Question it answers | Terms | Where visitors see it |
|---|---|---|---|
| Audience | Who are you? | Clinics, Hospitals | Router doors, sub menu |
| Outcome | What do you want to improve? | Turn enquiries into appointments, Keep patients coming back, Run a smoother day, Book online and collect payments, Follow referrals to the first visit, See what is working | Outcomes section |
| Journey stage | Where in the patient's path? | Enquiry, Booking, Visit, Payment, Reminder, Follow up | Journey section (stage names only) |
| Solution | What area of the practice do I fix? | Patient Relationships, Practice Operations, Patient Engagement, Patient Access & Payments, Growth and Insights | Solutions tabs, the Solutions page, problem tables, closing chips |
| Feature | What can I do in the product? | Calendar, Online booking, Patient records, Enquiries, Follow-ups, Campaigns, Analytics, AI (the last feature) | The feature section on the main page. Taken from the EVOQ app. |
| Product | What do I buy and log into? | EVOQ CRM, EVOQ Practice Management, EVOQ Bookings, EVOQ Billing, EVOQ Campaigns, EVOQ Messaging (planned: Surveys, Loyalty) | Product pages, the app and sales conversations. Not shown in solution content: we sell solutions, not apps. |
| Job (point) | What does it do? | enquiries and referrals, follow ups, appointments and providers, online booking, deposits, waitlists, invoices and payments, reminders and campaigns | Bullet points only. Never a heading or a name. |

The platform, EVOQ Healthcare, is all the products together.

## Naming rules

- Solutions are what visitors choose from. A solution is delivered by one product or by a combination of products.
- A solution name never repeats a product name. This is why the solution is **Practice Operations** and the product is **EVOQ Practice Management**.
- Patient Relationships and Patient Engagement are solutions, not products. Their products are EVOQ CRM and EVOQ Campaigns.
- Product names do not appear in solution content on the main page, the Solutions page or the Clinics page (no "Powered by" lines, no product chips). They stay on product pages, in the app and in sales conversations. The hospitals page may name products where the offer says what you take.
- AI is a feature, not a solution. It is the last tab of the feature section.
- A feature is a capability shown from the app (a screen); a solution is an area of the practice; a product is what is bought. Three words, three layers.
- "Patient experience" is not a name. It stays in running text only.
- "Patient Access & Payments" is a solution. "Book online and collect payments" is an outcome. They are different layers.

## Relationships

**Solution to product**

| Solution | Product(s) | Relationship |
|---|---|---|
| Patient Relationships | EVOQ CRM | one to one |
| Practice Operations | EVOQ Practice Management | one to one |
| Patient Engagement | EVOQ Campaigns, EVOQ Messaging (Surveys and Loyalty when built) | one to two now, more later |
| Patient Access & Payments | EVOQ Bookings and EVOQ Billing (payments added through EVOQ Billing) | one to two |
| Growth and Insights | Analytics and reports in the EVOQ app (no separate product named) | none named |

**Jobs inside each solution**

| Job | Solution | Product |
|---|---|---|
| Enquiries and referrals | Patient Relationships | EVOQ CRM |
| Appointments and providers | Practice Operations | EVOQ Practice Management |
| Online booking | Patient Access & Payments | EVOQ Bookings |
| Billing and payments | Patient Access & Payments | EVOQ Billing |
| Patient communication | Patient Engagement | EVOQ Campaigns |

**Outcome to solution** (many to many). Outcome titles are written as results and never start with "Patient" or "Practice", so they cannot be mistaken for solution names. The earlier names (patient acquisition, patient retention, practice efficiency, appointments and payments) stay inside the descriptions for search.

| Outcome | Earlier name, kept in the description | Solutions behind it |
|---|---|---|
| Turn enquiries into appointments | patient acquisition | Patient Relationships, Patient Engagement, Patient Access & Payments |
| Keep patients coming back | patient retention | Patient Relationships, Patient Engagement |
| Run a smoother day | practice efficiency | Practice Operations, Patient Access & Payments |
| Book online and collect payments | appointments and payments | Patient Access & Payments, Practice Operations |
| Follow referrals to the first visit | (new) | Patient Relationships, Practice Operations |
| See what is working | (new) | Growth and Insights, Patient Relationships, Patient Engagement |

On the router, each outcome card opens the solutions section, selects the first solution behind it and marks the others as related.

**Journey stage to solution** (many to one)

| Stage | Solution |
|---|---|
| Enquiry | Patient Relationships |
| Booking | Patient Access & Payments |
| Visit | Practice Operations |
| Payment | Patient Access & Payments |
| Reminder | Patient Engagement |
| Follow up | Patient Relationships |

**Audience to everything:** both audiences see the same layers. The default start differs: the full platform for clinics, one solution as a pilot for hospitals.

**Clinics only terms (never separate pages, never on the main page or the hospitals page):**
- Clinic types: General, Dental, Aesthetics and wellness, Dermatology, Physiotherapy, Multi-specialty, plus More specialities (Eye care, ENT, Pediatrics, Women's health and fertility, Orthopedics and chiropractic, Mental health and therapy, Ayurveda and traditional medicine, Other healthcare).
- Roles (from the app): Owner, Practice manager, Provider, Front desk, Marketing. Staff exists in the app and is left out.
- Sizes: Solo practitioner, Small clinic, Group practice.

## Open items for go-live

- The existing detail pages still carry the headings "Practice Management" (for Practice Operations) and the live `/solutions/healthcare` page uses product-style names as solution headings. Align them when the new pages replace the live ones.
- The individual solution pages are removed at go live and combined into one Solutions page with an anchor per solution. Their old addresses redirect to the matching section.
- Patient Access & Payments and Growth and Insights are sections of the Solutions page, not pages. The Bookings and Billing product pages stay product pages.
- Surveys and Loyalty are not built. They join Patient Engagement when they ship.
