"use client";
/* eslint-disable @next/next/no-img-element */

import { useCallback, useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { Topbar } from "@/components/hero/Topbar";
import { Footer } from "@/components/sections/Footer";
import { GetStartedModal } from "@/components/shared/GetStartedModal";
import { track } from "@/lib/track";
import { PALETTE as P } from "./configxData";
import { DemoCtx } from "./configxUi";
import { ConfigxHero } from "./ConfigxHero";
import { ConfigxChallenge, ConfigxIndustries, ConfigxCta } from "./ConfigxSections";
import { ConfigxSolutions } from "./ConfigxSolutions";
import { ConfigxFlow } from "./ConfigxFlow";

/* The ConfigX page (/products/configx): the product bar (ConfigX logo, Overview, Experiences), the hero, the challenge, the six solutions, the flow from
   product logic to purchase, the industries and the closing banner. Header and footer colours are the live site's (components/live/themes.json). */

export function ConfigxPage() {
  const [from, setFrom] = useState<string | null>(null);
  const open = useCallback((location: string) => {
    track("click_demo_cta", { location, page: "configx" });
    setFrom(location);
  }, []);
  useEffect(() => { track("view_configx", { page: "configx" }); }, []);

  return (
    <DemoCtx.Provider value={open}>
      <div className="cf-root">
        <style>{css}</style>
        <div style={{ background: P.paper, borderBottom: "1px solid rgba(15,23,42,.1)" }}>
          <Topbar darkCTA={false} light theme={{ navBg: "#EBE7DF", navFg: P.ink, ctaBg: P.yellow, ctaFg: P.ink, loginFg: "#000000" }} />
        </div>
        <ProductBar />
        <main>
          <ConfigxHero />
          <ConfigxChallenge />
          <ConfigxSolutions />
          <ConfigxFlow />
          <ConfigxIndustries />
          <ConfigxCta />
        </main>
        <Footer background="#FCF3D6" darkText socialHover={P.yellow} />
        <GetStartedModal isOpen={from !== null} onClose={() => setFrom(null)} title="Book a demo" source={`configx_${from ?? "demo"}`} />
      </div>
    </DemoCtx.Provider>
  );
}

function ProductBar(): ReactNode {
  return (
    <div className="cf-bar">
      <div className="cf-bar-in">
        <Link href="/products/configx" className="cf-bar-logo" aria-label="ConfigX overview"><img src="/configx/ConfigX-logo.png" alt="ConfigX" height={36} /></Link>
        <nav aria-label="ConfigX" className="cf-bar-nav">
          <Link href="/products/configx" className="on" aria-current="page">Overview</Link>
          <Link href="/products/configx#solution">Experiences</Link>
        </nav>
      </div>
    </div>
  );
}

const css = `
  .cf-root{--cf-paper:${P.paper};--cf-cream:${P.cream};--cf-ink:${P.ink};--cf-muted:${P.muted};--cf-border:${P.border};--cf-line:${P.line};--cf-yellow:${P.yellow};--cf-yellow-hover:${P.yellowHover};--cf-text:${P.text};
    background:var(--cf-paper);color:var(--cf-ink);font-family:var(--font-sans),system-ui,sans-serif;font-size:16px;line-height:1.6;overflow-x:clip}
  .cf-root *{box-sizing:border-box}
  /* the site heading scale (app/globals.css): H1 48, H2 38, H3 24, with the phone steps, set in the same weights as the other product pages */
  :where(.cf-root) :is(h1,h2,h3){font-family:var(--font-display),system-ui,sans-serif;color:var(--cf-ink);margin:0}
  :where(.cf-root) h1{font-size:var(--h1-size);font-weight:700;line-height:1.08;letter-spacing:-.03em}
  :where(.cf-root) h2{font-size:var(--h2-size);font-weight:700;line-height:1.12;letter-spacing:-.03em}
  :where(.cf-root) h3{font-size:var(--h3-size);font-weight:600;line-height:1.2}
  :where(.cf-root) p{margin:0}
  .cf-root section[id]{scroll-margin-top:96px}
  .cf-wrap{max-width:1300px;margin:0 auto}
  .cf-pad{padding-left:16px;padding-right:16px}
  @media (min-width:640px){.cf-pad{padding-left:24px;padding-right:24px}}
  @media (min-width:768px){.cf-pad{padding-left:32px;padding-right:32px}}

  /* the product bar */
  .cf-bar{position:sticky;top:0;z-index:40;background:var(--cf-paper);border-bottom:1px solid rgba(226,232,240,.8)}
  .cf-bar-in{max-width:1280px;margin:0 auto;padding:0 20px;min-height:64px;display:flex;align-items:center;gap:20px}
  .cf-bar-logo img{display:block;height:36px;width:auto}
  .cf-bar-nav{display:flex;align-items:center;gap:4px;overflow-x:auto;padding:6px 0}
  .cf-bar-nav a{flex:none;padding:8px 16px;border-radius:999px;font-size:15px;font-weight:600;color:#545454;text-decoration:none;transition:background .2s}
  .cf-bar-nav a:hover{background:rgba(0,0,0,.05)}
  .cf-bar-nav a.on{background:var(--cf-yellow);color:var(--cf-ink);box-shadow:0 1px 2px rgba(0,0,0,.08)}

  @media (max-width:480px){.cf-bar-in{gap:10px;padding:0 14px}.cf-bar-logo img{height:32px}.cf-bar-nav a{padding:8px 12px;font-size:14px}}

  /* shared pieces */
  .cf-eye{display:flex;align-items:center;gap:8px;margin-bottom:20px}
  .cf-eye i{display:block;width:20px;height:2px;background:var(--cf-yellow)}
  .cf-eye span{font-size:11.5px;font-weight:700;text-transform:uppercase;letter-spacing:.16em;color:var(--cf-muted)}
  /* the highlighted words in a heading: dark text on a yellow marker stripe, because yellow letters do not read on a light page */
  .cf-hl{color:inherit;padding:0 .06em;background:linear-gradient(transparent 58%,var(--cf-yellow) 58%,var(--cf-yellow) 94%,transparent 94%);-webkit-box-decoration-break:clone;box-decoration-break:clone}
  .cf-flow h2 .cf-hl{padding:0;background:none}
  .cf-cta-copy .cf-hl{padding:0;background:none;color:var(--cf-yellow)}
  .cf-link{display:inline-flex;align-items:center;gap:8px;width:fit-content;font-weight:700;font-size:14px;color:var(--cf-ink);text-decoration:underline;text-decoration-color:var(--cf-yellow);text-decoration-thickness:2px;text-underline-offset:4px}
  .cf-link:hover{text-decoration-color:var(--cf-yellow-hover)}
  .cf-demo{display:inline-flex;align-items:center;gap:12px;padding:6px 6px 6px 24px;border:0;border-radius:12px;background:var(--cf-yellow);cursor:pointer;font:inherit;transition:background .2s}
  .cf-demo:hover{background:var(--cf-yellow-hover)}
  .cf-demo b{font-size:14px;font-weight:700;color:var(--cf-ink)}
  .cf-demo i{display:grid;place-items:center;width:36px;height:36px;border-radius:8px;background:var(--cf-ink)}
  .cf-ghost{display:inline-flex;align-items:center;padding:14px 24px;border:2px solid var(--cf-border);border-radius:12px;font-size:14px;font-weight:700;color:var(--cf-ink);text-decoration:none;transition:border-color .2s}
  .cf-ghost:hover{border-color:var(--cf-ink)}
  .cf-btns{display:flex;flex-wrap:wrap;align-items:center;gap:12px}

  /* hero */
  .cf-hero{padding:64px 16px 80px;background:var(--cf-paper)}
  .cf-hero h1{margin-bottom:20px}
  .cf-hero-grid{display:grid;gap:48px;align-items:center}
  .cf-hero-lead{max-width:460px;margin:0 0 32px;font-size:18px;line-height:1.65;color:var(--cf-muted)}
  .cf-slide{position:relative;aspect-ratio:3/2;border-radius:24px;border:1px solid var(--cf-border);background:#fff;overflow:hidden}
  .cf-slide img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;animation:cfFade .5s ease both}
  @keyframes cfFade{from{opacity:0}to{opacity:1}}
  .cf-dots{display:flex;justify-content:center;gap:8px;margin-top:20px}
  .cf-dots button{height:8px;width:8px;padding:0;border:0;border-radius:999px;background:var(--cf-border);cursor:pointer;transition:width .3s,background .3s}
  .cf-dots button:hover{background:#9CA3AF}
  .cf-dots button.on{width:24px;background:var(--cf-ink)}
  .cf-caps{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:24px;max-width:1300px;margin:64px auto 0;padding-top:32px;border-top:1px solid var(--cf-border)}
  .cf-caps-l{display:flex;flex-wrap:wrap;align-items:center;gap:12px 32px}
  .cf-cap{display:flex;align-items:center;gap:8px;font-size:13.5px;font-weight:500;color:var(--cf-text)}
  .cf-cap i{display:grid;place-items:center;flex:none;width:28px;height:28px;border-radius:6px;background:#F3F0EA}
  .cf-tag{display:none;align-items:center;gap:24px}
  .cf-tag::before{content:"";width:1px;height:32px;background:var(--cf-border)}
  .cf-tag span{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.14em;line-height:1.7;color:#9CA3AF}
  @media (min-width:768px){.cf-hero{padding-left:32px;padding-right:32px}.cf-tag{display:flex}}
  @media (min-width:1024px){.cf-hero{padding-top:80px}.cf-hero-grid{grid-template-columns:1fr 1fr;gap:64px}}

  /* challenge */
  .cf-chal{padding:96px 16px;background:#F3F0EA}
  .cf-chal-head{max-width:none}
  .cf-chal h2{margin-bottom:20px;text-wrap:balance}
  .cf-chal .cf-l2{max-width:none;font-size:18px;line-height:1.65;color:var(--cf-muted)}
  .cf-prob{display:grid;grid-template-columns:minmax(0,1fr);gap:16px;margin:48px 0 40px}
  .cf-prob-c{overflow:hidden;border-radius:18px;background:#fff;border:1px solid rgba(28,26,21,.08)}
  .cf-prob-ph{position:relative;aspect-ratio:4/3;background:#E4DFD5}
  .cf-prob-ph>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
  .cf-prob-t{padding:22px 24px 26px}
  .cf-prob-t b{display:block;margin-bottom:6px;font-family:var(--font-display),system-ui,sans-serif;font-size:20px;font-weight:600;line-height:1.25}
  .cf-prob-t p{font-size:16px;line-height:1.6;color:var(--cf-muted)}
  /* the two small cards on each photo */
  .cf-mc{position:absolute;display:grid;gap:5px;width:52%;max-width:210px;padding:10px 12px;border-radius:12px;background:#fff;font-size:12px;line-height:1.35;color:var(--cf-text);box-shadow:0 14px 30px -14px rgba(28,26,21,.5),0 0 0 1px rgba(28,26,21,.06)}
  .cf-mc.tr{top:12px;right:12px}
  .cf-mc.bl{left:12px;bottom:12px}
  .cf-mc small{font-size:10.5px;font-weight:600;color:var(--cf-muted)}
  .cf-mc b{font-family:var(--font-display),system-ui,sans-serif;font-size:19px;font-weight:700;line-height:1.1;color:var(--cf-ink)}
  .cf-mc b.cf-mc-s{font-size:13px;font-weight:600}
  .cf-mc-chips{display:flex;flex-wrap:wrap;gap:4px}
  .cf-mc-chips span{padding:3px 8px;border-radius:999px;background:#F3F0EA;font-size:11px;font-weight:600;color:var(--cf-text)}
  .cf-mc-chips span.on{background:var(--cf-ink);color:#fff}
  .cf-mc-ok{display:flex;align-items:center;gap:5px;font-size:11px;font-weight:500}
  .cf-mc-row{display:block;padding:5px 8px;border-radius:6px;background:#F3F0EA;font-size:11px;font-weight:500}
  .cf-mc-no,.cf-mc-yes{display:flex;align-items:center;gap:7px;font-size:11px;font-weight:600}
  .cf-mc-no i,.cf-mc-yes i{display:grid;place-items:center;flex:none;width:16px;height:16px;border-radius:50%;font-style:normal;font-size:10px;font-weight:800;color:#fff}
  .cf-mc-no i{background:#D23A2E}.cf-mc-yes i{background:#2C66AC}
  .cf-mc-sw{display:flex;gap:6px}
  .cf-mc-sw i{display:block;width:16px;height:16px;border-radius:50%;border:1px solid var(--cf-line)}
  .cf-mc-sw i.on{box-shadow:0 0 0 2px #fff,0 0 0 3px var(--cf-ink)}
  .cf-mc-btn{display:inline-block;width:fit-content;padding:5px 10px;border-radius:7px;background:var(--cf-yellow);font-size:11px;font-weight:700;color:var(--cf-ink)}
  .cf-chal .cf-link{margin-top:20px}
  @media (min-width:640px){.cf-chal{padding-left:24px;padding-right:24px}}
  @media (min-width:768px){.cf-chal{padding-left:32px;padding-right:32px}}
  @media (min-width:640px) and (max-width:999px){.cf-prob-ph{aspect-ratio:16/9}.cf-mc{max-width:250px}}
  @media (min-width:1000px){.cf-prob{grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}}

  /* solutions: a list on the left, the picture on a panel on the right */
  .cf-sol{padding:96px 16px;background:#FBFAF7}
  .cf-sol-head{margin-bottom:48px}
  .cf-sol-head h2{margin-bottom:20px}
  .cf-lead{max-width:none;font-size:18px;line-height:1.65;color:var(--cf-muted)}
  .cf-sl{display:grid;gap:24px;align-items:stretch}
  .cf-sl-list{display:grid;align-content:start;gap:10px}
  .cf-sl-list button{position:relative;display:flex;gap:14px;align-items:flex-start;width:100%;padding:18px 20px 18px 22px;border:1px solid var(--cf-line);border-radius:14px;background:#fff;font:inherit;text-align:left;color:var(--cf-ink);cursor:pointer;transition:background .2s,border-color .2s,box-shadow .2s}
  .cf-sl-list button:hover{border-color:var(--cf-border);background:#FBFAF7}
  .cf-sl-list button.on{border-color:var(--cf-ink);background:#fff;box-shadow:0 14px 30px -20px rgba(28,26,21,.35)}
  .cf-sl-list button.on::before{content:"";position:absolute;left:0;top:14px;bottom:14px;width:3px;border-radius:0 3px 3px 0;background:var(--cf-yellow)}
  .cf-sl-list button>svg{flex:none;align-self:center;margin-left:auto;color:var(--cf-muted)}
  .cf-sl-list button:focus-visible,.cf-st button:focus-visible{outline:3px solid var(--cf-ink);outline-offset:2px}
  .cf-sl-list em,.cf-st em{flex:none;font-style:normal;min-width:32px;padding:3px 7px;text-align:center;border-radius:6px;background:#F3F0EA;color:var(--cf-muted);font-size:11.5px;font-weight:700;font-variant-numeric:tabular-nums;line-height:1.4}
  .cf-sl-list button.on em,.cf-st button.on em{background:var(--cf-yellow);color:var(--cf-ink)}
  .cf-sl-tx{display:grid;gap:8px;min-width:0}
  .cf-sl-tx b{font-family:var(--font-display),system-ui,sans-serif;font-size:20px;font-weight:600;line-height:1.25}
  .cf-sl-tx strong{font-family:var(--font-display),system-ui,sans-serif;font-size:15px;font-weight:700}
  .cf-sl-tx small{font-size:14.5px;line-height:1.65;color:var(--cf-muted)}
  .cf-tags{display:flex;flex-wrap:wrap;gap:8px}
  .cf-tags span{padding:4px 10px;border-radius:6px;background:#F3F0EA;font-size:11.5px;font-weight:500;color:var(--cf-text)}
  .cf-tags span.first{font-weight:700;color:var(--cf-ink)}
  .cf-sl-vis{position:relative;display:grid;place-items:center;min-height:380px;padding:40px;border-radius:20px;overflow:hidden;background:#F3F0EA}
  .cf-sl-vis img{position:relative;z-index:1;width:100%;max-width:560px;max-height:480px;object-fit:contain;animation:cfFade .4s ease both}
  .cf-vws{position:absolute;left:50%;bottom:22px;z-index:2;display:flex;gap:4px;padding:4px;transform:translateX(-50%);border-radius:999px;background:rgba(255,255,255,.92);border:1px solid var(--cf-line);box-shadow:0 10px 24px -14px rgba(28,26,21,.4)}
  .cf-vws button{min-width:52px;padding:8px 14px;border:0;border-radius:999px;background:transparent;font:inherit;font-size:13px;font-weight:700;color:var(--cf-muted);cursor:pointer;transition:background .2s,color .2s}
  .cf-vws button:hover{color:var(--cf-ink)}
  .cf-vws button.on{background:var(--cf-ink);color:#fff}
  .cf-vws button:focus-visible{outline:3px solid var(--cf-ink);outline-offset:2px}
  .cf-dotgrid{position:absolute;top:20px;right:28px;opacity:.15;pointer-events:none}
  .cf-ring{position:absolute;border-radius:50%;border:1px solid rgba(28,26,21,.08);pointer-events:none}
  .cf-ring.a{left:-64px;bottom:-64px;width:190px;height:190px}.cf-ring.b{left:-40px;bottom:-40px;width:130px;height:130px}
  @media (min-width:640px){.cf-sol{padding-left:24px;padding-right:24px}}
  @media (min-width:768px){.cf-sol{padding-left:32px;padding-right:32px}}
  @media (min-width:1024px){.cf-sl{grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);gap:32px;min-height:540px}.cf-sl-vis{min-height:540px;padding:40px 40px 84px}.cf-sl-vis img{max-width:600px;max-height:400px}}

  /* flow */
  .cf-flow{padding:96px 16px;background:#FAF9F6}
  .cf-flow-head{display:flex;flex-direction:column;justify-content:space-between;gap:32px;margin-bottom:40px}
  .cf-flow-head .l{max-width:none}
  .cf-flow-head h2{text-wrap:balance}
  .cf-flow-head h2{margin-bottom:16px}
  .cf-flow-head .l p{font-size:17px;line-height:1.65;color:var(--cf-muted)}
  .cf-stp{display:grid;gap:20px}
  .cf-st{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;padding:6px;border-radius:20px;background:#fff;border:1px solid var(--cf-line)}
  .cf-st button{display:flex;align-items:center;justify-content:center;gap:10px;padding:14px 10px;border:0;border-radius:14px;background:transparent;font:inherit;color:var(--cf-muted);cursor:pointer;transition:background .2s,color .2s}
  .cf-st button:hover{background:#F3F0EA;color:var(--cf-ink)}
  .cf-st button.on{background:var(--cf-ink);color:#fff}
  .cf-st-t b{font-size:15px;font-weight:600}
  .cf-st-t small,.cf-st-t .cf-who{display:none}
  .cf-st-panel{display:grid;gap:24px;align-items:center;padding:28px;border-radius:20px;background:#F3F0EA}
  .cf-who{display:inline-block;margin-bottom:10px;padding:3px 10px;border-radius:999px;background:rgba(255,255,255,.85);font-size:11.5px;font-weight:600;color:var(--cf-text)}
  .cf-st-tx h3{margin-bottom:12px}
  .cf-st-tx p{max-width:420px;font-size:17px;line-height:1.65;color:var(--cf-text)}
  .cf-stage{width:100%;animation:cfFade .3s ease both}
  @media (max-width:899px){.cf-st button{flex-direction:column;gap:6px;padding:12px 4px}.cf-st-t b{font-size:12.5px}}
  @media (max-width:640px){.cf-st-panel{padding:16px;border-radius:18px}}
  /* wide screens: a timeline. Five numbered stops on a line with their text under them, and the screen of the chosen stop in a card below */
  @media (min-width:900px){
    .cf-stp{gap:32px}
    .cf-st{position:relative;gap:0;padding:0;border:0;border-radius:0;background:transparent}
    .cf-st::before,.cf-st::after{content:"";position:absolute;top:20px;left:10%;height:2px;border-radius:2px}
    .cf-st::before{right:10%;background:var(--cf-border)}
    .cf-st::after{width:calc(80% * var(--i,0) / 4);background:var(--cf-ink);transition:width .35s ease}
    .cf-st button{position:relative;z-index:1;flex-direction:column;align-items:center;justify-content:flex-start;gap:14px;padding:0 14px;border-radius:0;background:transparent;text-align:center;color:var(--cf-ink)}
    .cf-st button:hover,.cf-st button.on{background:transparent;color:var(--cf-ink)}
    .cf-st button em{display:grid;place-items:center;width:42px;height:42px;min-width:0;padding:0;border-radius:50%;border:2px solid var(--cf-border);background:#fff;color:var(--cf-muted);font-size:13px;transition:background .2s,border-color .2s,color .2s}
    .cf-st button.on em{border-color:var(--cf-ink);background:var(--cf-ink);color:#fff}
    .cf-st button:hover em{border-color:var(--cf-ink)}
    .cf-st-t{display:grid;gap:6px;justify-items:center}
    .cf-st-t b{font-family:var(--font-display),system-ui,sans-serif;font-size:18px;font-weight:600;line-height:1.25}
    .cf-st-t .cf-who{display:inline-block;margin:0 0 2px;background:#F3F0EA}
    .cf-st button.on .cf-st-t .cf-who{background:#FFF1A8}
    .cf-st-t small{display:block;max-width:230px;font-size:13.5px;line-height:1.6;color:var(--cf-muted)}
    .cf-st button.on .cf-st-t small{color:var(--cf-text)}
    .cf-st-panel{grid-template-columns:1fr;width:100%;max-width:960px;margin:0 auto;padding:36px 40px}
    .cf-st-tx{display:none}
  }
  .cf-win{width:100%;overflow:hidden;border-radius:14px;background:#fff;border:1px solid var(--cf-line);box-shadow:0 1px 2px rgba(28,26,21,.04),0 24px 48px -28px rgba(28,26,21,.28)}
  .cf-win-bar{display:flex;align-items:center;gap:6px;padding:11px 14px;border-bottom:1px solid var(--cf-line);background:#FBFAF7}
  .cf-win-bar i{width:9px;height:9px;border-radius:50%;background:#E4DFD5}
  .cf-win-bar span{margin-left:10px;font-size:12px;font-weight:600;color:var(--cf-muted)}
  .cf-win-b{display:grid;height:340px;font-size:13px;color:var(--cf-text)}
  .cf-win-b.d{grid-template-columns:200px minmax(0,1fr)}
  .cf-win-b.c{grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr)}
  .cf-win-b.v{grid-template-columns:minmax(0,1fr) 150px}
  .cf-win-b.q{grid-template-columns:minmax(0,1fr) 280px}
  .cf-win-b.o{grid-template-columns:minmax(0,1fr) 300px}
  .cf-w-side{padding:14px 10px;border-right:1px solid var(--cf-line);background:#FBFAF7;display:grid;align-content:start;gap:4px}
  .cf-w-side div{display:flex;align-items:center;gap:10px;padding:10px;border-radius:8px;font-size:13px;color:var(--cf-text)}
  .cf-w-side div.on{background:#F3F0EA;font-weight:600;color:var(--cf-ink)}
  .cf-w-side i{width:12px;height:12px;border-radius:3px;border:1.5px solid #9CA3AF}
  .cf-w-main{padding:22px 26px;min-width:0}
  .cf-w-h{margin:0 0 14px;font-size:14px;font-weight:700;color:var(--cf-ink)}
  .cf-w-tbl{border:1px solid var(--cf-line);border-radius:10px;overflow:hidden}
  .cf-w-th,.cf-w-tr{display:grid;grid-template-columns:90px minmax(0,1.6fr) minmax(0,1fr);gap:12px;align-items:center;padding:12px 16px}
  .cf-w-th{background:#FBFAF7;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--cf-muted)}
  .cf-w-tr{border-top:1px solid var(--cf-line)}
  .cf-w-tr b{color:var(--cf-ink)}
  .cf-w-tr em{justify-self:start;padding:3px 9px;border-radius:999px;background:#F3F0EA;font-style:normal;font-size:11.5px;font-weight:600;color:var(--cf-text)}
  .cf-w-form{display:grid;align-content:start;gap:14px}
  .cf-w-form .cf-w-h{margin:0}
  .cf-w-f{display:grid;grid-template-columns:70px minmax(0,1fr);align-items:center;gap:10px}
  .cf-w-f>span{color:var(--cf-muted)}
  .cf-w-sel{display:flex;align-items:center;justify-content:space-between;padding:10px 12px;border:1px solid var(--cf-line);border-radius:8px;background:#fff;font-weight:500;color:var(--cf-ink)}
  .cf-w-chev{width:7px;height:7px;border-right:1.5px solid #9CA3AF;border-bottom:1.5px solid #9CA3AF;transform:rotate(45deg);margin-top:-3px}
  .cf-w-sw{display:flex;gap:10px}
  .cf-w-sw i{display:block;width:20px;height:20px;border-radius:50%;border:1px solid var(--cf-line)}
  .cf-w-sw i.on{box-shadow:0 0 0 2px #fff,0 0 0 3.5px var(--cf-ink)}
  .cf-w-btn{display:flex;align-items:center;justify-content:center;gap:6px;padding:11px 14px;border-radius:8px;background:var(--cf-yellow);font-size:13px;font-weight:700;color:var(--cf-ink)}
  .cf-w-btn.o{background:#fff;border:1px solid var(--cf-border);font-weight:600}
  .cf-w-form .cf-w-btn{margin-top:4px}
  .cf-w-pv{position:relative;display:grid;place-items:center;padding:20px;background:#F3F0EA}
  .cf-w-im{position:relative;width:100%;height:100%;min-height:180px}
  .cf-w-im img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}
  .cf-w-im.sm{flex:none;width:76px;height:76px;min-height:0;border-radius:10px;background:#F3F0EA}
  .cf-w-price{position:absolute;left:20px;bottom:20px;padding:10px 14px;border-radius:10px;background:#fff;box-shadow:0 8px 20px -10px rgba(28,26,21,.3)}
  .cf-w-price small{display:block;font-size:11px;color:var(--cf-muted)}.cf-w-price b{font-size:18px;color:var(--cf-ink)}
  .cf-w-view{display:grid;grid-template-rows:auto minmax(0,1fr);gap:12px;background:#F3F0EA}
  .cf-w-modes{display:flex;gap:6px}
  .cf-w-modes span{padding:6px 12px;border-radius:7px;background:#fff;font-size:12px;font-weight:700;color:var(--cf-text)}
  .cf-w-modes span.on{background:var(--cf-ink);color:#fff}
  .cf-w-big{position:relative;min-height:0}
  .cf-w-big img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}
  .cf-w-ths{display:grid;grid-template-rows:repeat(4,minmax(0,1fr));gap:10px;padding:16px;border-left:1px solid var(--cf-line);background:#fff}
  .cf-w-th2{position:relative;border-radius:8px;background:#F3F0EA;overflow:hidden}
  .cf-w-th2.on{box-shadow:0 0 0 2px var(--cf-ink)}
  .cf-w-th2 img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}
  .cf-w-quote{display:grid;align-content:start}
  .cf-w-quote .cf-w-h{margin-bottom:2px}
  .cf-w-for{margin:0 0 14px;font-size:12px;color:var(--cf-muted)}
  .cf-w-lines{display:grid;gap:0;border:1px solid var(--cf-line);border-radius:10px;overflow:hidden}
  .cf-w-lines div{display:flex;justify-content:space-between;padding:12px 16px;border-top:1px solid var(--cf-line)}
  .cf-w-lines div:first-child{border-top:0}
  .cf-w-lines .tot{background:#FBFAF7;font-size:15px;font-weight:700;color:var(--cf-ink)}
  .cf-w-side2{display:grid;align-content:start;gap:12px;padding:22px 22px;border-left:1px solid var(--cf-line);background:#FBFAF7}
  .cf-w-note{padding:14px;border-radius:10px;background:#fff;border:1px solid var(--cf-line)}
  .cf-w-note small{display:block;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--cf-muted)}
  .cf-w-note b{font-size:13.5px;color:var(--cf-ink)}
  .cf-w-cart{display:grid;align-content:start;gap:18px}
  .cf-w-item{display:flex;align-items:center;gap:16px;padding:16px;border:1px solid var(--cf-line);border-radius:12px}
  .cf-w-item div:nth-child(2){flex:1;display:grid;gap:2px}
  .cf-w-item b{font-size:15px;color:var(--cf-ink)}.cf-w-item small{font-size:12.5px;color:var(--cf-muted)}
  .cf-w-item strong{font-size:16px;color:var(--cf-ink)}
  .cf-w-sub{display:flex;justify-content:space-between;padding:0 4px;font-size:14px;color:var(--cf-muted)}.cf-w-sub b{color:var(--cf-ink)}
  .cf-w-line{display:flex;align-items:center;gap:12px;padding:14px;border-radius:10px;background:#fff;border:1px solid var(--cf-line);font-weight:500}
  .cf-w-line i{width:12px;height:12px;border-radius:3px;border:1.5px solid #9CA3AF}
  .cf-w-line .cf-w-chev{margin-left:auto;transform:rotate(-45deg);margin-top:0}
  @media (max-width:900px){
    .cf-win-b{height:auto}
    .cf-win-b.d,.cf-win-b.c,.cf-win-b.v,.cf-win-b.q,.cf-win-b.o{grid-template-columns:minmax(0,1fr)}
    .cf-w-side{display:none}
    .cf-w-main{padding:18px}
    .cf-w-pv,.cf-w-view{min-height:240px}
    .cf-w-ths{grid-template-rows:none;grid-template-columns:repeat(4,minmax(0,1fr));border-left:0;border-top:1px solid var(--cf-line)}
    .cf-w-th2{aspect-ratio:1}
    .cf-w-side2{border-left:0;border-top:1px solid var(--cf-line)}
    .cf-w-th,.cf-w-tr{grid-template-columns:70px minmax(0,1fr);}
    .cf-w-th span:last-child{display:none}.cf-w-tr em{grid-column:1 / -1}
  }
  /* motion: calm and exact. Short ease-out moves, no bounce. Yellow is the only accent that moves. With reduced motion nothing moves and every window shows its final state. */
  @keyframes cfRise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
  @keyframes cfSlide{from{opacity:0;transform:translateX(14px)}to{opacity:1;transform:none}}
  @keyframes cfScan{0%{background-color:transparent}35%{background-color:#FFF3B8}100%{background-color:transparent}}
  @keyframes cfPulse{0%{box-shadow:0 0 0 0 rgba(255,212,0,.75)}100%{box-shadow:0 0 0 10px rgba(255,212,0,0)}}
  @keyframes cfPress{0%,100%{transform:none}40%{transform:scale(.97)}}
  @keyframes cfRingOut{from{box-shadow:0 0 0 2px #fff,0 0 0 3.5px var(--cf-ink)}to{box-shadow:none}}
  @keyframes cfRingIn{from{box-shadow:none}to{box-shadow:0 0 0 2px #fff,0 0 0 3.5px var(--cf-ink)}}
  @keyframes cfProg{to{width:20%}}
  .cf-stage .an{animation:cfRise .5s cubic-bezier(.2,.7,.2,1) var(--d,0s) both}
  .cf-stage .an-s{animation:cfSlide .5s cubic-bezier(.2,.7,.2,1) var(--d,0s) both}
  .cf-stage .an-p{animation:cfPulse .9s ease-out var(--d,0s) both}
  .cf-stage .an-press{animation:cfPress .5s ease var(--d,0s) both,cfPulse .9s ease-out var(--d,0s) both}
  .cf-stage .cf-w-tr{animation:cfRise .45s cubic-bezier(.2,.7,.2,1) var(--d,0s) both,cfScan 1.1s ease var(--s,0s) both}
  .cf-stage .cf-w-sw i.was{animation:cfRingOut .35s ease 1.1s both}
  .cf-stage .cf-w-sw i.on{animation:cfRingIn .35s ease 1.1s both}
  .cf-fade{animation:cfFade .4s ease both}
  .cf-w-modes span{transition:background .25s ease,color .25s ease}
  .cf-w-th2{transition:box-shadow .25s ease}
  .cf-st-prog{position:absolute;top:20px;left:calc(10% + 80% * var(--i,0) / 4);width:0;height:2px;border-radius:2px;background:var(--cf-yellow);display:none;animation:cfProg 6s linear both}
  @media (min-width:900px){.cf-st-prog{display:block}}
  @media (prefers-reduced-motion:reduce){.cf-stage .an,.cf-stage .an-s,.cf-stage .an-p,.cf-stage .an-press,.cf-stage .cf-w-tr,.cf-stage .cf-w-sw i,.cf-fade{animation:none}.cf-st-prog{display:none}}
  .cf-int-l{display:flex;align-items:center;gap:16px;margin:48px 0 24px}
  .cf-int-l::before,.cf-int-l::after{content:"";flex:1;border-top:1px dashed #D1CCC0}
  .cf-int-l span{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.14em;color:#9CA3AF;white-space:nowrap}
  .cf-ints{display:flex;flex-wrap:wrap;justify-content:center;gap:12px}
  .cf-int{display:inline-flex;align-items:center;gap:8px;padding:10px 18px;border-radius:12px;border:1px solid var(--cf-border);background:#fff;font-size:13.5px;font-weight:500}
  @media (min-width:640px){.cf-flow{padding-left:24px;padding-right:24px}.cf-steps{grid-template-columns:repeat(2,minmax(0,1fr))}}
  @media (min-width:768px){.cf-flow{padding-left:32px;padding-right:32px}}
  @media (min-width:1024px){
    .cf-flow-head{flex-direction:row;align-items:flex-start}
    .cf-steps{grid-template-columns:repeat(5,minmax(0,1fr));gap:24px}
    .cf-step-t{margin-top:28px}
    .cf-tl,.cf-tl-d{display:block}.cf-conn{display:grid}
  }

  /* industries */
  .cf-ind{padding:96px 16px;background:var(--cf-paper)}
  .cf-ind-head{max-width:none;margin-bottom:48px}
  .cf-ind-head h2{margin-bottom:20px}
  .cf-ind-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
  .cf-tile{display:block;overflow:hidden;border-radius:12px;border:1px solid var(--cf-border);background:#fff}
  .cf-tile-i{position:relative;aspect-ratio:1;overflow:hidden;background:#EBE7DF}
  .cf-tile-i img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .3s}
  .cf-tile:hover .cf-tile-i img{transform:scale(1.05)}
  .cf-tile-b{display:flex;align-items:flex-start;justify-content:space-between;gap:8px;padding:12px}
  .cf-tile-b div{display:flex;align-items:flex-start;gap:6px;min-width:0}
  .cf-tile-b i{display:grid;place-items:center;flex:none;width:20px;height:20px;border-radius:6px;background:#F3F0EA}
  .cf-tile-b span{margin-top:2px;font-size:12.5px;font-weight:600;line-height:1.35}
  @media (min-width:640px){.cf-ind{padding-left:24px;padding-right:24px}}
  @media (min-width:768px){.cf-ind{padding-left:32px;padding-right:32px}.cf-ind-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
  @media (min-width:1024px){.cf-ind-grid{grid-template-columns:repeat(6,minmax(0,1fr))}}

  /* closing box: a dark rounded box with the question on the left and the demo button on the right, with the same space above and below it */
  .cf-cta{padding:0 16px 96px;background:var(--cf-paper)}
  .cf-cta-box{display:flex;align-items:center;justify-content:space-between;gap:32px 48px;padding:56px 64px;border-radius:32px;background:linear-gradient(120deg,#1C1A15,#34301F)}
  .cf-cta-copy{flex:1;min-width:0}
  .cf-cta-copy .cf-eye{margin-bottom:16px}
  .cf-cta-copy .cf-eye span{color:rgba(255,255,255,.7)}
  .cf-cta-copy h2{margin-bottom:16px;color:#fff}
  .cf-cta-copy p{max-width:none;font-size:17px;line-height:1.65;color:rgba(255,255,255,.82)}
  .cf-cta-box .cf-demo{flex:none}
  @media (min-width:640px){.cf-cta{padding-left:24px;padding-right:24px}}
  @media (min-width:768px){.cf-cta{padding-left:32px;padding-right:32px}}
  @media (max-width:900px){.cf-cta-box{flex-direction:column;align-items:flex-start;padding:44px 40px}}
  @media (max-width:640px){.cf-cta-box{padding:32px 24px;border-radius:26px}.cf-cta-box .cf-demo{width:100%;justify-content:space-between}.cf-ind,.cf-cta{padding-bottom:72px}}

  @media (prefers-reduced-motion:reduce){.cf-card,.cf-card img,.cf-tile img{transition:none}.cf-slide img{animation:none}}
`;
