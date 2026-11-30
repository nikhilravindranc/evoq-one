# Healthcare terminology map

One reference so a name means one thing. Applies to the healthcare microsite pages (`/solutions/healthcare-new`, clinics, hospitals) and, at go-live, to `/solutions/healthcare`.

## The layers

| Layer | Question it answers | Terms | Where visitors see it |
|---|---|---|---|
| Audience | Who are you? | Clinics, Hospitals | Router doors, sub menu |
| Outcome | What do you want to improve? | Turn enquiries into appointments, Keep patients coming back, Run a smoother day, Book online and collect payments, Follow referrals to the first visit, See what is working | Outcomes section |
| Journey stage | Where in the patient's path? | Enquiry, Booking, Visit, Payment, Reminder, Follow up | Journey section (stage names only) |
| Solution | What area of the practice do I fix? | Patient Relationships, Practice Operations, Patient Engagement, Patient Access & Payments | Solutions tabs and cards, problem tables, closing chips |
| Product | What do I buy and log into? | EVOQ CRM, EVOQ Practice Management, EVOQ Bookings, EVOQ Billing, EVOQ Campaigns (planned: Surveys, Loyalty) | "Powered by" lines, product pages, the "Individual apps" offer card |
| Job (feature) | What does it do? | enquiries and referrals, follow ups, appointments and providers, online booking, deposits, waitlists, invoices and payments, reminders and campaigns | Bullet points only. Never a heading or a name. |

The platform, EVOQ Healthcare, is all the products together.

## Naming rules

- Solutions are what visitors choose from. A solution is delivered by one product or by a combination of products.
- A solution name never repeats a product name. This is why the solution is **Practice Operations** and the product is **EVOQ Practice Management**.
- Patient Relationships and Patient Engagement are solutions, not products. Their products are EVOQ CRM and EVOQ Campaigns.
- Product names appear in headings only where the offer says what you take (the "Individual apps" card).
- "Patient experience" is not a name. It stays in running text only.
- "Patient Access & Payments" is a solution. "Book online and collect payments" is an outcome. They are different layers.

## Relationships

**Solution to product**

| Solution | Product(s) | Relationship |
|---|---|---|
| Patient Relationships | EVOQ CRM | one to one |
| Practice Operations | EVOQ Practice Management | one to one |
| Patient Engagement | EVOQ Campaigns (Surveys and Loyalty when built) | one to one now, one to three later |
| Patient Access & Payments | EVOQ Bookings and EVOQ Billing | one to two |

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
| See what is working | (new) | Patient Relationships, Patient Engagement |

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

**Audience to everything:** both audiences see the same layers. The default start differs: the full platform for clinics, one product as a pilot for hospitals.

## Open items for go-live

- The existing detail pages still carry the headings "Practice Management" (for Practice Operations) and the live `/solutions/healthcare` page uses product-style names as solution headings. Align them when the new pages replace the live ones.
- Patient Access & Payments has no page of its own. Its card links to the Bookings and Billing product pages until it does.
- Surveys and Loyalty are not built. They join Patient Engagement when they ship.
