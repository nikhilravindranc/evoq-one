# For hospitals: research and plan

> Superseded for the build by `docs/healthcare-hospitals-final-plan.md` (2026-12-04). The compliance, region and certification material below is background only and is not used on the site for now.

Status: plan for approval, revised 2026-12-04 twice: with your answers on integrations, messaging, privacy and product names, then with your answers on regions, certifications and ABDM, a check of the demo app, and research on the rules in each region. Nothing here is built yet. Page: `/solutions/healthcare/hospitals` (today still the older review version, `HnHospitals.tsx`).

Method: the vendor pages below were read on 2026-12-04 through a fetch agent. Every claim in section 2 is the vendor's own marketing wording, not verified, and none of it is a fact about EVOQ. Where the page did not say something, it is marked "not stated".

## 1. What is already decided for hospitals

From `docs/healthcare-landing-plan.md`, `docs/healthcare-terminology-map.md` and the positioning notes:

- The hospital's own system (its EHR) stays. EVOQ works beside it through integrations. This replaces the older line "clinical records are not part of the offer".
- Hospitals start with one solution as a pilot. Clinics start with the full platform.
- Audiences under Hospitals: Hospitals and networks, Diagnostic centres, Multi location groups.
- Clinic only terms (clinic types, roles, clinic sizes) never appear on the hospitals page.
- The five solutions are Patient Relationships, Practice Operations, Patient Engagement, Patient Access & Payments, and Growth and Insights. We sell solutions, not apps.
- Conversion is a demo on request. No free trial. No customers, pilots or numbers can be cited.
- AI approval is configurable (auto, ask, manual, plan, accept edits), so no absolute line like "nothing is sent without approval".
- Voice rules apply: no exaggeration or fake proof, no dashes, none of "one", "every", "each", "all", "same", and never "software".

## 2. Similar companies and how they offer

Two groups sell to hospitals in this space.

### Group A: works beside the hospital's EHR (mostly US and global)

