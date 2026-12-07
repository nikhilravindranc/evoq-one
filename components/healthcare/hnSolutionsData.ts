import type { IconName } from "./HnIcons";

/* The five Healthcare solutions in plain words, the same for clinics and hospitals. The main page shows them as cards (HnSolutionsCommon); the Clinics
   page shows each with its app screen (HnSolutionsTabs). The five names and lines are the approved wording. */

export const COMMON_SOLUTIONS: { tab: string; ic: IconName; line: string; points: string[] }[] = [
  {
    tab: "Patient Relationships", ic: "message", line: "Enquiries, referrals and follow ups, with a named owner.",
    points: ["Enquiries from any source in a list, board or flow", "Status from new to appointment booked", "Follow ups with a named owner"],
  },
  {
    tab: "Practice Operations", ic: "clock", line: "Provider schedules, appointments and visit details.",
    points: ["Day, week and provider views", "Patient flow from scheduled to completed", "Visit details on the patient record"],
  },
  {
    tab: "Patient Engagement", ic: "bell", line: "Email and SMS to patient segments.",
    points: ["Campaigns by audience", "See who is eligible before you schedule", "Sent only to people who agreed to hear from you"],
  },
  {
    tab: "Patient Access & Payments", ic: "card", line: "Online booking, invoices and payments.",
    points: ["A booking page with your services and rules", "Bookings appear in the calendar", "Invoices with payments and balances recorded"],
  },
  {
    tab: "Growth and Insights", ic: "chart", line: "See where enquiries come from and how many become appointments.",
    points: ["Reports for the practice, patients and acquisition", "Enquiry to appointment conversion by source", "Filters for date range and location"],
  },
];
