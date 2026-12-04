# For hospitals: final plan

> The Hospitals page rebuild in this plan was built and then reverted on 2026-12-04 at your request, so the live page is the older review version. Section 3 (Security & Data Protection on the main page) is still in use. A backup of the rebuilt files is in the session scratchpad only.

Status: final plan for approval. Once approved it is built as written. Research and background are in `docs/healthcare-hospitals-plan.md`, which this plan replaces for the build.

## 1. Scope in one place

**In:** the Hospitals page (`/solutions/healthcare/hospitals`) rebuilt as a simple page, and a plain Security & Data Protection section on the main Healthcare page.

**Out for now, as you decided:**
- EHDS implementation work
- ABDM integration and onboarding
- Malaffi, NABIDH and Riayati integration
- PHIPA specific implementation
- Saudi PDPL market specific implementation
- UAE healthcare specific implementation
- Any row of logos, badges or pills for HIPAA, GDPR, DPDP, SOC 2, ISO 27001, ABDM and the rest, and any claim of a certification EVOQ has not obtained
- Any security or data protection section on the Hospitals page
- Tabs, filters, a role choice, hospital hero cards, or per type screens

**Kept from earlier decisions:** the hospital's own system stays the record; hospitals start with a pilot; no product names (solution names only, as on the Clinics page); integration is a project scoped with the customer; reminders go by email, SMS and WhatsApp through the customer's own provider; the call centre, referral partner and insurer connections are part of the project.

## 2. The Hospitals page

Seven sections, in this order. Everything is built from parts the page already has (hero, cards, rows, diagram, steps, closing), so nothing new is designed.

**Page description (search result):** EVOQ works beside the system a hospital runs. For hospitals, diagnostic centres and multi location groups.

### 2.1 Hero
- Eyebrow: For hospitals
- Title: Referrals tracked, schedules coordinated, patients followed up.
- Line: EVOQ works beside the system your hospital runs, and that system stays the record. Your teams handle enquiries, bookings and reminders in EVOQ.
- Buttons: Request a demo, and See how it connects (jumps to section 2.4)
- Photo: the existing hospital team photograph

### 2.2 Who it is for
- Eyebrow: Who it is for
- Title: Hospitals, diagnostic centres and groups with several locations.
- Three cards, each with a photo, a line, four points and a Request a demo button that preselects the setting.

**Hospitals and networks**
- Line: Referrals and schedules across departments, beside your hospital system.
- Referrals from doctors and departments recorded with a source, a next step and an owner
- Provider schedules side by side, with a list of overdue follow ups, cancellations and gaps
- Reminders and follow up messages by email, SMS and WhatsApp, through your own provider
- A booking page for your services, and invoices with payments recorded
- Includes multi specialty hospitals, specialty hospitals, nursing homes and day care centres.

**Diagnostic centres**
- Line: Referrals followed until the test is booked and paid, beside your lab or imaging system.
- Referrals from doctors and partners recorded with their source and next step
- Tests booked on a booking page, with reminders by email, SMS and WhatsApp
- Invoices with payments recorded, and follow ups for repeat tests
- Orders, samples and reports stay in your lab or imaging system

**Multi location groups**
- Line: The schedule filtered by location, with rooms and roles set for your sites.
- Locations with their own hours and rooms
- The schedule filtered by provider, service, location and room
- Roles and permissions that set who sees what
- Your own system stays in place at your locations

### 2.3 Where to start
- Eyebrow: Where to start
- Title: Pick the problem to start with.
- Line: Start with a pilot in a department, then add more.
- Six rows: the problem, the solution name with its icon, and one line.

| Problem | Solution | Line |
|---|---|---|
| Referrals get lost between departments | Patient Relationships | Referrals recorded with a source, a next step and an owner. |
| Schedules clash across departments | Practice Operations | Provider schedules side by side, with gaps and overdue follow ups listed. |
| Patients cannot find an open slot | Patient Access & Payments | A booking page for your services, providers and rules. |
| Payments are chased by hand | Patient Access & Payments | Invoices with payments recorded. |
| Patients miss follow up visits | Patient Engagement | Reminders, and a recall list of patients due back for your team to review. |
| Enquiry sources are unclear | Growth and Insights | Enquiries to appointments, by source and by service. |

### 2.4 Your hospital system
- Eyebrow: Your hospital system
- Title: Your hospital system stays the record.
- Line: Connecting is a project we scope with you, using the standards your system supports.
- The existing diagram: Your hospital system (Admissions, discharge and billing) joined by the tags APIs, HL7 and FHIR to EVOQ Healthcare (Referrals, schedules and follow ups).
- Three short lines under it:
  - What moves between the two, and in which direction, is agreed for your project.
  - We connect to your call centre, referral partners and insurer systems as part of the project.
  - Reminders and campaigns go out by email, SMS and WhatsApp, through your own provider.

