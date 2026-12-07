"use client";

import type { ReactNode } from "react";
import { EnquiriesFlowScreen } from "./HnScreens";
import { AskEviScreen, CalendarScreen, CampaignAudienceScreen, ConversionScreen, FollowUpsScreen, OnlineBookingScreen, PatientRecordScreen } from "./HnScreensMore";
import { Ico, type IconName } from "./HnIcons";
import { HnCarouselShowcase } from "./HnCarouselShowcase";
import { SOLUTION_BACKDROPS } from "./hnImages";

/* The feature section (docs/healthcare-landing-plan.md, section 4): the eight features, all from the EVOQ demo app, AI last. The section uses the
   tab-and-card UI (HnCarouselShowcase): a row of tabs and one wide card per feature that slides sideways, with the text on the left and the app screen
   on a photograph on the right. The Solutions section above uses the list-and-screen UI, so the two sections look different. EVI is described as the
   app describes it: it surfaces items for review and never changes a record until a person approves it. */

export type Feature = { tab: string; title: string; desc: string; points: string[]; chip: string; card: { face?: string; t: string; s: string }; screen: () => ReactNode };

export const FEATURES: Feature[] = [
  {
    tab: "Calendar", title: "Calendar", desc: "Schedule providers and rooms side by side, and track patients from arrival to completion.",
    points: ["Day, week and month views", "Providers and rooms side by side", "Patient flow from scheduled to completed", "Gaps, cancellations and no shows flagged for review"],
    chip: "Dr. Rao is free from 11:30 AM to 1:30 PM", card: { face: "sarah", t: "Sarah Johnson", s: "Waiting 12 min" }, screen: () => <CalendarScreen />,
  },
  {
    tab: "Online booking", title: "Online booking", desc: "Let patients book themselves from a page on your website, with times that follow your rules.",
    points: ["Services and the providers who offer them", "Times follow working hours, provider days and time off", "Notice needed and how far ahead people can book", "Bookings appear in Calendar and Patients like any appointment"],
    chip: "7 services people can book", card: { t: "Add to your website", s: "Paste a short snippet" }, screen: () => <OnlineBookingScreen />,
  },
  {
    tab: "Patient records", title: "Patient records", desc: "The visit history, notes, consent, photos and treatment plan sit together on the patient's record.",
    points: ["Alerts and medical information on file", "Signed consent and forms", "Treatment plans with the steps completed", "Clinical notes written inside the visit"],
    chip: "Signed consent on file", card: { t: "Treatment plan", s: "3 of 6 steps completed" }, screen: () => <PatientRecordScreen />,
  },
  {
    tab: "Enquiries", title: "Enquiries", desc: "Record enquiries from any source with a status, an owner and a next follow up date.",
    points: ["Website form, phone, walk in, referral, social media, campaign and online booking", "List, board and flow views", "Status from new to appointment booked", "Overdue follow ups flagged in the list"],
    chip: "12 follow-ups overdue", card: { t: "23% enquiry to appointment", s: "48 enquiries, last 90 days" }, screen: () => <EnquiriesFlowScreen />,
  },
  {
    tab: "Follow ups", title: "Follow ups", desc: "Assign overdue and upcoming follow ups, and close them out from a list.",
    points: ["Due today, overdue, upcoming and completed", "Post-treatment, routine review, treatment continuation and recall", "Assigned to a team member", "Open the patient, schedule an appointment or mark complete"],
    chip: "Assigned to Dr. Rao, Tom Reyes and Dr. Patel", card: { t: "3 due today", s: "2 overdue, 5 upcoming" }, screen: () => <FollowUpsScreen />,
  },
  {
    tab: "Campaigns", title: "Campaigns", desc: "Plan email and SMS campaigns, and check who is eligible before you schedule.",
    points: ["Audience filters with an eligibility preview", "Campaigns go to people who agreed to hear from you", "Drafts, scheduled and run states", "Messages sent through your own email and SMS provider"],
    chip: "Only people who agreed to marketing", card: { t: "14 left out", s: "No marketing consent recorded" }, screen: () => <CampaignAudienceScreen />,
  },
  {
    tab: "Analytics", title: "Analytics", desc: "Reports that answer a question, with a note under the figure on how it is worked out.",
    points: ["Clinic, patients, acquisition, services, capacity and financials", "Enquiry to appointment conversion by source, service and campaign", "Date range and location filters", "Nothing shown that the records cannot support"],
    chip: "38 enquiries in 30 days", card: { t: "Campaign enquiries", s: "4 of 7 booked, 57%" }, screen: () => <ConversionScreen />,
  },
  {
    tab: "AI", title: "AI", desc: "Ask EVI about today's schedule, waiting patients and follow ups, and let EVI surface items for your team to review.",
    points: ["Ask EVI summarizes documented records and does not diagnose or recommend treatment", "Six EVI plans: Follow up, Appointment, Recall, Visit Preparation, No show and Practice Insights", "EVI surfaces items for review", "Nothing changes until a person approves it"],
    chip: "Documented facts", card: { t: "6 EVI plans enabled", s: "Surface items for review" }, screen: () => <AskEviScreen />,
  },
];

const SPARK = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z" /><path d="M18 15l.8 2.2L21 18l-2.2.8L18 21l-.8-2.2L15 18l2.2-.8z" /></svg>
);
const ICON: Record<string, IconName | "spark"> = { Calendar: "calendar", "Online booking": "clock", "Patient records": "visit", Enquiries: "message", "Follow ups": "refresh", Campaigns: "bell", Analytics: "chart", AI: "spark" };

export function HnFeatures() {
  return (
    <HnCarouselShowcase
      id="features"
      ariaLabel="Features"
      backdrops={SOLUTION_BACKDROPS}
      head={<h2 className="hn-h2" style={{ maxWidth: 760, textWrap: "balance" }}>Calendar, follow ups, campaigns and reports for your team.</h2>}
      items={FEATURES.map((x) => ({ tab: x.tab, icon: (size: number) => (ICON[x.tab] === "spark" ? SPARK : <Ico n={ICON[x.tab] as IconName} size={size} />), line: x.desc, points: x.points, screen: x.screen }))}
    />
  );
}
