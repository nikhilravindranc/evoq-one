/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { C, TOOLS } from "./hcData";
import { connectedCss } from "./HcConnected";

/* The integrations section of the main page (docs/healthcare-main-page-copy.md, section 5): the tools below are working integrations (confirmed).
   The interoperability line (HL7, FHIR, APIs) moved into the "Connected and protected" section above (HnTrust), so this section is only the tools.
   It has its own copy so the live healthcare page keeps its text. */

export function HnConnected() {
  return (
    <section id="integrations" className="scroll-mt-24" style={{ background: `linear-gradient(180deg, #fff, ${C.TINT} 60%, #fff)`, padding: "40px 0 96px" }}>
      <style>{connectedCss}</style>
      <div className="hc-wrap">
        <div style={{ maxWidth: 820 }}>
          <p style={{ margin: "0 0 14px", fontSize: 13, fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", color: C.CYAN }}>Integrations</p>
          <h2 style={{ margin: 0, letterSpacing: "-.02em", fontWeight: 800, color: C.DEEP, textWrap: "balance" }}>Connect the tools your team uses.</h2>
        </div>

        <div className="hn-int">
          <div className="hn-int-copy">
            <p style={{ marginTop: 0 }}>Sync appointments with Google Calendar, run virtual consultations over Google Meet, collect payments through Stripe, message patients on WhatsApp, track engagement with Google Analytics, and link your WooCommerce or Shopify store for retail and wellness products.</p>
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