### 2.5 Rollout
- Eyebrow: Rollout
- Title: Pilot, extend, connect.
- Steps: Pilot, Start with a department and a solution. Extend, Add more departments and solutions. Connect, Bring more locations onto EVOQ.
- Note: We plan the rollout with you during the demo.

### 2.6 Questions
- Eyebrow: Questions
- Title: Questions from hospital teams.
- Five questions, as a simple open and close list:
  - Does EVOQ replace our hospital system? No. Your hospital system stays the record, and EVOQ works beside it.
  - How does EVOQ connect to our system? Connecting is a project we scope with you, using the standards your system supports, such as APIs, HL7 and FHIR.
  - Can we start with a department? Yes. Start with a pilot in a department, then add more departments and locations.
  - Can you connect to our call centre and insurer systems? Yes, as part of the project. We connect to your call centre, referral partners and insurer systems.
  - How are several locations handled? The schedule can be filtered by location, and locations have their own hours and rooms.

### 2.7 Closing
- Title: Show us how your hospital runs today.
- Line: Tell us your departments, your locations and the system you run, and we will walk through EVOQ Healthcare with that in mind.
- Button: Request a demo. Small link: Run a clinic? See EVOQ for clinics.

**Removed from the current page:** the "What changes for a hospital" cards, the "Get the platform, or start with one app" block with product chips, and the line "Locations share records".

**Menu and forms:** the header's hospital list and the page cards read the same list. Names become Hospitals and networks, Diagnostic centres, Multi location groups, with lines matching the card lines above. The demo form's setting list on this page loses the hyphen ("Multi location groups").

## 3. Security & Data Protection (main Healthcare page only)

A text section with five plain cards. No logos, badges, pills or certification names, and nothing on the Hospitals page. It sits after the Connected section on the main page and is one component, so it can be reused later if you decide to add it elsewhere.

- Eyebrow: Trust
- Title: Security and data protection for patient information.
- Line: How EVOQ Healthcare handles access, records and agreements. The EVOQ team goes through the details for your country during the demo.

| Card | Text |
|---|---|
| Access by role | Owners set who can see patient data, clinical notes, photos, financials and reports, by role. |
| Audit log | Sensitive changes, refunds, permission changes and AI actions are written to an audit log. |
| AI with your approval | Agents list items for your team to review. How much approval an action needs is a setting you choose. |
| Your country's rules | Your deployment follows the data protection rules of the country where you run EVOQ, such as HIPAA, GDPR or the DPDP Act. |
| Agreements and hosting | Data processing terms and hosting are agreed in your contract, and follow the rules of your country. |

**Change to the existing Connected section:** its Privacy & security card (HIPAA, DPDP, UAE PDPL tags) and Digital health ecosystems card (ABDM, NABIDH, Riayati, Malaffi tags) are removed, because they are the pill rows and the integration claims you do not want now. The Interoperability card stays, with its text changed to "Connecting to your systems is a project we scope with you, using the standards they support." The section's intro line becomes: "Which standards apply depends on your systems and your country. The EVOQ team confirms them for your organization during the demo."

**Why this is safe to say:** every line is either shown in the app today (roles, audit log, AI approval setting) or is a commitment you have confirmed (deployments follow the country's rules, agreements and hosting in the contract). The laws are named as examples in a sentence, which does not suggest a certificate. Certifications are left for your sales conversations until they are held.

## 4. Copy checks already run on this plan
- No dashes or hyphen compounds in the lines above ("multi specialty", "multi location", "follow up").
- None of: one, every, each, all, same, always, never, only, best, seamless, single, easy, simply, just, powerful, smart, software, already.
- No counts in titles. Page titles start with different words: Referrals, Hospitals, Pick, Your, Pilot, Questions, Show (and Security on the main page).
- No claim that a certification is held, and no claim about a feature the app does not have. Roles are not tied to a location, and nothing says locations share patient records.

## 5. Build steps
1. `hnNav.ts`: update the hospital list names and lines.
2. `HnHospitals.tsx`: replace the sections with those above, keeping the hero, diagram, steps and closing parts, and add a small questions list. Solution names show with the same icons as the Clinics page, not product marks.
3. `HnSecurity.tsx` (new), added to the main page after `HnConnected`; edit `HnConnected.tsx` as in section 3.
4. `lib/seo.tsx`: the hospitals description above.
5. `AGENTS.md`: note the new section and that the Hospitals page is rebuilt.
6. Check: `tsc`, lint on changed files, `npm run build` with the dev server stopped first. Look at the page at 1440, 1024, 768 and 375 wide for text wrapping and overflow, check the demo buttons preselect the setting, and check the header's hospital list and the main page.
7. Commit and push to master only when you ask.

## 6. What I still need from you
Nothing blocks the build. Two things to know:
- The six removed items and the certification list stay out of the site. They remain in the research document if you want them later.
- On the Security section, "such as HIPAA, GDPR or the DPDP Act" is the only mention of a framework. Tell me if you want it shorter or removed.
