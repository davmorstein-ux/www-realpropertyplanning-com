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

export const OPEN_MS = 1200;
export const CLOSE_MS = 800;

const HOLES = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'%3E%3Crect x='29' y='0' width='42' height='100' rx='9' ry='7' fill='%23f4f2ee'/%3E%3C/svg%3E")`;

const CSS = `
.fs-stage { position: relative; min-height: var(--fs-h, 0px); transition: min-height ${OPEN_MS - 450}ms cubic-bezier(.45,.05,.55,.95); }
.fs-stage.fs-shut { transition-duration: ${CLOSE_MS}ms; }
.fs-stage > .fc-view { transition: opacity 1s ease; }
.fs-stage.fs-open > .fc-view { opacity: .28; pointer-events: none; }
/* The panel is always its full size; it is uncovered from the middle frame outward, so
   nothing inside it stretches while it grows. --ct, --cs and --cb are the frame's place. */
.fs-panel { position: absolute; z-index: 12; top: 0; left: 50%; width: min(880px, 100%); transform: translateX(-50%); box-sizing: border-box; padding: 30px 10px; border-radius: 10px;
  background: linear-gradient(180deg, #2a241f 0%, #1b1714 18%, #161311 50%, #0e0b09 100%);
  clip-path: inset(var(--ct, 20%) var(--cs, 35%) var(--cb, 20%) var(--cs, 35%) round 6px); opacity: 0; visibility: hidden;
  transition: clip-path ${CLOSE_MS}ms cubic-bezier(.45,.05,.55,.95), opacity ${CLOSE_MS}ms ease, visibility 0s ${CLOSE_MS}ms; }
.fs-open .fs-panel { clip-path: inset(0 0 0 0 round 10px); opacity: 1; visibility: visible;
  transition: clip-path ${OPEN_MS}ms cubic-bezier(.45,.05,.55,.95), opacity 500ms ease; }
.fs-panel::before, .fs-panel::after { content: ""; position: absolute; left: 0; right: 0; height: 15px; background: ${HOLES} 0 0 / 40px 100% repeat-x; }
.fs-panel::before { top: 8px; } .fs-panel::after { bottom: 8px; }
.fs-in { position: relative; display: grid; grid-template-columns: 42% minmax(0, 1fr); background: #ffffff; border-radius: 5px; overflow: hidden; }
a.fs-photo { position: relative; display: block; min-height: 380px; background: #161311; }
a.fs-photo img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; }
a.fs-photo:focus-visible { outline: 4px solid #8F1A2B; outline-offset: -4px; }
.fs-side { display: flex; flex-direction: column; padding: 24px 28px 22px; }
.fs-deck { display: grid; flex: 1; align-items: center; }
.fs-slide { grid-area: 1 / 1; opacity: 0; visibility: hidden; transition: opacity .6s ease, visibility 0s .6s; }
.fs-slide.fs-on { opacity: 1; visibility: visible; transition: opacity 1s ease .45s, visibility 0s .45s; }
.fs-panel .fs-slide h3.fs-h { margin: 0 36px 14px 0 !important; font-size: 28px !important; font-weight: 700 !important; line-height: 1.2 !important; letter-spacing: -0.02em !important; color: #0D3A76 !important; outline: none; text-align: left !important; }
.fs-panel .fs-slide p.fs-p { margin: 0 !important; font-size: 20px !important; font-weight: 500 !important; line-height: 1.5 !important; color: #1c1917 !important; }
.fs-panel ul.fs-ul { margin: 0 !important; padding: 0 !important; list-style: none !important; }
.fs-panel ul.fs-ul li { position: relative; margin: 0 0 12px !important; padding: 0 0 0 22px !important; list-style: none !important; font-size: 19px !important; font-weight: 500 !important; line-height: 1.42 !important; color: #1c1917 !important; }
.fs-panel ul.fs-ul li::before { content: "" !important; position: absolute; left: 0; top: .42em; width: 7px; height: 12px; border-radius: 2px; background: #8F1A2B; }
.fs-nav { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 12px; margin-top: 16px; }
.fs-nav > :last-child { justify-self: end; }
.fs-panel .fs-count { font-size: 17px !important; font-weight: 600 !important; color: #1c1917 !important; white-space: nowrap; }
.fs-panel button.fs-step { min-width: 92px; min-height: 48px; padding: 0 20px !important; border: 2px solid #0D3A76 !important; border-radius: 999px; background: #ffffff !important; color: #0D3A76 !important; font-size: 18px !important; font-weight: 700 !important; cursor: pointer; transition: background-color .3s ease, color .3s ease; }
.fs-panel button.fs-step.fs-off { visibility: hidden; }
.fs-panel a.fs-full { display: flex !important; align-items: center; justify-content: center; min-height: 52px; margin-top: 14px; padding: 0 22px !important; border-radius: 999px; text-decoration: none !important; font-size: 19px !important; font-weight: 700 !important; color: #ffffff !important; background: linear-gradient(180deg, #2a5ca3 0%, #12458a 38%, #0D3A76 62%, #0a2f61 100%) !important; box-shadow: 0 3px 0 #061f45, 0 8px 14px -6px rgba(6,31,69,.45); }
.fs-panel button.fs-x { position: absolute; z-index: 3; top: 10px; right: 10px; display: flex !important; align-items: center; justify-content: center; width: 46px; height: 46px; padding: 0 !important; border: 2px solid #0D3A76 !important; border-radius: 50%; background: #ffffff !important; color: #0D3A76 !important; cursor: pointer; }
.fs-panel button.fs-x svg { width: 24px; height: 24px; }
@media (hover: hover) { .fs-panel button.fs-step:hover, .fs-panel button.fs-x:hover { background: #0D3A76 !important; color: #ffffff !important; } .fs-panel a.fs-full:hover { filter: brightness(1.12); } }
.fs-panel button:focus-visible, .fs-panel a.fs-full:focus-visible { outline: 3px solid #8F1A2B; outline-offset: 2px; }
/* While the overview is open the caption under the strip would only repeat it. */
.fc-root .fc-capwrap, .fc-root .fc-ctl, .fc-root .fc-arrow { transition: opacity .6s ease; }
.fc-root.fs-has .fc-capwrap, .fc-root.fs-has .fc-ctl, .fc-root.fs-has .fc-arrow { opacity: 0; pointer-events: none; visibility: hidden; }
@media (max-width: 699px) {
  .fs-stage { order: 1; }
  .fc-root.fs-has .fc-capwrap { display: none !important; }
  .fs-panel { padding: 24px 6px; }
  .fs-panel::before, .fs-panel::after { height: 12px; background-size: 30px 100%; } .fs-panel::before { top: 6px; } .fs-panel::after { bottom: 6px; }
  .fs-in { grid-template-columns: minmax(0, 1fr); }
  a.fs-photo { min-height: 0; height: 158px; }
  .fs-side { padding: 16px 16px 18px; }
  .fs-deck { align-items: start; }
  .fs-panel .fs-slide h3.fs-h { margin: 0 0 10px !important; font-size: 24px !important; }
  .fs-panel .fs-slide p.fs-p, .fs-panel ul.fs-ul li { font-size: 18px !important; }
  .fs-panel ul.fs-ul li { margin-bottom: 9px !important; }
  .fs-nav { margin-top: 10px; }
}
@media (prefers-reduced-motion: reduce) { .fs-stage, .fs-stage > .fc-view, .fs-panel, .fs-slide { transition: none !important; } }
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
        const top = frame.offsetTop;
        p.style.setProperty("--ct", `${top}px`);
        p.style.setProperty("--cs", `${Math.max(0, (p.offsetWidth - frame.offsetWidth) / 2)}px`);
        p.style.setProperty("--cb", `${Math.max(0, p.offsetHeight - top - frame.offsetHeight)}px`);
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
              {img ? <img src={img} srcSet={srcSet} sizes="(max-width: 699px) 100vw, 370px" alt={alt} loading="lazy" decoding="async" /> : null}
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
              <div className="fs-nav">
                <div><button type="button" className={`fs-step${n === 0 ? " fs-off" : ""}`} onClick={() => go(n - 1)}>Back</button></div>
                <span className="fs-count">{n + 1} of {slides.length}</span>
                <div><button type="button" className={`fs-step${n === last ? " fs-off" : ""}`} onClick={() => go(n + 1)}>Next</button></div>
              </div>
              <Link to={href} className="fs-full" onClick={onGo}>Read the full guide</Link>
            </div>
            <button type="button" className="fs-x" onClick={onClose} aria-label="Close the overview"><X aria-hidden="true" /></button>
          </div>
        </div>
      )}
    </div>
  );
}
