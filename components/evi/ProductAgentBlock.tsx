import { PlanCard } from "./PlanCard";
import { AgentRows } from "./AgentRows";
import { INDUSTRIES, type IndustryKey } from "./eviData";
import "./evi.css";

/* One "EVI plus background agent" block for a product page: the job named agent on the left,
   the Plan Card it hands to a person on the right. Sample data. */
export function ProductAgentBlock({ industry, title, lead }: { industry: IndustryKey; title: string; lead: string }) {
  const ind = INDUSTRIES.find((i) => i.key === industry) ?? INDUSTRIES[0];
  return (
    <section className="evs evs-block">
      <div className="evs-inner evs-trust-grid">
        <div>
          <p className="evoq-eyebrow"><span className="dot" />EVI and background agents</p>
          <h2 className="evoq-h2 evs-h2" style={{ textAlign: "left" }}>{title}</h2>
          <p className="evs-sub">{lead}</p>
          <div style={{ marginTop: 18 }}><AgentRows rows={[ind.agent]} /></div>
          <p className="evs-sub" style={{ fontSize: 13 }}>It starts in draft mode. You approve every plan until you choose otherwise.</p>
        </div>
        <div>
          <PlanCard card={{ ...ind.plan, from: ind.plan.from ?? ind.agent.name }} />
          <p className="ev-sample">Sample data, shown for illustration.</p>
        </div>
      </div>
    </section>
  );
}
