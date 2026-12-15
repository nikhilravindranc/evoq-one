"use client";

import { useEffect, useMemo, useRef, useState, type FocusEvent, type ReactNode, type RefObject } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { Ico } from "./HnIcons";
import { Arrow, Demo } from "./HnUi";
import { Face, TodayScreen, EnquiriesFlowScreen, EnquiriesListScreen, AnalyticsScreen } from "./HnScreens";
import { AskEviScreen, RolesScreen, BillingScreen, CalendarScreen, CampaignAudienceScreen, CampaignsScreen, ConversionScreen, EnquiriesBoardScreen, FollowUpsScreen, OnlineBookingScreen, PatientRecordScreen } from "./HnScreensMore";
import { DermBookingScreen, DermCalendarScreen, DermFollowUpsScreen, DermRecordScreen, DermTodayScreen, GeneralBookingScreen, GeneralCalendarScreen, GeneralFollowUpsScreen, GeneralTodayScreen, GeneralVisitScreen, PhysioBookingScreen, PhysioCalendarScreen, PhysioFollowUpsScreen, PhysioMissedScreen, PhysioTodayScreen, PhysioVisitScreen } from "./HnScreensClinics";
import { DentalBillingScreen, DentalBookingScreen, DentalCalendarScreen, DentalClaimsScreen, DentalLabScreen, DentalPlansScreen, DentalRecallScreen, DentalRecordScreen, DentalTodayScreen } from "./HnScreensDental";
import { retheme, type SampleTheme } from "./hnSampleTheme";
import { C } from "./hcData";
import { T, SURFACE } from "./hnTheme";
import { CARD_IMG, PANEL, SOLUTION_ICON, VIEWS, isBuilt, resolveView, type FlowUi, type HeroCard, type ScreenKey, type View, type ViewId } from "./hnClinicsViews";
import { goView, viewHref } from "./hnClinicsLinks";
import { trackCta } from "@/lib/track";
import { pageCss } from "./hnData";
import { HnSolutionsTabs, SOLUTION_LINE } from "./HnSolutionsTabs";
import { HnFeatures } from "./HnFeatures";
import { HnListShowcase } from "./HnListShowcase";
import { HnCarouselShowcase } from "./HnCarouselShowcase";
import { Head } from "./HnUi";

/* The Clinics page body (docs/healthcare-clinics-microsite-plan.md, sections 5 to 8). One template; the view comes from ?for=<id>. Every section
   changes with the view, and the explorer goes one level below the solutions, to the features inside each. */

/* Each screen is a plain function, so calling it returns its element tree; retheme() then swaps the sample words for the view. */
const SCREENS: Record<ScreenKey, () => ReactNode> = {
  today: TodayScreen, calendar: CalendarScreen, record: PatientRecordScreen, booking: OnlineBookingScreen,
  billing: BillingScreen, followups: FollowUpsScreen, enquiries: EnquiriesBoardScreen, enquiryList: EnquiriesListScreen, campaigns: CampaignsScreen,
  audience: CampaignAudienceScreen, agents: AskEviScreen, flow: EnquiriesFlowScreen, analytics: AnalyticsScreen,
  conversion: ConversionScreen, roles: RolesScreen,
  dentalPlans: DentalPlansScreen, dentalClaims: DentalClaimsScreen, dentalLab: DentalLabScreen, physioMissed: PhysioMissedScreen,
};

/* Some views draw their own screens instead of rewording the shared ones: dental from the dental profile of the app, and physiotherapy,
   dermatology and general from the visit tools and labels the app defines for those types. Every other view still rewords the shared
   screens with retheme(). */
const OWN: Partial<Record<ViewId, Partial<Record<ScreenKey, () => ReactNode>>>> = {
  dental: { today: DentalTodayScreen, calendar: DentalCalendarScreen, record: DentalRecordScreen, booking: DentalBookingScreen, billing: DentalBillingScreen, followups: DentalRecallScreen },
  physiotherapy: { today: PhysioTodayScreen, calendar: PhysioCalendarScreen, record: PhysioVisitScreen, booking: PhysioBookingScreen, followups: PhysioFollowUpsScreen },
  dermatology: { today: DermTodayScreen, calendar: DermCalendarScreen, record: DermRecordScreen, booking: DermBookingScreen, followups: DermFollowUpsScreen },
  general: { today: GeneralTodayScreen, calendar: GeneralCalendarScreen, record: GeneralVisitScreen, booking: GeneralBookingScreen, followups: GeneralFollowUpsScreen },
};
function screenFor(key: ScreenKey, view: ViewId, theme: SampleTheme): ReactNode {
  const own = OWN[view]?.[key];
  return own ? own() : retheme(SCREENS[key](), theme);
}

const OVERVIEW = {
  metaTitle: "EVOQ for clinics | Find the view for your clinic",
  metaDescription: "Pick a practice type, a specialty or a role from the menu, and the page shows the features, screens and questions that fit. Request a demo.",
  eyebrow: "Clinics",
  headline: "Find the view for your clinic.",
  line: "Pick your practice type, specialty or role from the Who we're for menu, or explore the solutions and features below.",
  chips: ["Practice type: new, solo, small and group", "Specialty: dental, aesthetics and more"],
  photo: { src: "/healthcare/hn/clinic-multi.webp", alt: "A bright clinic corridor with consultation rooms", pos: "50% 50%" },
  icons: ["users", "heart", "calendar"] as const,
  closing: { title: "Show us how your clinic runs today.", line: "Tell us your clinic type, its size and who uses the platform, and we will walk through EVOQ Healthcare with that in mind." },
};

export function useView(): ViewId {
  return resolveView(useSearchParams().get("for"));
}

function pick(e: React.MouseEvent, id: ViewId) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
  e.preventDefault();
  goView(id);
}

/* ---------- hero ---------- */

export function ClinicsHero() {
  const id = useView();
  const v = VIEWS[id];
  const d = v ?? { ...OVERVIEW, icons: [...OVERVIEW.icons] };

  /* the server sets the title for the address that was opened; when the view changes in the browser, the title and description follow */
  useEffect(() => {
    document.title = v ? v.metaTitle : OVERVIEW.metaTitle;
    document.querySelector('meta[name="description"]')?.setAttribute("content", v ? v.metaDescription : OVERVIEW.metaDescription);
  }, [v]);
  return (
    <section id="overview" className="cx-hero">
      <style>{clinicsCss}</style>
      <div className="cx-wrap cx-hgrid" key={id}>
        <div className="cx-hcopy">
          <p className="cx-eyebrow">{d.eyebrow}</p>
          <h1>{d.headline}</h1>
          <p className="cx-hsub">{d.line}</p>
          <div className="cx-hbtns">
            <Demo where={`hero, clinics ${id}`} />
            <a href="#features" className="hn-btn ghost">Explore the features<Arrow /></a>
          </div>
        </div>
        {v?.heroCard ? (
          <div className="cx-vis2">
            <div className="cx-photo2" style={{ aspectRatio: v.photo.ratio ?? "4/3" }}><Image src={d.photo.src} alt={d.photo.alt} fill priority unoptimized sizes="(max-width:1000px) 92vw, 620px" style={{ objectFit: "cover" }} /></div>
            <HeroCardView card={v.heroCard} />
          </div>
        ) : (
        <div className="cx-vis">
          <div className="cx-photo"><Image src={d.photo.src} alt={d.photo.alt} fill priority unoptimized sizes="(max-width:1000px) 90vw, 560px" style={{ objectFit: "cover", objectPosition: d.photo.pos ?? "50% 50%" }} /></div>
          {d.icons.map((n, i) => <span key={n} className={`cx-ic i${i + 1}`}><Ico n={n} size={22} /></span>)}
          <div className="cx-chip c1"><span>{d.chips[0]}</span></div>
          <div className="cx-chip c2"><span>{d.chips[1]}</span></div>
        </div>
        )}
      </div>
    </section>
  );
}

