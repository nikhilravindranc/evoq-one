"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { C } from "./data";

/* EVOQ Sync overview: "EVI and agents" as one before and after diff. A background agent (Failed Record Monitor) found why
   14 orders failed to reach Inventory. EVI answers in one line, then the fix is shown as a diff of the field mapping that you
   can step through: Before, Proposed fix, Applied. It steps on its own until the visitor clicks. All data is sample data. */

type Line = { sign: " " | "-" | "+"; code: string };
const STATES = ["Before", "Proposed fix", "Applied"] as const;

/* the field mapping, as a diff: the left pane is what runs today, the right pane is what is proposed */
const BEFORE: Line[] = [
  { sign: " ", code: "order_id        → reference" },
  { sign: " ", code: "sku             → item_code" },
  { sign: " ", code: "qty             → quantity" },
  { sign: "-", code: "warehouse_id    ← order.warehouse" },
  { sign: "-", code: "if empty        → fail the record" },
];
const AFTER: Line[] = [
  { sign: " ", code: "order_id        → reference" },
  { sign: " ", code: "sku             → item_code" },
  { sign: " ", code: "qty             → quantity" },
  { sign: "+", code: "warehouse_id    ← order.warehouse, default \"MAIN-01\"" },
  { sign: "+", code: "if empty        → use default, flag for review" },
];

const STEP_MS = 4800;

function Diff({ lines, dim }: { lines: Line[]; dim?: boolean }) {
  return (
    <ol className={`ea-diff${dim ? " dim" : ""}`}>
      {lines.map((l, n) => (
        <li key={n} className={l.sign === "-" ? "del" : l.sign === "+" ? "add" : ""}>
          <i>{n + 1}</i><b>{l.sign === " " ? "" : l.sign}</b><code>{l.code}</code>
        </li>
      ))}
    </ol>
  );
}

export function SyncEviAgents() {
  const [s, setS] = useState<0 | 1 | 2>(0);
  const [auto, setAuto] = useState(true); // false once the visitor clicks
  const [seen, setSeen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const still = useRef(false);

  useEffect(() => {
    still.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || !seen || still.current) return;
    const id = window.setInterval(() => setS((x) => ((x + 1) % 3) as 0 | 1 | 2), STEP_MS);
    return () => window.clearInterval(id);
  }, [auto, seen]);

  const pick = (n: 0 | 1 | 2) => { setAuto(false); setS(n); };
  const rightLabel = s === 0 ? "Waiting for a proposal" : s === 1 ? "Fix proposed" : "Fix applied · 14 orders retried";

  return (
    <section className="sx-sec sx-out sx-dark ea-sec" id="evi">
      <style>{css}</style>
      <div className="sx-in" ref={ref}>
        <div className="sx-head c">
          <span className="sx-label">EVI and agents in Sync</span>
          <h2 data-rv>EVI and agents find why records failed, <span className="t2">and fix them.</span></h2>
          <p data-rv="1">A background agent watches your executions and finds the cause. EVI explains it in plain language and proposes the fix as a change you can read line by line. Nothing is applied until you approve.</p>
        </div>

        <div className="ea" data-rv="1">
          <div className="ea-top">
            <span className="ea-agent"><i />Failed Record Monitor<small>Background · 2:10 AM</small></span>
            <span className="ea-ask"><img src="/ai/evi-symbol.png" alt="" />Ask: why did these fail?</span>
          </div>
          <p className="ea-ans"><img src="/ai/evi-symbol.png" alt="" /><span>14 orders have no warehouse, and Inventory requires one. Setting a default warehouse and flagging those orders for review would clear them.</span></p>

          <div className="ea-seg" role="tablist" aria-label="Before and after the fix">
            {STATES.map((t, n) => (
              <button key={t} type="button" role="tab" aria-selected={s === n} className={s === n ? "on" : undefined} onClick={() => pick(n as 0 | 1 | 2)}>{t}</button>
            ))}
          </div>

          <div className="ea-panes">
            <div className="ea-pane">
              <div className="ea-ph"><b>Before</b><span className="ea-chip bad">14 orders failed to reach Inventory</span></div>
              <small className="ea-file">Shopify orders → Inventory · mapping v7</small>
              <Diff lines={BEFORE} dim={s === 2} />
            </div>

            <div className={`ea-pane after${s === 0 ? " wait" : ""}${s === 2 ? " done" : ""}`}>
              <div className="ea-ph"><b>After</b><span className={`ea-chip ${s === 0 ? "mute" : "good"}`}>{rightLabel}</span></div>
              <small className="ea-file">Shopify orders → Inventory · mapping v8</small>
              <Diff lines={AFTER} dim={s === 0} />
              <div className="ea-foot">
                {s === 1 && <div className="ea-btns"><span>Reject</span><span className="pri">Approve fix</span></div>}
                {s === 2 && <div className="ea-done"><span><Check /></span><div><b>Approved by you</b><small>Logged in History · undo available</small></div></div>}
              </div>
            </div>
          </div>
          <p className="ea-note">Sample data, shown for illustration.</p>
        </div>

        <div className="ea-more" data-rv="2">
          <Link href="/products/ai">Explore EVI and agents <ArrowRight aria-hidden /></Link>
        </div>
      </div>
    </section>
  );
}

