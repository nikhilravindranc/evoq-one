# Agents plan: One EVI, zero personas, calm autonomy

Status: PLAN ONLY. Nothing below is built yet.
Builds on: `docs/no-character-plan.md` (done and pushed: characters removed, EVI is the EVOQ AI symbol).

## 1. The model

One intelligence layer, EVI, in two modes:

| Mode | When | What the user sees |
| --- | --- | --- |
| **Interactive EVI** | A person is working | One command bar. Ask, get one Plan Card, approve |
| **Background agents** | Nobody is asking (overnight, high volume, event driven) | Nothing, until an exception needs a person. Then one Plan Card in the EVI Action Queue |

Users never chat with several agents, never see an avatar, never choose which bot to use.

## 2. Change from the last pass (needs your OK)

The last pass removed the word "agent" from public copy. This brief brings it back, in one narrow way:

- **"Agent" is allowed only for silent background jobs**, always named by the job (SLA Delay Monitor, Overnight Invoice
  Matcher, Waitlist Backfill, Lead Router), never a person, face or persona.
- **Interactive work stays "EVI" and "plan"**. No "agent" in the Ask, Plan, Approve flow.
- Admin pages (Agent Studio) use "agent" freely.

## 3. Identity rules

| Element | Rule |
| --- | --- |
| EVI | The EVOQ AI symbol only. No face, no sparkles or purple glow theatre |
| Agents | No avatars. Monochrome function icon plus a status dot: Active, Paused, Needs review |
| Names | Job based: SLA Delay Monitor, Overnight Invoice Matcher, Waitlist Backfill, Lead Router. Never a human name |
| Look | Real UI: diffs, status pills, source citations, approve buttons |
| Pitch | "Put repetitive work on autopilot. Review only what matters." Not "hire AI employees" |

## 4. The three surfaces (the only places AI appears)

1. **EVI Command Bar** (Ctrl/Cmd + K, or a top-bar trigger). The user types a cross-app goal once and gets one Plan Card.
2. **EVI Action Queue and Morning Digest.** Background agents run silently and log receipts. Exceptions and finished batches
   arrive as one Plan Card tagged only by job name ("From: Overnight Invoice Matcher").
3. **Admin Agent Studio** (Ops/IT only, inside settings, EVOQ CTRL): browse prebuilt agents, set permissions and hard
   limits, and move each agent along the Earned Autonomy Dial.

### The Plan Card (shared across every app)

Five blocks: Intent line, Action diff with checkboxes, Source citations, Risk tag (Internal / External message /
Financial), Decision bar (Approve and execute, Edit, Dismiss). After approval it becomes a receipt with one click Undo.

### Earned Autonomy Dial (per agent)

1. **Draft mode** (default): the agent stages Plan Cards, a person signs off.
2. **Guardrailed auto-run**: unlocked by the admin once approval accuracy passes 95%, only inside set limits
   (for example auto-post matched invoices under $1,000).
3. **Autonomous with circuit breakers**: 24/7 runs; error or volume spikes pause the agent and alert an admin.

External messages, money and clinical or payroll data stay human-approved unless an admin explicitly sets a limit.

## 5. Agent roster for the site (job named, one or two per area)

| Area | Agent (job name) | What it does |
| --- | --- | --- |
| ServiceOps | SLA Delay Monitor | Spots clustered delays, recalculates routes, sends approved ETA updates, escalates one card |
| Healthcare | Waitlist Backfill | Fills overnight cancellations from the waitlist, drafts invites for review |
| Finance | Overnight Invoice Matcher | Matches vendor bills to POs, stages matches, flags variances |
| CRM | Lead Router | Enriches and routes inbound leads |
| Sales (interactive, not an agent) | EVI: close deal, plan kickoff, draft work order | Cross-app Plan Card from the command bar |

Existing outcome names from the last pass (Quote Follow-up, Dispatch Recovery, Invoice Collection and so on) stay as
Plan Card titles for interactive work, or map onto the agents above where they are really background jobs
(Dispatch Recovery becomes part of SLA Delay Monitor; Invoice Collection stays interactive).

## 6. Website changes (evoq.one in this repo)

