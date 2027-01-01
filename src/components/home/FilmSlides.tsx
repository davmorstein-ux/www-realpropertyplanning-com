import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Pause, Play, X } from "lucide-react";

/**
 * The film strip's picture show (Jan 1, 2027, the owner's idea, agreed step by step):
 * choosing a topic turns the strip, the middle frame enlarges, its photo fades, and a short
 * summary plays on it by itself like a slide show. It stops on the last slide. The photo and
 * "Learn More" open the topic's page; Pause and the X are the only other controls.
 *
 * Wording below was approved by the owner (Jan 1, 2027), keyed by the frame's `key` in
 * FilmCarousel. Every statement must already be on the page it opens, or a page under it.
 * The first slide's title is the visitor's own question.
 *
 * Class names start fs- and avoid the index.css substrings (card, tile, section, btn, cta).
 */
export interface Slide { title: string; text?: string; points?: string[] }

// eslint-disable-next-line react-refresh/only-export-components
export const FILM_SLIDES: Record<string, Slide[]> = {
  helpingParent: [
    { title: "“Mom needs more help. Where do we start?”", text: "Start with safety at home and an early conversation." },
    { title: "Safety at home", points: ["Clear loose rugs and cluttered hallways.", "Add grab bars and stair handrails.", "Improve the lighting."] },
    { title: "Talk before a crisis", points: ["Ask what your parent wants.", "Find the will, power of attorney and insurance papers.", "Look at what care costs."] },
  ],
  handlingEstate: [
    { title: "“Dad passed. What do we do first?”", text: "Very little has to be decided in the first days." },
    { title: "Start with these", points: ["Lock up the house and tell the insurance company.", "Look for the original will.", "Order several certified death certificates."] },
    { title: "Before the house is sold", points: ["Find out if probate is needed.", "Confirm who has authority to sell.", "Learn what the home was worth on the date of death."] },
  ],
  planAhead: [
    { title: "“Are our papers in order?”", text: "The best time to check is while nothing is urgent." },
    { title: "Papers to ask an attorney about", points: ["A will or trust.", "A power of attorney.", "A healthcare directive."] },
    { title: "Why it matters", points: ["A power of attorney must be signed while the person still has legal capacity.", "Without one, a court process may be needed.", "Written wishes can reduce family conflict."] },
  ],
  needProfessional: [
    { title: "“Who should I call for this?”", text: "It depends on the question you need answered." },
    { title: "Legal, tax and value", points: ["Attorney: wills, probate and authority.", "CPA: taxes on inherited property.", "Appraiser: an independent home value."] },
    { title: "Care and the home", points: ["Senior living advisor: care and housing options.", "Real estate broker: selling the home.", "You contact each one directly."] },
  ],
  inherited: [
    { title: "“We inherited the house. Keep it or sell?”", text: "Each choice has different costs and taxes." },
    { title: "Your main choices", points: ["Sell it.", "Keep it or rent it out.", "Buy out the other heirs."] },
    { title: "Before you decide", points: ["Confirm who has legal authority.", "Add up taxes, insurance and utilities.", "Ask a CPA about taxes before selling."] },
  ],
  moreCare: [
    { title: "“Is it time for assisted living?”", text: "It’s one of several choices." },
    { title: "More independent", points: ["In-home care: support while staying at home.", "Independent living: less upkeep and more community."] },
    { title: "More daily care", points: ["Assisted living: meals, medication reminders and personal support.", "Adult family home: a smaller, home-like setting.", "Memory care: for Alzheimer’s or other dementia."] },
  ],
  payForCare: [
    { title: "“How will we pay for Mom’s care?”", text: "Many families start with savings, and some later turn to Medicaid." },
    { title: "Medicare and Medicaid", points: ["Medicare covers only short-term skilled care.", "Medicaid can cover long-term care for those who qualify.", "It looks at both medical need and finances."] },
    { title: "Before you apply", points: ["Gifts made in the past five years can delay coverage.", "Special rules protect a spouse living at home.", "Talk with an elder law attorney early."] },
  ],
  sellParentsHome: [
    { title: "“Should we sell the house to pay for care?”", text: "The home is often the main asset available." },
    { title: "Work out the numbers", points: ["What the home is worth.", "What’s left after the mortgage and selling costs.", "How long that could pay for care."] },
    { title: "Before you list it", points: ["Decide whether to sell before or after the move.", "Ask how a sale affects Medicaid.", "Ask about capital gains tax."] },
  ],
  mortgage: [
    { title: "“We’re behind on the mortgage. Is it too late?”", text: "The earlier you act, the more choices stay open." },
    { title: "Do these first", points: ["Call a free housing counselor at 1-877-894-HOME (4663).", "Answer the lender.", "Keep every notice and watch the dates."] },
    { title: "Possible options", points: ["Catch up or ask for a repayment plan.", "Ask about changing the loan.", "Sell before the foreclosure sale."] },
  ],
  lotRent: [
    { title: "“Our lot rent keeps going up. What can we do?”", text: "Start with what Washington State law allows." },
    { title: "The rules", points: ["Most communities can’t raise rent more than 5% in 12 months.", "Some exemptions apply.", "Written notice is required at least three months ahead."] },
    { title: "If you plan to sell", points: ["Higher lot rent can lower what a buyer will pay.", "Rent may go up once after a sale.", "Ask the community what the buyer’s rent will be."] },
  ],
};

