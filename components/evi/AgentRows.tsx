import "./evi.css";

export type AgentRow = { name: string; does: string; status: "Active" | "Paused" | "Needs review" };

/* Background agents are listed by job, with a status dot. No avatars, no faces. */
export function AgentRows({ rows }: { rows: AgentRow[] }) {
  return (
    <ul className="ev-agents">
      {rows.map((r) => (
        <li className="ev-agent" key={r.name}>
          <span className="ev-agent-ic" aria-hidden="true">
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M2 8h3l2-5 2 10 2-5h3" /></svg>
          </span>
          <span className="ev-agent-t">{r.name}<small>{r.does}</small></span>
          <span className={`ev-status ${r.status === "Paused" ? "paused" : r.status === "Needs review" ? "review" : ""}`}><i />{r.status}</span>
        </li>
      ))}
    </ul>
  );
}
