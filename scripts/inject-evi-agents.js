/* Builds the "EVI and agents" sections for the embedded product pages (public/site/products-*.html): plain HTML + CSS,
   looping with CSS keyframes only. The pages hydrate their own React and would undo any edit to their HTML, so the sections are
   written to public/site/evi-agents/<page>.html and put in place by components/live/LiveFrame.tsx after the page has loaded.
   Run: node scripts/inject-evi-agents.js
   Also overwrites the old AI logo images in public/site/images with the current EVOQ AI symbol and badge. */
const fs = require("node:fs");
const path = require("node:path");

const SITE = path.join(__dirname, "..", "public", "site");
const MARK = 'data-evi-agents="1"';

const P = {
  desk: {
    file: "products-desk.html", layout: "split", name: "Desk",
    bg: "linear-gradient(135deg,#F0FDFA 0%,#FFFFFF 60%,#ECFEFF 100%)", dark: false, accent: "#0D9488", deep: "#0F766E", soft: "#E6F7F4", ink: "#0F2F3F", body: "rgba(15,47,63,0.7)",
    h2: "EVI and agents resolve support requests faster.",
    p: "A background agent triages new tickets as they arrive. EVI finds the customer history and similar tickets, drafts the reply, and you approve it before anything is sent. Agents start in draft mode.",
    agent: "Ticket Triage", at: "Background · 9:02 AM",
    list: [["Login failure · Orion Foods", "Urgent · Support Tier 2"], ["Invoice question · Northgate", "Billing team"], ["Password reset · Halo Health", "Self-serve link"]],
    plan: { title: "Draft reply to Orion Foods", sub: "2 similar tickets and 1 knowledge base article found", steps: ["Reset the locked session", "Send the draft reply", "Link the knowledge base article"], risk: "External message", done: "Reply sent · logged · Undo available" },
  },
  projects: {
    file: "products-projects.html", layout: "flow", name: "Projects",
    bg: "linear-gradient(180deg,#F5F3FF 0%,#FFFFFF 100%)", dark: false, accent: "#6D4AE8", deep: "#4C32B8", soft: "#EEEAFE", ink: "#1E1B3A", body: "rgba(30,27,58,0.7)",
    h2: "EVI and agents spot project delays before they happen.",
    p: "A background agent watches your plan every morning and flags tasks that will slip. EVI gathers the dependencies and workload, proposes the fix and drafts the status update. You approve it.",
    agent: "Delivery Risk Monitor", at: "Background · 6:30 AM",
    signal: "Task “Vendor sign-off” is 3 days behind and blocks 2 other tasks.",
    ctx: ["Plan v4", "Task dependencies", "Team workload"],
    plan: { title: "Keep the launch on track", sub: "", steps: ["Move sign-off to Thursday", "Rebalance 2 tasks to Priya N.", "Draft the client status update"], risk: "Internal", done: "Plan applied · logged · Undo available" },
  },
  inventory: {
    file: "products-inventory.html", layout: "digest", name: "Inventory",
    bg: "linear-gradient(135deg,#FFFFFF 0%,#FFF8F5 55%,#FBE6EE 100%)", dark: false, accent: "#D6336C", deep: "#A61E4D", soft: "#FCE8EF", ink: "#3B1226", body: "rgba(59,18,38,0.7)",
    h2: "EVI and agents keep stock where it should be.",
    p: "A background agent checks stock levels and supplier lead times overnight. EVI explains what is running low and drafts the purchase order. You review it, and nothing is ordered until you approve.",
    agent: "Stock Level Monitor", at: "Background · 6:00 AM",
    stats: [["3", "below reorder level"], ["2", "slow movers"], ["1", "needs review"]],
    list: [["Compressor valve 12 mm", "3 left · reorder at 10", "Low"], ["Filter cartridge", "8 left · reorder at 12", "Low"], ["Copper fitting 22 mm", "Supplier lead time up to 9 days", "Watch"]],
    plan: { title: "Draft purchase order", sub: "40 compressor valves from Apex Supply, lead time 4 days", steps: ["Create the purchase order", "Add the supplier note", "Notify the stores lead"], risk: "Financial", done: "Purchase order sent · logged · Undo available" },
  },
  hrms: {
    file: "products-hrms.html", layout: "split", name: "HRMS",
    bg: "radial-gradient(circle at 10% 90%,rgba(208,255,113,0.12),transparent 40%),linear-gradient(160deg,#003D2E 0%,#00261D 100%)", dark: true, accent: "#D0FF71", deep: "#00261D", soft: "rgba(255,255,255,0.08)", ink: "#FFFFFF", body: "rgba(255,255,255,0.78)",
    h2: "EVI and agents handle routine HR work, you stay in charge.",
    p: "A background agent checks leave requests and onboarding checklists against policy. EVI answers employee questions from the policy pages and prepares approvals for HR to review.",
    agent: "Leave Request Checker", at: "Background · 8:15 AM",
    list: [["Leave · Ana K. · 3 days", "Within balance · no clash", "Ready"], ["Leave · Tom B. · 5 days", "Team clash on the 12th to 14th", "Review"], ["Onboarding · Sana R.", "2 checklist items still open", "Open"]],
    plan: { title: "Approve 1 leave, flag 1 for the manager", sub: "Asked by HR: “Who is ready for approval today?”", steps: ["Approve Ana K.'s leave", "Send Tom B.'s request to the manager", "Remind Sana R. about 2 open items"], risk: "Internal", done: "Approvals recorded · logged · Undo available" },
  },
  skillberry: {
    file: "products-skillberry.html", layout: "flow", name: "Skillberry",
    bg: "#FAF8F2", dark: false, accent: "#B7791F", deep: "#7C4A03", soft: "#F6EBD4", ink: "#2B2415", body: "rgba(43,36,21,0.7)",
    h2: "EVI and agents build learning around each person's gaps.",
    p: "A background agent compares course progress with the skill matrix every week. EVI explains who is behind, builds the refresher and a short quiz. You approve before anyone is notified.",
    agent: "Skill Gap Monitor", at: "Background · weekly",
    signal: "4 learners are behind on Safety Level 2, due in 6 days.",
    ctx: ["Course progress", "Skill matrix", "Overdue training"],
    plan: { title: "Close the Safety Level 2 gap", sub: "", steps: ["Assign the refresher course", "Send a friendly reminder", "Generate a 5 question quiz"], risk: "External message", done: "Assigned and notified · logged · Undo available" },
  },
  campaigns: {
    file: "products-campaigns.html", layout: "digest", name: "Campaigns",
    bg: "linear-gradient(135deg,#FFFFFF 0%,#FAF5FF 55%,#F1E6FF 100%)", dark: false, accent: "#7C3AED", deep: "#5B21B6", soft: "#F1E8FE", ink: "#27114A", body: "rgba(39,17,74,0.7)",
    h2: "EVI and agents build your next campaign.",
    p: "A background agent refreshes your audience segments every Monday. EVI reviews past results, suggests the next send and writes two subject lines. You approve the audience and the copy before it goes out.",
    agent: "Audience Builder", at: "Background · Mon 7:00 AM",
    stats: [["3", "segments refreshed"], ["1,636", "contacts reached"], ["1", "needs review"]],
    list: [["Lapsed for 90 days", "1,240 contacts", "New"], ["Joined this month", "310 contacts", "Ready"], ["High value", "86 contacts", "Ready"]],
    plan: { title: "Send “We miss you” to Lapsed for 90 days", sub: "2 subject lines drafted, best send time Tuesday 10:00", steps: ["Confirm the audience of 1,240", "Choose a subject line", "Schedule the send"], risk: "External message", done: "Campaign scheduled · logged · Undo available" },
  },
  configx: {
    file: "products-configx.html", layout: "digest", name: "ConfigX",
    bg: "radial-gradient(circle at 85% 20%,rgba(255,212,0,0.14),transparent 45%),#1C1A15", dark: true, accent: "#FFD400", deep: "#1C1A15", soft: "rgba(255,255,255,0.08)", ink: "#FFFFFF", body: "rgba(255,255,255,0.76)",
    h2: "EVI and agents keep every configuration valid and priced right.",
    p: "A background agent checks each configuration against your compatibility and pricing rules. EVI explains any conflict, proposes the fix and prepares the quote. You approve before it reaches the customer.",
    agent: "Configuration Validator", at: "Background · on every save",
    stats: [["24", "configurations checked"], ["2", "conflicts found"], ["1", "price below floor"]],
    list: [["Motor 5 kW + Frame A", "Not compatible", "Conflict"], ["Quote Q-2204", "Margin 18%, floor is 22%", "Price"], ["Drive unit D2", "Compatible", "OK"]],
    plan: { title: "Fix the configuration and prepare quote Q-2204", sub: "Margin returns to 23%", steps: ["Swap Frame A for Frame B", "Apply the standard discount rule", "Prepare the quote for review"], risk: "Financial", done: "Quote prepared · logged · Undo available" },
  },
};

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const SYM = "images/ai-evi-symbol.png";

