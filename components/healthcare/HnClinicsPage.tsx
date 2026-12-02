"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Ico } from "./HnIcons";
import { Arrow, Demo, Head } from "./HnUi";
import { TodayScreen, EnquiriesFlowScreen, AnalyticsScreen } from "./HnScreens";
import { BillingScreen, CalendarScreen, CampaignAudienceScreen, ConversionScreen, EnquiriesBoardScreen, FollowUpsScreen, OnlineBookingScreen, PatientRecordScreen, CampaignsScreen } from "./HnScreensMore";
import { BASE } from "./hnData";
import { GAPS, ROLES, ROLE_DEFAULT, SIZES, SOLUTION_NAMES, SPECIALITIES, TYPES, agendaFor, type RoleId, type SolutionName } from "./hnClinicsData";
import { useClinics } from "./HnClinicsCtx";
import { trackCta } from "@/lib/track";

/* The Clinics page (docs/healthcare-landing-plan.md, section 5): hero with the three picks, in your clinic, your team, the platform, gap tabs, what
   a demo covers, closing. Content comes from hnClinicsData.ts and changes with the picks; nothing is hidden behind a choice. */

const SOLUTION_LINES: Record<SolutionName, string> = {
  "Patient Relationships": "Enquiries, referrals and follow ups, with a named owner.",
  "Practice Operations": "Provider schedules, appointments and visit details.",
  "Patient Engagement": "Email and SMS to patient segments.",
  "Patient Access & Payments": "Online booking, invoices and payments.",
  "Growth and Insights": "See where enquiries come from and how many become appointments.",
};

const SOLUTION_ICON: Record<SolutionName, "message" | "clock" | "bell" | "card" | "chart"> = {
  "Patient Relationships": "message", "Practice Operations": "clock", "Patient Engagement": "bell", "Patient Access & Payments": "card", "Growth and Insights": "chart",
};

/* ---------- the three picks ---------- */

