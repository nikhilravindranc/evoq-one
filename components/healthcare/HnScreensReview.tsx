import { T } from "./hnTheme";
import { AnalyticsScreen, EnquiriesFlowScreen, TodayScreen } from "./HnScreens";
import { AllScreenStyles, AskEviScreen, BillingScreen, CalendarScreen, CampaignAudienceScreen, CampaignsScreen, ConversionScreen, EnquiriesBoardScreen, FollowUpsScreen, OnlineBookingScreen, PatientRecordScreen } from "./HnScreensMore";

/* Phase 4 review page: the first batch of the screen kit, shown at the width each will have on the new pages, then narrow. */

export function HnScreensReview() {
  return (
    <div className="sr-root">
      <AllScreenStyles />
      <style>{css}</style>
      <header className="sr-top"><b>Phase 4 review: screen kit</b><span>First batch (approved) and the rest: 13 screens in all. Drawn as code from the demo app, never cropped. Names and figures are the app&apos;s own sample data.</span></header>
      {[
        ["Solutions tab 1. Enquiries, Board view", <EnquiriesBoardScreen key="eb" />],
        ["Solutions tab 2. Today", <TodayScreen key="t" />],
        ["Solutions tab 3. Campaigns", <CampaignsScreen key="c" />],
        ["Solutions tab 4. Billing", <BillingScreen key="b" />],
        ["Solutions tab 5. Analytics, Overview", <AnalyticsScreen key="a" />],
        ["Feature 1. Calendar, Day view by provider", <CalendarScreen key="cal" />],
        ["Feature 2. Online booking", <OnlineBookingScreen key="ob" />],
        ["Feature 3. Patient record", <PatientRecordScreen key="pr" />],
        ["Feature 4. Enquiries, Flow view", <EnquiriesFlowScreen key="e" />],
        ["Feature 5. Follow-ups", <FollowUpsScreen key="f" />],
        ["Feature 6. Campaign audience", <CampaignAudienceScreen key="ca" />],
        ["Feature 7. Marketing Insights, conversion", <ConversionScreen key="cv" />],
        ["Feature 8. Ask EVI and agents", <AskEviScreen key="ev" />],
      ].map(([title, el]) => (
        <section key={title as string} className="sr-sec">
          <p className="sr-label">{title}</p>
          <div className="sr-stage"><div className="sr-wide">{el}</div></div>
          <p className="sr-label sm">Phone width (the screen re-flows, text stays 12px or larger)</p>
          <div className="sr-narrow">{el}</div>
        </section>
      ))}
    </div>
  );
}

const css = `
  .sr-root{font-family:var(--font-sans),system-ui,sans-serif;background:#fff;color:${T.navy}}
  .sr-top{display:flex;flex-wrap:wrap;gap:6px 18px;align-items:baseline;padding:18px 24px;background:${T.navy};color:#fff}
  .sr-top span{font-size:14px;opacity:.8}
  .sr-sec{max-width:1240px;margin:0 auto;padding:36px 24px 20px}
  .sr-label{margin:0 0 14px;font-size:13px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:${T.soft}}
  .sr-label.sm{margin-top:26px;text-transform:none;letter-spacing:0;font-weight:600}
  .sr-stage{padding:34px;border-radius:36px;background:linear-gradient(135deg,#EEF6FF,#E3F2F7 55%,#EAF8F4)}
  .sr-wide{max-width:760px;margin:0 auto}
  .sr-narrow{width:min(360px,100%)}
  @media (max-width:700px){.sr-stage{padding:18px 12px;border-radius:24px}}
`;
