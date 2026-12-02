/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { C, TOOLS } from "./hcData";
import { connectedCss } from "./HcConnected";

/* The Connected section of the new main page (docs/healthcare-main-page-copy.md, sections 3 and 5). The standards and frameworks are available
   by the customer's country; the tools below are working integrations (confirmed). It has its own copy so the live healthcare page keeps its text. */

const Svg = ({ children, stroke }: { children: React.ReactNode; stroke: string }) => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);
const ICONS: Record<string, (s: string) => React.ReactNode> = {
  interop: (s) => <Svg stroke={s}><path d="M8 3 4 7l4 4M4 7h16M16 21l4-4-4-4M20 17H4" /></Svg>,
  privacy: (s) => <Svg stroke={s}><path d="M12 3 4 6v6c0 4.5 3.2 8 8 9 4.8-1 8-4.5 8-9V6z" /><path d="m9 12 2 2 4-4" /></Svg>,
  ecosystems: (s) => <Svg stroke={s}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></Svg>,
};

const CARDS = [
  { key: "interop", title: "Interoperability", tags: ["HL7", "FHIR", "APIs"], desc: "EVOQ exchanges health information with the systems around it through these standards.", ink: "#1777F0", tile: "#E6F0FD", border: "#BFD9F7" },
  { key: "privacy", title: "Privacy & security", tags: ["HIPAA", "DPDP", "UAE PDPL"], desc: "Privacy and data protection settings follow the rules of the country where you run EVOQ.", ink: "#0FA3BC", tile: "#DDF6F8", border: "#B5E6EE" },
  { key: "ecosystems", title: "Digital health ecosystems", tags: ["ABDM", "NABIDH", "Riayati", "Malaffi"], desc: "Where your country or region runs a health information network, EVOQ connects to it.", ink: "#5B4BD5", tile: "#ECE8FB", border: "#D3CCF5" },
];

export function HnConnected() {
  return (
    <section id="connected" className="scroll-mt-24" style={{ background: `linear-gradient(180deg, #fff, ${C.TINT} 40%, #fff)`, padding: "96px 0 104px" }}>
      <style>{connectedCss}</style>
      <div className="hc-wrap">
        <div style={{ maxWidth: 820 }}>
          <p style={{ margin: "0 0 14px", fontSize: 13, fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", color: C.CYAN }}>Connected</p>
          <h2 style={{ margin: 0, letterSpacing: "-.02em", fontWeight: 800, color: C.DEEP, textWrap: "balance" }}>Built to work across healthcare systems.</h2>
          <p style={{ margin: "16px 0 0", fontSize: 16, lineHeight: 1.7, color: C.SOFT }}>Which standards and frameworks apply depends on the country where you run EVOQ Healthcare. The EVOQ team confirms them for your organization during the demo.</p>
        </div>

        <div className="hn-cards">
          {CARDS.map((c) => (
            <div key={c.key} className="hn-card" style={{ borderColor: c.border }}>
              <div className="hn-top">
                <span className="hn-tile" style={{ background: c.tile }}>{ICONS[c.key](c.ink)}</span>
                <div>
                  <h3>{c.title}</h3>
                  <div className="hn-tags">{c.tags.map((t) => <span key={t} style={{ background: c.tile, color: c.ink }}>{t}</span>)}</div>
                </div>
              </div>
              <p>{c.desc}</p>
            </div>
          ))}
        </div>

        <div className="hn-int">
          <div className="hn-int-copy">
            <h3>Connect the tools your team uses.</h3>
            <p>Sync appointments with Google Calendar, run virtual consultations over Google Meet, collect payments through Stripe, message patients on WhatsApp, track engagement with Google Analytics, and link your WooCommerce or Shopify store for retail and wellness products.</p>
            <Link href="/integrations" className="hn-link">Explore integrations <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></Link>
          </div>
          <div className="hn-tools">
            {TOOLS.map((t) => (
              <span key={t.name} className="hn-tool">
                <span className="hn-lg" style={{ background: t.bg }}><img src={`/logos/integrations/${t.src}.svg`} alt="" width={22} height={22} style={{ width: 22, height: 22, objectFit: "contain" }} /></span>
                {t.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
