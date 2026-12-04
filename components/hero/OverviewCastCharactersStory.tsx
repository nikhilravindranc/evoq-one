"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ProductBadge } from "@/components/shared/ProductBadge";
import { AgentTile, PersonAvatar, Stage, Tick, card, ease, label } from "./story/kit";

const DANA = "/characters/dana-photo-3.webp"; // the real photo of the manager, the same one the home page uses

/* The hero's opening visual: Ask, Plan, Approve, in two scenes that loop.
   Scene 1, ask: Dana's portrait card with the prompt typed into the frosted bar at its foot, and the EVI symbol beside it.
   Scene 2, plan and approve: one EVI plan card with a one line intent, three steps with checkboxes, the app each step
   comes from, a risk badge per step and a decision bar. Dana approves and the card turns into a receipt with Undo.
   There are no AI characters and no agent roster: EVI is one assistant, shown as the EVOQ AI symbol.
   Records, names and counts are sample data. */

const REQUEST = "Prepare my week";
const GREEN = "#1FA971", VIOLET = "#6D5BFF";

type Step = {
  key: string;
  title: string;
  outcome: string;
  app: "crm" | "desk" | "serviceops" | "billing";
  appName: string;
  risk: "Internal" | "External message";
  at: number; // seconds: EVI ticks this step off as it prepares it
};

const STEPS: Step[] = [
  { key: "quote", title: "Follow up on Quote 1187, no reply", outcome: "Quote Follow-up", app: "crm", appName: "CRM", risk: "External message", at: 4.6 },
  { key: "dispatch", title: "Reassign Ticket 4821, unit not cooling", outcome: "Dispatch Recovery", app: "serviceops", appName: "ServiceOps", risk: "Internal", at: 5.4 },
  { key: "invoice", title: "Remind Alder & Finch about Invoice 2041", outcome: "Invoice Collection", app: "billing", appName: "Billing", risk: "External message", at: 6.2 },
];

// seconds into the loop
const AT = { type: 0.7, send: 2.7, plan: 3.4, review: 7.4, approved: 8.8, receipt: 9.4, out: 13.4 };
const LOOP = 15;
const STILL = 7.5; // reduced motion: the plan, ready for review

/* Seconds into the current loop, in 50ms steps. Measured from the clock, so skipped frames do not shift the beats. */
function useLoopClock() {
  const reduce = !!useReducedMotion();
  const [t, setT] = useState(reduce ? STILL : 0);
  useEffect(() => {
    if (reduce) return;
    const start = performance.now();
    let raf = 0;
    const tick = () => {
      const s = (performance.now() - start) / 1000;
      setT(Math.floor((s % LOOP) * 20) / 20);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduce]);
  return { t, reduce };
}

const H = 84; // stage height, in cqw
const small = "clamp(9px, 2.1cqw, 10.5px)";
const frost: CSSProperties = {
  background: "linear-gradient(150deg, rgba(255,255,255,0.34), rgba(214,204,255,0.2))",
  backdropFilter: "blur(14px) saturate(1.5)",
  WebkitBackdropFilter: "blur(14px) saturate(1.5)",
  boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.55), 0 10px 24px -12px rgba(20,14,70,0.55)",
};
const frame: CSSProperties = { position: "absolute", borderRadius: "4.4cqw", background: "#fff", padding: "1.1cqw", boxSizing: "border-box" };

function Pill({ children, bg, fg, style }: { children: React.ReactNode; bg: string; fg: string; style?: CSSProperties }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", height: "4.6cqw", padding: "0 2cqw", borderRadius: 999, background: bg, color: fg, fontSize: "clamp(8.5px, 2cqw, 10px)", fontWeight: 700, whiteSpace: "nowrap", ...style }}>
      {children}
    </span>
  );
}

function Checkbox({ on }: { on: boolean }) {
  return (
    <motion.span
      aria-hidden
      initial={false}
      animate={{ backgroundColor: on ? VIOLET : "#fff", borderColor: on ? VIOLET : "#C9CDE0" }}
      transition={{ duration: 0.3 }}
      style={{ flexShrink: 0, width: "4.6cqw", height: "4.6cqw", borderRadius: "1.2cqw", border: "1.5px solid", display: "grid", placeItems: "center" }}
    >
      <motion.svg width="68%" height="68%" viewBox="0 0 16 16" fill="none" initial={false} animate={{ opacity: on ? 1 : 0, scale: on ? 1 : 0.5 }} transition={{ duration: 0.25 }}>
        <path d="M3.5 8.4 6.6 11.5 12.5 5" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </motion.svg>
    </motion.span>
  );
}

