import Link from "next/link";
import { Ico, type IconName } from "./HnIcons";
import { Head, Arrow } from "./HnUi";
import { BASE } from "./hnData";
import { C } from "./hcData";

/* After the solutions: two cards, one for clinics and one for hospitals, each linking to its own page. */

const CARDS: { k: string; icon: IconName; title: string; line: string; tags: string[]; href: string; cta: string; img: string; alt: string; pos: string }[] = [
  {
    k: "For clinics", icon: "users", title: "Clinics, Practices & Specialties",
    line: "Online booking, patient records, follow ups and reports for solo practices, small clinics and groups, with views for dental, aesthetics and more.",
    tags: ["Solo practice", "Small clinic", "Group practice", "Aesthetics", "Dental"], href: `${BASE}/clinics`, cta: "Explore EVOQ for clinics",
    img: "/healthcare/stock/care-clinics-2.jpg", alt: "A doctor in a white coat talking with a patient across a desk in a clinic", pos: "60% 40%",
  },
  {
    k: "For hospitals", icon: "chart", title: "Hospitals, Diagnostic Centres & Groups",
    line: "Referrals and provider schedules across departments, beside the system you already run.",
    tags: ["Hospitals", "Diagnostic centres", "Multi location groups"], href: `${BASE}/hospitals`, cta: "Explore EVOQ for hospitals",
    img: "/healthcare/stock/care-hospitals-2.jpg", alt: "A doctor and a nurse speaking with a patient in a hospital room", pos: "50% 35%",
  },
];

export function HnWhoFor() {
  return (
    <section id="who" className="hn-sec scroll-mt-24" style={{ background: `linear-gradient(180deg, #fff, ${C.TINT})`, paddingTop: 24 }}>
      <style>{css}</style>
      <div className="hn-wrap">
        <Head eyebrow="For clinics and hospitals" title="Built around how clinics and hospitals work." sub="See the features, screens and questions that fit your setting." />
        <div className="wf-grid">
          {CARDS.map((c) => (
            <Link key={c.k} href={c.href} className="wf-card">
              <span className="wf-img" style={{ backgroundImage: `url(${c.img})`, backgroundPosition: c.pos }} role="img" aria-label={c.alt} />
              <span className="wf-ic"><Ico n={c.icon} size={24} /></span>
              <p className="wf-k">{c.k}</p>
              <h3>{c.title}</h3>
              <p className="wf-line">{c.line}</p>
              <div className="wf-tags">{c.tags.map((t) => <span key={t}>{t}</span>)}</div>
              <span className="wf-go">{c.cta}<Arrow size={16} /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

const css = `
  .wf-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px;margin-top:40px}
  .wf-card{display:flex;flex-direction:column;padding:0 34px 30px;overflow:hidden;border-radius:28px;background:#fff;border:1px solid ${C.LINE};text-decoration:none;color:inherit;box-shadow:0 24px 56px -40px rgba(16,42,67,.35);transition:transform .25s,box-shadow .25s,border-color .25s}
  .wf-card:hover{transform:translateY(-4px);border-color:${C.BLUE};box-shadow:0 30px 60px -30px rgba(32,100,182,.4)}
  .wf-card:focus-visible{outline:3px solid ${C.BLUE};outline-offset:3px}
  .wf-img{display:block;height:220px;margin:0 -34px;background-size:cover;background-repeat:no-repeat}
  .wf-ic{display:grid;place-items:center;width:52px;height:52px;margin-top:-26px;position:relative;border-radius:16px;background:#E6F0FD;color:${C.BLUE};box-shadow:0 0 0 5px #fff}
  .wf-k{margin:18px 0 0;font-size:13px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:${C.CYAN}}
  .wf-card h3{margin:8px 0 0;font-family:var(--font-display),system-ui,sans-serif;font-size:26px;font-weight:800;letter-spacing:-.02em;line-height:1.2;color:${C.NAVY}}
  .wf-line{margin:14px 0 0;font-size:16px;line-height:1.65;color:${C.SOFT}}
  .wf-tags{display:flex;flex-wrap:wrap;gap:8px;margin-top:20px}
  .wf-tags span{padding:5px 13px;border-radius:999px;background:${C.TINT};border:1px solid ${C.LINE};font-size:13px;font-weight:600;color:${C.NAVY}}
  .wf-go{display:inline-flex;align-items:center;gap:8px;margin-top:auto;padding-top:26px;font-size:15.5px;font-weight:700;color:${C.BLUE}}
  .wf-card:hover .wf-go{text-decoration:underline}
  @media (max-width:900px){.wf-grid{grid-template-columns:1fr}.wf-card{padding:0 24px 26px}.wf-img{margin:0 -24px;height:200px}}
`;
