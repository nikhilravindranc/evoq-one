import type { IconName } from "./HnIcons";

/* What the shared Healthcare header lists for hospitals. The clinics panel reads PANEL in hnClinicsViews.ts. The hospital settings are also the
   cards on the Hospitals page, so that page reads this list too and the two never differ. */

export const HOSPITAL_SETTINGS: { k: string; d: string; icon: IconName }[] = [
  { k: "Hospitals", d: "Referrals and provider schedules across departments.", icon: "users" },
  { k: "Diagnostic centres", d: "Referrals tracked until the test is booked and paid.", icon: "mirror" },
  { k: "Multi-location groups", d: "Locations run on the same patient and appointment records.", icon: "chart" },
];