| Where | Change |
| --- | --- |
| Home hero headline and text (`components/hero/heroCopy.ts`) | "Run your operations from one workspace. EVI handles the work across your apps, on demand when you ask and automatically in the background when you are busy." |
| Home hero overview (`OverviewCastCharactersStory.tsx`) | Keep the single plan card; add a second beat: a Morning Digest card ("412 invoices matched, 4 cancellations filled, 8 exceptions ready") |
| New home section, two column showcase (replaces or follows `SectionPlatform`/`AiSequence`) | Left "When you are working (EVI)": 6 tabs collapse into one Plan Card. Right "While you are away": Morning Digest with only exceptions surfaced. Real UI only |
| EVI context section (`SectionWorkContext.tsx`) | Keep as is (already static) |
| New trust section "Autonomy you earn, never forced" | The Draft, Guardrailed, Autonomous dial UI plus RBAC inheritance, one click Undo, audit trail, no training on customer data |
| Industry tab bar (CRM, ServiceOps, Healthcare, Finance) | Same card frame, swap the Plan Card and Digest per tab. Could replace the hero tab stories |
| EVOQ AI page (`EvoqAIPage.tsx`, `product-configs.ts`) | Reorganise around the three surfaces and the dial; show the Action Queue and Agent Studio screens |
| Product pages (CRM, ServiceOps, Bookings, Sync, Healthcare) | One "EVI plus agent" block each using that area's job named agent and a Plan Card |
| Topbar AI sub label (`Topbar.tsx`) | "Assistant · Plans" becomes "EVI · Background agents" |
| `lib/seo.tsx`, legal copy | Align wording; legal text goes to you for sign-off |

## 7. Product UX (outside this website repo)

The brief also needs real product work. It is listed so the site does not promise what does not exist yet.

1. Command bar, Plan Card component library, execution receipts with Undo, one Action Queue (weeks 2 to 5).
2. First background agents in draft mode, one or two per vertical (weeks 4 to 8).
3. Admin Agent Studio, the autonomy dial, circuit breakers, outcome scoreboard (weeks 8 to 12).

Marketing claims on the site must match what has shipped (the PDF notes FTC "AI washing" cases against B2B claims).
Until the Studio and auto-run ship, label those screens "Coming" or show them as roadmap.

## 8. Phases for this repo

1. **Identity and copy** (days): hero text, Topbar label, SEO, agent naming rules. Small.
2. **Shared Plan Card and Morning Digest components** for the site: one `PlanCard` and one `Digest` used everywhere,
   replacing the per page versions.
3. **Home page**: two column showcase, trust section, industry tab bar, hero digest beat.
4. **EVOQ AI page** rebuilt around the three surfaces; Agent Studio and Action Queue mock screens.
5. **Product pages**: one agent block each.
6. Lint, build, browser check at desktop and mobile; commit and push.

## 9. Decisions (all answered)

1. "Agent" returns for background jobs only. Yes.
2. Roster in section 5 is right. Yes.
3. Action Queue, Studio, autonomy dial and Cmd+K are shown as product features; they ship as required.
4. Hero tabs: KEEP the six hero tabs (they are by business area). The industry tab bar (CRM, ServiceOps, Healthcare, Finance)
   is a different axis, so it lives in a new section lower on the page instead of replacing them.
5. Screens are drawn as code, like the existing mocks. Real screenshots can replace them later.
6. All numbers and names are placeholders, labelled "Sample data" on the page.

## 10. Built so far

- Shared components in `components/evi/`: `PlanCard`, `Digest`, `AgentRows`, `AutonomyDial`, `ProductAgentBlock`, sample data in `eviData.ts`.
- Home: `SectionEviModes` (two ways to work, industry tabs) after the EVI context section; `SectionAutonomy` (Agent Studio, "Autonomy you earn").
- EVOQ AI page: `AiThreeSurfaces` (three places AI appears, plus "A day with EVI").
- Product pages: one agent block each on CRM (Lead Router), ServiceOps (SLA Delay Monitor), Billing (Overnight Invoice Matcher), Healthcare (Waitlist Backfill).
- Copy: hero headline, Topbar label, SEO.
