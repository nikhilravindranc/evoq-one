import "./evi.css";
import type { ReactNode } from "react";

export type DigestData = {
  title: string; // "This morning"
  when: string; // "8:45 AM"
  stats: { n: string; label: string; warn?: boolean }[];
  exceptions: { text: string; note: string; from: string }[];
};

/* The Morning Digest in the EVI Action Queue: what background agents finished, and only the exceptions that need a person.
   Numbers are sample data. */
export function Digest({ d, extra }: { d: DigestData; extra?: ReactNode }) {
  return (
    <div className="ev-card">
      <div className="ev-digest-h"><b>{d.title}</b><span>{d.when}</span></div>
      <div className="ev-stats">
        {d.stats.map((s) => <div key={s.label} className={`ev-stat${s.warn ? " warn" : ""}`}><b>{s.n}</b><span>{s.label}</span></div>)}
      </div>
      <ul className="ev-queue">
        {d.exceptions.map((x) => (
          <li className="ev-q" key={x.text}>
            <span className="ev-q-t">{x.text}<small>From: {x.from} · {x.note}</small></span>
            <span className="ev-btn ghost">Review</span>
          </li>
        ))}
      </ul>
      {extra}
    </div>
  );
}
