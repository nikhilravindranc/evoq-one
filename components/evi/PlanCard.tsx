import "./evi.css";

export type Risk = "Internal" | "External message" | "Financial";
export type PlanStep = { text: string; note?: string; source?: string };
export type PlanCardData = {
  /** The job that prepared it, shown as "From: <job>". Leave out for interactive EVI work. */
  from?: string;
  intent: string;
  steps: PlanStep[];
  risk: Risk;
  /** Show the receipt line (after approval) instead of the decision bar. */
  receipt?: string;
};

const riskClass = (r: Risk) => (r === "Internal" ? "internal" : r === "Financial" ? "financial" : "external");

/* The one Plan Card used in every EVOQ app: intent, action diff with checkboxes, source pills, risk tag, decision bar.
   All content is sample data supplied by the caller. */
export function PlanCard({ card, accent = true }: { card: PlanCardData; accent?: boolean }) {
  return (
    <div className={`ev-card${accent ? " accent" : ""}`}>
      <span className="ev-from">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/ai/evi-symbol.png" alt="" />
        {card.from ? <>From: <b>{card.from}</b></> : <b>EVI plan</b>}
      </span>
      <p className="ev-intent">{card.intent}</p>
      <ul className="ev-steps">
        {card.steps.map((s) => (
          <li className="ev-step" key={s.text}>
            <i className="ev-box" aria-hidden="true" />
            <span className="ev-step-t">{s.text}{s.note && <small>{s.note}</small>}</span>
            {s.source && <span className="ev-pill">{s.source}</span>}
          </li>
        ))}
      </ul>
      <div className="ev-foot">
        <span className={`ev-risk ${riskClass(card.risk)}`}>{card.risk}</span>
        {!card.receipt && (
          <span className="ev-actions">
            <span className="ev-btn plain">Dismiss</span>
            <span className="ev-btn ghost">Edit</span>
            <span className="ev-btn primary">Approve &amp; execute</span>
          </span>
        )}
      </div>
      {card.receipt && <div className="ev-receipt">{card.receipt}<span>Undo</span></div>}
    </div>
  );
}