const css = `
  .ea-sec{position:relative;overflow:hidden;background:radial-gradient(900px 480px at 80% 8%,rgba(168,85,247,.38),transparent 70%),radial-gradient(700px 420px at 5% 95%,rgba(163,230,53,.12),transparent 70%),${C.depth}}
  .ea{margin-top:30px;padding:22px;border-radius:24px;background:rgba(255,255,255,.07);box-shadow:inset 0 0 0 1px rgba(255,255,255,.14)}
  .ea-top{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
  .ea-agent{display:inline-flex;align-items:center;gap:10px;font-family:var(--font-display),system-ui,sans-serif;font-size:15px;font-weight:600;color:#fff}
  .ea-agent i{width:9px;height:9px;border-radius:50%;background:${C.lime};box-shadow:0 0 0 4px rgba(163,230,53,.2);animation:eaPulse 1.6s ease-in-out infinite}
  .ea-agent small{font-family:inherit;font-size:12.5px;font-weight:500;color:#CDBEE8}
  .ea-ask{display:inline-flex;align-items:center;gap:8px;padding:6px 14px 6px 8px;border-radius:999px;background:#fff;font-size:12.5px;font-weight:600;color:${C.ink}}
  .ea-ask img{width:20px;height:20px;object-fit:contain}
  .ea-ans{display:flex;align-items:flex-start;gap:10px;margin:14px 0 0;padding:12px 14px;border-radius:14px;background:rgba(255,255,255,.08);font-size:14.5px;line-height:1.55;color:#EDE6FA}
  .ea-ans img{flex:none;width:26px;height:26px;padding:4px;box-sizing:border-box;border-radius:50%;background:#fff;object-fit:contain}
  .ea-seg{display:inline-flex;gap:4px;margin:18px 0 14px;padding:4px;border-radius:999px;background:rgba(255,255,255,.1)}
  .ea-seg button{border:0;cursor:pointer;padding:8px 18px;border-radius:999px;background:transparent;font:inherit;font-size:13.5px;font-weight:600;color:#CDBEE8;transition:background .2s ease,color .2s ease}
  .ea-seg button.on{background:${C.lime};color:${C.limeInk}}
  .ea-seg button:focus-visible{outline:2px solid #fff;outline-offset:2px}
  .ea-panes{display:grid;grid-template-columns:1fr 1fr;gap:14px}
  .ea-pane{display:flex;flex-direction:column;gap:10px;min-width:0;padding:16px;border-radius:18px;background:#fff;box-shadow:0 30px 60px -36px rgba(0,0,0,.7);transition:opacity .4s ease,transform .4s ease}
  .ea-pane.wait{opacity:.6}
  .ea-ph{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
  .ea-ph b{font-family:var(--font-display),system-ui,sans-serif;font-size:15px;color:${C.ink}}
  .ea-chip{padding:3px 10px;border-radius:999px;font-size:11.5px;font-weight:700}
  .ea-chip.bad{background:#FEE2E2;color:#991B1B}
  .ea-chip.good{background:#DCFCE7;color:#166534}
  .ea-chip.mute{background:${C.g1};color:${C.muted}}
  .ea-file{font-size:12px;color:${C.muted}}
  .ea-diff{list-style:none;margin:0;padding:6px 0;border-radius:12px;background:#120B24;overflow-x:auto;transition:opacity .4s ease}
  .ea-diff.dim{opacity:.45}
  .ea-diff li{display:flex;align-items:center;gap:8px;padding:5px 12px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;line-height:1.5;color:#CDBEE8;white-space:pre}
  .ea-diff i{flex:none;width:16px;font-style:normal;text-align:right;color:#6B5A8E}
  .ea-diff b{flex:none;width:10px;font-weight:700}
  .ea-diff code{font:inherit}
  .ea-diff li.del{background:rgba(220,38,38,.2);color:#FECACA}.ea-diff li.del b{color:#F87171}
  .ea-diff li.add{background:rgba(22,163,74,.22);color:#BBF7D0}.ea-diff li.add b{color:#4ADE80}
  .ea-foot{margin-top:auto;min-height:44px}
  .ea-btns{display:flex;gap:8px}
  .ea-btns span{flex:1;text-align:center;padding:10px 8px;border-radius:10px;background:#fff;box-shadow:inset 0 0 0 1px ${C.line};font-size:13px;font-weight:600;color:${C.ink}}
  .ea-btns span.pri{background:${C.primary};box-shadow:none;color:#fff}
  .ea-done{display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:12px;background:#F0FDF4;box-shadow:inset 0 0 0 1px #BBF7D0;animation:eaIn .4s ease both}
  .ea-done>span{display:flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:50%;background:${C.ok};color:#fff;flex-shrink:0}
  .ea-done>span svg{width:16px;height:16px}
  .ea-done b{display:block;font-family:var(--font-display),system-ui,sans-serif;font-size:14px;color:#14532D}
  .ea-done small{display:block;font-size:12px;color:#166534}
  .ea-note{margin:14px 0 0;text-align:center;font-size:12px;color:#CDBEE8}
  .ea-more{display:flex;justify-content:center;margin-top:26px}
  .ea-more a{display:inline-flex;align-items:center;gap:8px;padding:12px 22px;border-radius:999px;background:${C.lime};color:${C.limeInk};font-size:14.5px;font-weight:700;text-decoration:none;transition:transform .15s ease}
  .ea-more a:hover{transform:translateY(-1px)}
  .ea-more svg{width:16px;height:16px}
  @keyframes eaPulse{0%,100%{opacity:1}50%{opacity:.45}}
  @keyframes eaIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
  @media (max-width:860px){
    .ea{padding:16px}
    .ea-panes{grid-template-columns:1fr}
  }
  @media (prefers-reduced-motion:reduce){.ea-agent i,.ea-done{animation:none}.ea-pane,.ea-diff{transition:none}}
`;
