import type { ReactNode } from "react";
import { AppIcon } from "./SolutionApps";
import type { AppKey } from "./solutionsData";

/* The sample context cards for the home page "EVI context" section. Every card follows the same sample job
   (ticket 4821, a unit not cooling) so the context reads as one case. */

const CHAR = "/characters";

export type Ctx = {
  key: string; label: string; apps: (AppKey | "ctrl")[];
  body: ReactNode;
};


const Av = ({ who }: { who: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img className="wc2-av" src={`${CHAR}/${who}.webp`} alt="" />
);
const Doc = () => (
  <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 1.8h5l3 3v9.4H4zM9 1.8v3h3" /></svg>
);
const Row = ({ lead, t, s, end }: { lead?: ReactNode; t: string; s?: string; end?: ReactNode }) => (
  <div className="wc2-row">
    {lead}
    <span className="wc2-row-t"><b>{t}</b>{s && <em>{s}</em>}</span>
    {end}
  </div>
);
const Dot = ({ c }: { c: string }) => <i className="wc2-dot" style={{ background: c }} />;

export const CTX: Ctx[] = [
  { key: "task", label: "Task details", apps: ["desk"], body: (
    <>
      <Row t="Ticket 4821" s="Unit not cooling at Unit 4B" />
      <div className="wc2-chips"><span className="warn">High priority</span><span>Opened today</span></div>
    </>
  ) },
  { key: "records", label: "Relevant records", apps: ["crm"], body: (
    <>
      <Row lead={<span className="wc2-ini">N</span>} t="Northgate Holdings" s="Customer since 2021" />
      <Row lead={<span className="wc2-ini">S</span>} t="Service contract" s="Gold, 4 hour response" />
    </>
  ) },
  { key: "activity", label: "Activity and history", apps: ["crm", "desk"], body: (
    <>
      <Row lead={<Av who="mia" />} t="Customer called twice" s="Today, 9:40" />
      <Row lead={<Av who="sam" />} t="Filter replaced" s="Last visit, Oct 2" />
    </>
  ) },
  { key: "documents", label: "Documents and instructions", apps: [], body: (
    <>
      <Row lead={<span className="wc2-doc"><Doc /></span>} t="Cooling repair procedure" />
      <Row lead={<span className="wc2-doc"><Doc /></span>} t="Warranty terms" />
      <Row lead={<span className="wc2-doc"><Doc /></span>} t="Site access notes" />
    </>
  ) },
  { key: "operations", label: "Operational requirements", apps: ["serviceops", "inventory"], body: (
    <>
      <Row lead={<Av who="sam" />} t="Sam is free" s="Friday, 10:00" end={<Dot c="#1FA971" />} />
      <Row lead={<span className="wc2-ini">V</span>} t="Compressor valve" s="3 in stock" end={<Dot c="#1FA971" />} />
    </>
  ) },
  { key: "rules", label: "Rules and approvals", apps: ["ctrl"], body: (
    <>
      <Row t="Approval mode" end={<span className="wc2-mode">Ask first</span>} />
      <Row t="Can book jobs" end={<span className="wc2-ok">Allowed</span>} />
    </>
  ) },
];


function AppTag({ a, compact = false }: { a: AppKey | "ctrl"; compact?: boolean }) {
  if (a === "ctrl") {
    return (
      <span className="wc2-app">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/symbol-color.png" alt="" width={14} height={14} />EVOQ CTRL
      </span>
    );
  }
  const name = { crm: "CRM", desk: "Desk", serviceops: "ServiceOps", inventory: "Inventory" }[a as string] ?? a;
  if (compact) return <span className="wc2-app ic" title={name}><AppIcon app={a} size={18} /></span>;
  return <span className="wc2-app"><AppIcon app={a} size={14} />{name}</span>;
}

export function CtxCard({ c }: { c: Ctx }) {
  return (
    <div className="wc2-card">
      <div className="wc2-card-h">
        <b>{c.label}</b>
        {c.apps.map((a) => <AppTag key={a} a={a} compact={c.apps.length > 1} />)}
      </div>
      <div className="wc2-prev">{c.body}</div>
    </div>
  );
}

export const Outcome = ({ wide = false }: { wide?: boolean }) => (
  <div className={`wc-card out${wide ? " wide" : ""}`}>
    <div className="wc-card-h">
      <span className="wc-ic out">
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M8 1.8l1.8 3.7 4 .6-2.9 2.8.7 4L8 11l-3.6 1.9.7-4L2.2 6.1l4-.6z" /></svg>
      </span>
      <span className="wc-k">Proposed next step</span>
      <span className="wc-pill ready">Ready for review</span>
    </div>
    <p className="wc-desc">Book Sam for Friday at 10:00, reserve a compressor valve and send Northgate the visit time.</p>
    <ul className="wc-checks">
      <li>Ticket, records and history read</li>
      <li>Procedure and warranty checked</li>
      <li>Approval mode applied: ask first</li>
    </ul>
    <div className="wc-actions"><span className="ghost">Review</span><span className="primary">Approve</span></div>
  </div>
);
