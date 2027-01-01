import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { X } from "lucide-react";

/**
 * Short overview that opens out of the film strip's middle frame (Dec 31, 2026, the
 * owner's idea): choosing a topic turns the strip, then the middle frame grows into a few
 * slides the visitor steps through by hand (never timed, so slow readers are not rushed).
 * The photo and "Read the full guide" both open the topic's page.
 *
 * Slides live in FILM_SLIDES below, keyed by the frame's `key` in FilmCarousel. A topic
 * without slides behaves as it did before. Every statement in a slide must already be
 * on the page it opens, or on a page under it.
 *
 * Class names start fs- and avoid the index.css substrings (card, tile, section, btn, cta).
 */
export interface Slide { title: string; text?: string; points?: string[] }

// eslint-disable-next-line react-refresh/only-export-components
export const FILM_SLIDES: Record<string, Slide[]> = {
  handlingEstate: [
    { title: "“Dad passed. What do we do first?”", text: "Very little has to be decided in the first days. Here is a short overview, one step at a time." },
    { title: "Start with these", points: ["Lock up the house, and tell the insurance company.", "Look for the original will, not a copy.", "Order several certified death certificates."] },
    { title: "Who can make decisions?", points: ["A will names an executor, but the court has to appoint them.", "Not every estate needs probate.", "A probate attorney can tell you what applies."] },
    { title: "Before the house is sold", points: ["Confirm who has the legal authority to sell.", "Find out what the home was worth on the date of death.", "Compare keeping, renting and selling."] },
  ],
};

/* Set when a visitor opens a topic's page from the strip; BackToTopics reads it. */
 
