import { C } from "./hcData";
import { Head } from "./HnUi";

/* "Connected and protected": the interoperability line (which standards we connect with) and the security and data protection lines, as one section of
   six cards. Interoperability is first, because it answers "will it work with my systems" before "is it safe". Plain text cards, no logos, badges or
   certification names. Every security line is shown in the app today (roles, audit log, AI approval setting) or is a commitment about the deployment.
   Main page only for now. Own class names (sx-), because the integrations section on the same page uses .hn-* names. */

const CARDS: { t: string; d: string; tags?: string[] }[] = [
  { t: "Interoperability", d: "Connecting to your systems is a project we scope with you, using the standards they support.", tags: ["HL7", "FHIR", "APIs"] },
  { t: "Access by role", d: "Owners set who can see patient data, clinical notes, photos, financials and reports, by role." },
  { t: "Audit log", d: "Sensitive changes, refunds, permission changes and AI actions are written to an audit log." },
  { t: "AI with your approval", d: "EVI lists items for your team to review. How much approval an action needs is a setting you choose." },
  { t: "Your country's rules", d: "Your deployment follows the data protection rules of the country where you run EVOQ, such as HIPAA, GDPR or the DPDP Act." },
  { t: "Agreements and hosting", d: "Data processing terms and hosting are agreed in your contract, and follow the rules of your country." },
];

export function HnTrust() {
  return (
    <section id="trust" className="sx-sec scroll-mt-24">
      <style>{css}</style>
      <div className="hn-wrap">
        <Head
          eyebrow="Connected and protected"
          title="Built to work with your systems and to protect patient information."
          sub="Which standards apply depends on your systems and your country. The EVOQ team goes through the details for your organization during the demo."
          max={900}
        />
        <div className="sx-grid">
          {CARDS.map((c, i) => (
            <div key={c.t} className="sx-card">
              <span className="sx-num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{c.t}</h3>
              {c.tags ? <div className="sx-tags">{c.tags.map((t) => <span key={t}>{t}</span>)}</div> : null}
              <p>{c.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const css = `
  .sx-sec{background:#fff;padding:72px 0 64px}
  .sx-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin-top:40px}
  .sx-card{display:flex;flex-direction:column;padding:26px 26px 28px;border-radius:22px;background:${C.TINT};border:1px solid ${C.LINE}}
  .sx-card:first-child{background:#E6F0FD;border-color:#BFD9F7}
  .sx-num{font-family:var(--font-display),system-ui,sans-serif;font-size:15px;font-weight:800;letter-spacing:.04em;color:${C.BLUE}}
  .sx-card h3{margin:12px 0 0;font-family:var(--font-display),system-ui,sans-serif;font-size:20px;font-weight:700;letter-spacing:-.01em;line-height:1.3;color:${C.NAVY}}
  .sx-tags{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
  .sx-tags span{padding:3px 11px;border-radius:999px;background:#fff;color:#1777F0;font-size:12.5px;font-weight:700}
  .sx-card p{margin:10px 0 0;font-size:15.5px;line-height:1.7;color:${C.SOFT}}
  @media (max-width:1000px){.sx-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
  @media (max-width:640px){.sx-grid{grid-template-columns:1fr}.sx-sec{padding:56px 0 48px}}
`;
