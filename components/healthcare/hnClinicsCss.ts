import { C } from "./hcData";
import { T, SURFACE } from "./hnTheme";

/* Styles of the Clinics page. They live in a plain module (not the client one) so the route, a server component, can read them. */

export const clinicsCss = `
  .cph{padding:24px 0 72px;display:flex;align-items:center;min-height:max(560px, calc(100svh - 150px))}
  .cph-wrap{position:relative;width:100%;max-width:1300px;margin:0 auto;padding:0 24px}
  .cph-copy{max-width:640px}
  .cph-crumb{display:flex;align-items:center;gap:10px;margin:0 0 18px;font-size:13.5px;font-weight:600;color:${T.soft}}
  .cph-crumb a{color:${T.soft};text-decoration:none}.cph-crumb a:hover{color:${T.blue};text-decoration:underline}
  .cph-copy h1{margin:0;font-family:var(--font-display),system-ui,sans-serif;font-size:clamp(34px,4vw,54px);line-height:1.08;letter-spacing:-.02em;font-weight:800;color:${T.navy};text-wrap:balance}
  .cph-sub{margin:20px 0 0;max-width:54ch;font-size:18px;line-height:1.65;color:${T.slate}}
  .cph-pick{margin:30px 0 10px;font-size:13px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:${T.blue}}
  .cph .cp-chips{flex-wrap:nowrap;max-width:640px}.cph .cp-f{flex:1 1 0}.cph .cp-f select{min-width:0;width:100%}
  .cph-btns{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-top:26px}
  .cph-copy-btn{all:unset;box-sizing:border-box;cursor:pointer;padding:10px 6px;font-size:14px;font-weight:700;color:${T.blue};border-bottom:1px solid transparent}
  .cph-copy-btn:hover{border-color:${T.blue}}.cph-copy-btn:focus-visible{outline:3px solid ${T.blue};outline-offset:3px;border-radius:6px}
  .cph-cards{position:absolute;right:24px;bottom:-8px;display:grid;gap:12px;justify-items:end}
  .cph-card{display:flex;align-items:center;gap:12px;padding:12px 16px;border-radius:18px;background:rgba(255,255,255,.94);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:0 18px 40px -14px rgba(16,42,67,.35);font-size:13px;color:${T.slate}}
  .cph-card span{display:grid}.cph-card b{font-size:13.5px;color:${T.navy}}.cph-card small{font-size:12px;color:${T.soft}}
  .cph-card i{display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:#E6F0FD;color:${T.blue}}
  .cph-card img{border-radius:50%;object-fit:cover}
  .cph-card em{font-style:normal;padding:5px 11px;border-radius:999px;background:#FEF3C7;color:#8A5A00;font-size:12px;font-weight:700;white-space:nowrap}
  @media (max-width:1100px){.cph-cards{display:none}}
  @media (max-width:1000px){.cph{padding:12px 0 48px;min-height:0;display:block}.cph-wrap{padding:0 20px}}
  @media (max-width:640px){.cph .cp-chips{flex-wrap:wrap}.cph .cp-f{flex:1 1 100%}}
  @media (max-width:520px){.cph-btns .hn-btn{width:100%}}
`;

