import type { PlanCardData } from "./PlanCard";
import type { DigestData } from "./Digest";
import type { AgentRow } from "./AgentRows";

/* Sample content for the home page industry tabs and the EVOQ AI page. All names and numbers are placeholders. */
export type IndustryKey = "crm" | "serviceops" | "healthcare" | "finance";
export type Industry = {
  key: IndustryKey; label: string; ask: string; plan: PlanCardData; digest: DigestData; agent: AgentRow;
};

export const INDUSTRIES: Industry[] = [
  {
    key: "crm", label: "CRM",
    ask: "Close Meridian Foods as Won, schedule the onboarding kickoff and draft the service work order.",
    plan: {
      intent: "Close Meridian Foods as Won and set up onboarding",
      steps: [
        { text: "Move deal to Won", note: "Meridian Foods · $24,000", source: "CRM deal" },
        { text: "Schedule kickoff call", note: "Thursday 10:00 with the customer", source: "Calendar" },
        { text: "Draft the service work order", note: "Installation, 2 technicians", source: "ServiceOps" },
      ],
      risk: "Internal",
    },
    digest: {
      title: "This morning", when: "8:45 AM",
      stats: [{ n: "36", label: "leads enriched and routed" }, { n: "5", label: "follow-ups drafted" }, { n: "2", label: "need review", warn: true }],
      exceptions: [
        { text: "Lead from Northgate Logistics matches two accounts", note: "Pick the right owner", from: "Lead Router" },
        { text: "Deal Vertex Retail has been idle 9 days", note: "Follow-up drafted", from: "Lead Router" },
      ],
    },
    agent: { name: "Lead Router", does: "Enriches inbound leads and routes them to the right owner", status: "Active" },
  },
  {
    key: "serviceops", label: "ServiceOps",
    ask: "Heavy rain is delaying three technicians. What needs to move?",
    plan: {
      from: "SLA Delay Monitor",
      intent: "Three jobs will miss their window. Reassign the Gold SLA job and notify the rest.",
      steps: [
        { text: "Reassign Job 4821 to Sam", note: "Gold SLA, 4 hour response", source: "ServiceOps" },
        { text: "Send 10 minute ETA updates to 2 customers", note: "Within the approved template", source: "Policy" },
        { text: "Reserve compressor valve", note: "3 in stock", source: "Inventory" },
      ],
      risk: "External message",
    },
    digest: {
      title: "Today so far", when: "1:15 PM",
      stats: [{ n: "40", label: "technician routes recalculated" }, { n: "2", label: "ETA updates sent automatically" }, { n: "1", label: "needs review", warn: true }],
      exceptions: [{ text: "Hospital account needs a reassignment", note: "Gold SLA at risk", from: "SLA Delay Monitor" }],
    },
    agent: { name: "SLA Delay Monitor", does: "Watches schedules and flags jobs likely to miss their window", status: "Active" },
  },
  {
    key: "healthcare", label: "Healthcare",
    ask: "Who can take the 10:00 slot that was cancelled?",
    plan: {
      from: "Waitlist Backfill",
      intent: "The 10:00 appointment was cancelled. Three waitlist patients match.",
      steps: [
        { text: "Invite Priya S. (most urgent)", note: "Coverage verified", source: "Patient record" },
        { text: "Invite Daniel R. if no reply in 15 minutes", note: "Second on the list", source: "Waitlist" },
        { text: "Draft invitation messages", note: "No clinical detail in the message", source: "Template" },
      ],
      risk: "External message",
    },
    digest: {
      title: "Overnight", when: "7:00 AM",
      stats: [{ n: "4", label: "cancellations filled" }, { n: "9", label: "recall invitations sent" }, { n: "3", label: "need review", warn: true }],
      exceptions: [{ text: "Two patients matched the same slot", note: "Choose who gets the invitation", from: "Waitlist Backfill" }],
    },
    agent: { name: "Waitlist Backfill", does: "Fills cancelled slots from the waitlist, drafts invitations for review", status: "Needs review" },
  },
  {
    key: "finance", label: "Finance",
    ask: "Reconcile this month's vendor invoices and flag variances over $500.",
    plan: {
      from: "Overnight Invoice Matcher",
      intent: "412 invoices matched to purchase orders. 8 need a decision.",
      steps: [
        { text: "Post 412 matched invoices", note: "All within tolerance", source: "Billing" },
        { text: "Hold 6 invoices with variances over $500", note: "Each cited to the PO line", source: "Purchase orders" },
        { text: "Draft 2 vendor inquiry emails", note: "Missing delivery confirmation", source: "Inventory" },
      ],
      risk: "Financial",
    },
    digest: {
      title: "This morning", when: "8:45 AM",
      stats: [{ n: "412", label: "invoices matched and staged" }, { n: "4", label: "overdue reminders drafted" }, { n: "8", label: "exceptions to review", warn: true }],
      exceptions: [{ text: "6 invoices have variances over $500", note: "Cited to PO lines", from: "Overnight Invoice Matcher" }, { text: "2 vendors need a delivery confirmation", note: "Emails drafted", from: "Overnight Invoice Matcher" }],
    },
    agent: { name: "Overnight Invoice Matcher", does: "Matches vendor bills to purchase orders and stages the result", status: "Active" },
  },
];

export const AGENT_ROSTER: AgentRow[] = INDUSTRIES.map((i) => i.agent);
