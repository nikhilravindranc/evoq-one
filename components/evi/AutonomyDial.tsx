"use client";

import { useState } from "react";
import "./evi.css";

const STAGES = [
  { name: "Draft", title: "Draft mode (default)", text: "The agent runs in parallel and stages Plan Cards in EVI. A person signs off every one.", note: "Nothing happens without approval." },
  { name: "Guardrailed auto-run", title: "Guardrailed auto-run", text: "Once approval accuracy is above 95%, an admin can let the agent act on its own inside set limits, such as posting matched invoices under $1,000.", note: "Outside the limits, it asks first." },
  { name: "Autonomous", title: "Autonomous with circuit breakers", text: "The agent runs around the clock. If errors, anomalies or volumes spike, it pauses itself and alerts an admin.", note: "External messages and regulated data still need a person unless an admin sets a limit." },
];

/* The Earned Autonomy Dial from Admin Agent Studio, as a small interactive control. */
export function AutonomyDial({ initial = 0 }: { initial?: 0 | 1 | 2 }) {
  const [i, setI] = useState<number>(initial);
  const s = STAGES[i];
  return (
    <div className="ev-card ev-dial">
      <div className="ev-track" role="group" aria-label="Autonomy level">
        {STAGES.map((st, k) => <button key={st.name} type="button" className="ev-stage" aria-pressed={i === k} onClick={() => setI(k)}>{st.name}</button>)}
      </div>
      <div className="ev-dial-body" aria-live="polite">
        <b>{s.title}</b>
        <p>{s.text}</p>
        <small>{s.note}</small>
      </div>
    </div>
  );
}
