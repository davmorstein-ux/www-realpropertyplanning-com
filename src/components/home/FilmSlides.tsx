import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FLOAT_GROW } from "@/components/home/filmLook";
import { X } from "lucide-react";

/**
 * The film strip's picture show (Jan 1, 2027, the owner's idea, agreed step by step):
 * choosing a topic turns the strip, the middle frame enlarges, its photo fades, and a short
 * summary appears on it, one slide per press of Next (nothing is timed). On the last slide
 * Next becomes Learn More, which opens the topic's page, as the photo does at any time.
 *
 * Wording below was approved by the owner (Jan 1, 2027), keyed by the frame's `key` in
 * FilmCarousel. Every statement must already be on the page it opens, or a page under it.
 * The topic's name is always on screen, so the
 * first slide must never repeat it: it opens with one fact worth knowing (owner, Jan 1, 2027:
 * avoid redundancy "at all costs").
 *
 * Class names start fs- and avoid the index.css substrings (card, tile, section, btn, cta).
 */
export interface Slide { title: string; text?: string; points?: string[] }

// eslint-disable-next-line react-refresh/only-export-components
export const FILM_SLIDES: Record<string, Slide[]> = {
  helpingParent: [
    { title: "Many parents can stay home longer", text: "Small safety changes often cost just a few hundred dollars." },
    { title: "Safety at home", points: ["Clear loose rugs and cluttered hallways.", "Add grab bars and stair handrails.", "Improve the lighting."] },
    { title: "Talk before a crisis", points: ["Ask what your parent wants.", "Find the will, power of attorney and insurance papers.", "Look at what care costs."] },
  ],
  handlingEstate: [
    { title: "Not every estate goes through probate", text: "It depends on how the property was titled, whether there’s a living trust and the size of the estate." },
    { title: "Start with these", points: ["Lock up the house and tell the insurance company.", "Look for the original will.", "Order several certified death certificates."] },
    { title: "Before the house is sold", points: ["Add up what it costs to keep the house.", "Confirm who has authority to sell.", "Learn what the home was worth on the date of death."] },
  ],
  planAhead: [
    { title: "Planning early takes the pressure off", text: "Decisions can be made calmly, with everyone’s input." },
    { title: "Papers to ask an attorney about", points: ["A will or trust.", "A power of attorney.", "A healthcare directive."] },
    { title: "Why it matters", points: ["A power of attorney must be signed while the person still has legal capacity.", "Without one, a court process may be needed.", "Written wishes can reduce family conflict."] },
  ],
  needProfessional: [
    { title: "Nobody pays to be listed here", text: "The site’s founder has met every listed professional in person." },
    { title: "Legal, tax and value", points: ["Attorney: wills, probate and authority.", "CPA: taxes on inherited property.", "Appraiser: an independent home value."] },
    { title: "Care and the home", points: ["Senior living advisor: care and housing options.", "Real estate broker: selling the home.", "You contact each one directly."] },
  ],
  inherited: [
    { title: "Selling soon may mean little or no capital gains tax", text: "The home’s tax value is generally reset to its worth on the date of death." },
    { title: "Your main choices", points: ["Sell it.", "Keep it or rent it out.", "Buy out the other heirs."] },
    { title: "Before you decide", points: ["Confirm who has legal authority.", "Add up taxes, insurance and utilities.", "Ask a CPA about taxes before selling."] },
  ],
  moreCare: [
    { title: "Start with how much daily help is needed", text: "Choices run from a few hours of help at home to 24-hour care." },
    { title: "More independent", points: ["In-home care: support while staying at home.", "Independent living: less upkeep and more community."] },
    { title: "More daily care", points: ["Assisted living: meals, medication reminders and personal support.", "Adult family home: a smaller, home-like setting.", "Memory care: for Alzheimer’s or other dementia."] },
  ],
  payForCare: [
    { title: "Medicaid isn’t only for the very poor", text: "Many middle-class families rely on it after paying for care uses up their savings." },
    { title: "Medicare and Medicaid", points: ["Medicare covers only short-term skilled care.", "Medicaid can cover long-term care for those who qualify.", "It looks at both medical need and finances."] },
    { title: "Before you apply", points: ["Gifts made in the past five years can delay coverage.", "Special rules protect a spouse living at home.", "Talk with an elder law attorney early."] },
  ],
  sellParentsHome: [
    { title: "Assisted living runs about $7,550 a month", text: "That’s the 2025 Washington State median (CareScout survey). Prices vary widely." },
    { title: "Work out the numbers", points: ["What the home is worth.", "What’s left after the mortgage and selling costs.", "How long that could pay for care."] },
    { title: "Before you list it", points: ["Decide whether to sell before or after the move.", "Ask how a sale affects Medicaid.", "Ask about capital gains tax."] },
  ],
  mortgage: [
    { title: "The law gives you time to act", text: "Most owner-occupied homes get at least 120 days’ notice before a foreclosure sale." },
    { title: "Do these first", points: ["Call a free housing counselor at 1-877-894-HOME (4663).", "Answer the lender.", "Keep every notice and watch the dates."] },
    { title: "Possible options", points: ["Catch up or ask for a repayment plan.", "Ask about changing the loan.", "Sell before the foreclosure sale."] },
  ],
  lotRent: [
    { title: "You own the home but rent the land", text: "Moving the home can cost tens of thousands of dollars, so most stay where they are." },
    { title: "The rules", points: ["Most communities can’t raise rent more than 5% in 12 months.", "Some exemptions apply.", "Written notice is required at least three months ahead."] },
    { title: "If you plan to sell", points: ["Higher lot rent can lower what a buyer will pay.", "Rent may go up once after a sale.", "Ask the community what the buyer’s rent will be."] },
  ],
};