export const FROM_STRIP_KEY = "rpp-from-strip";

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
.fs-deck { display: grid; flex: 1; align-items: center; }
.fs-slide { grid-area: 1 / 1; opacity: 0; visibility: hidden; transition: opacity .6s ease, visibility 0s .6s; }
.fs-slide.fs-on { opacity: 1; visibility: visible; transition: opacity 1s ease .45s, visibility 0s .45s; }
.fs-panel .fs-slide h3.fs-h { margin: 0 40px 18px 0 !important; font-size: 40px !important; font-weight: 900 !important; line-height: 1.15 !important; letter-spacing: -0.015em !important; color: #0a2f61 !important; text-shadow: 0 0 3px #fff, 0 0 7px rgba(255,255,255,.95), 0 0 14px rgba(255,255,255,.8) !important; outline: none; text-align: left !important; }
.fs-panel .fs-slide p.fs-p { margin: 0 !important; max-width: 640px; font-size: 25px !important; font-weight: 800 !important; line-height: 1.45 !important; color: #000000 !important; text-shadow: 0 0 3px #fff, 0 0 7px rgba(255,255,255,.95), 0 0 14px rgba(255,255,255,.8) !important; }
.fs-panel ul.fs-ul { margin: 0 !important; padding: 0 !important; list-style: none !important; }
.fs-panel ul.fs-ul li { position: relative; margin: 0 0 14px !important; padding: 0 0 0 28px !important; list-style: none !important; font-size: 24px !important; font-weight: 800 !important; line-height: 1.35 !important; color: #000000 !important; text-shadow: 0 0 3px #fff, 0 0 7px rgba(255,255,255,.95), 0 0 14px rgba(255,255,255,.8) !important; }
.fs-panel ul.fs-ul li::before { content: "" !important; position: absolute; left: 0; top: .36em; width: 9px; height: 15px; border-radius: 2px; background: #8F1A2B; }
.fs-foot { display: flex; align-items: center; justify-content: space-between; gap: 20px; }
.fs-nav { display: flex; align-items: center; gap: 16px; }
.fs-panel .fs-count { font-size: 19px !important; font-weight: 800 !important; color: #000000 !important; text-shadow: 0 0 3px #fff, 0 0 7px rgba(255,255,255,.95), 0 0 14px rgba(255,255,255,.8) !important; white-space: nowrap; }
.fs-panel button.fs-step { min-width: 96px; min-height: 50px; padding: 0 22px !important; border: 2px solid #0D3A76 !important; border-radius: 999px; background: #ffffff !important; color: #0D3A76 !important; font-size: 18px !important; font-weight: 700 !important; cursor: pointer; transition: background-color .3s ease, color .3s ease; }
.fs-panel button.fs-step.fs-off { visibility: hidden; }
.fs-panel a.fs-full { display: flex !important; align-items: center; justify-content: center; min-height: 54px; padding: 0 28px !important; border-radius: 999px; text-decoration: none !important; font-size: 19px !important; font-weight: 700 !important; color: #ffffff !important; background: linear-gradient(180deg, #2a5ca3 0%, #12458a 38%, #0D3A76 62%, #0a2f61 100%) !important; box-shadow: 0 3px 0 #061f45, 0 8px 14px -6px rgba(6,31,69,.45); }
.fs-panel button.fs-x { position: absolute; z-index: 3; top: 14px; right: 14px; display: flex !important; align-items: center; justify-content: center; width: 48px; height: 48px; padding: 0 !important; border: 2px solid #0D3A76 !important; border-radius: 50%; background: #ffffff !important; color: #0D3A76 !important; cursor: pointer; opacity: 0; transition: opacity .3s ease, background-color .3s ease, color .3s ease; }
.fs-open .fs-panel button.fs-x { opacity: 1; transition: opacity 1.1s ease ${OPEN_MS + 250}ms, background-color .3s ease, color .3s ease; }
.fs-panel button.fs-x svg { width: 24px; height: 24px; }
@media (hover: hover) { .fs-panel button.fs-step:hover, .fs-panel button.fs-x:hover { background: #0D3A76 !important; color: #ffffff !important; } .fs-panel a.fs-full:hover { filter: brightness(1.12); } }
.fs-panel button:focus-visible, .fs-panel a.fs-full:focus-visible { outline: 3px solid #8F1A2B; outline-offset: 2px; }
/* While the overview is open the caption under the strip would only repeat it. */
.fc-root .fc-capwrap, .fc-root .fc-ctl, .fc-root .fc-arrow { transition: opacity .6s ease; }
.fc-root.fs-has .fc-capwrap, .fc-root.fs-has .fc-ctl, .fc-root.fs-has .fc-arrow { opacity: 0; pointer-events: none; visibility: hidden; }
@media (min-width: 700px) and (max-width: 940px) { .fs-side { padding: 24px 28px 20px; } .fs-panel .fs-slide h3.fs-h { font-size: 30px !important; margin-bottom: 12px !important; } .fs-panel .fs-slide p.fs-p, .fs-panel ul.fs-ul li { font-size: 19px !important; } .fs-panel ul.fs-ul li { margin-bottom: 9px !important; } .fs-in { aspect-ratio: auto; min-height: 380px; } }
@media (max-width: 699px) {
  .fs-stage { order: 1; }
  .fc-root.fs-has .fc-capwrap { display: none !important; }
  .fs-panel { width: 100%; padding: 32px 5px; }
  .fs-panel::before, .fs-panel::after { height: 18px; background-size: calc(100% / 10) 100%; } .fs-panel::before { top: 7px; } .fs-panel::after { bottom: 7px; }
  .fs-in { aspect-ratio: auto; min-height: 490px; }
  .fs-side { padding: 20px 18px 18px; }
  .fs-panel .fs-slide h3.fs-h { margin: 0 44px 14px 0 !important; font-size: 28px !important; }
  .fs-panel .fs-slide p.fs-p, .fs-panel ul.fs-ul li { font-size: 20px !important; }
  .fs-foot { flex-direction: column; align-items: stretch; gap: 14px; }
  .fs-nav { justify-content: space-between; }
}
@media (prefers-reduced-motion: reduce) { .fs-stage, .fs-stage > .fc-view, .fs-panel, .fs-panel *, .fs-panel a.fs-photo::after { transition: none !important; } }
`;

interface Props {
  open: boolean;
  slides: Slide[];
  title: string;
  href: string;
  img?: string;
  srcSet?: string;
  alt: string;
  onClose: () => void;
  onGo: () => void;
  children: React.ReactNode; // the strip itself
}

export default function FilmSlides({ open, slides, title, href, img, srcSet, alt, onClose, onGo, children }: Props) {
  const [n, setN] = useState(0);
  const stage = useRef<HTMLDivElement | null>(null);
  const panel = useRef<HTMLDivElement | null>(null);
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
    /* Bring the whole overview into view, then put the reading position on it. */
    const t = window.setTimeout(() => panel.current?.querySelector<HTMLElement>(".fs-on .fs-h")?.focus({ preventScroll: true }), 700);
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", key);
    return () => { window.clearTimeout(t); window.removeEventListener("keydown", key); };
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  const go = (to: number) => {
    setN(to);
    window.setTimeout(() => panel.current?.querySelector<HTMLElement>(".fs-on .fs-h")?.focus({ preventScroll: true }), 500);
  };

  return (
    <div ref={stage} className={`fs-stage${open ? " fs-open" : " fs-shut"}`} style={{ "--fs-h": open ? `${h + 14}px` : "0px" } as React.CSSProperties}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      {children}
      {slides.length > 0 && (
        <div ref={panel} className="fs-panel" role="region" aria-label={`Overview: ${title}`} aria-hidden={open ? undefined : true} data-no-pulse>
          <div className="fs-in">
            <Link to={href} className="fs-photo" onClick={onGo} aria-label={`Read the full guide: ${title}`}>
              {img ? <img src={img} srcSet={srcSet} sizes="(max-width: 699px) 170vw, 940px" alt={alt} loading="lazy" decoding="async" /> : null}
            </Link>
            <div className="fs-side">
              <div className="fs-deck">
                {slides.map((s, k) => (
                  <div key={s.title} className={`fs-slide${k === n ? " fs-on" : ""}`} aria-hidden={k === n ? undefined : true}>
                    <h3 className="fs-h" tabIndex={-1}>{s.title}</h3>
                    {s.text ? <p className="fs-p">{s.text}</p> : null}
                    {s.points ? <ul className="fs-ul">{s.points.map((p) => <li key={p}>{p}</li>)}</ul> : null}
                  </div>
                ))}
              </div>
              <div className="fs-foot">
              <div className="fs-nav">
                <div><button type="button" className={`fs-step${n === 0 ? " fs-off" : ""}`} onClick={() => go(n - 1)}>Back</button></div>
                <span className="fs-count">{n + 1} of {slides.length}</span>
                <div><button type="button" className={`fs-step${n === last ? " fs-off" : ""}`} onClick={() => go(n + 1)}>Next</button></div>
              </div>
              <Link to={href} className="fs-full" onClick={onGo}>Read the full guide</Link>
              </div>
            </div>
            <button type="button" className="fs-x" onClick={onClose} aria-label="Close the overview"><X aria-hidden="true" /></button>
          </div>
        </div>
      )}
    </div>
  );
}