const css = (c) => `
<style>
@keyframes eva-a{0%,4%{opacity:0;transform:translateY(10px)}10%,94%{opacity:1;transform:none}100%{opacity:0}}
@keyframes eva-b{0%,16%{opacity:0;transform:translateY(10px)}24%,94%{opacity:1;transform:none}100%{opacity:0}}
@keyframes eva-c{0%,34%{opacity:0;transform:translateY(12px)}44%,94%{opacity:1;transform:none}100%{opacity:0}}
@keyframes eva-press{0%,62%{transform:none;box-shadow:none}66%{transform:scale(.94);box-shadow:0 0 0 5px ${c.accent}44}72%,100%{transform:none;box-shadow:none}}
@keyframes eva-btnout{0%,70%{opacity:1}74%,94%{opacity:0}100%{opacity:0}}
@keyframes eva-done{0%,72%{opacity:0;transform:translateY(6px)}78%,94%{opacity:1;transform:none}100%{opacity:0}}
@keyframes eva-pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.4;transform:scale(.7)}}
.eva{position:relative;padding:72px 20px;background:${c.bg};color:${c.ink};font-family:inherit}
.eva *{box-sizing:border-box}
.eva-in{max-width:1240px;margin:0 auto;display:grid;gap:36px;align-items:center}
.eva-eye{display:inline-flex;align-items:center;gap:8px;margin:0 0 14px;padding:5px 12px;border-radius:999px;background:${c.soft};font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:${c.dark ? c.accent : c.deep}}
.eva-eye img{width:16px;height:16px;object-fit:contain}
.eva h2{margin:0;font-size:clamp(28px,3.4vw,44px);line-height:1.1;letter-spacing:-.03em;font-weight:800;color:${c.ink}}
.eva-p{margin:16px 0 0;font-size:16.5px;line-height:1.65;color:${c.body};max-width:54ch}
.eva-cta{display:inline-flex;align-items:center;gap:8px;margin-top:26px;padding:13px 26px;border-radius:999px;background:${c.accent};color:${c.dark ? c.deep : "#fff"};font-size:15px;font-weight:700;text-decoration:none;box-shadow:0 18px 36px -16px ${c.accent}99}
.eva-card{background:#fff;color:#1F2430;border-radius:20px;padding:16px 18px;box-shadow:0 0 0 1px rgba(31,36,48,.08),0 40px 70px -44px rgba(0,0,0,.55);min-width:0}
.eva-agent{display:flex;align-items:center;gap:8px;margin:0 0 12px;font-size:12.5px;font-weight:700;color:#4B5563}
.eva-agent i{width:8px;height:8px;border-radius:50%;background:#1FA971;animation:eva-pulse 1.4s ease-in-out infinite}
.eva-agent b{color:${c.dark ? "#1F2430" : c.deep}}
.eva-list{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.eva-list li{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:12px;background:#F6F6FB;font-size:13.5px;font-weight:600}
.eva-list li small{display:block;font-size:11.5px;font-weight:500;color:#6B7280}
.eva-list li span:first-child{flex:1;min-width:0}
.eva-tag{padding:2px 9px;border-radius:999px;background:#fff;box-shadow:inset 0 0 0 1px rgba(31,36,48,.12);font-size:11px;font-weight:700;color:#4B5563;white-space:nowrap}
.eva-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:0 0 10px}
.eva-stats div{padding:9px 11px;border-radius:12px;background:#F6F6FB}
.eva-stats b{display:block;font-size:20px;line-height:1;font-weight:800;color:${c.dark ? "#1C1A15" : c.deep}}
.eva-stats span{display:block;margin-top:4px;font-size:11px;color:#6B7280;line-height:1.25}
.eva-plan{margin-top:12px;padding:14px 16px;border-radius:16px;background:#fff;box-shadow:0 0 0 1.5px ${c.dark ? "#1C1A15" : c.accent}66,0 24px 40px -30px rgba(0,0,0,.5)}
.eva-plan-h{display:flex;align-items:center;gap:8px;font-size:11.5px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:${c.dark ? "#4B5563" : c.deep}}
.eva-plan-h img{width:16px;height:16px;object-fit:contain}
.eva-plan-h em{margin-left:auto;font-style:normal;padding:2px 9px;border-radius:999px;background:#FDEFD3;color:#9A5B06;font-size:10.5px;letter-spacing:0}
.eva-plan h3{margin:8px 0 2px;font-size:15px;font-weight:800;color:#12131A}
.eva-plan p{margin:0 0 8px;font-size:12.5px;color:#6B7280}
.eva-plan ul{list-style:none;margin:8px 0 0;padding:0;display:grid;gap:6px}
.eva-plan li{display:flex;gap:9px;align-items:flex-start;font-size:13px;color:#1F2430}
.eva-plan li:before{content:"";flex:none;width:15px;height:15px;margin-top:1px;border-radius:5px;background:${c.dark ? "#1C1A15" : c.accent} url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M4 8.4l2.6 2.6L12 5.6' fill='none' stroke='${c.dark ? "%23FFD400" : "%23fff"}' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E") center/11px no-repeat}
.eva-foot{position:relative;margin-top:12px;min-height:34px}
.eva-btns{position:absolute;right:0;top:0;display:flex;gap:6px;animation:eva-btnout 14s infinite}
.eva-btns span{padding:7px 14px;border-radius:999px;font-size:12px;font-weight:700;color:#6B7280}
.eva-btns .go{background:${c.dark ? "#1C1A15" : c.accent};color:${c.dark ? c.accent : "#fff"};animation:eva-press 14s infinite}
.eva-done{position:absolute;inset:0;display:flex;align-items:center;padding:0 12px;border-radius:12px;background:#22A05A;color:#fff;font-size:12.5px;font-weight:700;opacity:0;animation:eva-done 14s infinite}
.eva .a1{animation:eva-a 14s infinite}.eva .a2{animation:eva-b 14s infinite}.eva .a3{animation:eva-c 14s infinite}
.eva-note{margin:10px 0 0;text-align:center;font-size:11px;color:${c.dark ? "rgba(255,255,255,.6)" : "#7A8294"}}
.eva-flow{display:grid;gap:16px}.eva-left{display:grid;gap:14px}
.eva-sig{padding:14px 16px;border-radius:16px;background:#fff;color:#1F2430;font-size:14.5px;font-weight:600;line-height:1.4;box-shadow:0 0 0 1px rgba(31,36,48,.08)}
.eva-ctx{display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:11.5px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:${c.body}}
.eva-ctx b{padding:5px 12px;border-radius:999px;background:${c.soft};font-size:12.5px;letter-spacing:0;text-transform:none;color:${c.dark ? "#fff" : c.deep}}
@media(min-width:960px){.eva-split .eva-in,.eva-digest .eva-in{grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:56px}.eva-flow-w .eva-in{grid-template-columns:1fr}.eva-flow-w .eva-head{max-width:760px}.eva-flow{grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);align-items:start}.eva-flow .eva-plan{margin-top:0}}
@media(max-width:640px){.eva{padding:52px 16px}.eva-stats{grid-template-columns:1fr 1fr 1fr}.eva-btns span{padding:7px 10px}}
@media(prefers-reduced-motion:reduce){.eva *{animation:none !important}.eva .a1,.eva .a2,.eva .a3{opacity:1}.eva-btns{display:none}.eva-done{opacity:1}}
</style>`;