/* Time to read a slide: a steady pace for older readers, about 200 words a minute (Jan 1, 2027: shortened, since Next and Pause let people set their own), plus the
   fade and a moment to settle. */
/* Keep hyphenated words and the hotline number on one line. */
const noBreak = (t: string) =>
  t.split(/(\S+-\S+)/).map((part, k) => (k % 2 ? <span key={k} className="fs-nb">{part}</span> : part));

const readMs = (s: Slide) => 2000 + 290 * [s.title, s.text ?? "", ...(s.points ?? [])].join(" ").split(/\s+/).filter(Boolean).length;

export const OPEN_MS = 1700;
export const CLOSE_MS = 900;

const HOLES = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'%3E%3Crect x='29' y='0' width='42' height='100' rx='9' ry='7' fill='%23f4f2ee'/%3E%3C/svg%3E")`;

const CSS = `
.fs-stage { position: relative; min-height: var(--fs-h, 0px); transition: min-height ${OPEN_MS - 300}ms cubic-bezier(.45,.05,.55,.95); }
.fs-stage.fs-shut { transition-duration: ${CLOSE_MS}ms; }
.fs-stage > .fc-view { transition: opacity 1s ease; }
.fs-stage.fs-open > .fc-view { opacity: .28; pointer-events: none; }
/* The middle frame itself enlarges (owner, Dec 31, 2026: "the image frame should enlarge, and
   the summary show on the frame with the faded image behind"). The big frame starts at the
   small frame's exact size and place (--k is the scale, --cy trims the extra height on
   phones), grows with its photo bright, then the photo fades and the words come up on it. */
.fs-panel { position: absolute; z-index: 12; top: 0; left: 50%; width: min(940px, 100%, max(640px, calc((100vh - 255px) / .56))); box-sizing: border-box; padding: 42px 8px; border-radius: 8px;
  background: linear-gradient(180deg, #2a241f 0%, #1b1714 18%, #161311 50%, #0e0b09 100%);
  transform-origin: 50% 0; transform: translateX(-50%) translateY(var(--y, 0px)) scale(var(--k, .3)); clip-path: inset(0 0 var(--cy, 0px) 0); opacity: 0; visibility: hidden;
  transition: transform ${CLOSE_MS}ms cubic-bezier(.45,.05,.55,.95), clip-path ${CLOSE_MS}ms cubic-bezier(.45,.05,.55,.95), opacity 300ms ease ${CLOSE_MS - 300}ms, visibility 0s ${CLOSE_MS}ms; }
.fs-open .fs-panel { transform: translateX(-50%) translateY(0) scale(1); clip-path: inset(0 0 0 0); opacity: 1; visibility: visible;
  transition: transform ${OPEN_MS}ms cubic-bezier(.45,.05,.35,1), clip-path ${OPEN_MS}ms cubic-bezier(.45,.05,.35,1), opacity 250ms ease; }
.fs-panel::before, .fs-panel::after { content: ""; position: absolute; left: 0; right: 0; height: 24px; background: ${HOLES} 0 0 / calc(100% / 16) 100% repeat-x; }
.fs-panel::before { top: 9px; } .fs-panel::after { bottom: 9px; }
.fs-in { position: relative; display: flex; flex-direction: column; aspect-ratio: 1 / .56; box-sizing: border-box; border-radius: 6px; overflow: hidden; background: #ffffff; }
/* The photo fills the frame and is the link; the words sit over it and let clicks through. */
a.fs-photo { position: absolute; inset: 0; display: block; }
a.fs-photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
a.fs-photo::after { content: ""; position: absolute; inset: 0; background: #ffffff; opacity: 0; transition: opacity .3s ease; }
.fs-open a.fs-photo::after { opacity: .8; transition: opacity 1.1s ease ${OPEN_MS - 100}ms; }
a.fs-photo:focus-visible { outline: 4px solid #8F1A2B; outline-offset: -4px; }
.fs-side { position: relative; z-index: 1; display: flex; flex: 1; flex-direction: column; padding: 34px 48px 28px; pointer-events: none; opacity: 0; transition: opacity .3s ease; }
.fs-open .fs-side { opacity: 1; transition: opacity 1.1s ease ${OPEN_MS + 250}ms; }
.fs-side a, .fs-side button { pointer-events: auto; }
/* The topic's name stays at the top of every slide (owner, Jan 1, 2027), in place of the
   pill under the strip, which steps aside while the show is open. */
.fs-panel p.fs-topic { align-self: flex-start; margin: 0 112px 0 0 !important; padding: 0 0 8px !important; border-bottom: 3px solid #8F1A2B; font-size: 24px !important; font-weight: 800 !important; line-height: 1.25 !important; letter-spacing: -0.01em !important; color: #8F1A2B !important; text-shadow: 0 0 3px #fff, 0 0 7px rgba(255,255,255,.95), 0 0 14px rgba(255,255,255,.8) !important; }
.fs-deck { display: grid; flex: 1; align-items: center; }
.fs-slide { grid-area: 1 / 1; opacity: 0; visibility: hidden; transition: opacity .6s ease, visibility 0s .6s; }
.fs-slide.fs-on { opacity: 1; visibility: visible; transition: opacity 1s ease .45s, visibility 0s .45s; }
.fs-panel .fs-slide h3.fs-h { margin: 0 40px 18px 0 !important; font-size: 40px !important; font-weight: 900 !important; line-height: 1.15 !important; letter-spacing: -0.015em !important; color: #0a2f61 !important; text-shadow: 0 0 3px #fff, 0 0 7px rgba(255,255,255,.95), 0 0 14px rgba(255,255,255,.8) !important; outline: none; text-align: left !important; }
.fs-panel .fs-slide p.fs-p { margin: 0 !important; max-width: 640px; font-size: 25px !important; font-weight: 800 !important; line-height: 1.45 !important; color: #000000 !important; text-shadow: 0 0 3px #fff, 0 0 7px rgba(255,255,255,.95), 0 0 14px rgba(255,255,255,.8) !important; }
.fs-panel ul.fs-ul { margin: 0 !important; padding: 0 !important; list-style: none !important; }
.fs-panel ul.fs-ul li { position: relative; margin: 0 0 14px !important; padding: 0 0 0 28px !important; list-style: none !important; font-size: 24px !important; font-weight: 800 !important; line-height: 1.35 !important; color: #000000 !important; text-shadow: 0 0 3px #fff, 0 0 7px rgba(255,255,255,.95), 0 0 14px rgba(255,255,255,.8) !important; }
.fs-panel ul.fs-ul li::before { content: "" !important; position: absolute; left: 0; top: .36em; width: 9px; height: 15px; border-radius: 2px; background: #8F1A2B; }
.fs-panel .fs-slide span.fs-nb { white-space: nowrap !important; font: inherit !important; letter-spacing: inherit !important; color: inherit !important; }
.fs-foot { display: flex; align-items: center; justify-content: space-between; gap: 20px; }
.fs-panel button.fs-step { display: inline-flex !important; align-items: center; justify-content: center; gap: 9px; min-width: 124px; min-height: 50px; padding: 0 22px !important; border: 2px solid #0D3A76 !important; border-radius: 999px; background: #ffffff !important; color: #0D3A76 !important; font-size: 18px !important; font-weight: 700 !important; cursor: pointer; transition: background-color .3s ease, color .3s ease; }
.fs-panel button.fs-step { transition: opacity .6s ease, visibility 0s, background-color .3s ease, color .3s ease; }
.fs-panel button.fs-step.fs-off { opacity: 0; visibility: hidden; transition: opacity .6s ease, visibility 0s .6s; }
/* Learn More starts as a quiet white pill and turns solid navy once the last slide's words
   are up (owner, Jan 1, 2027). The navy is a layer that fades in, since gradients cannot. */
.fs-panel a.fs-full { position: relative; isolation: isolate; box-sizing: border-box; display: flex !important; align-items: center; justify-content: center; min-height: 54px; padding: 0 28px !important; border: 2px solid #0D3A76 !important; border-radius: 999px; text-decoration: none !important; font-size: 19px !important; font-weight: 700 !important; color: #0D3A76 !important; background: #ffffff !important; transition: color .8s ease, box-shadow .8s ease; }
.fs-panel a.fs-full::before { content: "" !important; position: absolute; z-index: -1; inset: -2px; border-radius: 999px; background: linear-gradient(180deg, #2a5ca3 0%, #12458a 38%, #0D3A76 62%, #0a2f61 100%); opacity: 0; transition: opacity .8s ease; }
.fs-panel a.fs-full.fs-ready { color: #ffffff !important; box-shadow: 0 3px 0 #061f45, 0 8px 14px -6px rgba(6,31,69,.45); transition: color 1.6s ease 1.9s, box-shadow 1.6s ease 1.9s; }
.fs-panel a.fs-full.fs-ready::before { opacity: 1; transition: opacity 1.6s ease 1.9s; }
.fs-panel button.fs-x { position: absolute; z-index: 3; top: 14px; right: 14px; display: flex !important; align-items: center; justify-content: center; width: 48px; height: 48px; padding: 0 !important; border: 2px solid #0D3A76 !important; border-radius: 50%; background: #ffffff !important; color: #0D3A76 !important; cursor: pointer; opacity: 0; transition: opacity .3s ease, background-color .3s ease, color .3s ease; }
.fs-open .fs-panel button.fs-x { opacity: 1; transition: opacity 1.1s ease ${OPEN_MS + 250}ms, background-color .3s ease, color .3s ease; }
.fs-panel button.fs-x.fs-hold { right: 72px; }
.fs-open .fs-panel button.fs-x.fs-hold.fs-off { opacity: 0; visibility: hidden; transition: opacity .6s ease, visibility 0s .6s; }
.fs-panel button.fs-x svg { width: 24px; height: 24px; }
@media (hover: hover) { .fs-panel button.fs-step:hover, .fs-panel button.fs-x:hover { background: #0D3A76 !important; color: #ffffff !important; } .fs-panel a.fs-full:hover { color: #ffffff !important; transition: color .3s ease; } .fs-panel a.fs-full:hover::before { opacity: 1; transition: opacity .3s ease; } }
.fs-panel button:focus-visible, .fs-panel a.fs-full:focus-visible { outline: 3px solid #8F1A2B; outline-offset: 2px; }
.fc-root .fc-ctl, .fc-root .fc-arrow { transition: opacity .6s ease; }
.fc-root .fc-capwrap { transition: opacity .5s ease, max-height .9s ease, margin .9s ease; }
.fc-root.fs-has .fc-capwrap { opacity: 0; visibility: hidden; pointer-events: none; }
.fc-root.fs-has .fc-ctl, .fc-root.fs-has .fc-arrow { opacity: 0; pointer-events: none; visibility: hidden; }
@media (min-width: 700px) and (max-width: 940px) { .fs-side { padding: 24px 28px 20px; } .fs-panel .fs-slide h3.fs-h { font-size: 30px !important; margin-bottom: 12px !important; } .fs-panel .fs-slide p.fs-p, .fs-panel ul.fs-ul li { font-size: 19px !important; } .fs-panel ul.fs-ul li { margin-bottom: 9px !important; } .fs-in { aspect-ratio: auto; min-height: 380px; } }
@media (max-width: 699px) {
  .fs-stage { order: 1; }
  .fs-panel button.fs-x.fs-hold { right: 14px; top: 70px; } /* under the X, so the title keeps one line */
  .fc-root .fc-capwrap { max-height: 130px; }
  .fc-root.fs-has .fc-capwrap { max-height: 0 !important; min-height: 0 !important; margin-top: 0 !important; margin-bottom: 0 !important; padding: 0 !important; overflow: hidden; }
  .fs-panel p.fs-topic { margin-right: 50px !important; font-size: 18px !important; letter-spacing: -0.02em !important; padding-bottom: 6px !important; }
  .fs-panel { width: 100%; padding: 32px 5px; }
  .fs-panel::before, .fs-panel::after { height: 18px; background-size: calc(100% / 10) 100%; } .fs-panel::before { top: 7px; } .fs-panel::after { bottom: 7px; }
  .fs-in { aspect-ratio: auto; min-height: 490px; }
  .fs-side { padding: 20px 18px 18px; }
  .fs-panel .fs-slide h3.fs-h { margin: 0 54px 14px 0 !important; font-size: 28px !important; }
  .fs-panel .fs-slide p.fs-p, .fs-panel ul.fs-ul li { font-size: 20px !important; }
  .fs-foot { gap: 10px; }
  .fs-panel button.fs-step { min-width: 0; padding: 0 16px !important; }
  .fs-panel a.fs-full { flex: 1; padding: 0 14px !important; }
}
@media (prefers-reduced-motion: reduce) { .fs-stage, .fs-stage > .fc-view, .fs-panel, .fs-panel *, .fs-panel a.fs-photo::after, .fs-panel a.fs-full::before { transition: none !important; } }
`;