export const css = `
  .cp-chips{display:flex;flex-wrap:wrap;gap:12px}
  .cp-f{display:grid;gap:5px;min-width:0}
  .cp-f span{font-size:12px;font-weight:700;color:${C.SOFT}}
  .cp-f select{appearance:none;-webkit-appearance:none;min-width:190px;height:48px;padding:0 42px 0 16px;border-radius:14px;border:1px solid ${C.LINE};background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2331465A' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E") no-repeat right 14px center;font-family:inherit;font-size:15px;font-weight:600;color:${C.NAVY};cursor:pointer;box-shadow:0 8px 20px -16px rgba(16,42,67,.5)}
  .cp-f select:hover{border-color:${C.BLUE}}
  .cp-f select:focus-visible{outline:3px solid ${C.BLUE};outline-offset:2px}
  .cp-chips.compact .cp-f select{height:44px;min-width:170px;font-size:14.5px}
  .cp-ctl{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:14px 28px;margin-top:28px}
  .cp-show{margin:0;font-size:14px;color:${C.SOFT}}
  .cp-show b{color:${C.NAVY}}
  .cp-show button{all:unset;cursor:pointer;margin-left:12px;font-weight:700;color:${C.BLUE};border-bottom:1px solid transparent}
  .cp-show button:hover{border-color:${C.BLUE}}.cp-show button:focus-visible{outline:3px solid ${C.BLUE};outline-offset:2px;border-radius:4px}
  .cp-note{margin:14px 0 0;font-size:14px;color:${C.SOFT}}
  .cp-sec{background:#fff;padding:72px 0}
  .cp-sec.tint{background:${SURFACE.mist}}
  .cp-k{margin:0 0 10px;font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:${C.CYAN}}
  @keyframes cpFlash{from{box-shadow:0 0 0 4px rgba(32,100,182,.28)}to{box-shadow:0 0 0 0 rgba(32,100,182,0)}}

  .cp-panel{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr) minmax(0,.9fr);gap:0;margin-top:28px;border-radius:36px;background:#fff;overflow:hidden;box-shadow:0 0 0 1px rgba(16,42,67,.07),0 30px 60px -36px rgba(16,42,67,.3);animation:cpFlash 1.1s ease-out}
  .cp-photo{position:relative;min-height:380px}
  .cp-body{padding:32px 30px}
  .cp-tags{list-style:none;margin:0 0 22px;padding:0;display:flex;flex-wrap:wrap;gap:8px}
  .cp-tags li{padding:6px 14px;border-radius:999px;background:#E6F0FD;font-size:13.5px;font-weight:600;color:${C.NAVY}}
  .cp-steps{list-style:none;margin:0 0 22px;padding:0;display:flex;flex-wrap:wrap;gap:8px}
  .cp-steps li{display:inline-flex;align-items:center;gap:8px;padding:5px 14px 5px 6px;border-radius:999px;border:1px solid ${C.LINE};font-size:13.5px;font-weight:600;color:${C.INK}}
  .cp-steps i{display:grid;place-items:center;width:22px;height:22px;border-radius:50%;background:${C.BLUE};color:#fff;font-style:normal;font-size:12px;font-weight:700}
  .cp-out{list-style:none;margin:0;padding:0;display:grid;gap:10px}
  .cp-out li{display:flex;align-items:flex-start;gap:10px;font-size:15px;line-height:1.5;color:${C.INK}}
  .cp-out li span{flex:none;display:grid;place-items:center;width:20px;height:20px;margin-top:1px;border-radius:50%;background:${C.BLUE};color:#fff}
  .cp-start{padding:32px 30px;background:linear-gradient(180deg,#F4FBFA,#EEF6FF)}
  .cp-start ul{list-style:none;margin:0;padding:0;display:grid;gap:10px}
  .cp-start li{display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:16px;background:#fff;box-shadow:0 10px 24px -20px rgba(16,42,67,.5)}
  .cp-start li i,.cp-rows li i,.cp-gap-text h3 i{flex:none;display:grid;place-items:center;width:38px;height:38px;border-radius:12px;background:#E6F0FD;color:${C.BLUE};font-style:normal}
  .cp-start li span,.cp-rows li span{display:grid;gap:2px;min-width:0}
  .cp-start b,.cp-rows b{font-family:var(--font-display),system-ui,sans-serif;font-size:15.5px;color:${C.NAVY}}
  .cp-start small,.cp-rows small{font-size:13px;line-height:1.45;color:${C.SOFT}}
  .cp-sz{margin:16px 0 0;font-size:14px;line-height:1.6;color:${C.SOFT}}.cp-sz b{display:block;color:${C.NAVY};font-size:15px}

  .cp-team{display:grid;grid-template-columns:minmax(0,1fr);gap:18px;margin-top:28px}
  .cp-tiles{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px}
  .cp-tile{all:unset;box-sizing:border-box;width:100%;display:flex;align-items:center;gap:12px;padding:10px 14px 10px 10px;border-radius:18px;border:1px solid ${C.LINE};background:#fff;cursor:pointer;font-size:15px;font-weight:700;color:${C.NAVY};transition:border-color .2s,background .2s,transform .2s}
  .cp-tile img{border-radius:50%;object-fit:cover;flex:none}
  .cp-tile:hover{border-color:${C.BLUE};transform:translateX(2px)}
  .cp-tile.on{border-color:${C.BLUE};background:#E6F0FD}
  .cp-tile:focus-visible{outline:3px solid ${C.BLUE};outline-offset:2px}
  .cp-ws{display:grid;grid-template-columns:minmax(0,.7fr) minmax(0,1.3fr);gap:36px;min-height:560px;align-items:center;padding:32px;border-radius:32px;background:${SURFACE.panel};box-shadow:inset 0 0 0 1px rgba(16,42,67,.06);animation:cpFlash 1.1s ease-out}
  .cp-ws h3{margin:0}
  .hs-root .cp-ws h3{font-size:26px!important;line-height:1.2!important;font-family:var(--font-display),system-ui,sans-serif;font-weight:800;color:${C.NAVY}}
  .cp-first{margin:12px 0 22px;font-size:16px;line-height:1.6;color:${C.INK}}
  .cp-ws ol,.cp-agenda{list-style:none;margin:0;padding:0;display:grid;gap:12px}
  .cp-ws ol li,.cp-agenda li{display:flex;align-items:flex-start;gap:12px;font-size:15.5px;line-height:1.5;color:${C.INK}}
  .cp-ws ol i,.cp-agenda i{flex:none;display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:${C.BLUE};color:#fff;font-style:normal;font-size:13px;font-weight:700}

  .cp-plat{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:48px;align-items:center}
  .cp-rows{list-style:none;margin:26px 0 0;padding:0;display:grid;gap:12px}
  .cp-rows li{display:flex;align-items:center;gap:14px}
  .cp-price{margin:22px 0 0;font-size:14.5px;font-weight:600;color:${C.NAVY}}
  .cp-plat-screen{padding:24px;border-radius:32px;background:${SURFACE.cardBlue}}

  .cp-tabs{display:flex;flex-wrap:wrap;gap:10px;margin-top:32px}
  .cp-tab{all:unset;box-sizing:border-box;cursor:pointer;padding:11px 20px;border-radius:999px;border:1px solid ${C.LINE};background:#fff;font-size:15px;font-weight:600;color:${C.SOFT};white-space:nowrap;transition:background .2s,color .2s,border-color .2s}
  .cp-tab:hover{background:${C.TINT};color:${C.NAVY}}
  .cp-tab.on{background:#E6F0FD;border-color:${C.BLUE};color:${C.NAVY}}
  .cp-tab:focus-visible{outline:3px solid ${C.BLUE};outline-offset:2px}
  .cp-gap{display:grid;grid-template-columns:minmax(0,.7fr) minmax(0,1.3fr);gap:40px;align-items:center;margin-top:22px;padding:32px;border-radius:32px;background:${SURFACE.panel};box-shadow:inset 0 0 0 1px rgba(16,42,67,.06)}
  .cp-gap-text h3{display:flex;align-items:center;gap:12px;margin:0}
  .hs-root .cp-gap-text h3{font-size:22px!important;line-height:1.25!important;font-family:var(--font-display),system-ui,sans-serif;font-weight:800;color:${C.NAVY}}
  .cp-gap-text p:last-child{margin:14px 0 0;font-size:16.5px;line-height:1.65;color:${C.INK}}
  .cp-ehr{display:flex;align-items:flex-start;gap:14px;margin-top:20px;padding:18px 22px;border-radius:20px;background:#fff;border:1px solid ${C.LINE}}
  .cp-ehr i{flex:none;display:grid;place-items:center;width:40px;height:40px;border-radius:12px;background:#E6F0FD;color:${C.BLUE}}
  .cp-ehr p{margin:0;font-size:15px;line-height:1.6;color:${C.SOFT}}.cp-ehr b{color:${C.NAVY}}

  .cp-demo{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:40px;align-items:center;margin-top:28px;animation:cpFlash 1.1s ease-out;border-radius:32px}
  .cp-agenda li{padding:16px 18px;border-radius:18px;background:#fff;box-shadow:0 10px 24px -20px rgba(16,42,67,.5);font-weight:600;color:${C.NAVY}}

  /* screens keep their essentials so each block stays a steady height */
  .cp-screen .sk-card.second{display:none}
  .cp-screen .sk-filters,.cp-screen .sk-tabs,.cp-screen .sk-stats,.cp-screen .sk-figs small,.cp-screen .sk-head small,.cp-screen .sk-qs .sk-sub,.cp-screen .sk-more{display:none}
  .cp-screen .sk-qs .sk-q:nth-of-type(n+2){display:none}
  .cp-screen .sk-rows li:nth-child(n+5),.cp-screen .sk-inv li:nth-child(n+4){display:none}

  .cp-ws-screen .sk-att,.cp-ws-screen .sk-why{display:none}
  .cp-ws-screen .sk-panel[aria-label="Message"]{display:none}
  .cp-ws-screen .sk-camp li:nth-child(n+3),.cp-ws-screen .sk-note{display:none}
  .cp-ws-screen .sk-two.eq{grid-template-columns:1fr}
  .cp-ws-screen .sk-two.eq .sk-panel:nth-child(2){display:none}
  .cp-ws-screen .sk-tbl tbody tr:nth-child(n+4){display:none}
  .cp-ws-screen .sk-pt ~ .sk-two .sk-stack:first-child .sk-panel:nth-child(2),.cp-ws-screen .sk-pt ~ .sk-two .sk-stack:nth-child(2) .sk-att{display:none}
  .cp-ws-screen .sk-calist{display:none}
  .cp-demo-screen .sk-two.flow{grid-template-columns:1fr}
  .cp-demo-screen .sk-two.flow .sk-list{display:none}
  .cp-gap-screen .sk-stack .sk-panel:nth-child(2){display:none}
  .cp-gap-screen .sk-svc li:nth-child(n+6){display:none}

  @media (max-width:1100px){
    .cp-panel{grid-template-columns:1fr 1fr}.cp-photo{grid-column:1 / -1;min-height:0;aspect-ratio:3/2}.cp-start{grid-column:1 / -1}
    .cp-tiles{grid-template-columns:repeat(auto-fit,minmax(150px,1fr))}
    .cp-ws,.cp-plat,.cp-gap,.cp-demo{grid-template-columns:1fr}
  }
  @media (max-width:760px){
    .cp-sec{padding:48px 0}
    .cp-f{flex:1 1 100%}.cp-f select{width:100%;height:48px}
    .cp-panel{grid-template-columns:1fr;border-radius:26px}.cp-body,.cp-start{padding:24px 20px}
    .cp-ws,.cp-gap{padding:22px 14px;border-radius:24px}
    .cp-tabs{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin-right:-20px;padding-right:20px}.cp-tabs::-webkit-scrollbar{display:none}.cp-tab{flex:none}
    .cp-plat-screen{padding:12px 6px;border-radius:22px}
  }
  @media (prefers-reduced-motion:reduce){.cp-panel,.cp-ws,.cp-demo{animation:none}.cp-tile,.cp-tab{transition:none}}
`;