export function OverviewCastCharactersStory() {
  const { t, reduce } = useLoopClock();
  const at = (s: number) => t >= s;
  const ask = !at(AT.plan) || at(AT.out);
  const plan = at(AT.plan) && !at(AT.out);
  const typedN = Math.max(0, Math.min(REQUEST.length, Math.floor((t - AT.type) * 12)));
  const sent = at(AT.send) && !at(AT.out);
  const ready = at(STEPS[2].at + 0.6);
  const review = at(AT.review) && !at(AT.approved);
  const approved = at(AT.approved) && !at(AT.out);
  const receipt = at(AT.receipt) && !at(AT.out);

  return (
    <Stage>
      <div style={{ position: "relative", height: `${H}cqw` }}>
        {/* Scene 1: ask */}
        <motion.div
          initial={false}
          animate={{ opacity: ask ? 1 : 0, scale: ask ? 1 : 0.94, filter: ask ? "blur(0px)" : "blur(6px)" }}
          transition={{ duration: 0.55, ease }}
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {/* Dana, with the prompt inside her card */}
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, ease }}
            style={{ ...frame, left: "12cqw", top: "8cqw", width: "46cqw", height: "64cqw", zIndex: 2, boxShadow: "0 30px 50px -22px rgba(16,12,60,0.65), 0 0 0 1px rgba(16,20,50,0.04)" }}
          >
            <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: "3.4cqw", overflow: "hidden", background: "#CFDDF7" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={DANA} alt="" aria-hidden style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 20%" }} />
              <span style={{ position: "absolute", left: "2.4cqw", top: "2.2cqw", fontSize: small, fontWeight: 700, color: "#1F2430", whiteSpace: "nowrap" }}>Dana, Managing Director</span>
              <div style={{ ...frost, position: "absolute", left: "2cqw", right: "2cqw", bottom: "2cqw", height: "10cqw", borderRadius: "2.8cqw", display: "flex", alignItems: "center", gap: "1.8cqw", padding: "0 1.8cqw 0 2.4cqw", boxSizing: "border-box" }}>
                <span style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: "0.3cqw" }}>
                  <span style={{ fontSize: "clamp(7.5px, 1.7cqw, 9px)", fontWeight: 700, letterSpacing: ".06em", textTransform: "uppercase", color: "rgba(255,255,255,0.82)", whiteSpace: "nowrap" }}>Ask EVI</span>
                  <span style={{ fontSize: "clamp(10px, 2.7cqw, 13.5px)", fontWeight: 600, color: "#fff", lineHeight: 1.2, minHeight: "1.2em", whiteSpace: "nowrap", textShadow: "0 1px 2px rgba(20,14,70,0.35)" }}>
                    {REQUEST.slice(0, reduce ? REQUEST.length : typedN)}
                    {!reduce && !sent && <span style={{ display: "inline-block", width: 1.5, height: "1em", marginLeft: 1, background: "#fff", verticalAlign: "-2px", animation: "wcPulse 0.9s ease-in-out infinite" }} />}
                  </span>
                </span>
                <motion.span
                  initial={false}
                  animate={{ scale: sent ? [1, 1.22, 1] : 1, backgroundColor: typedN >= REQUEST.length || reduce ? "#4747E0" : "rgba(30,27,75,0.55)" }}
                  transition={{ duration: 0.35 }}
                  style={{ flexShrink: 0, width: "6.4cqw", aspectRatio: "1 / 1", borderRadius: "50%", display: "grid", placeItems: "center" }}
                >
                  <svg width="46%" height="46%" viewBox="0 0 16 16" fill="none"><path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </motion.span>
              </div>
            </div>
          </motion.div>

          {/* EVI, one assistant, shown as the symbol */}
          <motion.div
            initial={false}
            animate={{ opacity: sent ? 1 : 0.9, scale: sent ? 1 : 0.96 }}
            transition={{ duration: 0.5, ease }}
            style={{ position: "absolute", left: "64cqw", top: "30cqw", display: "flex", flexDirection: "column", alignItems: "center", gap: "2cqw", zIndex: 3 }}
          >
            <AgentTile size="17cqw" glow={sent} />
            <span style={{ ...label, color: "#fff", textShadow: "0 1px 8px rgba(20,16,80,0.4)", textAlign: "center", lineHeight: 1.2 }}>
              EVI
              <span style={{ display: "block", fontWeight: 600, opacity: 0.85, fontSize: "clamp(8.5px, 1.9cqw, 10px)" }}>{sent ? "Reading your apps…" : "AI assistant"}</span>
            </span>
          </motion.div>
        </motion.div>

        {/* Scene 2: the plan */}
        <motion.div
          initial={false}
          animate={{ opacity: plan ? 1 : 0, y: plan ? 0 : 16 }}
          transition={{ duration: 0.55, ease }}
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          <div style={{ ...card, position: "absolute", left: 0, right: 0, top: "6cqw", borderRadius: 18, padding: "3cqw", boxSizing: "border-box" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "2cqw" }}>
              <AgentTile size="8cqw" style={{ boxShadow: "0 0 0 2px #8F7BFF" }} />
              <span style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: "0.4cqw" }}>
                <span style={{ fontSize: "clamp(11px, 3.1cqw, 14.5px)", fontWeight: 800, color: "#1F2430", letterSpacing: "-.01em", whiteSpace: "nowrap" }}>EVI plan</span>
                <span style={{ fontSize: small, fontWeight: 600, color: "#5F6B7A", whiteSpace: "nowrap" }}>Prepare my week across 4 teams</span>
              </span>
              <Pill bg={approved ? "rgba(34,160,90,0.14)" : ready ? "rgba(245,158,11,0.16)" : "#EFEBFF"} fg={approved ? "#167A43" : ready ? "#B45309" : "#4B3FD6"}>
                {approved ? "Approved" : ready ? "Awaiting approval" : "Preparing"}
              </Pill>
            </div>

            <div style={{ marginTop: "2.4cqw" }}>
              {STEPS.map((s) => {
                const done = at(s.at);
                return (
                  <div key={s.key} style={{ position: "relative", display: "flex", alignItems: "center", gap: "2cqw", minHeight: "11.6cqw", borderTop: "1px solid #EEF0F6" }}>
                    <Checkbox on={done} />
                    <span style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: "0.9cqw" }}>
                      <span style={{ fontSize: "clamp(10px, 2.7cqw, 13px)", fontWeight: 700, color: "#1F2430", lineHeight: 1.2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{s.title}</span>
                      <span style={{ display: "flex", alignItems: "center", gap: "1.6cqw", fontSize: small, color: "#5F6B7A", fontWeight: 600, whiteSpace: "nowrap" }}>
                        <span style={{ display: "inline-flex", alignItems: "center", gap: "1.2cqw", padding: "0.5cqw 1.6cqw 0.5cqw 0.8cqw", borderRadius: 999, background: "#F4F5FA", boxShadow: "inset 0 0 0 1px rgba(16,20,50,0.06)" }}>
                          <ProductBadge productKey={s.app} size={14} />
                          {s.appName}
                        </span>
                        {s.outcome}
                      </span>
                    </span>
                    <Pill
                      bg={s.risk === "Internal" ? "#E8F1FF" : "#FDEFD3"}
                      fg={s.risk === "Internal" ? "#1D4FB8" : "#9A5B06"}
                      style={{ opacity: done ? 1 : 0.35, transition: "opacity .3s" }}
                    >
                      {s.risk}
                    </Pill>
                  </div>
                );
              })}
            </div>

            {/* decision bar, then the receipt once Dana approves */}
            <div style={{ position: "relative", marginTop: "2cqw", height: "10cqw" }}>
              <motion.div
                initial={false}
                animate={{ opacity: ready && !approved ? 1 : 0 }}
                transition={{ duration: 0.3 }}
                style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "flex-end", gap: "1.8cqw" }}
              >
                <span style={{ ...label, color: "rgba(31,36,48,0.6)", marginRight: "auto" }}>Nothing is sent until you approve</span>
                <span style={{ padding: "1.6cqw 3cqw", borderRadius: 999, fontSize: "clamp(9.5px, 2.4cqw, 11.5px)", fontWeight: 700, color: "#5F6B7A", boxShadow: "inset 0 0 0 1.5px #D8DBE8" }}>Dismiss</span>
                <span style={{ padding: "1.6cqw 3cqw", borderRadius: 999, fontSize: "clamp(9.5px, 2.4cqw, 11.5px)", fontWeight: 700, color: "#3A3AC9", boxShadow: "inset 0 0 0 1.5px #CFCBFF" }}>Edit</span>
                <motion.span
                  initial={false}
                  animate={{ scale: review ? [1, 1.06, 1] : 1 }}
                  transition={{ duration: 0.5 }}
                  style={{ padding: "1.6cqw 3.2cqw", borderRadius: 999, fontSize: "clamp(9.5px, 2.4cqw, 11.5px)", fontWeight: 700, color: "#fff", background: "#4747E0", boxShadow: review ? "0 0 0 4px rgba(71,71,224,0.2)" : "none" }}
                >
                  Approve &amp; execute
                </motion.span>
              </motion.div>

              <motion.div
                initial={false}
                animate={{ opacity: receipt ? 1 : 0, y: receipt ? 0 : 8 }}
                transition={{ duration: 0.4, ease }}
                style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", gap: "2cqw", padding: "0 2.4cqw", borderRadius: "2.4cqw", background: "rgba(34,160,90,0.08)", boxShadow: "inset 0 0 0 1px rgba(34,160,90,0.28)" }}
              >
                <Tick size={18} color={GREEN} />
                <span style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: "0.4cqw" }}>
                  <span style={{ fontSize: "clamp(9.5px, 2.5cqw, 12px)", fontWeight: 700, color: "#167A43", whiteSpace: "nowrap" }}>Receipt · 3 steps done</span>
                  <span style={{ fontSize: small, color: "#5F6B7A", fontWeight: 600, whiteSpace: "nowrap" }}>Approved by Dana · logged to her user ID</span>
                </span>
                <PersonAvatar src={DANA} size="7cqw" style={{ objectPosition: "50% 12%", boxShadow: "0 0 0 2px #fff, 0 0 0 3.5px #C9BEFF" }} />
                <span style={{ padding: "1.2cqw 2.6cqw", borderRadius: 999, fontSize: "clamp(9px, 2.2cqw, 11px)", fontWeight: 700, color: "#3A3AC9", boxShadow: "inset 0 0 0 1.5px #CFCBFF", background: "#fff" }}>Undo</span>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </Stage>
  );
}
