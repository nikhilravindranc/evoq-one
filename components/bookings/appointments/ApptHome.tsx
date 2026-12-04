"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Caveat } from "next/font/google";
import { I } from "../theme";
import { ProductBadge } from "@/components/shared/ProductBadge";
import { AP_BASE, ApptShell, StartButton } from "./ApptShell";
import { BAND, DEEP, INK, LINE, MIST, MIST_SOFT, MUTED, NEUTRAL, PRIMARY, VIS } from "./palette";

/* Appointment Scheduling, Home. Content from the microsite brief: online booking, appointment management,
   availability rules, the appointment lifecycle, industries, EVI, integrations, why EVOQ Appointments and
   how to get started. White and pale grey sections, real photography, and plain lists instead of card
   grids; the moss green stays on buttons, labels and small marks. Sample data in every product view. */

const hand = Caveat({ subsets: ["latin"], weight: ["600"] });

const PH = (f: string) => `/healthcare/pm/${f}`;
const ST = (f: string) => `/healthcare/stock/${f}`;

const Win = ({ url, children, className = "" }: { url: string; children: ReactNode; className?: string }) => (
  <div className={`ap-win ${className}`}>
    <div className="ap-chrome"><span className="ap-dots" aria-hidden><i /><i /><i /></span><span className="ap-url">{url}</span></div>
    <div className="ah-win-b">{children}</div>
  </div>
);

/* ---------- 1. hero: photo mosaic with two phone screens ---------- */
function HeroVisual() {
  return (
    <div className="ah-mos">
      <div className="ah-mos-grid" aria-hidden>
        <img className="a" src={ST("care-aesthetics.jpg")} alt="" />
        <img className="b" src={ST("pm-tile-wellness.jpg")} alt="" />
        <img className="c" src={ST("pm-tile-physio.jpg")} alt="" />
        <img className="d" src={ST("pm-tile-derm.jpg")} alt="" />
      </div>

      <div className="ah-phone one" aria-label="Client booking screen, sample">
        <div className="ah-ph-notch" />
        <div className="ah-ph-in">
          <div className="ah-ph-top"><span className="ah-logo">R</span><b>Riverside Clinic</b></div>
          <small className="ah-ph-k">Service</small>
          <div className="ah-ph-svc"><b>Initial consultation</b><small>30 min · In person</small></div>
          <small className="ah-ph-k">Provider</small>
          <div className="ah-ph-pro"><img src={PH("doctor.jpg")} alt="" /><b>Dr. Priya</b><em>Next free 14:30</em></div>
          <small className="ah-ph-k">Thursday 19 November</small>
          <div className="ah-ph-slots">
            {["09:00", "09:30", "10:00", "11:00", "14:30", "15:00"].map((t, n) => <span key={t} className={n === 4 ? "on" : n === 2 ? "off" : ""}>{t}</span>)}
          </div>
          <span className="ah-ph-btn">Confirm booking</span>
        </div>
      </div>

      <div className="ah-today" aria-hidden><i />7 appointments today</div>

      <div className="ah-toast" aria-hidden>
        <span className="ah-toast-i">{I.check}</span>
        <span><b>New booking</b><small>Sam Lee · Thu 14:30</small></span>
      </div>
    </div>
  );
}

/* ---------- 2. online booking: one booking page, all six capabilities ---------- */
const BOOK = [
  { t: "Service selection", d: "Present available services with descriptions and appointment durations." },
  { t: "Provider selection", d: "Let clients choose a preferred provider where applicable." },
  { t: "Location selection", d: "Allow clients to choose where their appointment will take place." },
  { t: "Available time slots", d: "Display appointment times according to configured availability." },
  { t: "Booking details", d: "Collect contact information and relevant appointment details." },
  { t: "Online booking page", d: "Share your booking page directly or add it to your website." },
];

const SVC = [["Initial consultation", "30 min"], ["Follow up visit", "20 min"], ["Physiotherapy session", "45 min"]];
const LOC = [["Riverside Clinic", "Ground floor · 6 rooms"], ["City Centre", "Level 2 · 4 rooms"], ["Video appointment", "Online"]];
const PROV = [["Dr. Priya", PH("doctor.jpg")], ["Ana", PH("nurse.jpg")], ["Joy", PH("stock-provider-smile.jpg")]];
const SLOTS = ["09:00", "09:30", "10:00", "11:00", "14:30", "15:00"];
const PICKS = ["svc", "pro", "loc", "slot"] as const;
const DEFAULTS = { svc: 0, pro: 0, loc: 0, slot: 4 };

/* The arrow is drawn to fit the measured gap between a tip and the area it points at. */
function arrowShape(w: number) {
  const y0 = 22, y1 = 31, x1 = w - 8;
  const c1x = w * 0.3, c1y = -4, c2x = w * 0.62, c2y = 58;
  const ang = Math.atan2(y1 - c2y, x1 - c2x);
  const head = (t: number) => `M${x1} ${y1}L${(x1 - 13 * Math.cos(ang + t)).toFixed(1)} ${(y1 - 13 * Math.sin(ang + t)).toFixed(1)}`;
  return { line: `M3 ${y0}C${c1x.toFixed(1)} ${c1y} ${c2x.toFixed(1)} ${c2y} ${x1} ${y1}`, head: head(0.5) + head(-0.5) };
}

type Geo = { w: number; sx0: number; sx1: number; top: number; gl: number; gr: number };

/* A walkthrough on the booking page: one tip at a time, pointing at the area to complete next. Completing
   the area (or pressing Next) moves the tip on. Large screens put the tip beside the window; smaller ones
   show it in a bar above the window. */
