import Image from "next/image";
import Link from "next/link";
import { Arrow } from "./HnUi";
import { BASE } from "./hnData";
import { HERO_MOSAIC } from "./hnImages";
import type { CSSProperties } from "react";
import { T, SURFACE } from "./hnTheme";

/* The main page hero (docs/healthcare-landing-plan.md, sections 4 and 6): the approved mosaic of two portraits and a room, a stat tile, icon
   tiles and two floating cards. Every figure and name on the cards is read from the demo app. */

/* The hero's own background, passed to the shell so it runs full width from the very top of the page, behind the site header and the sub menu. */
export const HERO_BG: CSSProperties = {
  background: `linear-gradient(rgba(16,42,67,.04) 1px, transparent 1px) 0 0/44px 44px, linear-gradient(90deg, rgba(16,42,67,.04) 1px, transparent 1px) 0 0/44px 44px, ${SURFACE.hero}`,
};

const Ic = ({ children }: { children: React.ReactNode }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);

export function HnHero({ anchor = "overview" }: { anchor?: string } = {}) {
  const [a, b, room] = HERO_MOSAIC;
  return (
    <section id={anchor} className="hh">
      <style>{css}</style>
      <div className="hh-wrap">
        <div className="hh-card">
          <div className="hh-copy">
            <p className="hh-eyebrow">EVOQ Healthcare</p>
            <h1><span>Healthcare, <b>human-centric.</b></span> <span>Care, connected.</span></h1>
            <p className="hh-sub">EVOQ Healthcare brings clinical care, patient engagement and healthcare operations together in one connected ecosystem. Simplify everyday workflows, empower your teams with AI and create more seamless, personal experiences across the patient journey.</p>
            <div className="hh-btns">
              <Link href={`${BASE}/clinics`} className="hn-btn primary">For clinics<Arrow /></Link>
              <Link href={`${BASE}/hospitals`} className="hn-btn ghost">For hospitals<Arrow /></Link>
            </div>
          </div>
          <div className="hh-mosaic">
            <div className="hh-t a"><Image src={a.src} alt="A care team member in teal scrubs with folded arms" fill sizes="(max-width:900px) 70vw, 420px" priority unoptimized style={{ objectFit: "cover", objectPosition: a.pos }} /></div>
            <div className="hh-t b"><span><em>Healthcare operations</em><b>20</b>appointments today</span><i><Ic><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M8 3v4M16 3v4M3 10h18" /></Ic></i></div>
            <div className="hh-t c"><Image src={b.src} alt="A doctor in a white coat with a stethoscope and folded arms" fill sizes="(max-width:900px) 70vw, 420px" priority unoptimized style={{ objectFit: "cover", objectPosition: b.pos }} /></div>
            <div className="hh-t d"><Image src={room.src} alt="A calm, white clinic room" fill sizes="(max-width:900px) 70vw, 420px" priority unoptimized style={{ objectFit: "cover", objectPosition: room.pos }} /></div>
            <div className="hh-fl f1"><i><Ic><path d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 11c0 5.6-7 10-7 10z" /><path d="M9 12h6M12 9v6" /></Ic></i><span><b>Clinical care</b><small>Visit notes sit on the patient record</small></span></div>
            <div className="hh-fl f2"><i><Ic><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0" /></Ic></i><span><b>Patient engagement</b><small>Campaign audiences checked before you schedule</small></span></div>
          </div>
        </div>
      </div>
    </section>
  );
}

const css = `
  .hh{padding:24px 0 80px;min-height:max(560px, calc(100svh - 150px));display:flex;align-items:center}
  .hh-wrap{width:100%;max-width:1300px;margin:0 auto;padding:0 24px}
  .hh-card{position:relative;display:grid;grid-template-columns:minmax(0,.95fr) minmax(0,1.05fr);gap:32px;align-items:center}
  .hh-eyebrow{margin:0 0 14px;font-size:13px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:${T.blue}}
  .hh-copy h1 span{display:block}.hh-copy h1 b{font-weight:inherit;white-space:nowrap}
  .hh-copy h1{margin:0;font-family:var(--font-display),system-ui,sans-serif;font-size:clamp(34px,4vw,56px);line-height:1.07;letter-spacing:-.02em;font-weight:800;color:${T.navy};max-width:18ch;text-wrap:balance}
  .hh-sub{margin:22px 0 0;max-width:46ch;font-size:18px;line-height:1.65;color:${T.soft}}
  .hh-btns{display:flex;flex-wrap:wrap;gap:12px;margin-top:32px}
  .hh-mosaic{position:relative;justify-self:end;width:min(560px,100%);aspect-ratio:1/1.02;display:grid;grid-template-columns:repeat(6,1fr);grid-template-rows:repeat(6,1fr);gap:14px}
  .hh-t{position:relative;overflow:hidden;border-radius:28px;box-shadow:0 18px 40px rgba(16,42,67,.14)}
  .hh-t.a{grid-area:1/1/5/4;background:#BFE8E2}
  .hh-t.b{grid-area:1/4/3/7;background:linear-gradient(135deg,${T.blue},${T.cyan});color:#fff;padding:18px 20px;display:flex;flex-direction:column;justify-content:space-between}
  .hh-t.b span{display:grid;font-size:13.5px;line-height:1.3}.hh-t.b span b{font-family:var(--font-display),system-ui,sans-serif;font-size:44px;line-height:1;font-weight:700}
  .hh-t.b i{position:absolute;right:16px;top:16px;display:grid;place-items:center;width:46px;height:46px;border-radius:14px;background:rgba(255,255,255,.2)}
  .hh-t.c{grid-area:3/4/7/7;background:#DDEBFA}
  .hh-t.d{grid-area:5/1/7/4;background:#F6E7D3}
  .hh-fl{position:absolute;display:flex;align-items:center;gap:10px;padding:10px 14px;border-radius:16px;background:rgba(255,255,255,.93);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:0 14px 34px rgba(16,42,67,.18),inset 0 0 0 1px rgba(255,255,255,.8);font-size:13px;color:${T.slate}}
  .hh-fl span{display:grid}.hh-fl b{font-size:13.5px;color:${T.navy}}.hh-fl small{font-size:12px;color:${T.soft}}
  .hh-fl i{flex:none;display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:#E6F0FD;color:${T.blue};font-style:normal}
  .hh-fl.f1{left:-28px;bottom:9%;max-width:290px}
  .hh-fl.f2{right:10px;bottom:-30px;max-width:290px}
  .hh-t.b span em{font-style:normal;margin-bottom:8px;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;opacity:.9}
  @media (max-width:1000px){
    .hh{padding:12px 0 56px;min-height:0;display:block}
    .hh-wrap{padding:0 20px}
    .hh-card{grid-template-columns:1fr;gap:36px}
    .hh-mosaic{justify-self:center}
    .hh-fl.f1{left:-6px}
  }
  @media (max-width:520px){
    .hh-fl{padding:8px 12px}.hh-fl small{display:none}.hh-fl i{width:30px;height:30px}
    .hh-fl.f1{left:0;bottom:8%}
    .hh-fl.f2{right:0;bottom:-24px}
    .hh-t.b span b{font-size:32px}
    .hh-t.b{padding:12px 14px}
    .hh-btns .hn-btn{width:100%}
  }
`;