function planCard(c) {
  const p = c.plan;
  return `<div class="eva-plan a3"><div class="eva-plan-h"><img src="${SYM}" alt=""/>EVI plan<em>${esc(p.risk)}</em></div>
<h3>${esc(p.title)}</h3>${p.sub ? `<p>${esc(p.sub)}</p>` : ""}<ul>${p.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
<div class="eva-foot"><div class="eva-btns"><span>Dismiss</span><span>Edit</span><span class="go">Approve &amp; execute</span></div><div class="eva-done">${esc(p.done)}</div></div></div>`;
}

function build(key) {
  const c = P[key];
  const head = `<div class="eva-head"><p class="eva-eye"><img src="${SYM}" alt=""/>EVI and agents in ${esc(c.name)}</p><h2>${esc(c.h2)}</h2><p class="eva-p">${esc(c.p)}</p><a class="eva-cta" href="products-ai.html">Explore EVI and agents<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></a></div>`;
  const strip = `<p class="eva-agent"><i></i><b>${esc(c.agent)}</b> · ${esc(c.at)}</p>`;
  let visual = "";
  let cls = "eva-split";
  if (c.layout === "flow") {
    visual = `<div class="eva-flow"><div class="eva-left"><div class="eva-card a1">${strip}<div class="eva-sig">${esc(c.signal)}</div></div>
<div class="eva-ctx a2"><span>Context EVI used</span>${c.ctx.map((x) => `<b>${esc(x)}</b>`).join("")}</div></div>${planCard(c)}</div>`;
    return `<section class="eva eva-flow-w" ${MARK}>${css(c)}<div class="eva-in">${head}<div>${visual}<p class="eva-note">Sample data, shown for illustration.</p></div></div></section>`;
  }
  const rows = c.list.map((r) => `<li><span>${esc(r[0])}<small>${esc(r[1])}</small></span>${r[2] ? `<span class="eva-tag">${esc(r[2])}</span>` : ""}</li>`).join("");
  if (c.layout === "digest") {
    cls = "eva-digest";
    visual = `<div class="eva-card"><div class="a1">${strip}<div class="eva-stats">${c.stats.map((s) => `<div><b>${esc(s[0])}</b><span>${esc(s[1])}</span></div>`).join("")}</div></div><ul class="eva-list a2">${rows}</ul>${planCard(c)}</div>`;
  } else {
    visual = `<div class="eva-card"><div class="a1">${strip}</div><ul class="eva-list a2">${rows}</ul>${planCard(c)}</div>`;
  }
  return `<section class="eva ${cls}" ${MARK}>${css(c)}<div class="eva-in">${head}<div>${visual}<p class="eva-note">Sample data, shown for illustration.</p></div></div></section>`;
}

const OUT = path.join(SITE, "evi-agents");
fs.mkdirSync(OUT, { recursive: true });
for (const [key, c] of Object.entries(P)) {
  fs.writeFileSync(path.join(OUT, c.file), build(key));
  console.log("wrote evi-agents/" + c.file);
}

/* the old AI logo files used by these pages: replaced with the current symbol and badge */
const IMG = path.join(SITE, "images");
const AI = path.join(__dirname, "..", "public", "ai");
fs.copyFileSync(path.join(AI, "evi-symbol.png"), path.join(IMG, "ai-evi-symbol.png"));
fs.copyFileSync(path.join(AI, "ai-logo-icon.png"), path.join(IMG, "ai-ai-logo-icon.png"));
fs.copyFileSync(path.join(AI, "evi-symbol.png"), path.join(IMG, "ai-menu-icn.png"));
console.log("logo images refreshed");
