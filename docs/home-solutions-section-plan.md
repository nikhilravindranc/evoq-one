# Home page Solutions section: final plan

Status: plan for approval. Nothing here is built yet. This replaces the earlier draft, which wrongly treated only Healthcare as updated.

Scope: the Solutions section on the EVOQ home page (`components/sections/SectionSolutions.tsx`, `solutionsData.ts`, `SolutionScreens.tsx`,
`SolutionDash.tsx`, `SolutionApps.tsx`) and the other places on the site that describe the six industry solutions.

## 1. What changed on the solution pages

The home section was built on 2026-11-13 around the apps: each tab says "an app for each part of the journey" and lists the apps it uses.
The six solution pages were reworked after that, on 2026-11-23 to 12-03, around solutions: a title that states the outcome, then the
type of business, then the solutions for that type, with the apps shown as "Powered by".

| Industry (page) | Page title now | Types of business on the page | Solutions on the page | Page palette |
|---|---|---|---|---|
| Healthcare | Healthcare, human-centric. Care, connected. | For clinics (16 views), For hospitals | Patient Relationships, Practice Operations, Patient Engagement, Patient Access & Payments, Growth and Insights | navy `#31465A`, blue `#2064B6`, cyan `#18B8D1` |
| Manufacturing | Consistent quotes, clear delivery commitments, service that follows the product. | 9 segments (industrial, equipment, fabrication, electrical and electronics, labels and components, furniture, building products, medical devices, other configurable) | Enquiries and customer relationships, Configuration and quotes, Orders and invoicing, Production and delivery, Stock and supply, Installation and service, Customer support, Plant and field teams, Connected to your systems | graphite `#1F2933`, slate |
| Construction, Engineering & Real Estate | Enquiries followed up, projects coordinated, properties maintained. | Construction companies and contractors, Engineering firms, Real estate agencies and brokers, Developers and builders, Property operations | 5 to 8 solution cards per tab (Project coordination, Tender and client enquiries, Quotes for configured work, Site requests and snags and so on) | terracotta `#B4533C`, clay `#7C2D1F` |
| Field Service, Facilities & Maintenance | Service requests logged, work assigned, sites and equipment maintained. | Field service, Facilities management, Equipment and asset maintenance | Service requests, Online booking of service visits, Estimate dispatch and visit, Site requests, Assets and service history and more | navy `#0F3D75`, blue `#1777F0` |
| Hospitality, Travel & F&B | Reservations confirmed, guest requests tracked, returning guests recognised. | Hotels & resorts, Restaurants & cafés, Travel & tour operators | Solution cards per type (hotels: Guest relationships, Space & appointment bookings, Events & groups, Guest requests, Property upkeep, Stock & supplies and more) | evergreen `#064E3B`, botanical `#2F6B4F`, cream |
| Financial Services | Client enquiries answered, service requests tracked, relationships kept current. | Banking & lending, Insurance & brokerages, Wealth management & financial advisory | Four named points per type (banking: Customer relationships, Service requests, Internal coordination, Customer engagement) | navy `#0B2D4F`, serif type |

## 2. Where the home section no longer matches

| Part of the home section | Today | Problem |
|---|---|---|
| Section title and line | "Industry solutions, built from the apps your teams use." and "...to see which apps are included and what each covers." | App led. The pages are solution led. |
| Tab headline and description | Written from the app list ("An app for each part of the stay", "Each team works in its own app") | Does not say what the page's title says. Healthcare says "Seven apps", a count. |
| "Apps in this solution" chips and the board rows | Rows are apps (CRM, Desk, Billing and so on) with a status | Should be the solutions people choose on the page. The apps move to a small "Powered by" tag. |
| Healthcare apps | Booking Engine, Surveys and Loyalty are listed | The new Healthcare pages list CRM, Practice Management, Campaigns, Bookings and Billing. |
| Tab colours | Healthcare teal `#0F766E`, Manufacturing blue `#2563EB`, Finance teal `#1B7F8C`, Hospitality `#14532D` | The pages use the palettes above. Only Construction (`#B4533C`) and Field service (`#1777F0`) match. |
| Buttons | One "Explore ..." button per tab | Healthcare now has two destinations (For clinics, For hospitals). |
| No way to see the types of business | Not shown | Every page opens with a choice of business type. The home tab should show that choice. |
| Tab order | Healthcare, Manufacturing, Hospitality, Field service, Finance, Construction | The footer, site menu and `/solutions` use Healthcare, Manufacturing, Construction, Field service, Hospitality, Financial services. |
| "All industries" tab | "EVOQ has solutions for six industries." | A count. |
| Cards on `/solutions` and `/industries`, and the Topbar sub lines | Older generic copy ("Support service operations, work orders... with relevant EVOQ products") | Older than the pages they open. |

## 3. Proposed structure of each tab

Each tab keeps the layout (copy on the left, animated board on the right) and changes what it says and shows.

1. **Name and title.** The title is the page's own title, split into a lead and an accent at the first comma, so the home tab and its page say the
   same thing. Healthcare uses a plain outcome line to be written, because its page title is a tagline.
2. **One description sentence** that says who the solutions are for and what they cover, in the page's words.
3. **"Choose your type"** chips: the types of business from the page (clinics and hospitals; the segments; the buyer tabs), as links where the
   page can open on that type, plain text where it cannot.
4. **"Solutions"** list: three to four of the page's own solution names, each with its app logo as a small "Powered by" tag. This replaces the
   "Apps in this solution" chips.
5. **Board on the right.** Rows are those solution names. Each keeps the status and the EVI step it has now, so the animation and loop stay.
6. **Buttons.** One page button per tab. Healthcare has "For clinics" and "For hospitals".
7. **Colour.** Each tab takes its page's main colour and soft tint.

## 4. Other changes in the same pass

- Section title and line rewritten solution first, then run through the copywriting checks.
- Tab order matches the footer, menu and `/solutions`.
- "All industries" tab loses the count.
- `/solutions` industry cards and `/industries` featured cards: body copy matches each page's title.
- Topbar Solutions sub lines match.
- Healthcare card on the EVOQ AI page: check text and link.

## 5. Decisions needed

1. **Title.** Use each page's own title as the tab title (recommended), or write shorter home titles?
2. **Type chips.** Link each chip to its type on the page (needs the pages to open on a type from the address), or show them as plain text for now?
3. **Board rows.** Rows become solution names, with the app as a small tag (recommended), or keep app rows and add the solutions list only on the left?

## 6. Build and check steps

1. Read each page's solution names and apps once more at build time, and write them into `solutionsData.ts` from the page data, not from memory.
2. Update `SectionSolutions.tsx` (chips, solutions list, buttons), `SolutionApps.tsx`, `SolutionDash.tsx`, `SolutionScreens.tsx` (rows and names).
3. Run the copywriting checks on every new line and list each title checked.
4. Check each tab at 1440, 1024, 768 and 375 widths, tab label wrapping (`TAB_W`), keyboard use, reduced motion and the autoplay loop.
5. `tsc`, lint on changed files, `npm run build`. Commit and push to master when asked.

Not checked in this plan: the full text of each page below the title. Step 1 of the build covers it.
