import { PlanCard } from "@/components/evi/PlanCard";
import { Digest } from "@/components/evi/Digest";
import { AutonomyDial } from "@/components/evi/AutonomyDial";
import { AgentRows } from "@/components/evi/AgentRows";
import { AGENT_ROSTER, INDUSTRIES } from "@/components/evi/eviData";

/* EVOQ AI page: the three places AI appears, and a sample day. One EVI, no characters.
   Everything shown is sample data. */
const DAY = [
  ["7:00 AM", "Overnight, silently", "Invoice matching reconciles 420 vendor bills in parallel. Waitlist Backfill fills 4 cancellations by SMS. Nobody has to do anything."],
  ["8:45 AM", "Morning Digest", "One calm view: 412 invoices matched and staged, 4 cancellations filled, 8 exceptions ready for review. Cleared in minutes with Plan Cards."],
  ["1:15 PM", "Exception only", "Rain delays three technicians. SLA Delay Monitor recalculates routes, sends the approved ETA updates and hands the dispatcher one card for the priority account."],
  ["3:30 PM", "Ask EVI", "A sales director asks EVI to close a deal, schedule onboarding and draft the work order. EVI spans CRM and ServiceOps and shows one Plan Card to approve."],
];

export function AiThreeSurfaces() {
  const crm = INDUSTRIES[0];
  const fin = INDUSTRIES[3];
  return (
    <section id="three-surfaces" className="evs" style={{ scrollMarginTop: 96 }}>
      <div className="evs-inner">
        <div className="evs-head">
          <p className="evoq-eyebrow"><span className="dot" />One EVI, three places</p>
          <h2 className="evoq-h2 evs-h2">AI appears in exactly <span className="accent">three places.</span></h2>
          <p className="evs-sub">No bot to pick, no separate chat per agent. Everything comes back to one EVI workspace, and every change is a plan you approve.</p>
        </div>

        <div className="evs-three">
          <div className="evs-col">
            <div className="evs-col-h"><b>1. EVI command bar</b><span>Everyone</span></div>
            <p className="evs-note">Press Ctrl/Cmd + K, say what you need across apps, and approve one plan.</p>
            <div className="evs-ask">{crm.ask}</div>
            <PlanCard card={crm.plan} />
          </div>
          <div className="evs-col">
            <div className="evs-col-h"><b>2. Action Queue and Morning Digest</b><span>Operators</span></div>
            <p className="evs-note">Background agents run quietly. Only exceptions and finished batches reach you, tagged with the job name.</p>
            <Digest d={fin.digest} />
          </div>
          <div className="evs-col">
            <div className="evs-col-h"><b>3. Agent Studio</b><span>Admins only</span></div>
            <p className="evs-note">Choose which agents run, set limits, and decide how much freedom each one earns.</p>
            <AutonomyDial />
            <AgentRows rows={AGENT_ROSTER} />
          </div>
        </div>

        <h3 className="evs-day-h">A day with EVI</h3>
        <ol className="evs-day">
          {DAY.map(([t, k, d]) => (
            <li key={t}><span className="evs-day-t">{t}</span><b>{k}</b><span>{d}</span></li>
          ))}
        </ol>
        <p className="ev-sample">Sample data, shown for illustration.</p>
      </div>
    </section>
  );
}