interface Props {
  open: boolean;
  slides: Slide[];
  title: string;
  href: string;
  img?: string;
  srcSet?: string;
  alt: string;
  onClose: (e?: React.MouseEvent) => void;
  onGo: () => void;
  children: React.ReactNode; // the strip itself
}

export default function FilmSlides({ open, slides, title, href, img, srcSet, alt, onClose, onGo, children }: Props) {
  const [n, setN] = useState(0);
  const [paused, setPaused] = useState(false);
  const stage = useRef<HTMLDivElement | null>(null);
  const panel = useRef<HTMLDivElement | null>(null);
  const more = useRef<HTMLAnchorElement | null>(null);
  const [h, setH] = useState(0);
  const last = slides.length - 1;

  /* Measure the middle frame's place inside the panel, and the panel's height. */
  useLayoutEffect(() => {
    const p = panel.current;
    const s = stage.current;
    if (!p || !s) return;
    const set = () => {
      const view = s.querySelector<HTMLElement>(".fc-view");
      const frame = s.querySelector<HTMLElement>(".fc-item.fc-on");
      if (view && frame) {
        const k = frame.offsetWidth / p.offsetWidth;
        p.style.setProperty("--k", k.toFixed(4));
        p.style.setProperty("--y", `${frame.offsetTop}px`);
        p.style.setProperty("--cy", `${Math.max(0, p.offsetHeight - frame.offsetHeight / k)}px`);
      }
      setH(p.offsetHeight);
    };
    set();
    if (!("ResizeObserver" in window)) return;
    const ro = new ResizeObserver(set);
    ro.observe(p);
    return () => ro.disconnect();
  }, [slides]);

  useEffect(() => {
    if (!open) return;
    setN(0);
    setPaused(false);
    /* Bring the whole overview into view, then put the reading position on it. */
    const t = window.setTimeout(() => panel.current?.querySelector<HTMLElement>(".fs-on .fs-h")?.focus({ preventScroll: true }), 700);
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", key);
    return () => { window.clearTimeout(t); window.removeEventListener("keydown", key); };
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  /* The show: each slide stays long enough to read, then fades into the next, and the last
     one stays. Pause holds the slide that is up; Play gives it its full time again. */
  useEffect(() => {
    if (!open || paused || n >= last) return;
    const first = n === 0 ? OPEN_MS : 0; // the frame is still growing when slide one starts
    const t = window.setTimeout(() => setN(n + 1), first + readMs(slides[n]));
    return () => window.clearTimeout(t);
  }, [open, paused, n, last, slides]);

  return (
    <div ref={stage} className={`fs-stage${open ? " fs-open" : " fs-shut"}`} style={{ "--fs-h": open ? `${h + 14}px` : "0px" } as React.CSSProperties}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      {children}
      {slides.length > 0 && (
        <div ref={panel} className="fs-panel" role="region" aria-label={`Overview: ${title}`} aria-hidden={open ? undefined : true} data-no-pulse>
          <div className="fs-in">
            <Link to={href} className="fs-photo" onClick={onGo} tabIndex={-1} aria-hidden="true">
              {img ? <img src={img} srcSet={srcSet} sizes="(max-width: 699px) 170vw, 940px" alt={alt} loading="lazy" decoding="async" /> : null}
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
                {/* Gone on the last slide, but its place is kept so Learn More does not move. */}
                <button type="button" className={`fs-step${n >= last ? " fs-off" : ""}`} onClick={() => { if (n + 1 >= last) more.current?.focus({ preventScroll: true }); setN((v) => Math.min(last, v + 1)); }}>Next</button>
                <Link ref={more} to={href} className={`fs-full${n >= last ? " fs-ready" : ""}`} onClick={onGo} aria-label={`Learn More: ${title}`}>Learn More</Link>
              </div>
            </div>
            <button type="button" className={`fs-x fs-hold${n >= last ? " fs-off" : ""}`} onClick={() => setPaused((v) => !v)} aria-label={paused ? "Play the slides" : "Pause the slides"}>{paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}</button>
            <button type="button" className="fs-x" onClick={onClose} aria-label="Close the overview"><X aria-hidden="true" /></button>
          </div>
        </div>
      )}
    </div>
  );
}