/* Keep hyphenated words and the hotline number on one line. */
const noBreak = (t: string) =>
  t.split(/(\S+-\S+)/).map((part, k) => (k % 2 ? <span key={k} className="fs-nb">{part}</span> : part));

export const OPEN_MS = 1700;
export const CLOSE_MS = 900;
export const EASE_OPEN = "cubic-bezier(.45,.02,.3,1)";

const CSS = `
.fs-stage { position: relative; min-height: var(--fs-h, 0px); }
.fs-stage > .fc-view { transition: opacity 1s ease; }
.fs-stage.fs-open > .fc-view { opacity: .28; pointer-events: none; }
/* The front photo itself enlarges (owner, Dec 31, 2026). The big frame starts at the small
   photo's exact size, place AND crop, then grows. Jan 1, 2027 (owner's iPhone recording: the
   growth shook): every moving part below is a transform with the same length and curve, because
   phones draw those together on the graphics chip. To trim the tall phone frame to the small
   photo's shape, the window (.fs-win) slides up by --cy while what is in it (.fs-in) slides
   down by the same amount; the picture (--i*) goes from the small photo's crop to the big one's. */
.fs-panel { position: absolute; z-index: 12; top: 0; left: 50%; width: min(940px, 100%, max(640px, calc((100vh - 255px) / .56))); box-sizing: border-box; border-radius: 18px; pointer-events: none;
  transform-origin: 50% 0; transform: translateX(-50%) translateY(var(--y, 0px)) scale(var(--k, .3)); opacity: 0; visibility: hidden; will-change: transform;
  transition: transform ${CLOSE_MS}ms ${EASE_OPEN}, opacity 250ms ease ${CLOSE_MS - 250}ms, visibility 0s ${CLOSE_MS}ms; }
.fs-open .fs-panel { transform: translateX(-50%) translateY(0px) scale(1); opacity: 1; visibility: visible; pointer-events: auto; transition: transform ${OPEN_MS}ms ${EASE_OPEN}, opacity 120ms linear; }
.fs-panel::before { content: ""; position: absolute; inset: 0; border-radius: 18px; box-shadow: 0 22px 50px -20px rgba(28,25,23,.5), 0 4px 14px -6px rgba(28,25,23,.25); opacity: 0; transition: opacity .2s ease; }
.fs-open .fs-panel::before { opacity: 1; transition: opacity .8s ease ${OPEN_MS - 200}ms; }
.fs-win { position: relative; overflow: hidden; border-radius: 18px; transform: translateY(calc(var(--cy, 0px) * -1)); transition: transform ${CLOSE_MS}ms ${EASE_OPEN}; will-change: transform; }
.fs-in { position: relative; display: flex; flex-direction: column; aspect-ratio: 1 / .56; box-sizing: border-box; border-radius: 18px; overflow: hidden; transform: translateY(var(--cy, 0px)); transition: transform ${CLOSE_MS}ms ${EASE_OPEN}; will-change: transform; }
.fs-open .fs-win, .fs-open .fs-in { transform: translateY(0px); transition-duration: ${OPEN_MS}ms; }
/* The photo fills the frame and is the link; the words sit over it and let clicks through. */
a.fs-photo { position: absolute; inset: 0; display: block; }
a.fs-photo img { position: absolute; left: 50%; top: 50%; width: var(--iw, 100%) !important; height: var(--ih, 100%) !important; max-width: none !important; margin: calc(var(--ih, 100%) / -2) 0 0 calc(var(--iw, 100%) / -2) !important; object-fit: cover; display: block; transform: translate(var(--ix, 0px), var(--iy, 0px)) scale(var(--is, 1)); transition: transform ${CLOSE_MS}ms ${EASE_OPEN} !important; will-change: transform; }
.fs-open a.fs-photo img { transform: translate(var(--ox, 0px), var(--oy, 0px)) scale(1); transition-duration: ${OPEN_MS}ms !important; }
a.fs-photo::after { content: ""; position: absolute; inset: 0; background: #ffffff; opacity: 0; transition: opacity .3s ease; }
.fs-open a.fs-photo::after { opacity: .8; transition: opacity 1.1s ease ${OPEN_MS - 100}ms; }
a.fs-photo:focus-visible { outline: 4px solid #8F1A2B; outline-offset: -4px; }
.fs-side { position: relative; z-index: 1; display: flex; flex: 1; flex-direction: column; padding: 34px 48px 28px; pointer-events: none; opacity: 0; transition: opacity .3s ease; }
.fs-open .fs-side { opacity: 1; transition: opacity 1.1s ease ${OPEN_MS + 250}ms; }
.fs-side a, .fs-side button { pointer-events: auto; }
/* The topic's name stays at the top of every slide (owner, Jan 1, 2027), in place of the
   pill under the strip, which steps aside while the show is open. */
.fs-panel p.fs-topic { align-self: flex-start; margin: 0 56px 0 0 !important; padding: 0 0 8px !important; border-bottom: 3px solid #8F1A2B; font-size: 24px !important; font-weight: 800 !important; line-height: 1.25 !important; letter-spacing: -0.01em !important; color: #8F1A2B !important; text-shadow: 0 0 3px #fff, 0 0 7px rgba(255,255,255,.95), 0 0 14px rgba(255,255,255,.8) !important; }
.fs-deck { display: grid; flex: 1; align-items: center; }
.fs-slide { grid-area: 1 / 1; opacity: 0; visibility: hidden; transition: opacity .6s ease, visibility 0s .6s; }
.fs-slide.fs-on { opacity: 1; visibility: visible; transition: opacity 1s ease .45s, visibility 0s .45s; }
.fs-panel .fs-slide h3.fs-h { margin: 0 40px 18px 0 !important; font-size: 40px !important; font-weight: 900 !important; line-height: 1.15 !important; letter-spacing: -0.015em !important; color: #0a2f61 !important; text-shadow: 0 0 3px #fff, 0 0 7px rgba(255,255,255,.95), 0 0 14px rgba(255,255,255,.8) !important; outline: none; text-align: left !important; }
.fs-panel .fs-slide p.fs-p { margin: 0 !important; max-width: 640px; text-wrap: balance !important; font-size: 25px !important; font-weight: 800 !important; line-height: 1.45 !important; color: #000000 !important; text-shadow: 0 0 3px #fff, 0 0 7px rgba(255,255,255,.95), 0 0 14px rgba(255,255,255,.8) !important; }
.fs-panel ul.fs-ul { margin: 0 !important; padding: 0 !important; list-style: none !important; }
.fs-panel ul.fs-ul li { position: relative; margin: 0 0 14px !important; padding: 0 0 0 28px !important; list-style: none !important; font-size: 24px !important; font-weight: 800 !important; line-height: 1.35 !important; color: #000000 !important; text-shadow: 0 0 3px #fff, 0 0 7px rgba(255,255,255,.95), 0 0 14px rgba(255,255,255,.8) !important; }
.fs-panel ul.fs-ul li::before { content: "" !important; position: absolute; left: 0; top: .36em; width: 9px; height: 15px; border-radius: 2px; background: #8F1A2B; }
.fs-panel .fs-slide span.fs-nb { white-space: nowrap !important; font: inherit !important; letter-spacing: inherit !important; color: inherit !important; }
.fs-foot { display: grid; justify-content: end; }
.fs-foot > * { grid-area: 1 / 1; min-width: 190px !important; min-height: 54px !important; box-sizing: border-box; }
.fs-panel button.fs-step { display: inline-flex !important; align-items: center; justify-content: center; gap: 9px; min-width: 124px; min-height: 50px; padding: 0 22px !important; border: 2px solid #0D3A76 !important; border-radius: 999px; background: #ffffff !important; color: #0D3A76 !important; font-size: 18px !important; font-weight: 700 !important; cursor: pointer; transition: background-color .3s ease, color .3s ease; }
.fs-panel button.fs-step { transition: opacity .6s ease, visibility 0s, background-color .3s ease, color .3s ease; }
.fs-panel button.fs-step.fs-off { opacity: 0; visibility: hidden; transition: opacity .6s ease, visibility 0s .6s; }
/* Learn More starts as a quiet white pill and turns solid navy once the last slide's words
   are up (owner, Jan 1, 2027). The navy is a layer that fades in, since gradients cannot. */
.fs-panel a.fs-full { position: relative; isolation: isolate; box-sizing: border-box; display: flex !important; align-items: center; justify-content: center; min-height: 54px; padding: 0 28px !important; border: 2px solid #0D3A76 !important; border-radius: 999px; text-decoration: none !important; font-size: 19px !important; font-weight: 700 !important; color: #0D3A76 !important; background: #ffffff !important; transition: color .8s ease, box-shadow .8s ease; }
.fs-panel a.fs-full::before { content: "" !important; position: absolute; z-index: -1; inset: -2px; border-radius: 999px; background: linear-gradient(180deg, #2a5ca3 0%, #12458a 38%, #0D3A76 62%, #0a2f61 100%); opacity: 0; transition: opacity .8s ease; }
/* It takes Next's place only after Next has gone, so a quick second press cannot land on it. */
.fs-panel a.fs-full { opacity: 0; visibility: hidden; }
.fs-panel a.fs-full.fs-ready { opacity: 1; visibility: visible; color: #ffffff !important; box-shadow: 0 3px 0 #061f45, 0 8px 14px -6px rgba(6,31,69,.45); transition: opacity .6s ease .6s, visibility 0s .6s, color 1.6s ease 1.9s, box-shadow 1.6s ease 1.9s; }
.fs-panel a.fs-full.fs-ready::before { opacity: 1; transition: opacity 1.6s ease 1.9s; }
.fs-panel button.fs-x { position: absolute; z-index: 3; top: 14px; right: 14px; display: flex !important; align-items: center; justify-content: center; width: 48px; height: 48px; padding: 0 !important; border: 2px solid #0D3A76 !important; border-radius: 50%; background: #ffffff !important; color: #0D3A76 !important; cursor: pointer; opacity: 0; transition: opacity .3s ease, background-color .3s ease, color .3s ease; }
.fs-open .fs-panel button.fs-x { opacity: 1; transition: opacity 1.1s ease ${OPEN_MS + 250}ms, background-color .3s ease, color .3s ease; }
.fs-panel button.fs-x svg { width: 24px; height: 24px; }
@media (hover: hover) { .fs-panel button.fs-step:hover, .fs-panel button.fs-x:hover { background: #0D3A76 !important; color: #ffffff !important; } .fs-panel a.fs-full:hover { color: #ffffff !important; transition: color .3s ease; } .fs-panel a.fs-full:hover::before { opacity: 1; transition: opacity .3s ease; } }
.fs-panel button:focus-visible, .fs-panel a.fs-full:focus-visible { outline: 3px solid #8F1A2B; outline-offset: 2px; }
.fc-root .fc-ctl, .fc-root .fc-arrow { transition: opacity .6s ease; }
.fc-root .fc-capwrap { transition: opacity .35s ease; }
.fc-root.fc-soon .fc-capwrap { opacity: 0; }
.fc-root.fs-has .fc-capwrap { opacity: 0; visibility: hidden; pointer-events: none; }
.fc-root.fs-has .fc-under .fc-capwrap { max-height: 0 !important; min-height: 0 !important; margin-top: 0 !important; margin-bottom: 0 !important; padding: 0 !important; overflow: hidden; }
.fc-root.fs-has .fc-ctl, .fc-root.fs-has .fc-arrow { opacity: 0; pointer-events: none; visibility: hidden; }
@media (min-width: 700px) and (max-width: 940px) { .fs-side { padding: 24px 28px 20px; } .fs-panel .fs-slide h3.fs-h { font-size: 30px !important; margin-bottom: 12px !important; } .fs-panel .fs-slide p.fs-p, .fs-panel ul.fs-ul li { font-size: 19px !important; } .fs-panel ul.fs-ul li { margin-bottom: 9px !important; } .fs-in { aspect-ratio: auto; min-height: 380px; } }
@media (max-width: 699px) {
  .fs-stage { order: 1; }
  .fc-root .fc-capwrap { max-height: 130px; }
  .fs-panel p.fs-topic { margin-right: 50px !important; font-size: 18px !important; letter-spacing: -0.02em !important; padding-bottom: 6px !important; }
  .fs-panel { width: 100%; }
  .fs-in { aspect-ratio: auto; min-height: 490px; }
  .fs-side { padding: 20px 18px 18px; }
  .fs-panel .fs-slide h3.fs-h { margin: 0 54px 14px 0 !important; font-size: 28px !important; }
  .fs-panel .fs-slide p.fs-p, .fs-panel ul.fs-ul li { font-size: 20px !important; }
  .fs-foot { justify-content: stretch; }
}
@media (prefers-reduced-motion: reduce) { .fs-stage > .fc-view, .fs-panel, .fs-panel::before, .fs-panel *, .fs-panel a.fs-photo img, .fs-panel a.fs-photo::after, .fs-panel a.fs-full::before { transition: none !important; } }
`;