function BookingSection() {
  const [step, setStep] = useState(0);
  const [pick, setPick] = useState<Partial<Record<(typeof PICKS)[number], number>>>({});
  const [geo, setGeo] = useState<Geo | null>(null);
  const [seen, setSeen] = useState(false);
  const [auto, setAuto] = useState(true);
  const annot = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const done = step >= 6;

  const advance = (from: number) => setStep((s) => (s === from ? from + 1 : s));
  const choose = (key: (typeof PICKS)[number], i: number, from: number) => { setPick((p) => ({ ...p, [key]: i })); advance(from); };
  const next = () => {
    if (step < 4) { const k = PICKS[step]; setPick((p) => (p[k] === undefined ? { ...p, [k]: DEFAULTS[k] } : p)); }
    setStep((s) => Math.min(6, s + 1));
  };
  const restart = () => { setPick({}); setStep(0); };

  useEffect(() => {
    const measure = () => {
      const a = annot.current, st = stage.current, g = a?.querySelector<HTMLElement>(`[data-g="${Math.min(step, 5)}"]`);
      if (!a || !st || !g) return;
      const ar = a.getBoundingClientRect(), sr = st.getBoundingClientRect(), gr = g.getBoundingClientRect();
      setGeo({ w: ar.width, sx0: sr.left - ar.left, sx1: sr.right - ar.left, top: gr.top - ar.top, gl: gr.left - ar.left, gr: gr.right - ar.left });
    };
    const raf = requestAnimationFrame(measure);
    const ro = new ResizeObserver(() => requestAnimationFrame(measure));
    if (annot.current) ro.observe(annot.current);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [step]);

  /* plays once by itself the first time the section is on screen; any click or key press takes over */
  useEffect(() => {
    const el = annot.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setSeen(true); }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!auto || !seen || step >= 6) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => {
      if (step < 4) { const k = PICKS[step]; setPick((p) => ({ ...p, [k]: DEFAULTS[k] })); }
      setStep((s) => (s === step ? s + 1 : s));
    }, step === 0 ? 2200 : 2600);
    return () => clearTimeout(t);
  }, [auto, seen, step]);

  const gc = (n: number) => `ah-g${step === n ? " on" : step < n ? " fut" : ""}`;
  const cur = BOOK[Math.min(step, 5)];
  const body = done ? (
    <button type="button" className={`ah-replay ${hand.className}`} onClick={restart}>Replay walkthrough</button>
  ) : (
    <>
      <span className="ah-tip-t"><em className="ah-cap-n">{step + 1}</em><b className={hand.className}>{cur.t}</b></span>
      <small>{cur.d}</small>
      <span className="ah-tip-f"><span className="ah-count">{step + 1} of 6</span><button type="button" className="ah-next" onClick={next}>Next {I.arrow}</button></span>
    </>
  );

  const left = step <= 2;
  let tipStyle: React.CSSProperties | undefined;
  let arrow: { style: React.CSSProperties; w: number } | null = null;
  if (geo) {
    tipStyle = left
      ? { top: geo.top - 8, left: 0, width: Math.max(180, geo.sx0 - 60) }
      : { top: geo.top - 8, left: geo.sx1 + 60, width: Math.max(180, geo.w - geo.sx1 - 60) };
    const x0 = left ? geo.sx0 - 54 : geo.gr + 4;
    const w = left ? geo.gl - 4 - x0 : geo.sx1 + 54 - x0;
    if (!done && w > 40) arrow = { w, style: { left: x0, width: w, top: geo.top - 10, transform: left ? undefined : "scaleX(-1)" } };
  }
  const shape = arrow ? arrowShape(arrow.w) : null;

  return (
    <section className="ap-out ap-sec ap-band" id="booking">
      <div className="ap-in">
        <div className="ap-head c wide" data-rv="0">
          <span className="ap-label">Online appointment booking</span>
          <h2 className="ap-h2">Make it easier for clients to book the services they need.</h2>
          <p className="ap-lead">Give clients a clear path from choosing a service to confirming an appointment. They can select a provider, find an available time and submit their details through your online booking page.</p>
        </div>

        <div className="ah-annot" ref={annot} data-rv="1" onPointerDownCapture={() => setAuto(false)} onKeyDownCapture={() => setAuto(false)}>
          <div className="ah-strip" key={`s${step}`} aria-live="polite">{body}</div>

          <div className="ah-stage" ref={stage}>
            <Win url="book.riverside-clinic.example" className="ah-bkwin">
              <div className="ah-bk-top"><span className="ah-logo">R</span><b>Riverside Clinic</b><small>Book an appointment</small></div>
              <div className="ah-bk">
                <div className="ah-bk-col">
                  <div className={gc(0)} data-g="0">
                    <div className="ah-bk-h"><b>1</b>Service</div>
                    {SVC.map(([n, d], i) => (
                      <button key={n} type="button" className={`ah-row${pick.svc === i ? " sel" : ""}`} onClick={() => choose("svc", i, 0)}>
                        <span className="ah-radio" /><span><b>{n}</b><small>{d} · In person</small></span>
                      </button>
                    ))}
                  </div>
                  <div className={gc(1)} data-g="1">
                    <div className="ah-bk-h"><b>2</b>Provider</div>
                    <div className="ah-pros">
                      {PROV.map(([n, im], i) => (
                        <button key={n} type="button" className={pick.pro === i ? "sel" : ""} onClick={() => choose("pro", i, 1)}><img src={im} alt="" />{n}</button>
                      ))}
                    </div>
                  </div>
                  <div className={gc(2)} data-g="2">
                    <div className="ah-bk-h"><b>3</b>Location</div>
                    {LOC.map(([n, d], i) => (
                      <button key={n} type="button" className={`ah-row${pick.loc === i ? " sel" : ""}`} onClick={() => choose("loc", i, 2)}>
                        <span className="ah-radio" /><span><b>{n}</b><small>{d}</small></span>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="ah-bk-col">
                  <div className={gc(3)} data-g="3">
                    <div className="ah-bk-h"><b>4</b>Time</div>
                    <div className="ah-seg">{["Wed 18", "Thu 19", "Fri 20"].map((d, n) => <span key={d} className={n === 1 ? "on" : ""}>{d}</span>)}</div>
                    <div className="ah-slots">
                      {SLOTS.map((t, n) => (
                        <button key={t} type="button" disabled={n === 2} className={pick.slot === n ? "on" : n === 2 ? "off" : ""} onClick={() => choose("slot", n, 3)}>{t}</button>
                      ))}
                    </div>
                  </div>
                  <div className={gc(4)} data-g="4">
                    <div className="ah-bk-h"><b>5</b>Your details</div>
                    <div className="ah-form">
                      {[["Full name", "Sam Lee"], ["Email", "sam@example.com"], ["Reason for the visit", "Back pain for two weeks"]].map(([k, v]) => <label key={k}>{k}<span>{v}</span></label>)}
                    </div>
                    <button type="button" className={`ah-btn-mock${step > 4 ? " ok" : ""}`} onClick={() => advance(4)}>{step > 4 ? <>{I.check}Booking confirmed</> : "Confirm booking"}</button>
                  </div>
                  <div className={gc(5)} data-g="5">
                    <div className="ah-bk-h"><b>6</b>Booking page</div>
                    <div className="ah-link"><span>book.riverside-clinic.example</span><button type="button" className="ah-copy" onClick={() => advance(5)}>{done ? "Copied" : "Copy link"}</button></div>
                  </div>
                </div>
              </div>
            </Win>
          </div>

          {geo && tipStyle && <div className={`ah-wtip ${left ? "l" : "r"}`} key={`t${step}`} style={tipStyle}>{body}</div>}
          {arrow && shape && (
            <svg key={`a${step}`} className="ah-warr" style={arrow.style} width={arrow.w} height={64} viewBox={`0 0 ${arrow.w} 64`} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path className="ln" d={shape.line} /><path className="hd" d={shape.head} />
            </svg>
          )}
        </div>
        <p className="ap-note">{I.check}Clients can book at a time that suits them, without having to coordinate every appointment through calls and messages.</p>
      </div>
    </section>
  );
}

/* ---------- 3. appointment management ---------- */
const DAY = [
  ["09:00 – 09:30", "Lee, consultation", PH("doctor.jpg"), "ok", "Confirmed"],
  ["10:30 – 10:50", "Patel, follow up", PH("doctor.jpg"), "ok", "Confirmed"],
  ["11:00 – 11:45", "Silva, physiotherapy", PH("stock-provider-smile.jpg"), "warn", "Pending"],
  ["14:30 – 15:00", "Sam Lee, consultation", PH("doctor.jpg"), "ok", "Confirmed"],
] as const;
function ScheduleCard() {
  const [view, setView] = useState<"Day" | "Week" | "Month">("Day");
  return (
    <div className="ah-dcard">
      <div className="ah-dcard-h"><span className="ah-logo">R</span><b>Riverside Clinic</b><small>Schedule</small></div>
      <div className="ah-dtabs" role="group" aria-label="Calendar view">
        {(["Day", "Week", "Month"] as const).map((v) => <button key={v} type="button" className={view === v ? "on" : ""} aria-pressed={view === v} onClick={() => setView(v)}>{v}</button>)}
      </div>
      {view === "Day" && (
        <>
          <div className="ah-dstrip">{[["Wed", 18], ["Thu", 19], ["Fri", 20], ["Sat", 21], ["Mon", 23]].map(([d, n]) => <span key={d} className={n === 19 ? "on" : ""}>{d}<b>{n}</b></span>)}</div>
          <div className="ah-dlist">
            {DAY.map(([t, n, im, k, st]) => (
              <div key={t} className="ah-dappt"><span><b>{t}</b><small>{n}</small></span><span className="ah-dappt-r"><img src={im} alt="" /><em className={`ap-badge ${k}`}>{st}</em></span></div>
            ))}
          </div>
        </>
      )}
      {view === "Week" && (
        <div className="ah-week">
          {[["Mon", 14], ["Tue", 18], ["Wed", 16], ["Thu", 21], ["Fri", 12]].map(([d, n]) => (
            <div key={d}><b>{d}</b><span style={{ height: `${(n as number) * 7}px` }} /><small>{n} appts</small></div>
          ))}
        </div>
      )}
      {view === "Month" && (
        <div className="ah-month">{Array.from({ length: 28 }, (_, n) => <span key={n} className={n % 7 === 6 ? "off" : ""}><b>{n + 1}</b><i style={{ width: `${30 + ((n * 37) % 60)}%` }} /></span>)}</div>
      )}
    </div>
  );
}

/* ---------- 4. availability ---------- */
function RulesView() {
  const [buffer, setBuffer] = useState(10);
  const [step, setStep] = useState(30);
  const len = 30;
  const slot = Math.ceil((len + buffer) / step) * step;
  const slots: string[] = [];
  for (let m = 9 * 60; m + len <= 17 * 60; m += slot) {
    if (m >= 12 * 60 && m < 13 * 60) continue;
    slots.push(`${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`);
  }
  return (
    <div className="ah-rules">
      <div className="ah-rules-h"><img src={PH("doctor.jpg")} alt="" /><span><b>Dr. Priya</b><small>General practitioner</small><em className="ap-badge moss">Initial consultation · 30 min</em></span></div>
      <div className="ah-week-h">
        {[["Mon", 20, 70], ["Tue", 20, 70], ["Wed", 30, 50], ["Thu", 20, 70], ["Fri", 20, 50], ["Sat", 0, 0]].map(([d, s, w]) => (
          <div key={d as string}><b>{d}</b><span>{(w as number) > 0 ? <i style={{ left: `${s}%`, width: `${w}%` }} /> : <em>Off</em>}</span></div>
        ))}
      </div>
      <div className="ah-ctl">
        <span>Buffer after</span>
        <div className="ah-chips" role="group" aria-label="Buffer">{[0, 10, 15].map((b) => <button key={b} type="button" className={buffer === b ? "on" : ""} aria-pressed={buffer === b} onClick={() => setBuffer(b)}>{b} min</button>)}</div>
      </div>
      <div className="ah-ctl">
        <span>Booking interval</span>
        <div className="ah-chips" role="group" aria-label="Interval">{[15, 30].map((s) => <button key={s} type="button" className={step === s ? "on" : ""} aria-pressed={step === s} onClick={() => setStep(s)}>{s} min</button>)}</div>
      </div>
      <div className="ah-ctl"><span>Advance booking</span><b>Up to 60 days</b></div>
      <div className="ah-ctl"><span>Blocked</span><b>12:00 to 13:00 lunch · Fri 27 Nov</b></div>
      <div className="ah-out" aria-live="polite">
        <span><b>{slots.length} slots</b> offered on Thursday</span>
        <div>{slots.slice(0, 8).map((s) => <em key={s}>{s}</em>)}{slots.length > 8 && <em>+{slots.length - 8}</em>}</div>
      </div>
    </div>
  );
}

/* ---------- 5. lifecycle: every stage shown in turn, no tabs ---------- */
const LIFE = [
  { t: "Appointment intake", d: "Collect client contact details, service-specific information and custom responses during the booking process." },
  { t: "Confirmations & reminders", d: "Keep clients and providers informed with appointment confirmations, reminders and scheduling updates through supported communication channels." },
  { t: "Payments & deposits", d: "Configure service pricing and payment requirements. Where supported, collect deposits or advance payments as part of the booking process." },
  { t: "Rescheduling & cancellations", d: "Manage appointment changes and apply configured booking policies." },
  { t: "Waitlists", d: "Keep track of clients waiting for a suitable appointment and identify opportunities when availability opens up." },
];
function LifeView({ i }: { i: number }) {
  if (i === 0)
    return (
      <div className="ah-card">
        <span className="ah-k">Before your visit</span>
        {[["Date of birth", "12 Mar 1990"], ["Is this your first visit?", "Yes"], ["Any allergies?", "None"], ["Insurance provider", "Optional"]].map(([k, v]) => <div key={k} className="ah-q"><span>{k}</span><b>{v}</b></div>)}
      </div>
    );
  if (i === 1)
    return (
      <div className="ah-msgs">
        <div className="ah-msg"><span className="ah-ch">Email · Booked</span><b>Your appointment is confirmed</b><small>Thu 19 Nov, 14:30 with Dr. Priya</small></div>
        <div className="ah-msg"><span className="ah-ch">SMS · Day before</span><b>Reminder: tomorrow at 14:30</b><small>Reply C to confirm or R to reschedule</small></div>
        <div className="ah-msg team"><span className="ah-ch">Provider · Morning</span><b>Your day: 7 appointments</b><small>First at 09:00, Lee, consultation</small></div>
      </div>
    );
  if (i === 2)
    return (
      <div className="ah-card">
        <span className="ah-k">Payment</span>
        <div className="ah-q"><span>Initial consultation</span><b>$80.00</b></div>
        <div className="ah-q"><span>Deposit at booking</span><b>$20.00</b></div>
        <div className="ah-q"><span>Due at the visit</span><b>$60.00</b></div>
        <span className="ap-badge ok">{I.check}Deposit paid</span>
      </div>
    );
  if (i === 3)
    return (
      <div className="ah-card">
        <span className="ah-k">Policy</span>
        <div className="ah-q"><span>Free changes</span><b>Up to 24 hours before</b></div>
        <div className="ah-q"><span>Late cancellation</span><b>Deposit kept</b></div>
        <div className="ah-move"><span>Thu 14:30</span>{I.arrow}<span className="on">Fri 09:30</span></div>
        <small className="ah-fine">The client and the provider are both told about the change.</small>
      </div>
    );
  return (
    <div className="ah-card">
      <span className="ah-k">Waitlist · Physiotherapy</span>
      {[["Ana Ruiz", "Any weekday morning"], ["Tom Hart", "Thursdays"], ["Mei Lin", "After 15:00"]].map(([n, p], k) => <div key={n} className={`ah-q${k === 0 ? " hot" : ""}`}><span>{n}</span><b>{p}</b></div>)}
      <span className="ap-badge moss">{I.clock}Slot opened Fri 09:30 · offer to Ana</span>
    </div>
  );
}

/* ---------- 6. industries ---------- */
const INDUSTRIES = [
  { t: "Healthcare & clinics", d: "Schedule consultations, follow-up appointments and provider visits. Manage practitioner availability, appointment durations and location-based schedules.", img: ST("care-clinics-2.jpg"), alt: "Clinician speaking with a patient at a desk" },
  { t: "Beauty & aesthetics", d: "Organize consultations and aesthetic services with provider selection, service durations, appointment preparation and booking requirements.", img: ST("care-aesthetics.jpg"), alt: "Client receiving a facial treatment" },
  { t: "Salons & spas", d: "Manage services, stylist or therapist schedules, appointment durations and client bookings across individual providers.", img: ST("org-aesthetics-facial.jpg"), alt: "Therapist giving a light treatment to a client" },
  { t: "Wellness & fitness", d: "Schedule personal sessions, instructor-led appointments and group activities with appropriate availability and capacity.", img: ST("pm-tile-wellness.jpg"), alt: "Group yoga class in a bright studio" },
  { t: "Professional services", d: "Coordinate consultations and client meetings with specialist selection, appointment requirements and virtual or in-person options.", img: "/industries/v2/ps-main2-hd.jpg", alt: "Adviser meeting a client in an office" },
  { t: "Education & training", d: "Manage student consultations, tutoring sessions and instructor appointments, including individual and group scheduling.", img: "/industries/v2/mo-team-hd.jpg", alt: "Small group working together at a table" },
];

/* ---------- 7. EVI ---------- */
const EVI_POINTS = [
  ["Understand your appointment schedule", "Ask questions about upcoming appointments, provider schedules and appointment activity."],
  ["Find scheduling opportunities", "Identify available provider slots, scheduling gaps and potential conflicts."],
  ["Prepare administrative actions", "Get assistance with schedule updates and other appointment-related tasks, with actions presented for review and approval before execution."],
  ["Assist with booking interactions", "Evolving AI capabilities can help interpret appointment enquiries, identify relevant services and guide clients towards suitable booking options."],
];
function EviCard() {
  const [d, setD] = useState<"ok" | "no" | null>(null);
  return (
    <div className="ah-chat">
      <div className="ah-me">Find an available consultation slot with a provider this Thursday afternoon.</div>
      <div className="ah-bot">
        <span className="ah-who"><img src="/ai/evi-symbol.png" alt="" width={24} height={24} />EVI</span>
        <p>Two providers have a free consultation slot on Thursday afternoon.</p>
        <div className="ah-item"><img className="round" src={PH("doctor.jpg")} alt="" /><span><b>Dr. Priya</b><small>Thu 19 Nov · 14:30</small></span><em className="ap-badge ok">Free</em></div>
        <div className="ah-item"><img className="round" src={PH("nurse.jpg")} alt="" /><span><b>Ana</b><small>Thu 19 Nov · 16:00</small></span><em className="ap-badge ok">Free</em></div>
      </div>
      <div className="ah-prep">
        <span className="ah-k">{d === "ok" ? "Approved" : d === "no" ? "Rejected" : "Prepared for review"}</span>
        <b>Hold Thursday 14:30 with Dr. Priya for Sam Lee</b>
        <small>{d === "ok" ? "The slot is held and Sam was sent the details." : d === "no" ? "Nothing changed." : "A person approves it before anything changes."}</small>
        {!d ? <span className="ah-acts"><button type="button" className="ap-btn ghost sm" onClick={() => setD("no")}>Reject</button><button type="button" className="ap-btn primary sm" onClick={() => setD("ok")}>Approve</button></span> : <button type="button" className="ah-undo" onClick={() => setD(null)}>Undo</button>}
      </div>
    </div>
  );
}

/* ---------- 8. integrations ---------- */
const INT_L = [
  { ic: I.rules, t: "Calendar & scheduling", d: "Work with supported calendar services to coordinate availability and appointments." },
  { ic: I.message, t: "Communication services", d: "Use supported email and SMS integrations for appointment-related communication." },
];
const INT_R = [
  { ic: I.layers, t: "Payment integrations", d: "Support appointment payment requirements through available payment connections." },
  { ic: I.space, t: "EVOQ applications", d: "Extend appointment operations through relevant EVOQ applications, including CRM and other connected services." },
];
const SYNC: [ReactNode, string][] = [
  [<span key="c" className="ah-dot">{I.rules}</span>, "Added to the provider's calendar"],
  [<span key="m" className="ah-dot">{I.message}</span>, "Confirmation sent by email and SMS"],
  [<ProductBadge key="b" productKey="billing" size={34} />, "Deposit recorded in EVOQ Billing"],
  [<ProductBadge key="r" productKey="crm" size={34} />, "Linked to the client in EVOQ CRM"],
];
const APPS = [["bookings", "Bookings"], ["crm", "CRM"], ["billing", "Billing"], ["campaigns", "Campaigns"], ["desk", "Desk"], ["sync", "Sync"]];

/* ---------- 9. why ---------- */
const WHY = [
  { ic: I.edit, t: "Service-led scheduling", d: "Configure appointment services with their own durations, pricing and booking requirements." },
  { ic: I.people, t: "Provider-based availability", d: "Manage schedules around the people delivering each service." },
  { ic: I.rules, t: "Controlled booking", d: "Define when and how clients can book available appointments." },
  { ic: I.appt, t: "Client-facing booking", d: "Give clients a direct way to find and confirm appointments." },
  { ic: I.pin, t: "Multi-location operations", d: "Coordinate services, providers and schedules across supported locations." },
  { ic: I.layers, t: "EVOQ ecosystem", d: "Extend appointment processes through connected EVOQ applications." },
];

/* ---------- 10. get started ---------- */
const START = [
  { ic: I.space, t: "Organization profile", d: "Add your organization details and select your industry." },
  { ic: I.pin, t: "Locations", d: "Set up the places where appointments take place." },
  { ic: I.layers, t: "Services", d: "Add services, descriptions, durations and pricing." },
  { ic: I.people, t: "Providers", d: "Create provider profiles and assign services." },
  { ic: I.clock, t: "Availability & rules", d: "Configure operating hours, provider schedules and booking policies." },
  { ic: I.rules, t: "Booking page", d: "Set up your public booking experience and prepare to accept appointments." },
];

export function ApptHome() {
  return (
    <ApptShell
      hero={
        <div className="ap-hd-in ah-hero">
          <div className="ah-hero-copy">
            <span className="ap-label">EVOQ Appointments</span>
            <h1 className="ah-h1">Appointment scheduling, from first booking to final update.</h1>
            <p className="ap-lead">Give clients an easier way to book services while keeping provider schedules, availability and appointment operations under control.</p>
            <p className="ah-sub">EVOQ Appointments brings online booking and appointment management together, helping service-led organizations coordinate appointments across providers, services and locations.</p>
            <div className="ap-ctas">
              <StartButton location="hero" />
              <a href={`${AP_BASE}/features`} className="ap-btn secondary">Explore features</a>
            </div>
          </div>
          <HeroVisual />
        </div>
      }
    >
      <style>{css}</style>

      {/* 2. online appointment booking */}
      <BookingSection />

      {/* 3. appointment management */}
      <section className="ap-out ap-sec ap-white" id="management">
        <div className="ap-in ah-two">
          <div data-rv="0">
            <span className="ap-label">Appointment management</span>
            <h2 className="ap-h2" style={{ marginTop: 14 }}>A clear view of every appointment and provider schedule.</h2>
            <p className="ap-lead">Keep track of daily appointments, provider availability and booking updates through a centralized scheduling interface.</p>
            <ul className="ah-tight">
              {["Day, week and month views", "By provider, service and location", "Appointment status tracking", "Manual creation and updates", "Rescheduling and cancellations", "Upcoming and past appointments"].map((t) => <li key={t}>{I.check}{t}</li>)}
            </ul>
          </div>
          <div className="ah-comp mg" data-rv="1">
            <span className="ah-blob" aria-hidden />
            <img className="ah-comp-photo" src={PH("stock-provider-smile.jpg")} alt="Physiotherapist smiling in a clinic" loading="lazy" />
            <ScheduleCard />
            <div className="ah-comp-note">
              <span className="ah-avs">{[PH("doctor.jpg"), PH("nurse.jpg"), PH("stock-provider-smile.jpg")].map((im) => <img key={im} src={im} alt="" />)}</span>
              <span><b>3 providers · 12 appointments today</b><small>2 changes waiting for review</small></span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. availability and scheduling controls */}
      <section className="ap-out ap-sec ap-band" id="availability">
        <div className="ap-in ah-two">
          <div data-rv="0">
            <span className="ap-label">Availability &amp; scheduling controls</span>
            <h2 className="ap-h2" style={{ marginTop: 14 }}>Set the rules behind every available time slot.</h2>
            <p className="ap-lead">Configure schedules around service durations, provider working hours, preparation time and booking policies.</p>
            <ul className="ah-tight">
              {["Operating hours by location", "Individual provider availability", "Service-specific durations", "Preparation and buffer times", "Intervals and advance limits", "Blocked dates and breaks", "Cancellation policies", "Capacity and scheduling rules"].map((t) => <li key={t}>{I.check}{t}</li>)}
            </ul>
          </div>
          <div className="ah-comp av" data-rv="1">
            <span className="ah-blob" aria-hidden />
            <RulesView />
          </div>
        </div>
      </section>

      {/* 5. the appointment lifecycle */}
      <section className="ap-out ap-sec ap-white" id="lifecycle">
        <div className="ap-in">
          <div className="ap-head c wide" data-rv="0">
            <span className="ap-label">Manage the appointment lifecycle</span>
            <h2 className="ap-h2">More control over the work surrounding each booking.</h2>
            <p className="ap-lead">An appointment involves more than selecting a date and time. Collect the right information, keep clients informed and manage the updates that happen before and after a scheduled visit.</p>
          </div>
          <div className="ah-life">
            {LIFE.map((l, n) => (
              <div key={l.t} className="ah-life-i" data-rv={n % 3}>
                <div className="ah-life-t"><span className="ah-n">{n + 1}</span><h3>{l.t}</h3></div>
                <p>{l.d}</p>
                <div className="ah-vis"><LifeView i={n} /></div>
              </div>
            ))}
          </div>
          <p className="ap-note">{I.check}Keep the details and administrative tasks associated with each appointment within view.</p>
          <div className="ap-ctas" style={{ justifyContent: "center" }}><a href={`${AP_BASE}/features`} className="ap-btn secondary">Explore features</a></div>
        </div>
      </section>

      {/* 6. industries */}
      <section className="ap-out ap-sec ap-band" id="industries">
        <div className="ap-in">
          <div className="ap-head" data-rv="0">
            <span className="ap-label">Appointment scheduling across industries</span>
            <h2 className="ap-h2">Different services. Different scheduling needs.</h2>
            <p className="ap-lead">Appointment requirements vary by industry. EVOQ Appointments supports service-based scheduling across a range of organizations, with services, providers, durations and availability configured around how each organization operates.</p>
          </div>
          <div className="ah-ind">
            {INDUSTRIES.map((x, n) => (
              <article key={x.t} data-rv={n % 3}>
                <img src={x.img} alt={x.alt} loading="lazy" />
                <h3>{x.t}</h3>
                <p>{x.d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. EVI */}
      <section className="ap-out ap-sec ap-white" id="evi">
        <div className="ap-in ah-two">
          <div data-rv="0">
            <span className="ap-label">EVI, AI assistance for appointments</span>
            <h2 className="ap-h2" style={{ marginTop: 14 }}>A smarter way to work with appointment information.</h2>
            <p className="ap-lead">Ask EVI about schedules in plain language. It finds the details and prepares actions for your approval.</p>
            <ul className="ah-evi-pts">
              {EVI_POINTS.map(([t], n) => <li key={t}><span className="ah-why-ic">{[I.search, I.clock, I.edit, I.message][n]}</span>{t}</li>)}
            </ul>
            <div className="ap-ctas"><a href="/products/ai" className="ap-btn secondary">Explore EVI</a></div>
          </div>
          <div className="ah-comp ev" data-rv="1">
            <span className="ah-blob" aria-hidden />
            <EviCard />
          </div>
        </div>
      </section>

      {/* 8. integrations and the EVOQ ecosystem */}
      <section className="ap-out ap-sec ap-band" id="integrations">
        <div className="ap-in">
          <div className="ap-head c" data-rv="0">
            <span className="ap-label">Integrations &amp; EVOQ ecosystem</span>
            <h2 className="ap-h2">Appointment scheduling within your wider operations.</h2>
            <p className="ap-lead">Appointments are often part of a larger client relationship. Connect scheduling with supported applications to help information move between the systems involved in managing enquiries, client relationships, payments and communication.</p>
          </div>
          <div className="ah-hub">
            <div className="ah-hub-col l">{INT_L.map((n) => <div key={n.t} className="ah-node"><span className="ah-ic">{n.ic}</span><span><b>{n.t}</b><small>{n.d}</small></span></div>)}</div>
            <div className="ah-core" data-rv="1">
              <div className="ah-core-h"><img className="round" src={PH("doctor.jpg")} alt="" /><span><b>Initial consultation</b><small>AP 31027 · Thu 19 Nov, 14:30</small></span><em className="ap-badge ok">Confirmed</em></div>
              <ul>{SYNC.map(([ic, t]) => <li key={t}>{ic}{t}<em>{I.check}</em></li>)}</ul>
            </div>
            <div className="ah-hub-col">{INT_R.map((n, k) => <div key={n.t} className="ah-node"><span className="ah-ic">{n.ic}</span><span><b>{n.t}</b><small>{n.d}</small>{k === 1 && <span className="ah-apps">{APPS.map(([a, n]) => <span key={a} title={`EVOQ ${n}`}><ProductBadge productKey={a} size={30} /></span>)}</span>}</span></div>)}</div>
          </div>
          <p className="ap-note">{I.layers}Keep appointment scheduling aligned with the wider tools and processes your organization relies on.</p>
        </div>
      </section>

      {/* 9. why EVOQ Appointments: a photo and a plain list */}
      <section className="ap-out ap-sec ap-white" id="why">
        <div className="ap-in">
          <div className="ap-head c wide" data-rv="0">
            <span className="ap-label">Why EVOQ Appointments</span>
            <h2 className="ap-h2">Appointment management that reflects how services are delivered.</h2>
            <p className="ap-lead">A booking calendar is only part of appointment operations. Service configuration, provider availability, booking requirements and ongoing appointment administration all influence how well scheduling works. EVOQ Appointments brings these capabilities into a service-based scheduling experience.</p>
          </div>
          <div className="ah-why">
            <img className="ah-why-img" src={PH("stock-patient.jpg")} alt="Provider welcoming a client at a clinic desk" loading="lazy" data-rv="0" />
            <ul data-rv="1">
              {WHY.map((w) => (
                <li key={w.t}>
                  <span className="ah-why-ic">{w.ic}</span>
                  <span><b>{w.t}</b><small>{w.d}</small></span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 10. get started */}
      <section className="ap-out ap-sec ap-band" id="start">
        <div className="ap-in">
          <div className="ap-head c wide" data-rv="0">
            <span className="ap-label">Get started with Appointments</span>
            <h2 className="ap-h2">Set up your appointment operations around the way you work.</h2>
            <p className="ap-lead">Start with your organization profile and configure the details that shape your booking experience.</p>
          </div>
          <ol className="ah-start">
            {START.map((s, n) => (
              <li key={s.t} data-rv={n % 3}>
                <span className="ah-start-n">{String(n + 1).padStart(2, "0")}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 11. final call to action */}
      <section className="ap-close">
        <div className="ap-close-in" data-rv="0">
          <span className="ap-cs ring" aria-hidden /><span className="ap-cs dots" aria-hidden /><span className="ap-cs sun" aria-hidden />
          <div className="ap-close-c">
            <h2 className="ap-h2">Give every appointment a clearer path from booking to completion.</h2>
            <p className="ap-lead">Manage services, provider schedules, availability and client bookings with EVOQ Appointments.</p>
            <div className="ap-ctas"><StartButton location="close" /><a href={`${AP_BASE}/features`} className="ap-btn secondary">Explore features</a></div>
          </div>
        </div>
      </section>
    </ApptShell>
  );
}

const css = `
  .round{border-radius:50%!important}
  .ah-win-b{padding:16px}
  .ah-logo{width:24px;height:24px;border-radius:7px;background:${DEEP};color:#fff;display:grid;place-items:center;font-family:var(--font-display),system-ui,sans-serif;font-weight:700;font-size:13px;flex-shrink:0}
  .ah-fine{margin:12px 0 0;font-size:12.5px;color:${NEUTRAL}}

  /* hero */
  .ah-hero{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:48px;align-items:center;padding:56px 0 88px}
  .ah-h1{font-size:54px;line-height:1.05;letter-spacing:-.028em;margin:16px 0 0!important;text-wrap:balance}
  .ah-sub{margin:14px 0 0;font-size:15.5px;line-height:1.6;color:${NEUTRAL};max-width:56ch}
  .ah-mos{position:relative;height:580px}
  .ah-mos-grid{position:absolute;inset:0;display:grid;grid-template-columns:1fr 1fr 1fr;grid-template-rows:1.25fr .75fr;gap:12px}
  .ah-mos-grid img{width:100%;height:100%;object-fit:cover;border-radius:20px;display:block}
  .ah-mos-grid .a{grid-column:1/3;grid-row:1}
  .ah-mos-grid .b{grid-column:3;grid-row:1/3;object-position:30% center}
  .ah-mos-grid .c{grid-column:1;grid-row:2;object-position:60% center}
  .ah-mos-grid .d{grid-column:2;grid-row:2;object-position:35% center}
  .ah-phone{position:absolute;width:226px;padding:9px;border-radius:36px;background:#fff;box-shadow:0 44px 70px -30px rgba(30,45,34,.6),0 0 0 1px rgba(30,45,34,.12)}
  .ah-phone.one{right:-14px;bottom:-46px;z-index:2}
  .ah-ph-notch{width:62px;height:6px;border-radius:6px;background:#E3E6E0;margin:5px auto 9px}
  .ah-ph-in{padding:0 8px 12px;display:grid;gap:7px;font-size:12px;color:${INK}}
  .ah-ph-top{display:flex;align-items:center;gap:8px;padding-bottom:4px}
  .ah-ph-top b{font-family:var(--font-display),system-ui,sans-serif;font-size:14px;color:${DEEP}}
  .ah-ph-top small{margin-left:auto;font-size:11px;color:${NEUTRAL}}
  .ah-ph-k{font-size:10.5px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:${NEUTRAL};margin-top:3px}
  .ah-ph-svc{display:grid;padding:8px 10px;border-radius:10px;box-shadow:0 0 0 1.5px ${PRIMARY};background:#fff}
  .ah-ph-svc b{font-size:12.5px;color:${DEEP}}.ah-ph-svc small{font-size:11px;color:${NEUTRAL}}
  .ah-ph-pro{display:grid;grid-template-columns:28px auto minmax(0,1fr);align-items:center;gap:8px;padding:6px 8px;border-radius:10px;box-shadow:0 0 0 1px ${LINE}}
  .ah-ph-pro img{width:28px;height:28px;border-radius:50%;object-fit:cover}
  .ah-ph-pro b{font-size:12.5px;color:${DEEP}}.ah-ph-pro em{justify-self:end;font-style:normal;font-size:10.5px;font-weight:600;color:${PRIMARY};white-space:nowrap}
  .ah-ph-slots{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
  .ah-ph-slots span{padding:7px 0;text-align:center;border-radius:8px;box-shadow:0 0 0 1px ${LINE};font-size:11.5px;font-weight:600;color:${INK};font-family:var(--font-display),system-ui,sans-serif}
  .ah-ph-slots .on{background:${PRIMARY};color:#fff;box-shadow:none}
  .ah-ph-slots .off{background:repeating-linear-gradient(135deg,#F1F3EF 0 5px,#E8ECE6 5px 10px);color:#A4ADA5;box-shadow:none}
  .ah-ph-btn{margin-top:4px;padding:10px 0;text-align:center;border-radius:9px;background:${DEEP};color:#fff;font-family:var(--font-display),system-ui,sans-serif;font-size:12.5px;font-weight:600}
  .ah-today{position:absolute;left:16px;top:16px;z-index:4;display:inline-flex;align-items:center;gap:8px;padding:8px 14px;border-radius:999px;background:#fff;font-size:12.5px;font-weight:600;color:${DEEP};box-shadow:0 14px 28px -16px rgba(30,45,34,.55)}
  .ah-today i{width:8px;height:8px;border-radius:50%;background:${PRIMARY}}
  .ah-toast{position:absolute;left:16px;bottom:18px;z-index:4;display:flex;align-items:center;gap:10px;padding:10px 16px 10px 10px;border-radius:14px;background:#fff;box-shadow:0 24px 44px -20px rgba(30,45,34,.55),0 0 0 1px rgba(30,45,34,.08)}
  .ah-toast-i{width:30px;height:30px;border-radius:50%;background:rgba(22,138,74,.12);color:#168A4A;display:grid;place-items:center}.ah-toast-i svg{width:16px;height:16px}
  .ah-toast span:last-child{display:grid}.ah-toast b{font-size:13px;color:${DEEP}}.ah-toast small{font-size:11.5px;color:${NEUTRAL}}

  /* shared product bits */
  .ah-seg{display:inline-flex;gap:2px;background:#fff;border-radius:9px;padding:3px;box-shadow:0 0 0 1px ${LINE};margin-bottom:10px}
  .ah-seg span,.ah-seg button{border:0;background:none;padding:6px 12px;border-radius:7px;font-size:12.5px;font-weight:600;color:${MUTED};font-family:var(--font-display),system-ui,sans-serif;cursor:pointer}
  .ah-seg .on{background:${BAND};color:${DEEP};box-shadow:0 1px 3px rgba(30,45,34,.16)}
  .ah-seg.sm{margin:0}
  .ah-slots{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}
  .ah-slots span{padding:9px 0;text-align:center;border-radius:9px;background:#fff;box-shadow:0 0 0 1.5px ${LINE};font-size:12.5px;font-weight:600;color:${INK};font-family:var(--font-display),system-ui,sans-serif}
  .ah-slots .on{background:${PRIMARY};color:#fff;box-shadow:none}
  .ah-slots .off{background:repeating-linear-gradient(135deg,#F1F3EF 0 6px,#E8ECE6 6px 12px);color:#A4ADA5;box-shadow:none}
  .ah-item{display:grid;grid-template-columns:48px minmax(0,1fr) auto;gap:11px;align-items:center;padding:7px;border-radius:12px;background:#fff;box-shadow:0 0 0 1px ${LINE}}
  .ah-item img.round{width:42px;height:42px;margin:0 3px;object-fit:cover}
  .ah-item span{display:grid;min-width:0}.ah-item b{font-size:13.5px;color:${DEEP}}.ah-item small{font-size:12px;color:${NEUTRAL}}
  .ah-form{display:grid;gap:8px}
  .ah-form label{display:grid;gap:3px;font-size:11.5px;font-weight:600;color:${NEUTRAL}}
  .ah-form label span{padding:9px 11px;border-radius:9px;background:#fff;box-shadow:0 0 0 1.5px ${LINE};font-size:13px;font-weight:500;color:${INK}}
  .ah-link{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 12px;border-radius:10px;background:${BAND};font-size:12.5px;font-weight:600;color:${DEEP}}
  .ah-link span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}

  /* booking page window */

  /* booking walkthrough */
  .ah-annot{position:relative;display:flex;flex-direction:column}
  .ah-stage{width:min(700px,calc(100% - 560px));margin:0 auto}
  .ah-bk-top{display:flex;align-items:center;gap:9px;padding-bottom:14px;margin-bottom:18px;border-bottom:1px solid ${LINE}}
  .ah-bk-top b{font-family:var(--font-display),system-ui,sans-serif;font-size:15px;color:${DEEP}}.ah-bk-top small{margin-left:auto;font-size:12.5px;color:${NEUTRAL}}
  .ah-bk{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:30px}
  .ah-bk-col{display:grid;gap:24px;align-content:start}
  .ah-g{display:grid;gap:9px;padding:10px;margin:-10px;border-radius:14px;transition:opacity .3s ease,background .3s ease,box-shadow .3s ease}
  .ah-g.fut{opacity:.38;pointer-events:none}
  .ah-g.on{background:${MIST_SOFT};box-shadow:0 0 0 2px ${PRIMARY}}
  .ah-bk-h{display:flex;align-items:center;gap:9px;font-family:var(--font-display),system-ui,sans-serif;font-size:13.5px;font-weight:600;color:${DEEP}}
  .ah-bk-h b{width:22px;height:22px;border-radius:50%;background:${DEEP};color:#fff;display:grid;place-items:center;font-size:11.5px}
  .ah-bkwin button{font:inherit;cursor:pointer}
  .ah-row{display:grid;grid-template-columns:18px minmax(0,1fr);gap:11px;align-items:center;width:100%;padding:10px 12px;border:0;border-radius:11px;box-shadow:0 0 0 1px ${LINE};background:#fff;text-align:left;color:inherit}
  .ah-row:hover{box-shadow:0 0 0 1.5px rgba(78,111,88,.55)}
  .ah-row.sel{box-shadow:0 0 0 2px ${PRIMARY}}
  .ah-row span:last-child{display:grid}.ah-row b{font-size:13.5px;color:${DEEP}}.ah-row small{font-size:12px;color:${NEUTRAL}}
  .ah-radio{width:16px;height:16px;border-radius:50%;box-shadow:inset 0 0 0 1.5px #B9C2BA}
  .ah-row.sel .ah-radio{box-shadow:inset 0 0 0 5px ${PRIMARY}}
  .ah-pros{display:flex;flex-wrap:wrap;gap:8px}
  .ah-pros button{display:inline-flex;align-items:center;gap:7px;padding:4px 12px 4px 4px;border:0;border-radius:999px;background:#fff;box-shadow:0 0 0 1px ${LINE};font-size:13px;font-weight:600;color:${INK}}
  .ah-pros button:hover{box-shadow:0 0 0 1.5px rgba(78,111,88,.55)}
  .ah-pros button.sel{box-shadow:0 0 0 2px ${PRIMARY};color:${DEEP}}
  .ah-pros img{width:26px;height:26px;border-radius:50%;object-fit:cover}
  .ah-slots button{padding:9px 0;border:0;border-radius:9px;background:#fff;box-shadow:0 0 0 1.5px ${LINE};font-size:12.5px;font-weight:600;color:${INK};font-family:var(--font-display),system-ui,sans-serif}
  .ah-slots button:hover:not(:disabled){box-shadow:0 0 0 1.5px rgba(78,111,88,.55)}
  .ah-slots button.on{background:${PRIMARY};color:#fff;box-shadow:none}
  .ah-slots button.off{background:repeating-linear-gradient(135deg,#F1F3EF 0 6px,#E8ECE6 6px 12px);color:#A4ADA5;box-shadow:none;cursor:default}
  .ah-btn-mock{display:inline-flex;align-items:center;justify-content:center;gap:7px;width:100%;margin-top:2px;padding:11px 0;border:0;border-radius:9px;background:${PRIMARY};color:#fff;font-family:var(--font-display),system-ui,sans-serif;font-size:13.5px;font-weight:600}
  .ah-btn-mock svg{width:15px;height:15px}
  .ah-btn-mock.ok{background:#168A4A}
  .ah-copy{border:0;background:none;padding:0;font-size:12px;font-weight:600;color:${PRIMARY};white-space:nowrap}
  .ah-cap-n{flex-shrink:0;width:28px;height:28px;border-radius:50%;background:${DEEP};color:#fff;font-style:normal;font-family:var(--font-display),system-ui,sans-serif;font-weight:600;font-size:13.5px;display:grid;place-items:center}
  .ah-wtip,.ah-strip{display:grid;gap:6px;align-content:start;color:#2E5A3F}
  .ah-wtip{position:absolute;z-index:4;animation:apIn .45s ease both}
  .ah-wtip.l{text-align:right;justify-items:end}
  .ah-tip-t{display:flex;align-items:center;gap:10px}
  .ah-tip-t b{font-size:28px;line-height:1.1;font-weight:600;color:${DEEP}}
  .ah-wtip small,.ah-strip small{max-width:32ch;font-size:15px;line-height:1.5;color:${MUTED}}
  .ah-tip-f{display:flex;align-items:center;gap:14px;margin-top:6px}
  .ah-count{font-size:12.5px;font-weight:600;color:${NEUTRAL}}
  .ah-next{display:inline-flex;align-items:center;gap:6px;padding:7px 14px;border:0;border-radius:999px;background:${DEEP};color:#fff;font-family:var(--font-display),system-ui,sans-serif;font-size:13px;font-weight:600;cursor:pointer}
  .ah-next svg{width:14px;height:14px}
  .ah-next:hover{background:${PRIMARY}}
  .ah-replay{border:0;background:none;padding:0;font-size:28px;font-weight:600;color:${DEEP};cursor:pointer;text-decoration:underline;text-decoration-color:rgba(78,111,88,.5);text-underline-offset:6px}
  .ah-warr{position:absolute;z-index:4;color:#2E5A3F;pointer-events:none;overflow:visible}
  .ah-warr .ln{stroke-dasharray:420;stroke-dashoffset:420;animation:ahDraw .7s .1s ease forwards}
  .ah-warr .hd{opacity:0;animation:ahFade .2s .72s ease forwards}
  .ah-strip{display:none}
  @keyframes ahDraw{to{stroke-dashoffset:0}}
  @keyframes ahFade{to{opacity:1}}
  @media (prefers-reduced-motion:reduce){.ah-warr .ln{animation:none;stroke-dashoffset:0}.ah-warr .hd{animation:none;opacity:1}.ah-wtip{animation:none}}
  @media (max-width:1179px){
    .ah-stage{width:100%;max-width:820px}
    .ah-wtip,.ah-warr{display:none}
    .ah-strip{display:grid;order:-1;position:sticky;top:64px;z-index:5;width:100%;max-width:820px;margin:0 auto 18px;padding:14px 18px;border-radius:16px;background:#fff;box-shadow:0 18px 36px -22px rgba(30,45,34,.5),0 0 0 1px ${LINE}}
    .ah-strip .ah-tip-t b{font-size:26px}
    .ah-strip small{max-width:none}
  }
  @media (max-width:700px){.ah-bk{grid-template-columns:minmax(0,1fr);gap:24px}}

  /* two column sections */
  .ah-two{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);gap:64px;align-items:center}
  .ah-two.flip{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}
  .ah-list{list-style:none;margin:26px 0 0;padding:0;display:grid}
  .ah-list li{display:flex;gap:12px;align-items:flex-start;padding:11px 0;border-top:1px solid ${LINE};font-size:15.5px;color:${INK}}
  .ah-list li:last-child{border-bottom:1px solid ${LINE}}
  .ah-list li svg{width:16px;height:16px;color:${PRIMARY};flex-shrink:0;margin-top:5px}
  .ah-list.cols{grid-template-columns:repeat(2,minmax(0,1fr));column-gap:28px}
  .ah-list.cols li:nth-last-child(2){border-bottom:1px solid ${LINE}}

  /* calendar */
  .ah-cal-top{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px}
  .ah-cal-top b{font-family:var(--font-display),system-ui,sans-serif;font-size:15px;color:${DEEP}}
  .ah-day{display:grid;grid-template-columns:46px repeat(3,minmax(0,1fr));gap:8px;height:320px}
  .ah-hours{display:grid;grid-template-rows:repeat(6,1fr);padding-top:34px;font-size:11px;color:${NEUTRAL}}
  .ah-colm{display:grid;grid-template-rows:auto 1fr;gap:6px;min-width:0}
  .ah-colh{display:flex;align-items:center;gap:7px;font-size:12.5px;font-weight:600;color:${DEEP};height:28px;white-space:nowrap;overflow:hidden}
  .ah-colh img{width:26px;height:26px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 2px #fff,0 2px 5px rgba(30,45,34,.25)}
  .ah-colb{position:relative;border-radius:10px;background:repeating-linear-gradient(180deg,${BAND} 0 calc(16.66% - 1px),${LINE} calc(16.66% - 1px) 16.66%)}
  .ah-colb i{position:absolute;left:4px;right:4px;border-radius:7px;padding:5px 7px;font-style:normal;font-size:11px;font-weight:600;line-height:1.25;overflow:hidden}
  .ah-colb i.ok{background:${MIST};color:${DEEP};box-shadow:inset 3px 0 0 ${PRIMARY}}
  .ah-colb i.warn{background:#FBF1DC;color:#7A4A06;box-shadow:inset 3px 0 0 #D97706}
  .ah-colb i.off{background:repeating-linear-gradient(135deg,#ECEFEA 0 6px,#E3E8E1 6px 12px);color:${NEUTRAL}}
  .ah-week{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px;align-items:end;height:320px;padding:10px 4px 0}
  .ah-week div{display:grid;justify-items:center;gap:6px;align-content:end;height:100%}
  .ah-week b{font-size:12px;color:${DEEP};order:3}.ah-week span{width:60%;border-radius:8px 8px 3px 3px;background:linear-gradient(180deg,${PRIMARY},rgba(78,111,88,.55))}.ah-week small{font-size:11.5px;color:${NEUTRAL}}
  .ah-month{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;height:320px;align-content:start}
  .ah-month span{display:grid;gap:5px;padding:7px;border-radius:8px;background:${BAND};box-shadow:0 0 0 1px ${LINE}}
  .ah-month span.off{opacity:.5}.ah-month b{font-size:11px;color:${DEEP}}.ah-month i{height:5px;border-radius:5px;background:${PRIMARY};opacity:.7}
  .ah-legend{display:flex;gap:14px;margin-top:12px;font-size:12px;color:${MUTED}}
  .ah-legend span{display:inline-flex;align-items:center;gap:6px}.ah-legend i{width:12px;height:9px;border-radius:3px}
  .ah-legend .ok{background:${MIST}}.ah-legend .warn{background:#F5D9A0}.ah-legend .off{background:#E3E8E1}

  /* rules */
  .ah-rules{background:#fff;border-radius:20px;padding:22px;box-shadow:0 30px 60px -36px rgba(30,45,34,.35),0 0 0 1px ${LINE};display:grid;gap:12px}
  .ah-rules-h{display:flex;align-items:center;gap:11px;padding-bottom:12px;border-bottom:1px solid ${LINE}}
  .ah-rules-h img{width:76px;height:76px;border-radius:18px;object-fit:cover;object-position:50% 15%}
  .ah-rules-h span{display:grid;gap:2px;justify-items:start}.ah-rules-h b{font-family:var(--font-display),system-ui,sans-serif;font-size:16px;color:${DEEP}}.ah-rules-h small{font-size:12.5px;color:${NEUTRAL}}
  .ah-week-h{display:grid;gap:6px}
  .ah-week-h div{display:grid;grid-template-columns:36px minmax(0,1fr);gap:10px;align-items:center;font-size:12px;color:${MUTED}}
  .ah-week-h b{font-weight:600;color:${DEEP}}
  .ah-week-h span{position:relative;height:16px;border-radius:5px;background:${BAND};box-shadow:0 0 0 1px ${LINE}}
  .ah-week-h i{position:absolute;top:3px;bottom:3px;border-radius:3px;background:${PRIMARY}}
  .ah-week-h em{position:absolute;left:8px;top:-1px;font-style:normal;font-size:11px;color:${NEUTRAL}}
  .ah-ctl{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:9px 0;border-top:1px solid ${LINE};font-size:13.5px;color:${MUTED}}
  .ah-ctl b{color:${DEEP};text-align:right}
  .ah-chips{display:flex;gap:6px}
  .ah-chips button{border:1.5px solid ${LINE};background:#fff;border-radius:999px;padding:5px 12px;font-family:var(--font-display),system-ui,sans-serif;font-weight:600;font-size:12.5px;color:${MUTED};cursor:pointer}
  .ah-chips button.on{border-color:${PRIMARY};color:${DEEP};background:${MIST_SOFT}}
  .ah-out{padding:12px 14px;border-radius:14px;background:${BAND};display:grid;gap:8px;font-size:13.5px;color:${MUTED}}
  .ah-out b{color:${DEEP}}
  .ah-out div{display:flex;flex-wrap:wrap;gap:6px}
  .ah-out em{font-style:normal;font-size:12px;font-weight:600;padding:3px 9px;border-radius:7px;background:#fff;color:${DEEP};box-shadow:0 0 0 1px ${LINE}}

  /* lifecycle: three stages on top, two below */
  .ah-life{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:44px 36px}
  .ah-life-i{grid-column:span 2;display:flex;flex-direction:column}
  .ah-life-i:nth-child(n+4){grid-column:span 3}
  .ah-life-t{display:flex;align-items:center;gap:12px}
  .ah-n{width:34px;height:34px;border-radius:50%;background:${PRIMARY};color:#fff;display:grid;place-items:center;font-family:var(--font-display),system-ui,sans-serif;font-weight:600;font-size:15px;flex-shrink:0}
  .ah-life-t h3{font-size:21px;line-height:1.2}
  .ah-life-i p{margin:12px 0 18px;font-size:15.5px;line-height:1.55;color:${MUTED}}
  .ah-vis{flex:1;border-radius:20px;background:${VIS};padding:20px;display:grid;place-items:center}
  .ah-card{width:100%;max-width:440px;background:#fff;border-radius:18px;padding:20px;display:grid;gap:10px;box-shadow:0 24px 50px -32px rgba(30,45,34,.4),0 0 0 1px ${LINE}}
  .ah-k{font-family:var(--font-display),system-ui,sans-serif;font-size:11.5px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:${PRIMARY}}
  .ah-q{display:flex;justify-content:space-between;gap:12px;padding:9px 0;border-bottom:1px solid ${LINE};font-size:13.5px;color:${MUTED}}
  .ah-q b{color:${DEEP}}.ah-q.hot{background:${MIST_SOFT};margin:0 -10px;padding:9px 10px;border-radius:9px;border-bottom:0}
  .ah-card .ap-badge{justify-self:start}
  .ah-move{display:flex;align-items:center;gap:12px;font-size:13.5px;font-weight:600;color:${MUTED}}
  .ah-move span{padding:7px 12px;border-radius:9px;background:${BAND};box-shadow:0 0 0 1px ${LINE}}.ah-move span.on{background:${PRIMARY};color:#fff;box-shadow:none}
  .ah-move svg{width:16px;height:16px;color:${PRIMARY}}
  .ah-msgs{display:grid;gap:10px;width:100%;max-width:420px}
  .ah-msg{display:grid;gap:2px;padding:12px 14px;border-radius:16px 16px 16px 4px;background:#fff;box-shadow:0 14px 30px -22px rgba(30,45,34,.5),0 0 0 1px ${LINE}}
  .ah-msg.team{border-radius:16px 16px 4px 16px;background:${MIST_SOFT};justify-self:end}
  .ah-ch{font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:${PRIMARY}}.ah-msg b{font-size:14px;color:${DEEP}}.ah-msg small{font-size:12.5px;color:${MUTED}}

  /* industries: photos with captions, no cards */
  .ah-ind{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:44px 28px;margin-bottom:48px}
  .ah-ind article{display:grid;gap:8px;align-content:start}
  .ah-ind img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:18px;display:block;margin-bottom:10px}
  .ah-ind h3{font-size:20px}
  .ah-ind p{margin:0;font-size:15px;line-height:1.55;color:${MUTED}}

  /* EVI */
  .ah-steps{list-style:none;margin:24px 0 0;padding:0;display:grid}
  .ah-steps li{display:grid;grid-template-columns:30px minmax(0,1fr);gap:14px;align-items:start;padding:14px 0;border-top:1px solid ${LINE};font-size:14.5px;line-height:1.5;color:${MUTED}}
  .ah-steps li:last-child{border-bottom:1px solid ${LINE}}
  .ah-steps b{width:30px;height:30px;border-radius:50%;background:${BAND};color:${DEEP};display:grid;place-items:center;font-family:var(--font-display),system-ui,sans-serif;font-size:13px}
  .ah-steps em{display:block;font-style:normal;font-family:var(--font-display),system-ui,sans-serif;font-weight:600;font-size:16px;color:${DEEP}}
  .ah-evi-bg{border-radius:24px;background:${VIS};padding:28px}
  .ah-chat{background:#fff;border-radius:20px;padding:18px;display:grid;gap:12px;box-shadow:0 24px 50px -32px rgba(30,45,34,.4),0 0 0 1px ${LINE}}
  .ah-me{justify-self:end;max-width:82%;background:${DEEP};color:#fff;padding:10px 15px;border-radius:16px 16px 4px 16px;font-size:14.5px}
  .ah-bot{display:grid;gap:8px;padding:12px;border-radius:4px 16px 16px 16px;background:${BAND}}
  .ah-bot p{margin:0;font-size:14px;color:${INK}}
  .ah-who{display:inline-flex;align-items:center;gap:7px;font-family:var(--font-display),system-ui,sans-serif;font-size:11px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;color:${PRIMARY}}
  .ah-who img{width:24px;height:24px;border-radius:50%;object-fit:contain;padding:4px;box-sizing:border-box;background:#fff;box-shadow:0 0 0 1.5px #fff,0 0 0 3px rgba(78,111,88,.5)}
  .ah-prep{display:grid;gap:4px;padding:14px 16px;border-radius:16px;background:${MIST_SOFT};box-shadow:0 0 0 1px ${LINE}}
  .ah-prep b{font-family:var(--font-display),system-ui,sans-serif;font-size:15px;color:${DEEP}}.ah-prep small{font-size:13px;color:${MUTED}}
  .ah-acts{display:flex;gap:8px;justify-content:flex-end;margin-top:6px}
  .ah-undo{justify-self:start;background:none;border:0;padding:0;font:inherit;font-size:13px;font-weight:600;color:${PRIMARY};cursor:pointer;text-decoration:underline}

  /* composed visuals on a soft shape */
  .ah-tight{list-style:none;margin:26px 0 0;padding:0;display:grid;gap:11px}
  .ah-tight li{display:flex;gap:9px;align-items:flex-start;font-size:15px;line-height:1.4;color:${INK}}
  .ah-tight svg{width:16px;height:16px;color:${PRIMARY};flex-shrink:0;margin-top:2px}
  .ah-comp{position:relative}
  .ah-blob{position:absolute;z-index:0;border-radius:40px}
  .ah-comp.mg{height:620px}
  .ah-comp.mg .ah-blob{left:12%;right:3%;top:0;bottom:40px;background:#D6E5D9}
  .ah-comp-photo{position:absolute;z-index:1;right:0;top:40px;width:41%;height:440px;object-fit:cover;object-position:50% 20%;border-radius:26px}
  .ah-dcard{position:absolute;z-index:2;left:0;top:60px;width:56%;background:#fff;border-radius:22px;overflow:hidden;box-shadow:0 34px 64px -34px rgba(30,45,34,.5),0 0 0 1px rgba(30,45,34,.07)}
  .ah-dcard-h{display:flex;align-items:center;gap:9px;padding:16px 18px 2px}
  .ah-dcard-h b{font-family:var(--font-display),system-ui,sans-serif;font-size:15px;color:${DEEP}}.ah-dcard-h small{margin-left:auto;font-size:12px;color:${NEUTRAL}}
  .ah-dtabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-bottom:1px solid ${LINE}}
  .ah-dtabs button{border:0;background:none;padding:12px 0 10px;font-family:var(--font-display),system-ui,sans-serif;font-size:12.5px;font-weight:600;letter-spacing:.07em;text-transform:uppercase;color:${NEUTRAL};cursor:pointer;box-shadow:inset 0 -2px 0 transparent}
  .ah-dtabs button.on{color:${PRIMARY};box-shadow:inset 0 -2.5px 0 ${PRIMARY}}
  .ah-dstrip{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));padding:12px 10px;background:${BAND}}
  .ah-dstrip span{display:grid;justify-items:center;gap:4px;font-size:11px;font-weight:600;letter-spacing:.04em;text-transform:uppercase;color:${NEUTRAL}}
  .ah-dstrip b{width:32px;height:32px;border-radius:50%;display:grid;place-items:center;font-size:14px;color:${DEEP};letter-spacing:0}
  .ah-dstrip .on b{background:${PRIMARY};color:#fff}
  .ah-dappt{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px;align-items:center;padding:12px 18px;border-top:1px solid ${LINE}}
  .ah-dappt:first-child{border-top:0}
  .ah-dappt b{display:block;font-size:13.5px;color:${DEEP}}.ah-dappt small{display:block;font-size:12.5px;color:${NEUTRAL};white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .ah-dappt span:first-child{min-width:0}
  .ah-dappt-r{display:flex;align-items:center;gap:8px}
  .ah-dappt-r img{width:28px;height:28px;border-radius:50%;object-fit:cover}
  .ah-dcard .ah-week{height:250px;padding:16px 18px 14px}
  .ah-dcard .ah-month{height:auto;padding:14px 16px 16px;gap:5px}
  .ah-comp-note{position:absolute;z-index:2;left:0;bottom:18px;width:56%;display:flex;align-items:center;gap:14px;padding:14px 18px;border-radius:20px;background:#F3F4F0;box-shadow:0 0 0 1px ${LINE},0 20px 40px -30px rgba(30,45,34,.5)}
  .ah-comp-note span:last-child{display:grid;min-width:0}.ah-comp-note b{font-size:14px;color:${DEEP}}.ah-comp-note small{font-size:12.5px;color:${NEUTRAL}}
  .ah-avs{display:flex;flex-shrink:0}.ah-avs img{width:32px;height:32px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 2.5px #F3F4F0}.ah-avs img+img{margin-left:-9px}
  .ah-comp.av{padding:52px 0}
  .ah-comp.av .ah-blob{left:20%;right:0;top:0;bottom:0;border-radius:220px 40px 40px 40px;background:#EEDDB9}
  .ah-comp.av .ah-rules{position:relative;z-index:1;width:84%;box-shadow:0 34px 64px -34px rgba(30,45,34,.5),0 0 0 1px rgba(30,45,34,.07)}
  .ah-comp.ev{padding:52px 0}
  .ah-comp.ev .ah-blob{left:18%;right:0;top:0;bottom:0;border-radius:40px 220px 40px 40px;background:#F1E4C9}
  .ah-comp.ev .ah-chat{position:relative;z-index:1;width:82%;max-width:470px;box-shadow:0 34px 64px -34px rgba(30,45,34,.5),0 0 0 1px rgba(30,45,34,.07)}
  .ah-evi-pts{list-style:none;margin:26px 0 0;padding:0;display:grid;gap:12px}
  .ah-evi-pts li{display:flex;align-items:center;gap:14px;font-family:var(--font-display),system-ui,sans-serif;font-size:16.5px;font-weight:600;color:${DEEP}}
  .ah-apps{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
  .ah-core li>span:first-child,.ah-core li>img{flex-shrink:0}
  @media (max-width:640px){
    .ah-tight{grid-template-columns:minmax(0,1fr)}
    .ah-comp.mg{height:auto;padding:24px 14px 18px}
    .ah-comp.mg .ah-blob{left:0;right:0;bottom:0}
    .ah-comp-photo{display:none}
    .ah-dcard,.ah-comp-note{position:relative;left:auto;top:auto;bottom:auto;width:100%}
    .ah-comp-note{margin-top:14px}
    .ah-comp.av{padding:28px 0 0}.ah-comp.av .ah-blob{left:10%;border-radius:140px 32px 32px 32px}.ah-comp.av .ah-rules{width:100%}
      .ah-comp.ev{padding:28px 0 0}.ah-comp.ev .ah-blob{left:10%;border-radius:32px 140px 32px 32px}.ah-comp.ev .ah-chat{width:100%}
  }

  /* integrations */
  .ah-hub{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,400px) minmax(0,1fr);gap:56px;align-items:center}
  .ah-hub-col{display:grid;gap:34px}
  .ah-node{display:grid;grid-template-columns:44px minmax(0,1fr);gap:14px;align-items:start}
  .ah-hub-col.l .ah-node{grid-template-columns:minmax(0,1fr) 44px;text-align:right}
  .ah-hub-col.l .ah-node .ah-ic{order:2}
  .ah-node>span:last-child{display:grid;gap:3px}.ah-node b{font-family:var(--font-display),system-ui,sans-serif;font-size:17px;color:${DEEP}}.ah-node small{font-size:14.5px;line-height:1.5;color:${MUTED}}
  .ah-ic{width:44px;height:44px;border-radius:50%;background:#fff;color:${PRIMARY};display:grid;place-items:center;box-shadow:0 0 0 1px ${LINE}}.ah-ic svg{width:21px;height:21px}
  .ah-core{background:#fff;border-radius:22px;padding:18px;box-shadow:0 30px 60px -36px rgba(30,45,34,.4),0 0 0 1px ${LINE}}
  .ah-core-h{display:grid;grid-template-columns:44px minmax(0,1fr) auto;gap:12px;align-items:center;padding-bottom:14px;border-bottom:1px solid ${LINE}}
  .ah-core-h img{width:44px;height:44px;object-fit:cover}
  .ah-core-h span{display:grid}.ah-core-h b{font-family:var(--font-display),system-ui,sans-serif;font-size:15.5px;color:${DEEP}}.ah-core-h small{font-size:12px;color:${NEUTRAL}}
  .ah-core ul{list-style:none;margin:12px 0 0;padding:0;display:grid;gap:8px}
  .ah-core li{display:grid;grid-template-columns:34px minmax(0,1fr) auto;gap:10px;align-items:center;font-size:13.5px;color:${DEEP};font-weight:500}
  .ah-dot{width:34px;height:34px;border-radius:50%;background:${BAND};color:${PRIMARY};display:grid;place-items:center}.ah-dot svg{width:16px;height:16px}
  .ah-core li em{color:${PRIMARY}}.ah-core li em svg{width:15px;height:15px}

  /* why: one photo and a plain list */
  .ah-why{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:64px;align-items:stretch}
  .ah-why-img{width:100%;height:100%;min-height:440px;object-fit:cover;border-radius:24px;display:block}
  .ah-why ul{list-style:none;margin:0;padding:0;display:grid;align-content:center}
  .ah-why li{display:grid;grid-template-columns:44px minmax(0,1fr);gap:16px;align-items:start;padding:20px 0;border-top:1px solid ${LINE}}
  .ah-why li:first-child{border-top:0;padding-top:0}.ah-why li:last-child{padding-bottom:0}
  .ah-why-ic{width:44px;height:44px;border-radius:50%;background:${BAND};color:${PRIMARY};display:grid;place-items:center}.ah-why-ic svg{width:20px;height:20px}
  .ah-why li span:last-child{display:grid;gap:3px}.ah-why b{font-family:var(--font-display),system-ui,sans-serif;font-size:18px;color:${DEEP}}.ah-why small{font-size:15px;line-height:1.5;color:${MUTED}}

  /* get started */
  .ah-start{list-style:none;margin:0 0 44px;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:40px 36px}
  .ah-start li{padding-top:18px;border-top:2px solid ${DEEP};display:grid;gap:6px;align-content:start}
  .ah-start-n{font-family:var(--font-display),system-ui,sans-serif;font-weight:600;font-size:14px;letter-spacing:.06em;color:${PRIMARY}}
  .ah-start h3{font-size:21px}
  .ah-start p{margin:0;font-size:15.5px;line-height:1.55;color:${MUTED}}

  @media (max-width:1100px){.ah-hub{grid-template-columns:minmax(0,1fr) minmax(0,340px) minmax(0,1fr);gap:36px}.ah-h1{font-size:46px}}
  @media (max-width:980px){
    .ah-hero,.ah-two,.ah-two.flip,.ah-why{grid-template-columns:minmax(0,1fr)}
    .ah-hero{gap:44px;padding:36px 0 56px}
    .ah-h1{font-size:40px}
    .ah-mos{height:480px;max-width:640px;margin:0 auto;width:100%}
    .ah-phone{width:206px}.ah-phone.one{right:-6px}
    .ah-life{grid-template-columns:repeat(2,minmax(0,1fr))}.ah-life-i,.ah-life-i:nth-child(n+4){grid-column:span 1}
    .ah-hub{grid-template-columns:minmax(0,1fr);gap:28px}.ah-core{order:-1;max-width:440px;width:100%;margin:0 auto}
    .ah-hub-col,.ah-hub-col.l{grid-template-columns:repeat(2,minmax(0,1fr));gap:24px}
    .ah-hub-col.l .ah-node{grid-template-columns:44px minmax(0,1fr);text-align:left}.ah-hub-col.l .ah-node .ah-ic{order:0}
    .ah-ind{grid-template-columns:repeat(2,minmax(0,1fr))}
    .ah-start{grid-template-columns:repeat(2,minmax(0,1fr))}
    .ah-why-img{min-height:0;aspect-ratio:3/2}
  }
  @media (max-width:600px){
    .ah-h1{font-size:34px}
    .ah-mos{height:440px}
    .ah-mos-grid{gap:8px}
    .ah-phone.one{right:-4px;bottom:-34px;width:164px;padding:7px;border-radius:28px}
    .ah-ph-in{padding:0 4px 8px;font-size:11px}.ah-ph-pro,.ah-ph-k{display:none}
    .ah-ph-slots span{padding:6px 0;font-size:10.5px}
    .ah-today{left:10px;top:10px;font-size:11.5px}
    .ah-ph-in{gap:6px}
    .ah-toast{display:none}
    .ah-ind,.ah-start,.ah-hub-col,.ah-hub-col.l,.ah-list.cols{grid-template-columns:minmax(0,1fr)}
    .ah-list.cols li:nth-last-child(2){border-bottom:0}
    .ah-life{grid-template-columns:minmax(0,1fr)}
    .ah-vis{padding:16px 12px}
    .ah-evi-bg{padding:14px}
    .ah-day{grid-template-columns:38px repeat(3,minmax(0,1fr));gap:5px}
    .ah-colb i{font-size:10px;padding:4px 5px}.ah-colh{font-size:11px}
    .ah-ctl{flex-direction:column;align-items:flex-start;gap:6px}.ah-ctl b{text-align:left}
    .ah-item{grid-template-columns:44px minmax(0,1fr)}.ah-item .ap-badge{grid-column:2;justify-self:start}
  }
`;