| Company | Headline and offer | Who it is for | How it describes the EHR | Proof and CTA |
|---|---|---|---|---|
| **Luma Health** | "Operational AI for Healthcare". Modules grouped by workflow: Acquisition, Access (referrals, scheduling, waitlist, fax transform), Agentic Outreach, Revenue Cycle (intake, eligibility, payments, clinic flow). | Enterprise health systems, specialty groups, regional and rural care, primary care. Navigation is by workflow, not by role. | "Bi-directionally integrated with your EHR", "keep your EHR the source of truth", per EHR pages (Epic, Oracle Health, MEDITECH, athenahealth and others). No data standard named. | Logo wall, "1,000+ organizations", case study titles with figures. "Book a demo", no pricing. |
| **Kyruus Health** | "The Care Access Platform". Provider data, search, schedule, check in, APIs, analytics. | Three cards: Health Systems and Hospitals, Medical Groups, Health Plans. | A menu page for each EHR (Epic, Oracle Health, MEDITECH, athenahealth). "Direct EHR integration" for scheduling. No standard named. | About 24 hospital logos, counts such as "1,400 Hospitals" with no source or date. "Contact Us", no pricing. |
| **Salesforce Health Cloud** | "Health intelligence that moves care forward". Contact centre, appointment and referral management, care management, document automation, interoperability. | Providers, payers, public health. No standalone hospital section. | "The engagement, data aggregation, and collaboration layer that extends the value of your EHR". Names FHIR APIs and pre built integrations. | Logo wall, analyst claims, two quotes. Per user per month price table (from $350), 30 day trial. |
| **CipherHealth** | "One platform. Every care coordination workflow." Outreach (pre care, post discharge follow up, reminders), rounding, patient access. | Health systems at scale. Navigation by executive role, outcome and organization type (health systems, children's hospitals, rural, physician groups). | The most specific: names HL7 v2, FHIR R4, ADT feeds, and Epic, Cerner, Meditech and others. Uses "certified" and "bidirectional" with detail. | Logos, "98% message delivery", "500+ hospitals". "Request a Demo", no pricing. |

Also seen in search results, not read: Novari Health and ReferralMD (referral management with EHR integration), Innovaccer (referral management, data platform), Phreesia, Solutionreach, and Epic's own referral tools (Epic users only).

### Group B: patient enquiry and follow up CRM (strong in India)

| Company | Headline and offer | Who it is for | How it describes the hospital system | Proof and CTA |
|---|---|---|---|---|
| **LeadSquared** | "Healthcare CRM". Twelve modules: patient acquisition, intake, appointment automation, marketing automation, mobile CRM, analytics, physician empanelment, EHR integration, call centre. Role pages for call centre, intake, care managers, management. | Fertility clinics, hospitals and clinics, hospice, diagnostic centres, dental. No mention of chains or groups. | EHR/EMR "connects care tools". The FAQ explains syncing registration, admission, discharge, billing and visit data with a hospital information system, and handling TPA (insurer) portals by API or secure file exchange, "common in India". No vendor, no HL7 or FHIR. | Two named hospital case studies with figures ("5X in-patient conversion"). "Get a Demo", no pricing. |
| **Zoho Healthcare CRM** | "Healthcare CRM helps you manage patient relationships." Eight features: leads, scheduling, WhatsApp and SMS, follow ups, telephony, insights, EHR/HIMS integration, e-signature. | Doctors, hospitals, clinics. | One line: integrates with an existing hospital information system for "efficient referral management". A solutions team builds a custom CRM. | No customers shown. "Get in touch", no pricing. |
| **TeleCRM** | "Healthcare CRM for Doctors, Hospitals and Clinics", "India's #1". WhatsApp first: lead capture, reminders, telecalling, call recording, central patient data. | Three blocks: hospital, doctors, clinics. | "Integrate with your hospital/clinic management system", one line, no system named. | One hospital testimonial. "Book a free demo", "affordable", no prices. |
| **Sangam CRM** (search result) | Says it checks real time doctor availability during an enquiry and syncs appointments with the hospital information system. | Hospitals. | Not read. | Not read. |

Neither Zoho nor TeleCRM addresses multi location groups or per location reporting. TeleCRM does describe a consolidated view across clinic locations in another page found in search.

## 3. What the research shows

1. **Everyone says the hospital system stays the system of record.** The wording to learn from is plain: "extends your EHR", "writes back to your EHR", "beside it". Our decided position matches the global vendors.
2. **Only CipherHealth and Salesforce name data standards.** Luma, Kyruus, LeadSquared, Zoho and TeleCRM do not. Naming HL7 and FHIR is credible only if EVOQ really supports them. The current EVOQ page already names HL7, FHIR and APIs, so that line needs a fact check before launch.
3. **Global vendors organize by workflow or product area** (access, outreach, intake, payments), then add a block of customer types. Indian CRMs organize by feature list, with audience blocks (hospital, doctor, clinic). Role pages (call centre, intake, care managers) appear at LeadSquared and CipherHealth.
4. **What hospitals buy first is a workflow, not a suite:** referral intake and tracking, scheduling and waitlists, discharge and follow up outreach, intake forms, call centre. This fits our "pilot one solution" position.
5. **India specific needs show up only in Group B:** WhatsApp as a main channel, a call centre as a role, referral doctors and partners (physician empanelment, referral partners), TPA and insurance desk workflows, and enquiries from many sources. None of the global vendors cover these.
6. **Proof is the global vendors' strongest asset** (logos, "1,000+", case study titles with figures). We can use none of it. The honest substitute is specifics: named workflows, a stated integration approach and a plan for the demo.
7. **Calls to action are demo led.** Only Salesforce shows prices and a trial. Our demo only approach is normal for this market.
8. **Weak spots to avoid copying:** "#1" and "5X" claims without method, "certified across every major EHR", a heading with no text under it (LeadSquared, Kyruus), and claims such as "weeks to go live" that we cannot back.

## 4. Where the current Hospitals page stands

Current sections: Your existing system (HL7, FHIR, APIs diagram), What changes for a hospital (three cards), Which part needs help first (five problems), Pilot extend connect, Get the platform or start with one app, Your setting (three cards), closing.

| Current | Issue |
|---|---|
| "Connects through health data standards. HL7, FHIR and APIs" | A capability claim that needs confirming (see section 6). |
| "Locations share records" and "Locations run on the same patient and appointment records" | The group location behaviour is an open assumption. |
| "Individual apps" with product chips, and "the platform" | Hospital buyers see product names. Decided: the page names no products, like the Clinics page. |
| Three setting cards at the end | Every other solution page now opens with the type of business and then shows solutions for it. |
| Wording "Suits hospitals that want every department on the same apps" | Uses "every" and "same". |
| No questions answered about the existing system, data, or who sees what | Competitors answer these in an FAQ (CipherHealth, LeadSquared). |
| No India specific workflows | Group B competitors lead with them. |

## 5. Types of business: is three enough, and should it be a dropdown like Clinics?

**What hospital vendors do.** From the pages read (and the limits of that sample: seven vendors, one page each):

| Vendor | Types of customer | Specialty | Role |
|---|---|---|---|
| CipherHealth | Navigation by organization type (health systems, rural and FQHC, children's hospitals, post acute, physician groups, payers) | Not a filter | Navigation by executive role (CNO, CMO, CFO, CIO) and by outcome |
| Kyruus Health | Cards for health systems and hospitals, medical groups, health plans | Menu entries for primary care, surgical specialties, women's health practices | Not a filter |
| Luma Health | Four segments: enterprise health systems, specialty groups, regional and rural, primary care | Only inside customer stories | Roles appear only in quotes |
| LeadSquared | Fertility, hospitals and clinics, hospice, diagnostic centres, dental | Part of the type list | A separate page for each role (call centre, intake, front office, care managers, centre managers, operations, management) |
| Zoho, TeleCRM | Hospital, doctors, clinics (three blocks) | No | No |

I found no vendor with one page that filters by type, specialty and role together, as our Clinics page does. The closest are CipherHealth (type plus role in navigation) and LeadSquared (type list plus a page per role). So a type and role pattern exists for hospitals, a combined selector was not seen, and none of this is required. Hospital buying involves several roles (CipherHealth names the C suite in its menu), which is why role framing is common.

**Is three types all we need?** Three is the minimum we have today. The government classification of clinical establishments in India (MoHFW) also lists nursing homes, maternity homes, day care facilities and clinics, and hospital tiers up to super specialty. Vendors add specialty groups, post acute and hospice. Three tabs cover what the app and the older page support. Nothing else needs a tab until there is content for it.

Options:

| Option | What it is | Verdict |
|---|---|---|
| A. Type only | Three tabs, no dropdown. The Hospitals tab names the settings it covers (multi specialty hospitals, specialty hospitals, nursing homes, day care centres) as a line of text. "Other healthcare" goes through the demo form, as on the main page. | **Recommended now.** Matches what we can back with content. |
| B. Type plus role | A second choice for role, reusing the app's five roles with hospital wording (Owner as group head or administrator, Practice manager as department or operations manager, Provider, Front desk as registration, Marketing). | Later, once the type pages are approved. It reverses an earlier decision that roles stay on the Clinics page, so it needs your yes. |
| C. Copy the Clinics selector | Type, specialty and role, with a dozen views. | Not recommended. Specialty does not map to a hospital the way it does to a clinic, and each view needs its own screens and copy. |

Whether it is a dropdown in the header menu: the header already lists the three hospital settings (`HOSPITAL_SETTINGS`). Keep that list, and make the tabs on the page read the same list.

## 6. Content for each type

### What the demo app confirms (checked 2026-12-04, signed in to the demo practice account)

| Area | What the app shows | Use on the hospitals page |
|---|---|---|
| Calendar filters | Filters for providers, services, locations and rooms. The Appointment Agent lists schedule gaps ("found 7 schedule gaps today"). | Yes: schedule filtered by location, and gaps listed for review. |
| Locations and rooms | Locations with address, phone, hours and status. Rooms and resources with type (consultation room, treatment suite, therapy space, dental operatory), location, capacity and availability. The page notes rooms are not linked to services and only double booking of the same room is checked. | Yes for locations and rooms. No claim that a test or procedure is matched to a room. |
| Roles and permissions | Six roles: Owner, Practice manager, Provider, Front desk, Staff, Marketing. Permissions by area (patient data, clinical notes, photos, financials, refunds, inventory, reports, exports, settings, AI actions, CRM, bookings, campaigns, enquiries). **No location column: a role cannot be limited to a location in this version.** | Roles yes. "Roles by location" no. |
| Audit log | Records sensitive changes, refunds, permissions and AI actions, with an export. | Yes. Broader than the earlier line "settings changes". |
| Security settings | Sign out after inactivity. Two step verification is a setting but "not enforced in this demo". The page says: "A setting here is not a compliance claim." | No claim of two step verification. The page must not turn a setting into a compliance claim. |
| Integrations | Lists only EVOQ's own modules (Campaigns, Billing, Messaging), "not live in this demo". No hospital system connectors. | Matches your answer: connecting to a hospital system is project work. |
| Notifications | In app alerts. Email and SMS "require a connected provider". No WhatsApp in the app. | Email and SMS through a connected provider. WhatsApp through a connected provider per your answer, to show in the demo. |
| Patient records settings | Referral sources are a configurable list. | Yes: a referral doctor or partner is recorded as the source. |
| Prototype status | "This demo stores settings in your browser." | The site describes what is offered and scoped, not a live connection. |

### Hospitals and networks

- **Line (draft):** Referrals, department schedules and follow ups, beside the system your hospital runs.
- **Covers:** multi specialty hospitals, specialty hospitals, nursing homes, day care centres.
- **Patient Relationships:** referrals from doctors and departments recorded with source, next step and an owner; enquiries from phone, web and walk in with a status.
- **Practice Operations:** provider schedules side by side, patient flow from scheduled to completed, a Needs attention list (overdue follow ups, cancellations, gaps), rooms per location.
- **Patient Engagement:** reminders and follow up messages by email, SMS and WhatsApp through your own provider; a recall list of patients due back for your team to review.
- **Patient Access & Payments:** a booking page with your services, providers and rules; invoices with payments recorded.
- **Growth and Insights:** enquiries to appointments by source and service.
- **Beside your system:** admissions, discharge and billing data stay in the hospital system. What moves, and in which direction, is agreed in the project.

### Diagnostic centres

- **Line (draft):** Referrals followed until the test is booked and paid, beside your lab or imaging system.
- **How a diagnostic centre works** (public sources, vendor wording): a doctor or partner refers the patient, the test is booked (or a home collection arranged), the sample or scan is taken, the lab or imaging system processes it, the report is delivered, and payment is taken. Lab platforms (for example CrelioHealth) cover samples, reports and delivery. CRM tools cover the front end: referral and enquiry tracking, booking, reminders and follow ups. You reviewed the coverage list and it looks right.
- **What EVOQ covers:** referral recorded with its source and next step; the test booked on a booking page with the test as a service; reminders by email, SMS and WhatsApp; invoices with payments recorded; follow ups for repeat tests; referral sources by volume and conversion; rooms and resources per location.
- **What stays in the lab or imaging system:** orders, sample tracking, results, and report generation and delivery. The page does not claim these, and does not claim that a test is matched to a room.
- **Solutions on this tab:** Patient Relationships, Patient Access & Payments, Patient Engagement, Growth and Insights. Practice Operations only for rooms and schedules.

### Multi location groups

- **Line (draft):** The schedule filtered by location, with rooms and roles set for each site.
- **Says:** location filter on the schedule, locations with their own hours and rooms, roles and permissions, and a pilot at one location before more are added.
- **Does not say:** roles limited to a location (the app has no such setting), shared patient records across locations, one team handling enquiries for every location, patients moving between locations, reports by location (Analytics was not checked in this round). Each of these is a question hospital groups will ask. Raise "roles by location" and "reports by location" with the product team as gaps for this audience.
- **Beside your system:** each location's own system stays. A central call centre or intake across locations is connected to the customer's own systems as a project (see section 7).
- The current page lines "Locations share records" and "Locations run on the same patient and appointment records" come out.

### Parts that are the same for all three tabs

- Hero with a participle title in the style of the other solution pages (draft: "Referrals tracked, schedules coordinated, patients followed up."), "Request a demo", and a hero card drawn from the app.
- Where to start: the existing problem rows, rewritten as workflows a department can start with, naming the solution, not the app.
- Pilot, extend, connect, with "We plan the rollout with you during the demo." No time promises.
- Security and privacy section (section 7) and a short FAQ.
- Closing with the demo form, pre selected with the type of business from the tab the visitor was on.
- No product names, as on the Clinics page. The "individual apps" block goes. "Start with one solution" replaces it.

## 7. Integration, data and privacy

**Your answers, applied**
1. Regions: India, US, Canada, UK, UAE and the wider GCC and Arab countries, and Europe.
2. Certifications and compliance are to match those customers, and the page shows all of them because buyers look for them. Hosting and data handling follow the rules of each country at deployment. No certification is held yet, so each attestation carries a status label that is true that day (see "Compliance section on the page").
3. ABDM: yes, EVOQ intends to be certified. The page words it as a connection scoped for the project until a certificate exists. The main page line "EVOQ connects to it" should be reworded the same way.
4. Diagnostic centre list: approved.
5. Roles by location: not supported in the app today (checked above).
6. Call centre, referral partners and the insurer (TPA) desk: supported as connections to the customer's existing systems, as project work. They are not built in features, so the page says "we connect to your call centre, referral partner and insurer systems" and does not show screens of them.
7. No product names, like the Clinics page.

**Hosting is a requirement, not a detail.** The UAE's Federal Law No. 2 of 2019 generally bars storing, processing or moving health data outside the UAE unless a health authority approves it (Resolution 51 of 2021 added some exceptions). Abu Dhabi's Department of Health standards go further for cloud services. Saudi Arabia allows transfers of health data only with safeguards under its 2024 transfer regulations, and localisation pressure is unclear. Canadian provincial health laws and EU rules also shape where data sits. Serving these hospitals means hosting in or near their region. The page can say "we agree the hosting with you for your country" only if EVOQ can do that, which needs your confirmation.

**Privacy and compliance by region** (from public sources, to be checked with counsel before anything goes on the page)

| Region | What applies | What hospitals will ask |
|---|---|---|
| India | DPDP Act 2023 and DPDP Rules 2025 (notified November 2025, core duties phased in over roughly 12 to 18 months). A hospital stays responsible for breach notification when a vendor processes data. ABDM certification (through an NHA empanelled agency, FHIR R4 guides) for software that links ABHA or exchanges health records. | A data processing agreement, breach handling, ABDM status. |
| UAE | Federal Law No. 2 of 2019 (health data stays in the UAE unless approved), PDPL, Abu Dhabi DoH standards, and the exchanges Malaffi (Abu Dhabi), Salama and NABIDH (Dubai, to check) and Riayati. | In country hosting, approval to process, exchange onboarding. |
| Saudi Arabia and GCC | PDPL (health data is sensitive), the 2024 transfer regulations, health sector rules. | Hosting location, transfer basis. Needs a country by country check beyond Saudi Arabia. |
| United States | HIPAA with a business associate agreement (BAA). Hospitals commonly ask for a SOC 2 Type 2 report, or an ISO 27001 certificate in its place, and some ask for HITRUST. Penetration test results and an incident response plan are routine. | BAA, SOC 2 or ISO 27001, security questionnaire. |
| Canada | Provincial health privacy laws take the place of PIPEDA for health data (for example PHIPA in Ontario, where a vendor may be an electronic service provider bound by the hospital's terms). Residency rules vary by province and need a check. | Terms for the vendor as service provider, residency by province. |
| United Kingdom | UK GDPR, the NHS Data Security and Protection Toolkit (DSPT) and Cyber Essentials for supplier assurance, and clinical safety standards for health IT (DCB0129, to check). | DSPT, Cyber Essentials, clinical safety documentation, a processor agreement. |
| European Union | GDPR (health data is a special category, with a processor agreement under Article 28). The European Health Data Space regulation entered into force in March 2025 and applies in phases from 2027. | A processor agreement, hosting inside the EU or an approved transfer basis. |

**Compliance section on the page (all frameworks shown)**

One section, "Security and privacy by country", with a country selector (India, UAE and GCC, United States, Canada, United Kingdom, Europe) and a short list under each. Every framework below appears. What changes is the label, because the three kinds of item are different:

| Kind | What it is | Label | Items |
|---|---|---|---|
| Laws and regulations | Rules the hospital and EVOQ must follow. There is no certificate to hold. | **Deployment follows** | India: DPDP Act. UAE: Federal Law No. 2 of 2019 (health data) and PDPL. Saudi Arabia: PDPL. United States: HIPAA, with a BAA. Canada: PHIPA and provincial health laws, PIPEDA. United Kingdom: UK GDPR. Europe: GDPR, the European Health Data Space regulation. |
| Health networks and national systems | Connections the hospital may need. | **Connection scoped with you** | India: ABDM. UAE: Malaffi, Salama and NABIDH, Riayati. Others as customers need them. |
| Audited attestations | A third party issues a certificate or report. | **Planned**, then **In progress**, then **Certified** | ISO 27001, SOC 2 Type 2, ABDM certification (India), UK Data Security and Protection Toolkit and Cyber Essentials, HITRUST (only if you choose it, see section 9). |

Each country list adds one plain line on what the deployment does, for example "Hosting follows your country's rules" and "A data processing agreement or BAA is part of your contract". The attestation labels change when the work starts and when the certificate is issued. They are set in one data file, so a change shows on every page at once.

**Rules for the section**
1. Show every item. Nothing is left out for being unfinished, which answers the marketing need.
2. Use the true label for each. Do not write "certified" or "compliant", and do not show a badge or logo, for an attestation that has not been issued. Hospital security reviews ask for the certificate or report, and a badge without one is a false claim, against the voice rules.
3. HIPAA, GDPR, DPDP and similar are laws, not certificates. There is no "HIPAA certified" status. Say "deployments follow HIPAA, with a business associate agreement".
4. Settings are not claims: no two step verification line, since the app does not enforce it, and nothing that implies a setting makes a hospital compliant. The app says the same.
5. Stay consistent with the main page's Privacy & security card and Digital health ecosystems card, reworded as in answer 3.

**What must happen before a deployment, not at it**
- **In country hosting** has to exist before go live in the UAE, and wherever local law requires it. It cannot be added after.
- **ABDM certification** goes through the National Health Authority before production exchange of health records. Until then the work is sandbox testing.
- **ISO 27001 and SOC 2 Type 2** are audits of EVOQ itself and usually take months (SOC 2 Type 2 needs an observation period). Hospitals ask for them in the security review before they sign, so they cannot wait for the first deployment.
- **Agreements** (a data processing agreement under GDPR and DPDP, a BAA for the US) are signed with each customer contract.
- **The hospital stays responsible** for its own legal duties as the data owner. EVOQ follows the rules as the service provider. The page should not say EVOQ makes a hospital compliant.

**Draft lines** (to check against the copy rules and the facts before use)
- Integration: "Connecting to your hospital system is a project we scope with you. We use the standards it supports, such as APIs, HL7 and FHIR."
- Data: "Your hospital system stays the record. What moves between it and EVOQ, and in which direction, is agreed for your project and follows the privacy rules that apply to you."
- Call centre, partners and insurers: "We connect to your call centre, your referral partners and your insurer systems as part of the project."
- Channels: "Reminders and campaigns go out by email, SMS and WhatsApp, through your own provider."
- Privacy: "Access follows the roles you set. Sensitive changes, refunds, permissions and AI actions are written to an audit log. Privacy and data protection follow the rules of the country where you run EVOQ."
- Hosting: "For each deployment, hosting follows the rules of the country where you run EVOQ, and we agree the details with you."

**FAQ for hospital teams** (questions only, answers once facts are confirmed)
Does EVOQ replace our hospital system? How does it connect? What data moves, and who can see it? Where is our data hosted? How is patient data protected, and which rules do you support? Can we start with one department? How are several locations handled? Which channels do reminders use? Can you connect to our call centre and insurer systems?

## 8. Facts still needed from you

| # | Item | Status |
|---|---|---|
| 1 | Regions of the first hospital customers | Answered: India, US, Canada, UK, UAE and the GCC, Europe. |
| 2 | Certifications | Answered: show all, matched to the customer countries. Start dates and target dates for each attestation are still needed, to set the labels. |
| 3 | ABDM | Answered: intends to certify. |
| 4 | Diagnostic centre coverage | Answered: looks good. |
| 5 | Roles by location | Resolved by the app check: not supported today. |
| 6 | Call centre, referral partners, insurer desk | Answered: connected to the customer's systems as a project. |
| 7 | Hosting regions | Answered in principle: hosting follows each country's rules at deployment. Which regions are ready first (the UAE needs in country hosting before go live) is still needed. |
| 8 | Data processing agreement (GDPR, DPDP) and BAA | Answered in principle: agreements follow the country's rules. Confirm that EVOQ has the templates ready for the first customer. |
| 9 | Analytics by location (not checked in this round) | **Open.** The Clinics group page says "Analytics: by location". |
| 10 | Whether "EVOQ connects to it" on the main page is accurate as project work, and if it stays | **To confirm** the rewording in answer 3. |

## 9. Decisions

1. Types: option A, three tabs with no dropdown (recommended), or add a role choice now (B)?
2. Keep the three tab names (Hospitals and networks, Diagnostic centres, Multi location groups), with the covered settings as text under the first?
3. Labels: Deployment follows, Connection scoped with you, and Planned, In progress or Certified, as in the table above?
3a. Do you want HITRUST on the list? It is mostly a US request and heavy to obtain. If not, leave it off.
3b. Which attestation starts first? ISO 27001 is the usual first step, and some US hospitals accept it in place of SOC 2.
4. Add "roles by location" and "reports by location" to the product list for multi location groups?
5. Reword the main page's Digital health ecosystems line as in answer 3.

## 10. Build steps after approval

1. Close items 7 to 10 in section 8. Write the copy, run the copywriting checks on every line, and show the set of titles.
2. Rebuild `HnHospitals` on the Clinics page pattern (tabs, hero card, solution cards, app screens), driven by one data file per type. `HOSPITAL_SETTINGS` stays the single list for the header menu and the tabs.
3. Add a Security and privacy section and a FAQ, with only the statements the rules above allow.
4. Add hospital wording to the screen themes only where a sample word conflicts.
5. Check at 1440, 1024, 768 and 375 wide, keyboard use, reduced motion and text wrapping. `tsc`, lint, build. Commit and push to master when asked.

## Sources

Read: [Luma Health](https://www.lumahealth.io) and its [Patient Success Platform page](https://go.lumahealth.io/patient-success-platform/); [Kyruus Health](https://www.kyruushealth.com); [Salesforce Health Cloud](https://www.salesforce.com/healthcare-life-sciences/health-cloud/); [CipherHealth platform](https://cipherhealth.com/platform/) and [EHR integrations](https://cipherhealth.com/epic-integration/); [LeadSquared healthcare](https://www.leadsquared.com/healthcare); [Zoho healthcare CRM](https://www.zoho.com/healthcare/healthcare-crm.html); [TeleCRM healthcare CRM](https://telecrm.in/healthcare-crm).

Added in the second round (search results, not read in full): [MoHFW clinical establishments classification](https://clinicalestablishments.mohfw.gov.in/sites/default/files/2023-06/650_1.pdf); [ABDM HIP and HIU guidelines](https://abdm.gov.in:8081/uploads/HIP_HIU_Guidelines_f85df336ec.pdf); [FHIR Implementation Guide for ABDM](https://nrces.in/ndhm/fhir/r4/index.html); [KPMG on the DPDP Act and Rules in healthcare](https://kpmg.com/in/en/insights/2025/12/the-privacy-prescription-impact-of-dpdp-act-and-rules-in-healthcare-and-life-sciences-sector.html); [Hogan Lovells on the DPDP Act coming into force](https://www.hoganlovells.com/en/publications/indias-digital-personal-data-protection-act-2023-brought-into-force-); [CrelioHealth diagnostic lab platform](https://creliohealth.com/lims/diagnostic-lab/medical-diagnostic-software); [Indiana vendor management guidance](https://www.in.gov/cybersecurity/government/best-practices-standards-and-resources/healthcare-vendor-management-guidance-helps-ensure-patient-safety-information-security/); [Royal Brompton and Harefield on Salesforce](https://www.salesforce.com/uk/customer-stories/royal-brompton-and-harefield-hospitals/).

Region rules (second search round, results not read in full): [Latham on the UAE health data law](https://lw.com/thoughtLeadership/lw-new-uae-law-regulates-healthcare-data); [UAE Federal Law No. 2 of 2019](https://elaws.moj.gov.ae/UAE-MOJ_LC-En/00_Health/UAE-LC-En_2019-02-06_00002_Kait.html?val=EL1); [Baker McKenzie on Abu Dhabi DoH data localization](https://insightplus.bakermckenzie.com/bm/data-technology/uae-abu-dhabi-department-of-health-requires-licensed-entities-to-comply-with-strict-data-localization-requirements); [King & Spalding on Saudi PDPL transfers](https://www.kslaw.com/insights/articles/international-personal-data-transfers-under-saudi-arabias-data-protection-law); [Ontario IPC on PHIPA](https://ipc.on.ca/en/media/3081/download); [Privacy Commissioner of Canada on provincial laws](https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/the-personal-information-protection-and-electronic-documents-act-pipeda/legislation-related-to-pipeda/provincial-legislation-deemed-substantially-similar-to-pipeda/); [UK Cyber Essentials for suppliers (PPN 014)](https://www.gov.uk/government/publications/ppn-014-cyber-essentials-scheme/ppn-014-cyber-essentials-scheme-html); [European Health Data Space regulation](https://health.ec.europa.eu/ehealth-digital-health-and-care/european-health-data-space-regulation-ehds_en).

Seen in search results only (first round): [Novari Health with Epic](https://www.newswire.ca/news-releases/novari-health-s-integration-with-epic-improves-referral-amp-central-intake-systems-809304791.html); [Innovaccer referral management](https://innovaccer.com/ai-referral-management); [Sangam CRM](https://sangamcrm.com/?p=16179); [healthcare CRM comparison](https://www.softwareadvice.com/crm/healthcare-crm-comparison/); [Forrester on healthcare CRMs](https://www.forrester.com/blogs/healthcare-crms-are-the-key-to-unlocking-the-digital-front-door-takeaways-from-the-wave).