/* ---------- small pieces of real app UI ---------- */

function HeroCardView({ card }: { card: HeroCard }) {
  const label = `${card.title} in the EVOQ app, sample data: ${card.sub}`;
  const head = <div className="cx-tch"><b>{card.title}</b><small>{card.sub}</small></div>;
  if (card.kind === "figures") return <div className="cx-tc" role="img" aria-label={label}>{head}<div className="cx-tfig">{card.figs.map(([n, l]) => <span key={l}><b>{n}</b>{l}</span>)}</div></div>;
  if (card.kind === "list") return <div className="cx-tc" role="img" aria-label={label}>{head}<ul className="cx-tlist">{card.items.map((x) => <li key={x}>{x}</li>)}</ul></div>;
  if (card.kind === "table") {
    return (
      <div className="cx-tc" role="img" aria-label={label}>
        {head}
        <table className="cx-ttbl"><thead><tr>{card.cols.map((c) => <th key={c}>{c}</th>)}</tr></thead><tbody>{card.rows.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody></table>
      </div>
    );
  }
  return (
    <div className="cx-tc" role="img" aria-label={label}>
      {head}
      <ul className="cx-trows">
        {card.rows.map((x) => (
          <li key={x.n}>
            <time>{x.t}</time><Face name={x.n} s={30} />
            <span><b>{x.n}</b><small>{x.s}</small></span>
            <em className={x.tone}>{x.st}</em>
          </li>
        ))}
      </ul>
    </div>
  );
}

function UiCard({ ui }: { ui: FlowUi }) {
  return (
    <div className="cx-ui" role="img" aria-label={`${ui.title} in the EVOQ app, sample data`}>
      <div className="cx-uih"><b>{ui.title}</b><small>{ui.kind === "slots" ? `${ui.sub} · ${ui.day}` : ui.sub}</small></div>
      {ui.kind === "slots" ? (
        <div className="cx-slots">{ui.slots.map((x, i) => <span key={x} className={i === ui.on ? "on" : ""}>{x}</span>)}</div>
      ) : ui.kind === "plan" ? (
        <>
          <div className="cx-bar">{Array.from({ length: ui.total }, (_, i) => <i key={i} className={i < ui.done ? "on" : ""} />)}</div>
          <p className="cx-uip">{ui.done} of {ui.total} steps completed · {ui.next}</p>
        </>
      ) : ui.kind === "status" ? (
        <>
          <p className="cx-uip"><em className={`cx-pill ${ui.tone}`}>{ui.pill}</em></p>
          <p className="cx-uip">{ui.note}</p>
        </>
      ) : (
        <ul className="cx-uil">{ui.rows.map((x) => <li key={x.n}><Face name={x.n} s={26} /><span><b>{x.n}</b><small>{x.d}</small></span></li>)}</ul>
      )}
    </div>
  );
}

/* a step link opens the matching solution and feature in the explorer below */
function explore(go: [number, number]) {
  window.dispatchEvent(new CustomEvent("cx-explore", { detail: go }));
  document.getElementById("features")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ---------- automatic advance ---------- */

const AUTO_MS = 6000;

/* Steps forward by itself and shows how long is left. Progress is written to --p (this item, 0 to 1) and --pt (the whole group) on the block,
   so the bars move without re-rendering the screens. It freezes while the pointer is over the block or the keyboard is inside it, while the
   block is off screen, and for people who ask for less motion, and it carries on from where it stopped. A click or a link restarts it. */
function useAutoplay(ref: RefObject<HTMLElement | null>, advance: () => void, resetKey: unknown, parts = 1, index = 0) {
  const [hold, setHold] = useState(false);
  const [seen, setSeen] = useState(false);
  const [reduce, setReduce] = useState(true);
  const elapsed = useRef(0);
  const live = useRef({ advance, parts, index });
  useEffect(() => { live.current = { advance, parts, index }; });
  const paint = (p: number) => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--p", p.toFixed(4));
    el.style.setProperty("--pt", ((live.current.index + p) / live.current.parts).toFixed(4));
  };
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setReduce(m.matches);
    on();
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  /* a new item, whether by the timer or a click, starts a fresh countdown */
  useEffect(() => { elapsed.current = 0; paint(0); }, [resetKey]); // eslint-disable-line react-hooks/exhaustive-deps
  const running = !hold && seen && !reduce;
  useEffect(() => {
    if (!running) return;
    let last = performance.now();
    let id = 0;
    const tick = (now: number) => {
      elapsed.current += now - last;
      last = now;
      const p = Math.min(elapsed.current / AUTO_MS, 1);
      paint(p);
      if (p >= 1) { elapsed.current = 0; live.current.advance(); }
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [running]); // eslint-disable-line react-hooks/exhaustive-deps
  const keyboard = (e: FocusEvent) => { try { if (e.target.matches(":focus-visible")) setHold(true); } catch { /* older browsers: no hold on focus */ } };
  return {
    available: !reduce,
    bind: {
      onMouseEnter: () => setHold(true),
      onMouseLeave: () => setHold(false),
      onFocus: keyboard,
      onBlur: (e: FocusEvent) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHold(false); },
    },
  };
}

/* a row that scrolls sideways (phones) keeps the active item in view without moving the page */
function keepInView(box: HTMLElement | null, i: number) {
  const el = box?.children[i] as HTMLElement | undefined;
  if (!box || !el || box.scrollWidth <= box.clientWidth + 1) return;
  box.scrollTo({ left: el.offsetLeft - (box.clientWidth - el.offsetWidth) / 2, behavior: "smooth" });
}

/* ---------- the visit as one stepper ---------- */

function Flow({ v }: { v: View }) {
  const steps = v.flow ?? [];
  const [k, setK] = useState(0);
  const s = steps[k];
  const ref = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const go = (i: number) => setK(i);
  const ap = useAutoplay(ref, () => setK((i) => (i + 1) % steps.length), k, steps.length, k);
  useEffect(() => { keepInView(rail.current, k); }, [k]);
  return (
    <div className={`cx-flow${ap.available ? " is-auto" : ""}`} ref={ref} {...ap.bind}>
      <div className="cx-rail" ref={rail} role="tablist" aria-label="Steps of a visit" aria-orientation="horizontal">
        {steps.map((x, i) => (
          <button key={x.step} type="button" role="tab" id={`cx-s-${i}`} aria-selected={i === k} aria-controls="cx-stage" tabIndex={i === k ? 0 : -1}
            className={`cx-rs${i < k ? " done" : ""}${i === k ? " on" : ""}`}
            onClick={() => go(i)}
            onKeyDown={(e) => { const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (!d) return; e.preventDefault(); const m = (i + d + steps.length) % steps.length; go(m); (e.currentTarget.parentElement?.children[m] as HTMLElement | undefined)?.focus(); }}>
            <i>{i < k ? <Ico n="tick" size={16} /> : i + 1}</i>
            <b>{x.step}</b>
          </button>
        ))}
      </div>
      <div className="cx-stage" id="cx-stage" role="tabpanel" aria-live="off" aria-labelledby={`cx-s-${k}`} key={k}>
        <div className="cx-sc">
          <p className="cx-k">Step {k + 1}: {s.step}</p>
          <h3>{s.t}</h3>
          <p>{s.d}</p>
          <div className="cx-sact">
            <button type="button" className="cx-more" onClick={() => explore(s.go)}>{s.more}<Arrow size={15} /></button>
            {k < steps.length - 1 ? <button type="button" className="cx-nxt" onClick={() => go(k + 1)}>Next: {steps[k + 1].step}<Arrow size={15} /></button> : null}
          </div>
        </div>
        <div className="cx-sv">
          <div className="cx-sph" style={{ aspectRatio: v.flowRatio ?? "3/2" }}><Image src={s.img} alt={s.alt} fill unoptimized sizes="(max-width:1000px) 92vw, 640px" style={{ objectFit: "cover", objectPosition: s.pos ?? "50% 50%" }} /></div>
          <UiCard ui={s.ui} />
        </div>
      </div>
    </div>
  );
}

/* ---------- body ---------- */

export function ClinicsBody() {
  const id = useView();
  const v = VIEWS[id];
  return (
    <div className="cx-fade" key={id}>
      {v ? <ViewBody v={v} /> : <OverviewBody />}
    </div>
  );
}

function OverviewBody() {
  return (
    <>
      <style>{pageCss}</style>
      <section className="cx-sec cx-prac">
        <div className="cx-wrap">
          <h2 className="cx-h2">From a solo practice to a group of clinics.</h2>
          <div className="cx-prows">
            {PANEL.slice(0, 2).map((g) => (
              <div key={g.title}>
                <p className="cx-k">{g.title.replace("By ", "").replace(/^./, (c) => c.toUpperCase())}</p>
                <div className="cx-specs">
                  {g.items.filter((it) => isBuilt(it.id)).map((it) => (
                    <a key={it.id} href={viewHref(it.id)} className="cx-sp" onClick={(e) => pick(e, it.id)}>{it.label}</a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <HnSolutionsTabs />
      <HnFeatures />
      <Closing id="overview" title={OVERVIEW.closing.title} line={OVERVIEW.closing.line} where="closing, clinics overview" chip={OVERVIEW.chips[0]} />
    </>
  );
}

function ViewBody({ v }: { v: View }) {
  return (
    <>
      {v.specialties ? (
        <section className="cx-sec cx-specsec">
          <div className="cx-wrap">
            <p className="cx-k">Your specialty</p>
            <div className="cx-specs">
              {v.specialties.map((x) => <a key={x} href="#" data-enquiry="" data-enquiry-where="specialty, clinics" data-enquiry-segment={x} className="cx-sp" onClick={() => trackCta(x, "specialty, clinics")}>{x}</a>)}
            </div>
          </div>
        </section>
      ) : null}

      <section id="outcomes" className="cx-sec tint scroll-mt-24">
        <div className="cx-wrap">
          <h2 className="cx-h2">{v.outcomesTitle}</h2>
          <Flow v={v} />
        </div>
      </section>

      <div className={v.singleProvider ? "cx-solo" : undefined}>
        <style>{pageCss}</style>
        <ViewSolutions v={v} />
        <ViewFeatures v={v} key={v.id} />
      </div>

      {v.beside ? (
        <section className="cx-sec tint">
          <div className="cx-wrap">
            {v.beside.lists ? (
              <>
                <h2 className="cx-h2">{v.beside.title}</h2>
                <p className="cx-sub">{v.beside.line}</p>
                <div className="cx-fit">
                  {v.beside.lists.map((l, i) => (
                    <div key={l.title} className="cx-fitw">
                      {i ? <div className="cx-fitb" aria-hidden="true"><span><Ico n="refresh" size={20} /></span><small>Works beside</small></div> : null}
                      <div className={`cx-fitc${i ? " sys" : ""}`}>
                        <h3><i><Ico n={i ? "mirror" : "tick"} size={18} /></i>{l.title}</h3>
                        <ul>{l.items.map((x) => <li key={x}>{x}</li>)}</ul>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="cx-beside"><i><Ico n="refresh" size={22} /></i><div><h2>{v.beside.title}</h2><p>{v.beside.line}</p></div></div>
            )}
          </div>
        </section>
      ) : null}

      {v.accessPanel ? (
        <section className="cx-sec tint">
          <div className="cx-wrap">
            {v.accessPanel.items ? (
              <div className="cx-acc">
                <div><h2 className="cx-h2">{v.accessPanel.title}</h2><p className="cx-sub">{v.accessPanel.line}</p></div>
                <ul className="cx-accs">{v.accessPanel.items.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            ) : (
              <div className="cx-beside"><i><Ico n="tick" size={22} /></i><div><h2>{v.accessPanel.title}</h2><p>{v.accessPanel.line}</p></div></div>
            )}
          </div>
        </section>
      ) : null}

      <section id="questions" className="cx-sec scroll-mt-24">
        <div className={`cx-wrap${v.qaLine ? " cx-qagrid" : ""}`}>
          <div>
            <h2 className="cx-h2">{v.qaTitle}</h2>
            {v.qaLine ? <><p className="cx-sub">{v.qaLine}</p><a href="#expert" className="hn-btn ghost cx-qabtn">Talk to an expert<Arrow /></a></> : null}
          </div>
          <div className="cx-qa">
            {v.qa.map((x) => (
              <details key={x.q}><summary>{x.q}</summary><p>{x.a}</p></details>
            ))}
          </div>
        </div>
      </section>

      <section className="cx-sec tint">
        <div className="cx-wrap">
          <h2 className="cx-h2">{v.next.title}</h2>
          {bento(v) ? <Bento v={v} /> : <Tiles v={v} />}
        </div>
      </section>

      <Closing id={v.id} title={v.closing.title} line={v.closing.line} where={`closing, clinics ${v.id}`} chip={v.chips[0]} collage={{ view: v.id, theme: v.theme, keys: v.collage }} />
    </>
  );
}

/* Two tall photos and two wide ones sit in a bento, so each photo keeps its own shape. */
function bento(v: View) {
  const t = v.next.cards.filter((c) => CARD_IMG[c.to]?.tall).length;
  return v.next.cards.length === 4 && t === 2 && v.next.cards.every((c) => CARD_IMG[c.to]);
}

function Tiles({ v }: { v: View }) {
  return (
    <div className="cx-tiles">
      {v.next.cards.map((c) => {
        const base = CARD_IMG[c.to];
        const im = base?.wide ?? base;
        return (
          <a key={c.to} href={viewHref(c.to)} className="cx-bt" onClick={(e) => pick(e, c.to)}>
            {im ? <Image src={im.src} alt={im.alt} fill unoptimized sizes="(max-width:760px) 92vw, (max-width:1100px) 46vw, 310px" style={{ objectFit: "cover" }} /> : null}
            <span className="cx-btl"><span><b>{c.label}</b>{c.line ? <small>{c.line}</small> : null}</span><Arrow size={15} /></span>
          </a>
        );
      })}
    </div>
  );
}

function Bento({ v }: { v: View }) {
  const tall = v.next.cards.filter((c) => CARD_IMG[c.to]?.tall);
  const wide = v.next.cards.filter((c) => !CARD_IMG[c.to]?.tall);
  const tile = (c: View["next"]["cards"][number], cls: string) => {
    const im = CARD_IMG[c.to]!;
    return (
      <a key={c.to} href={viewHref(c.to)} className={`cx-bt ${cls}`} onClick={(e) => pick(e, c.to)}>
        <Image src={im.src} alt={im.alt} fill unoptimized sizes="(max-width:1000px) 92vw, 420px" style={{ objectFit: "cover" }} />
        <span className="cx-btl"><span><b>{c.label}</b>{c.line ? <small>{c.line}</small> : null}</span><Arrow size={15} /></span>
      </a>
    );
  };
  return (
    <div className="cx-bento">
      {tile(tall[0], "tall")}
      <div className="cx-bmid">{wide.map((c) => tile(c, "wide"))}</div>
      {tile(tall[1], "tall")}
    </div>
  );
}

/* the closing banner shows three real app screens instead of a photo */
function Collage({ view, theme, keys }: { view: ViewId; theme: View["theme"]; keys: View["collage"] }) {
  return (
    <div className="cx-col" aria-hidden="true">
      {keys.map((k, i) => <div key={k} className={`cx-cs s${i + 1}`}>{screenFor(k, view, theme)}</div>)}
    </div>
  );
}

const CTA_IMG: Record<string, { src: string; alt: string }> = {
  dental: { src: "/healthcare/stock/care-dental-2.jpg", alt: "A hygienist treating a patient in a dental room" },
  solo: { src: "/healthcare/hn/next-provider.webp", alt: "A clinician talking with a patient" },
  "front-desk": { src: "/healthcare/stock/org-team.jpg", alt: "Two clinic team members talking in a corridor" },
  overview: { src: "/healthcare/stock/org-team.jpg", alt: "Two clinic team members talking in a corridor" },
};

function Closing({ id, title, line, where, chip, collage }: { id: string; title: string; line: string; where: string; chip: string; collage?: { view: ViewId; theme: View["theme"]; keys: View["collage"] } }) {
  const im = CTA_IMG[id] ?? CTA_IMG.overview;
  return (
    <section id="expert" className="cx-cta-sec scroll-mt-24">
      <div className="cx-wrap">
        <div className={`cx-cta${collage ? " with-col" : ""}`}>
          <div className="cx-cta-copy">
            <h2>{title}</h2>
            <p>{line}</p>
            <div className="cx-cta-btn"><Demo where={where} variant="white" /></div>
          </div>
          {collage ? <Collage view={collage.view} theme={collage.theme} keys={collage.keys} /> : (
          <div className="cx-cta-vis">
            <Image src={im.src} alt={im.alt} fill unoptimized sizes="(max-width:1000px) 100vw, 560px" style={{ objectFit: "cover" }} />
            <span className="cx-cta-chip">{chip}</span>
          </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------- the solutions and the features, as two sections ---------- */

/* what each page's features cover, in a line under the Features title */
const FEATURES_LINE: Partial<Record<ViewId, string>> = {
  new: "Calendar, booking page, roles and invoices, as they appear in EVOQ.",
  solo: "Today's list, the calendar, patient records and invoices, as they appear in EVOQ.",
  small: "Enquiries, referrals, follow ups and campaigns, as they appear in EVOQ.",
  group: "Locations, roles and permissions, and reports across the group, as they appear in EVOQ.",
  general: "Enquiries, referrals, recall lists and reports, as they appear in EVOQ.",
  dental: "Treatment plans, insurance claims, lab cases, recall lists and invoices, as they appear in EVOQ.",
  aesthetics: "Consent, photos, campaigns and follow ups, as they appear in EVOQ.",
  dermatology: "Photos, notes, review visits and recall lists, as they appear in EVOQ.",
  physiotherapy: "Missed appointments, recall lists, follow ups and the calendar, as they appear in EVOQ.",
  "multi-specialty": "Calendars by provider, referrals, follow ups and reports, as they appear in EVOQ.",
  "more-specialties": "Referrals, recall lists, campaigns and reports, as they appear in EVOQ.",
  owner: "Reports, marketing insights, roles and permissions, and billing, as they appear in EVOQ.",
  "practice-manager": "Today's list, enquiries, follow ups and campaign audiences, as they appear in EVOQ.",
  provider: "Today's list, patient records, follow ups and visit preparation, as they appear in EVOQ.",
  "front-desk": "Arrivals, the calendar, patient search and online booking, as they appear in EVOQ.",
  marketing: "Marketing insights, reports, campaigns and campaign audiences, as they appear in EVOQ.",
};

function ViewSolutions({ v }: { v: View }) {
  return (
    <HnListShowcase
      id="solutions"
      ariaLabel="Solutions"
      compact
      head={<Head title="Solutions that cover the patient from enquiry to return visit." sub="Enquiries, consent, booking, payments and campaigns connect to the patient record, so your team works from the facts on file." />}
      items={v.explorer.groups.map((x) => ({
        tab: x.solution,
        desc: SOLUTION_LINE[x.solution] ?? "",
        icon: <Ico n={SOLUTION_ICON[x.solution]} size={20} />,
        chip: x.chips[0],
        card: x.chips[1] ? { t: x.chips[1], s: x.features.map((f) => f.name).join(", ") } : undefined,
        screen: () => screenFor(x.features[0].screen, v.id, v.theme),
      }))}
    />
  );
}

function ViewFeatures({ v }: { v: View }) {
  const flat = useMemo(() => v.explorer.groups.flatMap((g, gi) => g.features.map((f, fi) => ({ g, gi, f, fi }))), [v]);
  const [tab, setTab] = useState(0);
  /* a step on the visit opens its feature here */
  useEffect(() => {
    const on = (e: Event) => {
      const [a, b] = (e as CustomEvent<[number, number]>).detail;
      const i = flat.findIndex((x) => x.gi === a && x.fi === b);
      if (i >= 0) setTab(i);
    };
    window.addEventListener("cx-explore", on);
    return () => window.removeEventListener("cx-explore", on);
  }, [flat]);
  return (
    <HnCarouselShowcase
      id="features"
      ariaLabel="Features"
      selected={tab}
      arrows
      windowHeight={566}
      onSelect={setTab}
      head={<Head title="Features for the work your team does." sub={FEATURES_LINE[v.id]} />}
      items={flat.map(({ g, f }) => ({
        tab: f.name,
        icon: (size: number) => <Ico n={SOLUTION_ICON[g.solution]} size={size} />,
        solution: g.solution,
        line: f.line,
        screen: () => screenFor(f.screen, v.id, v.theme),
      }))}
    />
  );
}

export const clinicsCss = `
  .cx-wrap{max-width:1300px;margin:0 auto;padding:0 24px}
  .cx-fade{animation:cxFade .35s ease both}
  @keyframes cxFade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
  .cx-hero{padding:14px 0 52px}
  .cx-hgrid{width:100%;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:36px;align-items:center;animation:cxFade .35s ease both}
  .cx-eyebrow{margin:0 0 14px;font-size:13px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:${T.blue}}
  .cx-hcopy h1{margin:0;font-family:var(--font-display),system-ui,sans-serif;font-size:clamp(30px,3.3vw,46px);line-height:1.1;letter-spacing:-.02em;font-weight:800;color:${T.navy};text-wrap:balance;max-width:20ch}
  .cx-hsub{margin:18px 0 0;max-width:48ch;font-size:17px;line-height:1.6;color:${T.soft}}
  .cx-hbtns{display:flex;flex-wrap:wrap;gap:12px;margin-top:26px}
  .cx-vis{position:relative;justify-self:end;width:min(500px,100%)}
  .cx-photo{position:relative;aspect-ratio:16/10.4;border-radius:28px;overflow:hidden;background:#DDEBFA;box-shadow:0 26px 54px -28px rgba(16,42,67,.45)}
  .cx-ic{position:absolute;display:grid;place-items:center;width:52px;height:52px;border-radius:16px;box-shadow:0 12px 26px rgba(16,42,67,.2)}
  .cx-ic.i1{left:-14px;top:12%;background:${T.blue};color:#fff}
  .cx-ic.i2{right:-12px;top:30%;background:${T.amber};color:${T.navy}}
  .cx-ic.i3{left:46%;top:-18px;background:#fff;color:${T.blue}}
  .cx-chip{position:absolute;display:flex;align-items:center;padding:10px 14px;border-radius:16px;background:rgba(255,255,255,.94);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:0 16px 36px -14px rgba(16,42,67,.35);font-size:13px;font-weight:600;line-height:1.35;color:${T.slate};max-width:280px}
  .cx-chip.c1{left:-26px;bottom:14%}
  .cx-chip.c2{right:-8px;bottom:-26px}

  .cx-sec{background:#fff;padding:72px 0}
  .cx-sec.tint{background:${SURFACE.mist}}
  .cx-h2{margin:0;font-family:var(--font-display),system-ui,sans-serif;font-weight:800;letter-spacing:-.02em;color:${C.NAVY};text-wrap:balance;max-width:820px}
  .hs-root .cx-h2{font-size:34px!important;line-height:1.15!important}
  .cx-sub{margin:14px 0 0;font-size:16.5px;line-height:1.65;color:${C.SOFT};max-width:62ch}
  .cx-k{margin:0 0 12px;font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:${C.CYAN}}

  /* hero with a photo and a real Today card */
  .cx-vis2{position:relative;justify-self:end;width:min(600px,100%);padding:0 0 34px 34px}
  .cx-photo2{position:relative;border-radius:28px;overflow:hidden;background:#DDEBFA;box-shadow:0 30px 60px -32px rgba(16,42,67,.5)}
  .cx-tc{position:absolute;left:0;bottom:0;width:min(370px,72%);padding:14px 14px 8px;border-radius:20px;background:#fff;box-shadow:0 26px 50px -22px rgba(16,42,67,.45),0 0 0 1px rgba(16,42,67,.06)}
  .cx-tch{display:flex;align-items:baseline;justify-content:space-between;gap:10px;padding:0 2px 10px;border-bottom:1px solid ${C.LINE}}
  .cx-tch b{font-size:15px;color:${C.NAVY}}.cx-tch small{font-size:12px;color:${C.SOFT}}
  .cx-trows{list-style:none;margin:0;padding:0}
  .cx-trows li{display:grid;grid-template-columns:38px 30px minmax(0,1fr) auto;align-items:center;gap:8px;padding:8px 2px;border-bottom:1px solid #EEF2F5}
  .cx-trows li:last-child{border-bottom:0}
  .cx-tc time{font-size:12px;font-weight:600;color:${C.SOFT}}
  .cx-trows li span{display:grid;min-width:0}.cx-trows li b{font-size:12.5px;color:${C.NAVY};white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.cx-trows li small{font-size:11px;color:${C.SOFT};white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .cx-tc em{font-style:normal;font-size:10.5px;font-weight:700;padding:3px 8px;border-radius:999px;white-space:nowrap}
  .cx-tc em.wait{background:#FDF0DC;color:#9A5B0B}.cx-tc em.visit{background:#E6F0FD;color:#1E5BB0}.cx-tc em.arr{background:#DDF3E6;color:#1E7B47}.cx-tc em.sch{background:#F1F5F7;color:#5A6B7B}

  .cx-tfig{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;padding:10px 2px 8px}
  .cx-tfig span{display:grid;gap:2px;padding:10px 12px;border-radius:12px;background:#F4F8FC;font-size:12px;color:${C.SOFT}}
  .cx-tfig b{font-family:var(--font-display),system-ui,sans-serif;font-size:22px;line-height:1.1;color:${C.NAVY}}
  .cx-tlist{list-style:none;margin:0;padding:6px 2px 8px}
  .cx-tlist li{position:relative;padding:8px 2px 8px 18px;border-bottom:1px solid #EEF2F5;font-size:12.5px;line-height:1.4;color:${C.NAVY}}
  .cx-tlist li:last-child{border-bottom:0}
  .cx-tlist li::before{content:"";position:absolute;left:2px;top:14px;width:8px;height:8px;border-radius:50%;background:#E8A33D}
  .cx-ttbl{width:100%;border-collapse:collapse;font-size:12px;margin:2px 0 6px}
  .cx-ttbl th{padding:6px 4px;text-align:left;font-size:10.5px;text-transform:uppercase;letter-spacing:.05em;color:${C.SOFT}}
  .cx-ttbl td{padding:7px 4px;border-top:1px solid #EEF2F5;color:${C.NAVY};font-variant-numeric:tabular-nums}
  .cx-ttbl th:not(:first-child),.cx-ttbl td:not(:first-child){text-align:right}
  .cx-prac{padding:44px 0 8px}
  .hs-root .cx-prac .cx-h2{font-size:26px!important;line-height:1.2!important}
  .cx-prows{display:grid;gap:14px;margin-top:20px}
  .cx-prows>div{display:grid;grid-template-columns:132px minmax(0,1fr);align-items:center;gap:6px 16px}
  .cx-prows .cx-k{margin:0}
  .cx-specsec{padding:40px 0 8px}
  .cx-specs{display:flex;flex-wrap:wrap;gap:10px}
  .cx-sp{padding:10px 16px;border-radius:999px;background:#fff;border:1px solid ${C.LINE};font-size:14.5px;font-weight:600;color:${C.NAVY};text-decoration:none;transition:border-color .2s,color .2s}
  .cx-sp:hover{border-color:${C.BLUE};color:${C.BLUE}}.cx-sp:focus-visible{outline:3px solid ${C.BLUE};outline-offset:3px}

  /* the features explorer */
  .cx-ex{display:grid;grid-template-columns:250px minmax(0,1fr);gap:28px;margin-top:36px;align-items:start}
  .cx-gl{display:grid;gap:0;align-content:start}
  .cx-gb{all:unset;box-sizing:border-box;position:relative;display:flex;align-items:center;gap:14px;padding:15px 8px 15px 18px;cursor:pointer;color:${C.SOFT};transition:color .2s}
  .cx-gb::before{content:"";position:absolute;left:0;top:8px;bottom:8px;width:2px;border-radius:2px;background:${C.LINE};transition:background .2s}
  .cx-gb:hover{color:${C.NAVY}}
  .cx-gb.on{color:${C.NAVY}}.cx-gb.on::before{background:${C.NAVY};width:3px}
  .cx-gb:focus-visible{outline:3px solid ${C.BLUE};outline-offset:2px}
  .cx-gb i{flex:none;display:grid;place-items:center;width:38px;height:38px;border-radius:11px;background:#EEF3F7;color:#5A6B7B;font-style:normal;transition:background .2s,color .2s}
  .cx-gb.on i{background:${C.NAVY};color:#fff}
  .cx-gb span{display:grid;gap:4px;min-width:0}.cx-gb b{font-size:16px;font-weight:600;line-height:1.3}
  .cx-gb em{justify-self:start;font-style:normal;font-size:12px;font-weight:600}
  .cx-gb em.begin{color:#1E7B47}.cx-gb em.later{color:${C.SOFT}}
  .cx-glf{margin-top:22px;padding-top:24px;border-top:1px solid ${C.LINE}}
  .cx-card2{border-radius:28px;overflow:hidden;background:#fff;border:1px solid ${C.LINE};box-shadow:0 30px 60px -44px rgba(16,42,67,.45)}
  .cx-top{display:grid;grid-template-columns:300px minmax(0,1fr);gap:30px;align-items:stretch;padding:32px 0 0 36px;background:linear-gradient(135deg,#EFEFEA,#E6EEF3 60%,#E9F3EF);height:540px;overflow:hidden}
  .cx-tt{min-width:0;display:flex;flex-direction:column;justify-content:space-between;gap:28px;padding-bottom:36px}
  .cx-tic{display:grid;place-items:center;width:56px;height:56px;border-radius:16px;background:#fff;color:${C.NAVY};box-shadow:0 12px 24px -16px rgba(16,42,67,.5)}
  .cx-tt h3{margin:14px 0 0;font-family:var(--font-display),system-ui,sans-serif;font-weight:800;letter-spacing:-.02em;color:${C.NAVY}}
  .hs-root .cx-tt h3{font-size:34px!important;line-height:1.1!important}
  .cx-tt p{margin:12px 0 0;font-size:15.5px;line-height:1.6;color:${C.INK}}.cx-tt p b{color:${C.NAVY}}
  .cx-scw{position:relative;min-width:0;align-self:end;height:100%;padding-top:52px;overflow:hidden;-webkit-mask-image:linear-gradient(#000 84%,transparent);mask-image:linear-gradient(#000 84%,transparent)}
  .cx-chips{position:absolute;right:24px;top:0;z-index:3;display:flex;flex-wrap:wrap;justify-content:flex-end;gap:10px;max-width:90%}
  .cx-chips span{padding:10px 14px;border-radius:14px;background:#fff;box-shadow:0 18px 34px -16px rgba(16,42,67,.5);font-size:12.5px;font-weight:700;line-height:1.3;color:${C.NAVY};max-width:210px}
  .cx-chips span:nth-child(2){background:#0F1B28;color:#fff}
  .cx-scr{position:relative;min-width:0;animation:cxFade .3s ease both}
  .cx-fl{list-style:none;margin:0;padding:14px 22px 22px;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px 22px;background:#fff;border-top:1px solid ${C.LINE}}
  .cx-fl li{list-style:none}
  .cx-fl button{all:unset;box-sizing:border-box;position:relative;overflow:hidden;width:100%;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:15px 16px;border-radius:14px;cursor:pointer;font-size:16.5px;font-weight:600;color:${C.INK};transition:background .2s,color .2s}
  .cx-fl button:hover{background:#F2F6FA}
  .cx-fl button.on{background:#EAF2FD;color:${C.BLUE}}
  .cx-fl button:focus-visible{outline:3px solid ${C.BLUE};outline-offset:-2px}
  .is-auto .cx-fl button.on::after{content:"";position:absolute;left:16px;right:16px;bottom:6px;height:4px;border-radius:2px;background:linear-gradient(${C.BLUE},${C.BLUE}) left center/calc(var(--p,0)*100%) 100% no-repeat,#CFE0F7}
  .is-auto .cx-gb.on::before{background:#D5E0EA;width:3px}
  .is-auto .cx-gb.on::after{content:"";position:absolute;left:0;top:8px;bottom:8px;width:3px;border-radius:2px;background:${C.NAVY};transform:scaleY(var(--pt,0));transform-origin:top}
  /* each screen keeps its essentials so the card stays a steady height */
  .cx-scr .sk-card.second{display:none}
  .cx-scr .sk-filters,.cx-scr .sk-tabs,.cx-scr .sk-stats,.cx-scr .sk-figs small,.cx-scr .sk-head small,.cx-scr .sk-qs .sk-sub,.cx-scr .sk-more{display:none}
  .cx-scr .sk-qs .sk-q:nth-of-type(n+2){display:none}
  .cx-scr .sk-rows li:nth-child(n+5),.cx-scr .sk-inv li:nth-child(n+4){display:none}
  .cx-scr[data-s="booking"] .sk-stack .sk-panel:nth-child(2){display:none}
  .cx-scr[data-s="booking"] .sk-svc li:nth-child(n+6){display:none}
  .cx-scr[data-s="flow"] .sk-two.flow{grid-template-columns:1fr}
  .cx-scr[data-s="flow"] .sk-two.flow .sk-list{display:none}
  .cx-scr[data-s="conversion"] .sk-two.eq{grid-template-columns:1fr}
  .cx-scr[data-s="conversion"] .sk-two.eq .sk-panel:nth-child(2){display:none}
  .cx-scr[data-s="conversion"] .sk-tbl tbody tr:nth-child(n+5){display:none}
  .cx-scr[data-s="record"] .sk-att{display:none}
  .cx-scr[data-s="audience"] .sk-panel[aria-label="Message"]{display:none}
  .cx-solo .sk-cal-col:nth-of-type(n+3){display:none}
  .cx-solo .sk-cal{grid-template-columns:44px minmax(0,1fr)}
  .cx-solo .sk-calist section:nth-child(n+2){display:none}

  .cx-beside{display:flex;align-items:flex-start;gap:20px;padding:30px 34px;border-radius:28px;background:#fff;border:1px solid ${C.LINE};box-shadow:0 22px 40px -32px rgba(16,42,67,.3)}
  .cx-beside i{flex:none;display:grid;place-items:center;width:48px;height:48px;border-radius:14px;background:#E6F0FD;color:${C.BLUE};font-style:normal}
  .cx-beside h2{margin:0;font-family:var(--font-display),system-ui,sans-serif;font-weight:800;color:${C.NAVY}}
  .hs-root .cx-beside h2{font-size:24px!important;line-height:1.25!important}
  .cx-beside p{margin:8px 0 0;font-size:16px;line-height:1.65;color:${C.SOFT};max-width:70ch}

  .cx-qa{display:grid;gap:12px;margin-top:32px;max-width:900px}
  .cx-qa details{border-radius:18px;border:1px solid ${C.LINE};background:#fff;padding:0 22px}
  .cx-qa summary{cursor:pointer;list-style:none;padding:18px 0;font-size:17px;font-weight:600;color:${C.NAVY};display:flex;justify-content:space-between;gap:16px;align-items:center}
  .cx-qa summary::-webkit-details-marker{display:none}
  .cx-qa summary::after{content:"+";font-size:22px;font-weight:500;color:${C.BLUE};flex:none}
  .cx-qa details[open] summary::after{content:"\\2212"}
  .cx-qa summary:focus-visible{outline:3px solid ${C.BLUE};outline-offset:2px;border-radius:8px}
  .cx-qa p{margin:0;padding:0 0 20px;font-size:16px;line-height:1.7;color:${C.SOFT}}

  .cx-choose{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:28px;margin-top:36px}
  .cx-cg ul{list-style:none;margin:0;padding:0;display:grid;gap:10px}
  .cx-cc{display:flex;align-items:center;gap:14px;padding:14px 16px;border-radius:18px;background:#fff;border:1px solid ${C.LINE};text-decoration:none;color:${C.BLUE};transition:transform .2s,border-color .2s,box-shadow .2s}
  a.cx-cc:hover{transform:translateY(-2px);border-color:${C.BLUE};box-shadow:0 18px 32px -24px rgba(16,42,67,.45)}
  a.cx-cc:focus-visible{outline:3px solid ${C.BLUE};outline-offset:3px}
  .cx-cc.off{opacity:.5}
  .cx-cc span{flex:1;display:grid;gap:2px;min-width:0}.cx-cc b{font-size:16px;color:${C.NAVY}}.cx-cc small{font-size:13px;color:${C.SOFT}}
  .cx-cic{flex:none;display:grid;place-items:center;width:44px;height:44px;border-radius:14px;background:#E6F0FD;color:${C.BLUE};font-style:normal;overflow:hidden}
  .cx-cic img{border-radius:50%;object-fit:cover}

  /* closing banner: room above it after a tinted section, none after a white one */
  .cx-cta-sec{background:#fff;padding:80px 0 88px}
  .cx-sec:not(.tint)+.cx-cta-sec{padding-top:0}
  .cx-cta{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);overflow:hidden;border-radius:32px;background:linear-gradient(120deg,#0F2E4D,#1B5FAE);min-height:360px}
  .cx-cta-copy{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;padding:56px 56px 56px 64px}
  .cx-cta-copy h2{margin:0;color:#fff;font-family:var(--font-display),system-ui,sans-serif;font-weight:800;letter-spacing:-.02em;text-wrap:balance;max-width:540px}
  .hs-root .cx-cta-copy h2{font-size:38px!important;line-height:1.1!important}
  .cx-cta-copy p{margin:18px 0 0;max-width:50ch;font-size:17px;line-height:1.65;color:rgba(255,255,255,.84)}
  .cx-cta-btn{margin-top:28px}
  .cx-cta-vis{position:relative;min-height:320px;background:#1B5FAE}
  .cx-cta-vis::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#1B5FAE 0%,rgba(27,95,174,0) 28%);pointer-events:none}
  .cx-cta-chip{position:absolute;z-index:2;left:24px;bottom:24px;max-width:280px;padding:11px 16px;border-radius:14px;background:#fff;font-size:13px;font-weight:700;line-height:1.35;color:#102A43;box-shadow:0 16px 34px -16px rgba(0,0,0,.5)}

  /* the visit as one stepper */
  .cx-flow{position:relative;margin-top:36px}
  .cx-rail{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:0}
  .cx-rs{all:unset;box-sizing:border-box;position:relative;display:grid;gap:10px;justify-items:start;padding:0 10px 4px 0;cursor:pointer;color:${C.SOFT};transition:color .2s}
  .cx-rs i{position:relative;z-index:1;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:#fff;color:${C.SOFT};font-style:normal;font-size:16px;font-weight:800;box-shadow:inset 0 0 0 2px #CFDAE5;transition:background .2s,color .2s,box-shadow .2s}
  .cx-rs::after{content:"";position:absolute;left:44px;right:0;top:21px;height:2px;background:#D5E0EA}
  .cx-rs:last-child::after{display:none}
  .cx-rs.done::after{background:${C.NAVY}}
  .is-auto .cx-rs.on::after{background:linear-gradient(${C.BLUE},${C.BLUE}) left center/calc(var(--p,0)*100%) 100% no-repeat,#D5E0EA}
  .is-auto .cx-rs:last-child.on::after{display:block}
  .cx-rs.done i{background:${C.NAVY};color:#fff;box-shadow:none}
  .cx-rs.on i{background:${C.BLUE};color:#fff;box-shadow:0 0 0 6px rgba(32,100,182,.18)}
  .cx-rs b{font-size:16px;font-weight:600;line-height:1.3}
  .cx-rs.on b,.cx-rs.done b{color:${C.NAVY}}
  .cx-rs:hover b{color:${C.NAVY}}
  .cx-rs:focus-visible{outline:3px solid ${C.BLUE};outline-offset:4px;border-radius:12px}
  .cx-stage{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);gap:56px;align-items:center;margin-top:30px;padding:44px 48px;border-radius:32px;background:#fff;border:1px solid ${C.LINE};box-shadow:0 30px 60px -48px rgba(16,42,67,.45);animation:cxFade .3s ease both}
  .cx-sc h3{margin:0;font-family:var(--font-display),system-ui,sans-serif;font-weight:800;letter-spacing:-.02em;color:${C.NAVY};text-wrap:balance}
  .hs-root .cx-sc h3{font-size:30px!important;line-height:1.15!important}
  .cx-sc>p:not(.cx-k){margin:14px 0 0;font-size:16.5px;line-height:1.65;color:${C.SOFT};max-width:46ch}
  .cx-sact{display:flex;flex-wrap:wrap;align-items:center;gap:14px 22px;margin-top:24px}
  .cx-more,.cx-nxt{all:unset;box-sizing:border-box;display:inline-flex;align-items:center;gap:8px;cursor:pointer;font-size:15px;font-weight:700;color:${C.BLUE}}
  .cx-more:hover{text-decoration:underline}
  .cx-nxt{padding:10px 16px;border-radius:999px;background:#EAF2FD}.cx-nxt:hover{background:#DCE9FB}
  .cx-more:focus-visible,.cx-nxt:focus-visible{outline:3px solid ${C.BLUE};outline-offset:3px;border-radius:8px}
  .cx-sv{position:relative;padding-bottom:30px}
  .cx-sph{position:relative;border-radius:24px;overflow:hidden;background:#DDEBFA}
  .cx-ui{position:absolute;bottom:0;left:-28px;width:min(300px,72%);padding:14px 16px 16px;border-radius:18px;background:#fff;box-shadow:0 24px 46px -20px rgba(16,42,67,.45),0 0 0 1px rgba(16,42,67,.06)}
  .cx-uih{display:grid;gap:2px;margin-bottom:12px}.cx-uih b{font-size:14.5px;color:${C.NAVY}}.cx-uih small{font-size:12px;color:${C.SOFT}}
  .cx-slots{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}
  .cx-slots span{padding:8px 0;text-align:center;border-radius:10px;border:1px solid ${C.LINE};font-size:12.5px;font-weight:600;color:${C.NAVY}}
  .cx-slots span.on{background:${C.BLUE};border-color:${C.BLUE};color:#fff}
  .cx-bar{display:grid;grid-auto-flow:column;gap:4px}.cx-bar i{height:8px;border-radius:4px;background:#E3EAF0}.cx-bar i.on{background:#2E9E87}
  .cx-uip{margin:10px 0 0;font-size:12.5px;color:${C.SOFT}}.cx-uip:first-of-type{margin-top:0}
  .cx-pill{font-style:normal;font-size:11px;font-weight:700;padding:4px 10px;border-radius:999px;white-space:nowrap}
  .cx-pill.wait{background:#FDF0DC;color:#9A5B0B}.cx-pill.visit{background:#E6F0FD;color:#1E5BB0}.cx-pill.arr{background:#DDF3E6;color:#1E7B47}.cx-pill.sch{background:#F1F5F7;color:#5A6B7B}
  .cx-uil{list-style:none;margin:0;padding:0;display:grid;gap:8px}
  .cx-uil li{display:flex;align-items:center;gap:10px}.cx-uil span{display:grid}.cx-uil b{font-size:13px;color:${C.NAVY}}.cx-uil small{font-size:11.5px;color:${C.SOFT}}

  /* beside: what is in EVOQ, what stays, and the link between them */
  .cx-fit{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:0;margin-top:34px;align-items:stretch}
  .cx-fitw{display:contents}
  .cx-fitw:last-child{display:flex}
  .cx-fitb{display:grid;justify-items:center;align-content:center;gap:8px;width:120px;margin:0 -2px;position:relative;flex:none}
  .cx-fitb::before{content:"";position:absolute;left:0;right:0;top:50%;border-top:2px dashed #AFC3D6;z-index:0}
  .cx-fitb span{position:relative;z-index:1;display:grid;place-items:center;width:46px;height:46px;border-radius:50%;background:#fff;color:${C.BLUE};box-shadow:0 0 0 2px #AFC3D6,0 12px 24px -12px rgba(16,42,67,.4)}
  .cx-fitb small{position:relative;z-index:1;padding:3px 10px;border-radius:999px;background:${SURFACE.mist};font-size:12.5px;font-weight:700;color:${C.NAVY}}
  .cx-fitc{padding:32px 34px;border-radius:28px;background:#fff;border:1px solid ${C.LINE};box-shadow:0 26px 50px -40px rgba(16,42,67,.45)}
  .cx-fitc.sys{flex:1;background:#EEF3F7;border-color:transparent;box-shadow:none}
  .cx-fitc h3{display:flex;align-items:center;gap:12px;margin:0 0 20px;font-family:var(--font-display),system-ui,sans-serif;font-weight:700;color:${C.NAVY}}
  .hs-root .cx-fitc h3{font-size:20px!important;line-height:1.3!important}
  .cx-fitc h3 i{display:grid;place-items:center;width:36px;height:36px;border-radius:11px;background:#DDF3E6;color:#1E7B47;font-style:normal}
  .cx-fitc.sys h3 i{background:#fff;color:${C.SOFT}}
  .cx-fitc ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px 24px}
  .cx-fitc.sys ul{grid-template-columns:1fr}
  .cx-fitc li{position:relative;padding-left:24px;font-size:15.5px;line-height:1.45;color:${C.INK}}
  .cx-fitc li::before{content:"";position:absolute;left:2px;top:6px;width:9px;height:9px;border-radius:50%;background:#2E9E87}
  .cx-fitc.sys li::before{background:#9AA7B2}

  /* questions in two columns */
  .cx-qagrid{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:56px;align-items:start}
  .cx-qagrid .cx-qa{margin-top:0;max-width:none}
  .cx-qabtn{margin-top:24px}

  /* next views as a bento */
  .cx-bento{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:32px}
  .cx-bmid{display:grid;grid-template-rows:auto auto;gap:16px}
  .cx-bt{position:relative;display:block;overflow:hidden;border-radius:24px;background:#DDEBFA;text-decoration:none}
  .cx-bt.tall{aspect-ratio:.77}
  .cx-bt.wide{height:100%;min-height:200px}
  .cx-bt img{transition:transform .5s ease}.cx-bt:hover img{transform:scale(1.03)}
  .cx-bt:focus-visible{outline:3px solid ${C.BLUE};outline-offset:3px}
  .cx-btl{position:absolute;left:14px;right:14px;bottom:14px;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 16px;border-radius:16px;background:rgba(255,255,255,.94);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);color:${C.BLUE}}
  .cx-bt.wide .cx-btl{padding:10px 14px;left:12px;right:12px;bottom:12px}
  .cx-btl span{display:grid;gap:2px}.cx-btl b{font-size:16px;color:${C.NAVY}}.cx-btl small{font-size:13px;color:${C.SOFT}}

  .cx-tiles{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin-top:32px}
  .cx-tiles .cx-bt{aspect-ratio:3/2}
  .cx-tiles .cx-btl{padding:10px 14px;left:12px;right:12px;bottom:12px}

  /* what a role can access */
  .cx-acc{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:48px;align-items:center;padding:40px 44px;border-radius:32px;background:#fff;border:1px solid ${C.LINE};box-shadow:0 26px 50px -40px rgba(16,42,67,.45)}
  .cx-accs{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:10px}
  .cx-accs li{padding:10px 16px;border-radius:999px;background:#EEF3F7;font-size:15px;font-weight:600;color:${C.INK}}

  /* closing with a collage of real screens */
  .cx-cta.with-col{min-height:420px}
  .cx-col{position:relative;overflow:hidden;min-height:420px}
  .cx-cs{position:absolute;width:640px;transform-origin:top left;border-radius:14px;box-shadow:0 30px 60px -20px rgba(0,0,0,.55);pointer-events:none}
  .cx-cs .sk-frame{margin:0}
  .cx-cs.s1{left:24px;top:44px;transform:scale(.56);z-index:1}
  .cx-cs.s2{left:120px;top:140px;transform:scale(.5);z-index:2}
  .cx-cs.s3{left:200px;top:236px;transform:scale(.46);z-index:3}

  @media (max-width:1100px){
    .cx-ex{grid-template-columns:1fr}
    .cx-top{grid-template-columns:1fr;height:auto;padding:26px 0 0 26px}.cx-scw{height:380px}.cx-tt{gap:18px}.hs-root .cx-tt h3{font-size:28px!important}
    .cx-gb{padding:12px 16px}.cx-gb::before{top:auto;bottom:0;left:8px;right:8px;width:auto;height:2px}.cx-gb.on::before{width:auto;height:3px}
    .is-auto .cx-gb.on::before{width:auto;height:3px}.is-auto .cx-gb.on::after{top:auto;bottom:0;left:8px;right:8px;width:auto;height:3px;transform:scaleX(var(--pt,0));transform-origin:left}
    .cx-gl{display:flex;overflow-x:auto;gap:8px;scrollbar-width:none;margin-right:-24px;padding-right:24px}.cx-gl::-webkit-scrollbar{display:none}
    .cx-gb{flex:none}.cx-gb span{white-space:nowrap}.cx-glf{display:none}
      .cx-stage{gap:40px;padding:36px}
  }
  @media (max-width:1000px){
    .cx-hero{padding:12px 0 56px;min-height:0;display:block}
    .cx-wrap{padding:0 20px}.cx-hgrid{grid-template-columns:1fr;gap:56px}.cx-vis{justify-self:center}
    .cx-choose{grid-template-columns:1fr}
    .cx-cta{grid-template-columns:1fr}.cx-cta-copy{padding:44px 32px}.cx-cta-vis{order:-1;min-height:260px}.cx-cta-vis::after{background:linear-gradient(180deg,rgba(27,95,174,0) 60%,#1B5FAE 100%)}
    .cx-chips{position:static;margin-bottom:14px}.cx-chips span:nth-child(2){margin-left:0}
    .cx-gl{margin-right:-20px;padding-right:20px}
    .cx-vis2{justify-self:center}
    .cx-stage{grid-template-columns:1fr;gap:28px}
    .cx-ui{left:16px}
    .cx-qagrid{grid-template-columns:1fr}.cx-qagrid{gap:28px}
    .cx-acc{grid-template-columns:1fr;gap:24px;padding:32px 28px}
    .cx-tiles{grid-template-columns:repeat(2,minmax(0,1fr))}
    .cx-bento{grid-template-columns:repeat(2,minmax(0,1fr))}.cx-bmid{grid-column:1 / -1;grid-row:2;grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:none}.cx-bt.wide{aspect-ratio:3/2;height:auto}
    .cx-col{min-height:340px;order:-1}.cx-cs.s1{left:24px;top:24px}.cx-cs.s2{left:120px;top:110px}.cx-cs.s3{left:210px;top:190px}
  }
  @media (max-width:760px){
    .cx-sec{padding:48px 0}
    .cx-prac{padding:32px 0 4px}
    .cx-prows>div{grid-template-columns:minmax(0,1fr);gap:10px}
    .cx-prac .cx-specs{gap:8px}
    .cx-prac .cx-sp{padding:8px 13px;font-size:13.5px}
    .hs-root .cx-prac .cx-h2{font-size:22px!important}
    .hs-root .cx-h2{font-size:27px!important}
    .cx-top{padding:20px 0 0 14px;height:auto}.cx-scw{height:360px;padding-top:6px}.cx-chips{display:none}.cx-fl{grid-template-columns:1fr;padding:6px 18px 16px}
    .cx-beside{flex-direction:column;padding:24px 20px}
      .cx-vis2{padding:0 0 0 0}.cx-tc{position:relative;width:auto;margin:-40px 12px 0}
    .cx-rail{display:flex;overflow-x:auto;scrollbar-width:none;margin:0 -20px;padding:0 20px 8px}.cx-rail::-webkit-scrollbar{display:none}
    .cx-rs{flex:none;min-width:128px}
    .cx-stage{padding:22px 18px 24px;border-radius:24px}.hs-root .cx-sc h3{font-size:24px!important}
    .cx-sv{padding-bottom:0}.cx-ui{position:relative;left:auto;bottom:auto;width:auto;margin:-36px 12px 0}
    .cx-fit{grid-template-columns:1fr}.cx-fitw,.cx-fitw:last-child{display:block}.cx-fitb{width:auto;height:96px;margin:0}.cx-fitb::before{left:50%;right:auto;top:0;bottom:0;border-top:0;border-left:2px dashed #AFC3D6}.cx-fitb small,.cx-fitb span{margin-top:0}
    .cx-fitc{padding:22px 20px}.cx-fitc ul{grid-template-columns:1fr}
    .cx-bento,.cx-bmid{grid-template-columns:1fr}.cx-bt.tall{aspect-ratio:4/5}
    .cx-tiles{grid-template-columns:1fr}.cx-acc{padding:24px 20px}
    .cx-col{min-height:280px}.cx-cs.s1{left:14px;top:18px;transform:scale(.42)}.cx-cs.s2{left:70px;top:90px;transform:scale(.4)}.cx-cs.s3{left:126px;top:160px;transform:scale(.38)}
    .cx-cta{border-radius:26px}.cx-cta-copy{padding:28px 22px 32px}.hs-root .cx-cta-copy h2{font-size:28px!important}.cx-cta-btn,.cx-cta-btn .hn-btn{width:100%}.cx-cta-vis{min-height:220px}.cx-cta-chip{left:14px;bottom:14px;right:14px}
    .cx-cta-sec{padding:48px 0 56px}.cx-sec:not(.tint)+.cx-cta-sec{padding-top:0}
  }
  @media (max-width:520px){
    .cx-hbtns .hn-btn{width:100%}
    .cx-chip{max-width:200px;font-size:12px}.cx-chip.c1{left:-8px}.cx-chip.c2{right:0}
    .cx-ic.i3{display:none}
  }
  @media (prefers-reduced-motion:reduce){.cx-fade,.cx-hgrid,.cx-scr,.cx-stage{animation:none}.cx-gb,.cx-cc{transition:none}}
`;