function Chips({ compact = false }: { compact?: boolean }) {
  const { picks, pick } = useClinics();
  const typeValue = picks.spec ? `spec:${picks.spec}` : picks.type;
  return (
    <div className={`cp-chips${compact ? " compact" : ""}`} role="group" aria-label="See EVOQ for your clinic">
      <label className="cp-f"><span>Clinic type</span>
        <select value={typeValue} onChange={(e) => pick("type", e.target.value)}>
          {TYPES.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
          <optgroup label="More specialities">{SPECIALITIES.map((s) => <option key={s} value={`spec:${s}`}>{s}</option>)}</optgroup>
        </select>
      </label>
      <label className="cp-f"><span>Clinic size</span>
        <select value={picks.size} onChange={(e) => pick("size", e.target.value)}>
          <option value="any">Any</option>
          {SIZES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
        </select>
      </label>
      <label className="cp-f"><span>Your role</span>
        <select value={picks.role} onChange={(e) => pick("role", e.target.value)}>
          <option value="any">Any</option>
          {ROLES.map((r) => <option key={r.id} value={r.id}>{r.label}</option>)}
        </select>
      </label>
    </div>
  );
}

function ShowLine() {
  const { summary, isDefault, reset } = useClinics();
  return (
    <p className="cp-show">Showing: <b>{summary}</b>{!isDefault ? <button type="button" onClick={reset}>Reset</button> : null}</p>
  );
}

/* ---------- 1. hero ---------- */

export function ClinicsHero() {
  const { picks, copyLink } = useClinics();
  const [copied, setCopied] = useState(false);
  const type = TYPES.find((t) => t.id === picks.type) ?? TYPES[0];
  const noun = picks.spec ? `${picks.spec.toLowerCase()} practices` : type.noun;
  return (
    <section id="overview" className="cph">
      <div className="cph-wrap">
        <div className="cph-copy">
          <p className="cph-crumb"><Link href={`${BASE}`}>Who we&apos;re for</Link><span aria-hidden="true">/</span>Clinics</p>
          <h1>A clinic platform for the front desk, providers and owners.</h1>
          <p className="cph-sub">EVOQ Healthcare for {noun}: scheduling, online booking, enquiries, follow ups and reports, arranged around the way your team works.</p>
          <p className="cph-pick">See EVOQ for your clinic</p>
          <Chips />
          <div className="cph-btns">
            <Demo where="hero, clinics page" />
            <a href="#platform" className="hn-btn ghost">Explore the platform<Arrow /></a>
            <button type="button" className="cph-copy-btn" onClick={async () => { setCopied(await copyLink()); window.setTimeout(() => setCopied(false), 2200); }}>
              {copied ? "Link copied" : "Copy link to this view"}
            </button>
          </div>
        </div>
        <div className="cph-cards" aria-hidden="true">
          <div className="cph-card a"><i><Ico n="calendar" size={18} /></i><span><b>Appointment agent</b><small>7 schedule gaps today</small></span></div>
          <div className="cph-card b"><Image src="/healthcare/avatars/sarah.jpg" alt="" width={36} height={36} /><span><b>Sarah Johnson</b><small>Waiting 12 min</small></span><em>Start visit</em></div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 2. in your clinic ---------- */

export function ClinicsInYourClinic() {
  const { picks, rev } = useClinics();
  const type = TYPES.find((t) => t.id === picks.type) ?? TYPES[0];
  const size = SIZES.find((s) => s.id === picks.size);
  const noun = picks.spec ? `${picks.spec.toLowerCase()} practices` : type.noun;
  const start = (() => {
    const base: SolutionName[] = size ? size.solutions : type.start;
    return [...type.start.filter((s) => base.includes(s)), ...base.filter((s) => !type.start.includes(s))];
  })();
  return (
    <section id="in-your-clinic" className="cp-sec tint scroll-mt-24">
      <div className="hn-wrap">
        <Head eyebrow="In your clinic" title={`Visits, outcomes and solutions for ${noun}.`} />
        <div className="cp-ctl"><Chips compact /><ShowLine /></div>
        {picks.spec ? <p className="cp-note">Showing the general view for {picks.spec.toLowerCase()}.</p> : null}
        <div className="cp-panel" key={rev}>
          <div className="cp-photo"><Image src={`/healthcare/hn/${type.photo}.webp`} alt={type.alt} fill sizes="(max-width:1000px) 90vw, 520px" unoptimized style={{ objectFit: "cover" }} /></div>
          <div className="cp-body">
            <p className="cp-k">Typical services</p>
            <ul className="cp-tags">{type.services.map((s) => <li key={s}>{s}</li>)}</ul>
            <p className="cp-k">Visit steps</p>
            <ol className="cp-steps">{type.steps.map((s, n) => <li key={s}><i>{n + 1}</i>{s}</li>)}</ol>
            <p className="cp-k">Outcomes</p>
            <ul className="cp-out">{type.outcomes.map((o) => <li key={o}><span><Ico n="tick" size={13} sw={3} /></span>{o}</li>)}</ul>
          </div>
          <div className="cp-start">
            <p className="cp-k">Start with</p>
            <ul>{start.map((s) => <li key={s}><i><Ico n={SOLUTION_ICON[s]} size={18} /></i><span><b>{s}</b><small>{SOLUTION_LINES[s]}</small></span></li>)}</ul>
            <p className="cp-sz"><b>{size ? size.line : "Pick a clinic size to adjust where to start."}</b>{size ? ` ${size.text}` : ""}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 3. your team ---------- */

const ROLE_SCREEN: Record<RoleId, () => ReactNode> = {
  owner: () => <ConversionScreen />,
  manager: () => <CampaignsScreen />,
  provider: () => <PatientRecordScreen />,
  frontdesk: () => <CalendarScreen />,
  marketing: () => <CampaignAudienceScreen />,
};

export function ClinicsTeam() {
  const { picks, pick, rev } = useClinics();
  const shown = ROLES.find((r) => r.id === (picks.role === "any" ? ROLE_DEFAULT : picks.role)) ?? ROLES[0];
  return (
    <section id="your-team" className="cp-sec scroll-mt-24">
      <div className="hn-wrap">
        <Head eyebrow="Your team" title="Workspaces shaped by the role." />
        <div className="cp-ctl"><ShowLine /></div>
        <div className="cp-team">
          <ul className="cp-tiles" role="group" aria-label="Choose a role">
            {ROLES.map((r) => (
              <li key={r.id}>
                <button type="button" className={`cp-tile${shown.id === r.id ? " on" : ""}`} aria-pressed={shown.id === r.id} onClick={() => pick("role", r.id)}>
                  <Image src={`/healthcare/avatars/${r.avatar}.jpg`} alt="" width={52} height={52} />
                  <b>{r.label}</b>
                </button>
              </li>
            ))}
          </ul>
          <div className="cp-ws" key={`${shown.id}-${rev}`}>
            <div className="cp-ws-text">
              <h3>{shown.label}</h3>
              <p className="cp-first">{shown.first}</p>
              <p className="cp-k">First three tasks</p>
              <ol>{shown.tasks.map((t, n) => <li key={t}><i>{n + 1}</i>{t}</li>)}</ol>
            </div>
            <div className="cp-ws-screen cp-screen">{ROLE_SCREEN[shown.id]()}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 4. the platform ---------- */

export function ClinicsPlatform() {
  return (
    <section id="platform" className="cp-sec tint scroll-mt-24">
      <div className="hn-wrap">
        <div className="cp-plat">
          <div>
            <p className="hn-eyebrow">For a new clinic</p>
            <h2 className="hn-h2">The full platform for a clinic starting out.</h2>
            <p className="hn-sub">The solutions work together as a platform from the first day.</p>
            <ul className="cp-rows">
              {SOLUTION_NAMES.map((s) => (
                <li key={s}><i><Ico n={SOLUTION_ICON[s]} size={20} /></i><span><b>{s}</b><small>{SOLUTION_LINES[s]}</small></span></li>
              ))}
            </ul>
            <p className="cp-price">Pricing depends on what you need.</p>
          </div>
          <div className="cp-screen cp-plat-screen"><TodayScreen /></div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 5. gap tabs ---------- */

const GAP_SCREEN: Record<string, () => ReactNode> = {
  appointments: () => <OnlineBookingScreen />,
  enquiries: () => <EnquiriesBoardScreen />,
  payments: () => <BillingScreen />,
  return: () => <FollowUpsScreen />,
  working: () => <AnalyticsScreen />,
};

export function ClinicsGaps() {
  const [n, setN] = useState(0);
  const g = GAPS[n];
  return (
    <section id="gaps" className="cp-sec scroll-mt-24">
      <div className="hn-wrap">
        <Head eyebrow="Already have some tools?" title="Add the solution that closes your gap." />
        <div className="cp-tabs" role="tablist" aria-label="Your gap">
          {GAPS.map((x, i) => (
            <button key={x.id} type="button" role="tab" id={`cp-gap-${x.id}`} aria-selected={i === n} aria-controls="cp-gap-panel" tabIndex={i === n ? 0 : -1} className={`cp-tab${i === n ? " on" : ""}`}
              onClick={() => { setN(i); trackCta(`Gap: ${x.tab}`, "clinics gaps"); }}
              onKeyDown={(e) => { const k = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (k) { e.preventDefault(); const m = (i + k + GAPS.length) % GAPS.length; setN(m); (e.currentTarget.parentElement?.children[m] as HTMLElement | undefined)?.focus(); } }}>
              {x.tab}
            </button>
          ))}
        </div>
        <div className="cp-gap" id="cp-gap-panel" role="tabpanel" aria-labelledby={`cp-gap-${g.id}`}>
          <div className="cp-gap-text">
            <p className="cp-k">Solution</p>
            <h3><i><Ico n={SOLUTION_ICON[g.solution]} size={20} /></i>{g.solution}</h3>
            <p>{g.line}</p>
          </div>
          <div className="cp-screen cp-gap-screen">{GAP_SCREEN[g.id]()}</div>
        </div>
        <div className="cp-ehr">
          <i><Ico n="refresh" size={20} /></i>
          <p><b>Using an EHR already? Connect it.</b> EVOQ exchanges health information with other systems through standards such as HL7 and FHIR, and the EVOQ team confirms what applies in your country.</p>
        </div>
      </div>
    </section>
  );
}

/* ---------- 6. what a demo covers ---------- */

export function ClinicsDemo() {
  const { picks, rev } = useClinics();
  const items = agendaFor(picks);
  return (
    <section id="demo" className="cp-sec tint scroll-mt-24">
      <div className="hn-wrap">
        <Head eyebrow="The demo" title="Your demo follows the picks you made." />
        <div className="cp-ctl"><Chips compact /><ShowLine /></div>
        <div className="cp-demo" key={rev}>
          <ol className="cp-agenda">{items.map((t, i) => <li key={t}><i>{i + 1}</i><span>{t}</span></li>)}</ol>
          <div className="cp-screen cp-demo-screen"><EnquiriesFlowScreen /></div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 7. closing link ---------- */

export function ClinicsHospitalsLink() {
  return <Link href={`${BASE}/hospitals`} className="hn-clink">See EVOQ for hospitals</Link>;
}