interface Props {
  open: boolean;
  slides: Slide[];
  title: string;
  href: string;
  img?: string;
  srcSet?: string;
  alt: string;
  focus: [number, number]; // what to keep when the photo is trimmed: across and down, 0 to 1
  onClose: (e?: React.MouseEvent) => void;
  onGo: () => void;
  children: React.ReactNode; // the strip itself
}

export default function FilmSlides({ open, slides, title, href, img, srcSet, alt, focus, onClose, onGo, children }: Props) {
  const [n, setN] = useState(0);
  const stage = useRef<HTMLDivElement | null>(null);
  const panel = useRef<HTMLDivElement | null>(null);
  const more = useRef<HTMLAnchorElement | null>(null);
  const [h, setH] = useState(0);
  const last = slides.length - 1;
  const [fx, fy] = focus;

  /* Measure the middle frame's place inside the panel, and the panel's height. */
  useLayoutEffect(() => {
    const p = panel.current;
    const s = stage.current;
    if (!p || !s) return;
    const set = () => {
      const view = s.querySelector<HTMLElement>(".fc-view");
      const frame = s.querySelector<HTMLElement>(".fc-item.fc-on");
      if (view && frame) {
        const g = FLOAT_GROW;
        const w = frame.offsetWidth * g;
        const hh = frame.offsetHeight * g;
        const k = w / p.offsetWidth;
        const W = p.offsetWidth;
        const Ht = p.offsetHeight;
        const h0 = Math.min(Ht, hh / k); // the small photo's height, in the big frame's own units
        /* The whole picture's size at each end: just large enough to cover. */
        const pic = p.querySelector<HTMLImageElement>("a.fs-photo img");
        const ar = pic?.naturalWidth ? pic.naturalWidth / pic.naturalHeight : 1.5;
        const big = Math.max(W, Ht * ar);
        const small = Math.max(W, h0 * ar);
        const put = (n: string, v: string) => p.style.setProperty(n, v);
        put("--k", k.toFixed(5));
        put("--y", `${(frame.offsetTop - (frame.offsetHeight * (g - 1)) / 2).toFixed(2)}px`);
        put("--cy", `${(Ht - h0).toFixed(2)}px`);
        put("--iw", `${big.toFixed(2)}px`);
        put("--ih", `${(big / ar).toFixed(2)}px`);
        put("--is", (small / big).toFixed(5));
        /* Where the picture's middle sits at each end, so the trimming keeps the people in. */
        const mid = (win: number, size: number, f: number) => size / 2 - (size - win) * f;
        put("--ox", `${(mid(W, big, fx) - W / 2).toFixed(2)}px`);
        put("--oy", `${(mid(Ht, big / ar, fy) - Ht / 2).toFixed(2)}px`);
        put("--ix", `${(mid(W, small, fx) - W / 2).toFixed(2)}px`);
        put("--iy", `${(mid(h0, small / ar, fy) - Ht / 2).toFixed(2)}px`);
      }
      setH(p.offsetHeight);
    };
    set();
    if (!("ResizeObserver" in window)) return;
    const ro = new ResizeObserver(set);
    ro.observe(p);
    const pic = p.querySelector("a.fs-photo img");
    pic?.addEventListener("load", set);
    return () => { ro.disconnect(); pic?.removeEventListener("load", set); };
  }, [slides, fx, fy]);

  useEffect(() => {
    if (!open) return;
    setN(0);
    /* Bring the whole overview into view, then put the reading position on it. */
    const t = window.setTimeout(() => panel.current?.querySelector<HTMLElement>(".fs-on .fs-h")?.focus({ preventScroll: true }), 700);
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", key);
    return () => { window.clearTimeout(t); window.removeEventListener("keydown", key); };
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div ref={stage} className={`fs-stage${open ? " fs-open" : " fs-shut"}`} style={{ "--fs-h": open ? `${h + 14}px` : "0px" } as React.CSSProperties}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      {children}
      {slides.length > 0 && (
        <div ref={panel} className="fs-panel" role="region" aria-label={`Overview: ${title}`} aria-hidden={open ? undefined : true} data-no-pulse>
          <div className="fs-win">
          <div className="fs-in">
            <Link to={href} className="fs-photo" onClick={onGo} tabIndex={-1} aria-hidden="true">
              {img ? <img src={img} srcSet={srcSet} sizes="(max-width: 699px) 170vw, 940px" alt={alt} decoding="async" /> : null}
            </Link>
            <div className="fs-side">
              <p className="fs-topic">{title}</p>
              <div className="fs-deck" aria-live="polite">
                {slides.map((s, k) => (
                  <div key={s.title} className={`fs-slide${k === n ? " fs-on" : ""}`} aria-hidden={k === n ? undefined : true}>
                    <h3 className="fs-h" tabIndex={-1}>{s.title}</h3>
                    {s.text ? <p className="fs-p">{noBreak(s.text)}</p> : null}
                    {s.points ? <ul className="fs-ul">{s.points.map((p) => <li key={p}>{noBreak(p)}</li>)}</ul> : null}
                  </div>
                ))}
              </div>
              <div className="fs-foot">
                {/* One button: Next until the last slide, then Learn More in the same place. */}
                <button type="button" className={`fs-step${n >= last ? " fs-off" : ""}`} onClick={() => { if (n + 1 >= last) window.setTimeout(() => more.current?.focus({ preventScroll: true }), 750); setN((v) => Math.min(last, v + 1)); }}>Next</button>
                <Link ref={more} to={href} className={`fs-full${n >= last ? " fs-ready" : ""}`} onClick={onGo} aria-label={`Learn More: ${title}`}>Learn More</Link>
              </div>
            </div>
            <button type="button" className="fs-x" onClick={onClose} aria-label="Close the overview"><X aria-hidden="true" /></button>
          </div>
          </div>
        </div>
      )}
    </div>
  );
}
