import { Demo } from "./HnUi";

/* The closing of the Solutions page: a low banner on the page's blue to cyan gradient with soft glass shapes on the right, one line of copy and one
   button, "Connect with an expert". It differs from the main page closing on purpose (no photo, no chips). The space above and below it is equal. */

export function HnSolutionsClose() {
  return (
    <section id="expert" className="sc scroll-mt-24">
      <style>{css}</style>
      <div className="hn-wrap">
        <div className="sc-box">
          <svg className="sc-art" viewBox="0 0 560 260" preserveAspectRatio="xMaxYMax slice" aria-hidden="true" focusable="false">
            <defs>
              <linearGradient id="sc-g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".62" /><stop offset="1" stopColor="#D9EEFB" stopOpacity=".3" /></linearGradient>
              <linearGradient id="sc-g2" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity=".5" /><stop offset="1" stopColor="#CFF3F0" stopOpacity=".24" /></linearGradient>
              <filter id="sc-blur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="9" /></filter>
            </defs>
            <path d="M232 262 C262 168 372 98 520 104 C486 168 410 244 300 262 Z" fill="url(#sc-g1)" stroke="rgba(255,255,255,.6)" strokeWidth="1.5" />
            <path d="M150 262 C186 222 262 206 330 218 C292 240 240 258 200 262 Z" fill="url(#sc-g2)" stroke="rgba(255,255,255,.55)" strokeWidth="1.5" />
            <path d="M440 52 C486 6 548 -2 620 8 C592 52 524 84 462 76 Z" fill="url(#sc-g1)" filter="url(#sc-blur)" />
          </svg>
          <div className="sc-copy">
            <p className="sc-eye"><i aria-hidden="true" />Talk to the EVOQ team</p>
            <h2 className="sc-h">Work out which solutions fit your practice.</h2>
            <p className="sc-p">A short call with an EVOQ expert covers how your team works today and which solutions would help.</p>
            <div className="sc-btn"><Demo label="Connect with an expert" where="closing, solutions page" variant="white" /></div>
          </div>
        </div>
      </div>
    </section>
  );
}

const css = `
  .sc{background:#fff;padding:64px 0}
  .sc-box{position:relative;overflow:hidden;isolation:isolate;border-radius:32px;padding:44px 64px;background:linear-gradient(135deg,#123B5E,#2064B6 55%,#18B8D1);color:#fff}
  .sc-art{position:absolute;right:0;bottom:0;width:62%;height:100%;z-index:-1;pointer-events:none}
  .sc-copy{max-width:780px}
  .sc-eye{display:flex;align-items:center;gap:12px;margin:0;font-size:12px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:rgba(255,255,255,.82)}
  .sc-eye i{display:block;width:26px;height:1px;background:rgba(255,255,255,.7)}
  .hs-root .sc-h{margin:16px 0 0;color:#fff;font-size:34px!important;line-height:1.14!important}
  .sc-h{font-family:var(--font-display),system-ui,sans-serif;font-weight:800;letter-spacing:-.02em;text-wrap:balance}
  .sc-p{margin:14px 0 0;max-width:56ch;font-size:16px;line-height:1.65;color:rgba(255,255,255,.82)}
  .sc-btn{margin-top:24px}
  @media (max-width:1000px){.sc-box{padding:44px 36px}.sc-art{width:80%;opacity:.7}}
  @media (max-width:760px){.sc{padding:40px 0}.sc-box{padding:32px 22px;border-radius:26px}.hs-root .sc-h{font-size:27px!important}.sc-art{width:110%;opacity:.45}.sc-btn .hn-btn{width:100%}}
`;
