"use client";

import type { ReactNode } from "react";
import { Ico, type IconName } from "./HnIcons";
import { Head } from "./HnUi";
import { HnListShowcase } from "./HnListShowcase";
import { AnalyticsScreen, TodayScreen } from "./HnScreens";
import { BillingScreen, CampaignsScreen, EnquiriesBoardScreen } from "./HnScreensMore";

/* The Solutions section on the main page (docs/healthcare-landing-plan.md, section 4): five solutions, each paired with the app screen for it. The
   section uses the list-and-screen UI (HnListShowcase): the list on the left, the chosen solution's screen on the right with two floating cards.
   The feature section further down uses the tab-and-card UI, so the two sections look different. Solutions are named here; products are not (we
   sell solutions, not apps). The five tab lines are the approved wording. */

const SOLUTIONS: { tab: string; ic: IconName; line: string; chip: string; card: { face?: string; t: string; s: string }; screen: () => ReactNode }[] = [
  {
    tab: "Patient Relationships", ic: "message", line: "Enquiries, referrals and follow ups, with a named owner.",
    chip: "12 follow-ups overdue", card: { t: "23% enquiry to appointment", s: "48 enquiries, last 90 days" },
    screen: () => <EnquiriesBoardScreen />,
  },
  {
    tab: "Practice Operations", ic: "clock", line: "Provider schedules, appointments and visit details.",
    chip: "Dr. Rao is free from 11:30 AM to 1:30 PM", card: { face: "sarah", t: "Sarah Johnson", s: "Waiting 12 min" },
    screen: () => <TodayScreen />,
  },
  {
    tab: "Patient Engagement", ic: "bell", line: "Email and SMS to patient segments.",
    chip: "Only people who agreed to marketing", card: { t: "14 left out", s: "No marketing consent recorded" },
    screen: () => <CampaignsScreen />,
  },
  {
    tab: "Patient Access & Payments", ic: "card", line: "Online booking, invoices and payments.",
    chip: "7 services people can book", card: { t: "Add to your website", s: "Paste a short snippet" },
    screen: () => <BillingScreen />,
  },
  {
    tab: "Growth and Insights", ic: "chart", line: "See where enquiries come from and how many become appointments.",
    chip: "38 enquiries in 30 days", card: { t: "Campaign enquiries", s: "4 of 7 booked, 57%" },
    screen: () => <AnalyticsScreen />,
  },
];

/* the five approved solution lines, by name, for the clinic type pages */
export const SOLUTION_LINE: Record<string, string> = Object.fromEntries(SOLUTIONS.map((d) => [d.tab, d.line]));

export function HnSolutionsTabs() {
  return (
    <HnListShowcase
      id="solutions"
      ariaLabel="Solutions"
      outcomes
      compact
      head={<Head title="Solutions for the patient relationship, the practice and its growth." sub="Use them together as a platform, or separately." />}
      items={SOLUTIONS.map((d) => ({ tab: d.tab, desc: d.line, icon: <Ico n={d.ic} size={20} />, chip: d.chip, card: d.card, screen: d.screen }))}
    />
  );
}
