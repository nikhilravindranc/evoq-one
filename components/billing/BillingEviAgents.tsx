"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

/* Billing: "EVI and agents" as a reconciliation table. Overnight Invoice Matcher (a background agent) ticks invoices to Matched against
   their purchase orders, two stay held for a variance, then you ask EVI why one is held, and approve the clean ones. Loops, and pauses
   off screen or while the pointer is over it. All vendors and numbers are sample data. */

type Row = { vendor: string; inv: string; po: string; amount: string; hold?: boolean };

const ROWS: Row[] = [
  { vendor: "Brightline Supply", inv: "INV-2031", po: "PO-1184", amount: "$4,820" },
  { vendor: "Northgate Logistics", inv: "INV-2036", po: "PO-1190", amount: "$12,400" },
  { vendor: "Harbor Packaging", inv: "INV-2041", po: "PO-1197", amount: "$9,860", hold: true },
  { vendor: "Cedar Valley Foods", inv: "INV-2044", po: "PO-1201", amount: "$2,115" },
  { vendor: "Summit Industrial", inv: "INV-2049", po: "PO-1205", amount: "$6,730" },
  { vendor: "Orion Fasteners", inv: "INV-2052", po: "PO-1209", amount: "$7,940", hold: true },
  { vendor: "Westbridge Labs", inv: "INV-2057", po: "PO-1213", amount: "$3,480" },
  { vendor: "Kite Energy Supply", inv: "INV-2060", po: "PO-1218", amount: "$15,900" },
];

const QUESTION = "Why is INV-2041 held?";
const ANSWER = "It is $550 over PO-1197, line 3: $9,310 ordered, $9,860 billed.";
const ROW_AT = (i: number) => 700 + i * 600; // ms: row i is checked
const WORK_END = ROW_AT(ROWS.length - 1) + 500;
const ASK_AT = WORK_END + 400;
const ANSWER_AT = ASK_AT + QUESTION.length * 45 + 500;
const BAR_AT = ANSWER_AT + 1900;
const PRESS_AT = BAR_AT + 1500;
const LOOP_AT = PRESS_AT + 4200;

