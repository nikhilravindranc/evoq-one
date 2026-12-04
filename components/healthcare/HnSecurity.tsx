import { C } from "./hcData";
import { Head } from "./HnUi";

/* Security and data protection (docs/healthcare-hospitals-final-plan.md, section 3). Plain text cards, no logos, badges or certification names.
   Every line is shown in the app today (roles, audit log, AI approval setting) or is a commitment about the deployment. Main page only for now.
   Own class names (sx-), because the Connected section on the same page already uses .hn-card. */

const CARDS: { t: string; d: string }[] = [
  { t: "Access by role", d: "Owners set who can see patient data, clinical notes, photos, financials and reports, by role." },
  { t: "Audit log", d: "Sensitive changes, refunds, permission changes and AI actions are written to an audit log." },
  { t: "AI with your approval", d: "Agents list items for your team to review. How much approval an action needs is a setting you choose." },
  { t: "Your country's rules", d: "Your deployment follows the data protection rules of the country where you run EVOQ, such as HIPAA, GDPR or the DPDP Act." },
  { t: "Agreements and hosting", d: "Data processing terms and hosting are agreed in your contract, and follow the rules of your country." },
];

export function HnSecurity() {
  return (
    <section id="security" className="sx-sec scroll-mt-24">
      <style>{css}</style>
      <div className="hn-wrap">
        <Head
          eyebrow="Trust"
          title="Security and data protection for patient information."
          sub="How EVOQ Healthcare handles access, records and agreements. The EVOQ team goes through the details for your country during the demo."
        />
        <div className="sx-grid">
          {CARDS.map((c, i) => (
            <div key={c.t} className="sx-card">
              <span className="sx-num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{c.t}</h3>
              <p>{c.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const css = `
  .sx-sec{background:#fff;padding:24px 0 96px}
  .sx-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin-top:40px}
  .sx-card{display:flex;flex-direction:column;padding:26px 26px 28px;border-radius:22px;background:${C.TINT};border:1px solid ${C.LINE}}
  .sx-num{font-family:var(--font-display),system-ui,sans-serif;font-size:15px;font-weight:800;letter-spacing:.04em;color:${C.BLUE}}
  .sx-card h3{margin:12px 0 0;font-family:var(--font-display),system-ui,sans-serif;font-size:20px;font-weight:700;letter-spacing:-.01em;line-height:1.3;color:${C.NAVY}}
  .sx-card p{margin:10px 0 0;font-size:15.5px;line-height:1.7;color:${C.SOFT}}
  @media (max-width:1000px){.sx-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
  @media (max-width:640px){.sx-grid{grid-template-columns:1fr}.sx-sec{padding-bottom:64px}}
`;