export function BillingEviAgents() {
  const reduce = !!useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [hover, setHover] = useState(false);
  const [ticked, setTicked] = useState(0);
  const [typed, setTyped] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [bar, setBar] = useState(0); // 0 hidden, 1 bar, 2 approved
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = visible && !hover && !reduce;
  useEffect(() => {
    if (!running) return;
    const ts: number[] = [];
    const at = (ms: number, fn: () => void) => ts.push(window.setTimeout(fn, ms));
    at(0, () => { setTicked(0); setTyped(0); setAnswered(false); setBar(0); });
    ROWS.forEach((_, i) => at(ROW_AT(i), () => setTicked(i + 1)));
    for (let c = 1; c <= QUESTION.length; c++) at(ASK_AT + c * 45, () => setTyped(c));
    at(ANSWER_AT, () => setAnswered(true));
    at(BAR_AT, () => setBar(1));
    at(PRESS_AT, () => setBar(2));
    at(LOOP_AT, () => setCycle((c) => c + 1)); // the effect restarts after every pass
    return () => ts.forEach(window.clearTimeout);
  }, [running, cycle]);

  const t = reduce ? ROWS.length : ticked;
  const q = reduce ? QUESTION.length : typed;
  const a = reduce ? true : answered;
  const bState = reduce ? 2 : bar;
  const matched = t >= ROWS.length ? 412 : Math.round((t / ROWS.length) * 412);
  const done = t >= ROWS.length;

  return (
    <section ref={ref} className="bea-sec" aria-labelledby="bea-h2" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <style>{css}</style>
      <div className="bea-in">
        <div className="bea-head">
          <p className="bea-eye"><img src="/ai/evi-symbol.png" alt="" width={16} height={16} />EVI and agents</p>
          <h2 id="bea-h2" className="bea-h2">EVI and agents match your invoices overnight.</h2>
          <p className="bea-p">A background agent checks every vendor invoice against its purchase order while you are away. You open Billing to a short list of variances, ask EVI why, and approve the rest in one step.</p>
        </div>

        <div className="bea-card">
          <div className="bea-top">
            <span className="bea-agent"><i />Overnight Invoice Matcher<small>Background · 7:00 AM</small></span>
            <span className="bea-count"><b>{matched}</b> matched<em>·</em><b className={done ? "warn" : "dim"}>8</b> need review</span>
          </div>

          <table className="bea-tbl">
            <thead><tr><th>Vendor</th><th>Invoice</th><th className="po">Purchase order</th><th className="amt">Amount</th><th>Status</th></tr></thead>
            <tbody>
              {ROWS.map((r, i) => {
                const checked = i < t;
                const cls = checked ? (r.hold ? "hold" : "ok") : "";
                return (
                  <tr key={r.inv} className={cls}>
                    <td>{r.vendor}</td>
                    <td>{r.inv}</td>
                    <td className="po">{r.po}</td>
                    <td className="amt">{r.amount}</td>
                    <td>
                      <span className={`bea-st ${checked ? (r.hold ? "hold" : "ok") : "wait"}`}>
                        {checked ? (r.hold ? "Variance over $500" : "Matched") : i === t && running ? "Checking…" : "Waiting"}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <div className={`bea-ask${done ? " on" : ""}`}>
            <img src="/ai/evi-symbol.png" alt="" width={20} height={20} />
            <div>
              <p className="bea-q">{QUESTION.slice(0, q)}{q < QUESTION.length && q > 0 && <i />}</p>
              <p className={`bea-a${a ? " on" : ""}`}>{ANSWER}</p>
            </div>
          </div>

          <div className={`bea-post${bState >= 1 ? " on" : ""}${bState === 2 ? " done" : ""}`}>
            <span className="bea-post-t">Post 412 matched invoices<small>The 8 that need review stay held.</small></span>
            <span className="bea-btn">Approve</span>
            <span className="bea-rcpt">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 8.4l2.6 2.6L12 5.6" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              Approved by you · logged to your user ID<u>Undo</u>
            </span>
          </div>
        </div>
        <p className="bea-note">Sample data, shown for illustration.</p>
        <div className="bea-cta"><a href="/products/ai">Explore EVI and agents <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></a></div>
      </div>
    </section>
  );
}

const css = `
  @keyframes beaPulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(.7)}}
  @keyframes beaBlink{50%{opacity:0}}
  .bea-sec{position:relative;overflow:hidden;padding:80px 0;background:linear-gradient(180deg,#f8fcfa 0%,#eef6f3 100%);font-family:var(--font-sans)}
  .bea-in{max-width:980px;margin:0 auto;padding:0 20px}
  .bea-head{max-width:760px;margin:0 auto 32px;text-align:center}
  .bea-eye{display:inline-flex;align-items:center;gap:7px;margin:0 0 14px;padding:5px 12px;border-radius:999px;background:#dff3ec;font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--billing-action,#2f695d)}
  .bea-eye img{object-fit:contain}
  .bea-h2{margin:0;font-size:clamp(28px,3.6vw,40px);line-height:1.12;letter-spacing:-.02em;font-weight:600;color:var(--billing-depth,#0e342c);text-wrap:balance}
  .bea-p{margin:14px 0 0;font-size:16.5px;line-height:1.65;color:#4b5b57}
  .bea-card{border-radius:20px;background:#fff;box-shadow:0 0 0 1px rgba(14,52,44,.1),0 40px 70px -48px rgba(14,52,44,.5);overflow:hidden}
  .bea-top{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:14px 20px;background:#f3f8f6;border-bottom:1px solid rgba(14,52,44,.08)}
  .bea-agent{display:inline-flex;align-items:center;gap:8px;font-size:13.5px;font-weight:700;color:var(--billing-depth,#0e342c)}
  .bea-agent i{width:8px;height:8px;border-radius:50%;background:var(--billing-primary,#00ab88);animation:beaPulse 1.4s ease-in-out infinite}
  .bea-agent small{font-size:11.5px;font-weight:600;color:#6b7b77}
  .bea-count{font-size:13px;color:#4b5b57}
  .bea-count b{font-size:16px;font-weight:700;color:var(--billing-action,#2f695d);font-variant-numeric:tabular-nums}
  .bea-count b.warn{color:#b45309}.bea-count b.dim{color:#b8c4c0}
  .bea-count em{margin:0 8px;font-style:normal;color:#b8c4c0}
  .bea-tbl{width:100%;border-collapse:collapse;font-size:13.5px}
  .bea-tbl th{padding:10px 20px;text-align:left;font-size:11px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:#7a8a86;border-bottom:1px solid rgba(14,52,44,.08)}
  .bea-tbl td{padding:11px 20px;color:#1f2d2a;border-bottom:1px solid rgba(14,52,44,.06);transition:background .4s ease}
  .bea-tbl tr.ok td{background:#f3fbf7}
  .bea-tbl tr.hold td{background:#fff7e8}
  .bea-tbl .amt{text-align:right;font-variant-numeric:tabular-nums}
  .bea-st{display:inline-block;padding:3px 11px;border-radius:999px;font-size:12px;font-weight:700;white-space:nowrap;transition:background .3s ease,color .3s ease}
  .bea-st.wait{background:#eef1ef;color:#8a9894}
  .bea-st.ok{background:#d6f1e4;color:#167a43}
  .bea-st.hold{background:#fde7b8;color:#8a5206}
  .bea-ask{display:flex;align-items:flex-start;gap:10px;padding:14px 20px;border-top:1px solid rgba(14,52,44,.08);opacity:.35;transition:opacity .5s ease}
  .bea-ask.on{opacity:1}
  .bea-ask img{flex:none;margin-top:2px;object-fit:contain}
  .bea-q{margin:0;min-height:1.4em;font-size:14px;font-weight:600;color:var(--billing-depth,#0e342c)}
  .bea-q i{display:inline-block;width:1.5px;height:1em;margin-left:2px;vertical-align:-2px;background:var(--billing-action,#2f695d);animation:beaBlink 1s steps(1) infinite}
  .bea-a{margin:4px 0 0;font-size:13.5px;line-height:1.5;color:#4b5b57;opacity:0;transform:translateY(4px);transition:opacity .5s ease,transform .5s ease}
  .bea-a.on{opacity:1;transform:none}
  .bea-post{position:relative;display:flex;align-items:center;gap:12px;margin:0 20px 18px;padding:12px 16px;border-radius:14px;background:#eef6f3;box-shadow:inset 0 0 0 1px rgba(14,52,44,.1);opacity:.35;transition:opacity .5s ease}
  .bea-post.on{opacity:1}
  .bea-post-t{flex:1;font-size:14px;font-weight:700;color:var(--billing-depth,#0e342c)}
  .bea-post-t small{display:block;font-size:12px;font-weight:500;color:#6b7b77}
  .bea-btn{padding:8px 20px;border-radius:999px;background:var(--billing-primary,#00ab88);color:#fff;font-size:13px;font-weight:700;transition:transform .25s ease,box-shadow .25s ease,opacity .35s ease}
  .bea-post.on:not(.done) .bea-btn{box-shadow:0 0 0 4px rgba(0,171,136,.18)}
  .bea-post.done .bea-btn{opacity:0;transform:scale(.92)}
  .bea-rcpt{position:absolute;inset:0;display:flex;align-items:center;gap:8px;padding:0 16px;border-radius:14px;background:#22a05a;color:#fff;font-size:13px;font-weight:700;opacity:0;transform:translateY(6px);transition:opacity .45s ease .2s,transform .45s ease .2s;pointer-events:none}
  .bea-post.done .bea-rcpt{opacity:1;transform:none}
  .bea-rcpt u{margin-left:auto;text-decoration:none;padding:2px 10px;border-radius:999px;background:rgba(255,255,255,.22)}
  .bea-note{margin:14px 0 0;text-align:center;font-size:11.5px;color:#7a8a86}
  .bea-cta{display:flex;justify-content:center;margin-top:18px}
  .bea-cta a{display:inline-flex;align-items:center;gap:8px;padding:12px 24px;border-radius:999px;background:var(--billing-action,#2f695d);color:#fff;font-size:14.5px;font-weight:700;text-decoration:none;transition:background .15s ease,transform .15s ease}
  .bea-cta a:hover{background:var(--billing-depth,#0e342c);transform:translateY(-1px)}
  @media (max-width:640px){
    .bea-sec{padding:56px 0}
    .bea-tbl thead{display:none}
    .bea-tbl,.bea-tbl tbody{display:block}
    .bea-tbl tr{display:grid;grid-template-columns:1fr auto;grid-template-areas:"v a" "i s";gap:2px 10px;padding:10px 16px;border-bottom:1px solid rgba(14,52,44,.06)}
    .bea-tbl td{padding:0;border:0;background:transparent !important}
    .bea-tbl td:nth-child(1){grid-area:v;font-weight:600}
    .bea-tbl td:nth-child(2){grid-area:i;font-size:12px;color:#6b7b77}
    .bea-tbl td.po{display:none}
    .bea-tbl td.amt{grid-area:a}
    .bea-tbl td:nth-child(5){grid-area:s;text-align:right}
    .bea-tbl tr.ok{background:#f3fbf7}.bea-tbl tr.hold{background:#fff7e8}
    .bea-post{flex-wrap:wrap}
  }
  @media (prefers-reduced-motion:reduce){.bea-agent i,.bea-q i{animation:none}.bea-ask,.bea-a,.bea-post,.bea-btn,.bea-rcpt,.bea-tbl td,.bea-st{transition:none}}
`;
