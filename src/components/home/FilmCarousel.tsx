import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Home, Pause, Play } from "lucide-react";
import RppArrow from "@/components/RppArrow";
import tileHelping from "@/assets/tiles/tile-helping-loved-one-v3.webp";
import tileHelpingSm from "@/assets/tiles/tile-helping-loved-one-v3-640.webp";
import tileEstate from "@/assets/tiles/tile-handling-estate-v4.webp";
import tileEstateSm from "@/assets/tiles/tile-handling-estate-v4-640.webp";
import tilePlanning from "@/assets/tiles/tile-planning-ahead-v4.webp";
import tilePlanningSm from "@/assets/tiles/tile-planning-ahead-v4-640.webp";
import tilePro from "@/assets/tiles/tile-find-professionals-v5.webp";
import tileProSm from "@/assets/tiles/tile-find-professionals-v5-640.webp";
/* Stand-in photos for the six new frames (Dec 22, 2026), until David buys photos for them.
   None of these is used in the hero carousel (his Dec 19 rule). */
import standEstateOld from "@/assets/tiles/tile-handling-estate-v3-640.webp";
import standField from "@/assets/hero/hero-field-1200.webp";
import standBaking from "@/assets/hero/film-end-baking-800.webp";
import standPapers from "@/assets/hero/film-end-couple-800.webp";
import standAdvisor from "@/assets/tiles/tile-find-professionals-v4-640.webp";

/**
 * "What brings you here today?" film strip, rotating (Dec 22, 2026, David, after
 * feedback from real users: the decorative end frames were not clickable). Ten frames
 * on a loop, curved round a drum as the old four-frame strip was (David, Dec 22: "the 3D
 * rounded slide film" adds more than a flat strip). Laptops show five, phones the middle
 * frame with part of each neighbour. Every few seconds the strip slides one frame to the left and stops; the
 * middle frame grows slightly and its caption becomes one short sentence and
 * "Learn more". Arrows and swipe move it by hand: each arrow moves the strip the way it
 * points (David, Dec 22: right arrow = strip moves right), and a swipe moves it with the finger. It stops turning for good once the
 * visitor uses an arrow, swipes or presses pause, pauses while hovered or focused, and
 * never turns for visitors who asked their device for reduced motion.
 *
 * Class names start fc- and avoid the index.css substrings (card, tile, section, btn, cta).
 */
interface Frame {
  key: string;
  title: string;
  line: string;
  href: string;
  img?: string;
  srcSet?: string;
  alt: string;
  pos?: string;
}

const FRAMES: Frame[] = [
  { key: "helpingParent", title: "I’m helping a parent", line: "Care, money and housing choices, one step at a time.", href: "/helping-an-aging-parent", img: tileHelpingSm, srcSet: `${tileHelpingSm} 640w, ${tileHelping} 1160w`, alt: "Adult daughter hugging her senior mother on a couch" },
  { key: "handlingEstate", title: "I’m handling an estate", line: "What to do first after a loved one dies.", href: "/estate-probate-inherited-property", img: tileEstateSm, srcSet: `${tileEstateSm} 640w, ${tileEstate} 1160w`, alt: "Two women smiling as they look through an old family photo album" },
  { key: "planAhead", title: "I’m planning ahead", line: "Wills, powers of attorney and the family home, before a crisis.", href: "/planning-before-a-crisis", img: tilePlanningSm, srcSet: `${tilePlanningSm} 640w, ${tilePlanning} 1160w`, alt: "Smiling older woman watering pink flowers in her garden" },
  { key: "needProfessional", title: "I need a professional", line: "Independent professionals families contact directly.", href: "/building-your-professional-team", img: tileProSm, srcSet: `${tileProSm} 640w, ${tilePro} 1160w`, alt: "Advisor holding a document and talking with an older couple" },
  { key: "executor", title: "I’m the executor", line: "A 10-step checklist for Washington executors.", href: "/resources/washington-executors-10-step-checklist", img: standEstateOld, alt: "Two people looking through a family photo album over tea" },
  { key: "inherited", title: "We inherited a house", line: "Keep it, rent it or sell it: what each choice means.", href: "/guides/inherited-house-washington", img: standField, alt: "A father, mother and adult daughter standing together in a field", pos: "50% 30%" },
  { key: "moreCare", title: "Mom or Dad needs more care", line: "Compare in-home care, assisted living and adult family homes.", href: "/understanding-housing-care-options", img: standBaking, alt: "Grandparents laughing while baking with a grandchild" },
  { key: "payForCare", title: "How will we pay for care?", line: "How Medicaid and long-term care work in Washington.", href: "/long-term-care/medicaid-and-long-term-care", img: standPapers, alt: "An older couple going over papers at the kitchen table" },
  { key: "sellParentsHome", title: "Selling a parent’s home", line: "Using the house to pay for senior living.", href: "/sell-house-fund-senior-living", img: standAdvisor, alt: "An advisor talking with an older couple in their living room" },
  { key: "mortgage", title: "Behind on the mortgage", line: "Options and deadlines when foreclosure is close.", href: "/facing-foreclosure", alt: "" },
];

const N = FRAMES.length;
const START = 2; // the middle frame on first view ("I'm planning ahead", with the other original three around it)
/* The middle frame stays still this long (Dec 22, 2026: 4s felt long). */
const HOLD_MS = 2600;
const SLIDE_MS = 1000; // one frame's slide
/* Each frame is a flat panel on a drum; ALPHA is the angle between neighbouring frames.
   With radius W / (2 tan(ALPHA/2)) the frames' edges touch, so the strip reads as one roll. */
const ALPHA = (21 * Math.PI) / 180;
/* Perspective distance in frame widths (the CSS below uses the same number). Closer = deeper curve. */
const PERSP = 4.2;
/* Where a frame's centre lands on screen (in frame widths from the middle) and how large it
   looks, after the drum's perspective: captions sit flat under that point. */
const projected = (d: number) => {
  const th = d * ALPHA;
  const k = 1 / (2 * Math.tan(ALPHA / 2));
  const tz = k * (Math.cos(th) - 1);
  const s = PERSP / (PERSP - tz);
  return { x: k * Math.sin(th) * s, s, w: Math.max(0.2, Math.cos(th)) * s };
};
const drum = (d: number): React.CSSProperties => {
  const th = d * ALPHA;
  const k = 1 / (2 * Math.tan(ALPHA / 2)); // radius in frame widths
  const far = Math.abs(d);
  return {
    "--tx": (k * Math.sin(th)).toFixed(4),
    "--tz": (k * (Math.cos(th) - 1)).toFixed(4),
    "--ry": `${((th * 180) / Math.PI).toFixed(2)}deg`,
    "--br": (1 + 0.05 * Math.exp(-far * far * 2) - Math.min(0.55, 0.11 * far * far)).toFixed(3),
    "--op": far >= 3.5 ? "0" : "1",
  } as React.CSSProperties;
};

const CSS = `
.fc-root { position: relative; margin: 0 auto; max-width: 1240px; overflow: hidden; overflow: clip; overflow-clip-margin: 24px; container-type: inline-size; }
/* The strip is a drum: frames are flat panels around a cylinder that turns. Each frame's
   place on the drum comes from its distance from the middle (--d), worked out in JS. */
/* The width units (cqw) measure .fc-root, so the strip and its own height agree. */
.fc-view { position: relative; --vis: 4.3; --fw: calc(100cqw / var(--vis));
  height: calc((var(--fw) - 8px) * 2 / 3 + 72px + 142px); perspective: calc(var(--fw) * 4.2); perspective-origin: 50% 40%; }
@media (max-width: 999px) { .fc-view { --vis: 3; } }
@media (max-width: 699px) { .fc-view { --vis: 1.7; height: calc((var(--fw) - 8px) * 2 / 3 + 72px + 128px); } .fc-caps { left: -20px; right: -20px; } }
.fc-track { position: absolute; inset: 0; margin: 0; padding: 0; list-style: none; transform-style: preserve-3d; }
.fc-item { position: absolute; top: 18px; left: 50%; width: var(--fw); margin: 0 0 0 calc(var(--fw) / -2) !important; padding: 0 !important; list-style: none;
  transform: translate3d(calc(var(--fw) * var(--tx)), 0, calc(var(--fw) * var(--tz))) rotateY(var(--ry));
  transition: transform ${SLIDE_MS}ms cubic-bezier(.45,.05,.35,1), opacity ${SLIDE_MS}ms ease; opacity: var(--op); backface-visibility: hidden; -webkit-backface-visibility: hidden; }
.fc-item::before { content: none !important; }
.fc-item.fc-gone { pointer-events: none; }
a.fc-link { display: block; text-decoration: none !important; color: inherit; outline: none; }
.fc-frame { position: relative; display: block; padding: 28px 4px 44px; background: linear-gradient(180deg, #2a241f 0%, #1b1714 18%, #161311 45%, #161311 72%, #0e0b09 100%);
  transform: scale(1); transform-origin: 50% 60%; transition: transform .35s ease, box-shadow .35s ease, filter ${SLIDE_MS}ms ease; filter: brightness(var(--br)); }
.fc-frame::before, .fc-frame::after { content: ""; position: absolute; left: 0; right: 0; height: 7px; border-radius: 1px;
  background: linear-gradient(90deg, transparent 0 24%, #f4f2ee 24% 76%, transparent 76%) 0 0 / 20% 100% repeat-x; }
.fc-frame::before { top: 10px; } .fc-frame::after { bottom: 25px; }
.fc-num { position: absolute; left: 0; right: 0; bottom: 6px; text-align: center; font: 700 10px/1 'DM Sans', 'DM Sans Fallback', sans-serif; letter-spacing: .18em; color: #b0905a; z-index: 1; }
.fc-photo { display: block; aspect-ratio: 3 / 2; overflow: hidden; border-radius: 5px; background: #f7f4ef; }
.fc-photo img { display: block; width: 100%; height: 100%; object-fit: cover; }
.fc-ph { display: flex; height: 100%; align-items: center; justify-content: center; color: #8F1A2B; }
.fc-ph svg { width: 34%; height: 34%; }
.fc-item.fc-on .fc-frame { transform: scale(1.07); box-shadow: 0 16px 28px -12px rgba(0,0,0,.55); border-radius: 6px; transition-delay: ${SLIDE_MS - 150}ms; }
/* Captions are flat links in their own layer under the drum (Dec 22: tapping text on a
   turned 3D panel was unreliable, and David wants every caption clickable at all times).
   Each one slides to sit under its frame. */
.fc-caps { position: absolute; left: 0; right: 0; top: calc(18px + (var(--fw) - 8px) * 2 / 3 + 72px + 16px); height: 140px; }
a.fc-cap { position: absolute; top: 0; left: 50%; width: calc(var(--fw) * var(--cw) * 0.96 / var(--cs)); margin-left: calc(var(--fw) * var(--cw) * -0.48 / var(--cs)); display: block; text-align: center; text-decoration: none !important;
  transform: translateX(calc(var(--fw) * var(--cx))) scale(var(--cs)); transform-origin: 50% 0; opacity: var(--cop);
  transition: transform ${SLIDE_MS}ms cubic-bezier(.45,.05,.35,1), opacity .5s ease; }
a.fc-cap.fc-gone { pointer-events: none; }
.fc-title, .fc-more { display: block; transition: opacity .45s ease; }
.fc-title { font-size: 21px !important; font-weight: 700 !important; line-height: 1.22 !important; letter-spacing: -0.015em; color: #0D3A76 !important; }
.fc-more { position: absolute; left: 0; right: 0; top: -2px; opacity: 0; }
.fc-line { display: block; font-size: 17px !important; font-weight: 600 !important; line-height: 1.32 !important; color: #1c1917 !important; }
.fc-go { display: inline-flex; align-items: center; gap: 6px; margin-top: 8px; font-size: 16px !important; font-weight: 700 !important; color: #0D3A76 !important; }
a.fc-cap.fc-on .fc-title { opacity: 0; }
a.fc-cap.fc-on .fc-more { opacity: 1; transition-delay: ${SLIDE_MS - 100}ms; }
a.fc-cap:not(.fc-on) .fc-more { visibility: hidden; transition: opacity .3s ease, visibility 0s .3s; }
@media (hover: hover) { a.fc-cap:hover .fc-title { color: #8F1A2B !important; } }
a.fc-cap:focus-visible { outline: 3px solid #8F1A2B; outline-offset: 3px; border-radius: 6px; }
/* A soft shadow under the drum so it floats, as the old strip did. */
.fc-view::after { content: ""; position: absolute; left: 8%; right: 8%; top: calc(18px + (var(--fw) - 8px) * 2 / 3 + 72px - 6px); height: 26px; pointer-events: none;
  background: radial-gradient(50% 50% at 50% 50%, rgba(0,0,0,.30), rgba(0,0,0,0) 70%); filter: blur(2px); }
a.fc-link:focus-visible .fc-frame { outline: 3px solid #8F1A2B; outline-offset: 3px; }
.fc-arrow { position: absolute; top: var(--fc-arrow-top, 30%); z-index: 5; display: flex !important; align-items: center; justify-content: center; width: 48px; height: 48px; padding: 0 !important; border-radius: 50%; border: 1.5px solid #0D3A76 !important; background: #fff !important; color: #0D3A76 !important; box-shadow: 0 2px 8px rgba(0,0,0,.12); cursor: pointer; }
.fc-arrow svg { width: 26px; height: 26px; }
.fc-prev { left: 2px; } .fc-prev svg { transform: scaleX(-1); }
.fc-next { right: 2px; }
.fc-ctl { display: flex; justify-content: center; margin-top: 2px; }
.fc-pause { display: inline-flex !important; align-items: center; gap: 6px; height: 40px; padding: 0 12px !important; border: 0 !important; background: transparent !important; color: #57534e !important; font-size: 14px !important; font-weight: 600 !important; cursor: pointer; border-radius: 8px; }
.fc-pause svg { width: 16px; height: 16px; }
.fc-arrow:focus-visible, .fc-pause:focus-visible { outline: 3px solid #8F1A2B; outline-offset: 2px; }
@media (max-width: 699px) {
  .fc-title { font-size: 19px !important; }
  .fc-line { font-size: 16px !important; }
  a.fc-cap:not(.fc-on) { opacity: 0; pointer-events: none; }
  .fc-ctl { align-items: center; gap: 18px; }
  .fc-arrow { position: static; width: 44px; height: 44px; }
}
@media (prefers-reduced-motion: reduce) {
  .fc-item, .fc-frame, .fc-title, .fc-more, a.fc-cap { transition: none !important; }
}
`;

export default function FilmCarousel() {
  const [i, setI] = useState(START); // the frame in the middle, counted without wrapping (it keeps growing)
  const [stopped, setStopped] = useState(false); // stopped for good (arrow, swipe, pause, reduced motion)
  const [hold, setHold] = useState(false); // paused while hovered, focused or off screen
  const [inView, setInView] = useState(false);
  const root = useRef<HTMLDivElement | null>(null);
  const view = useRef<HTMLDivElement | null>(null);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) setStopped(true);
    const el = root.current;
    if (!el || !("IntersectionObserver" in window)) { setInView(true); return; }
    const io = new IntersectionObserver((es) => setInView(es.some((e) => e.isIntersecting)), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* Keep the arrows level with the middle of the photos. */
  useEffect(() => {
    const v = view.current;
    if (!v || !("ResizeObserver" in window)) return;
    const set = () => {
      const img = v.querySelector<HTMLElement>(".fc-item.fc-on .fc-photo") ?? v.querySelector<HTMLElement>(".fc-photo");
      if (!img || !root.current) return;
      const top = img.getBoundingClientRect().top - root.current.getBoundingClientRect().top + img.offsetHeight / 2 - 24;
      root.current.style.setProperty("--fc-arrow-top", `${Math.max(0, top)}px`);
    };
    const ro = new ResizeObserver(set);
    ro.observe(v);
    set();
    return () => ro.disconnect();
  }, []);

  const step = useCallback((d: number) => setI((x) => x + d), []);

  /* Auto-advance. */
  useEffect(() => {
    if (stopped || hold || !inView) return;
    const t = setTimeout(() => step(1), HOLD_MS + SLIDE_MS);
    return () => clearTimeout(t);
  }, [i, stopped, hold, inView, step]);

  const manual = (d: number) => { setStopped(true); step(d); };
  const onTouchStart = (e: React.TouchEvent) => { touchX.current = e.touches[0].clientX; setHold(true); };
  const onTouchEnd = (e: React.TouchEvent) => {
    const x0 = touchX.current;
    touchX.current = null;
    setHold(false);
    if (x0 == null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) manual(dx < 0 ? 1 : -1);
  };

  const active = ((i % N) + N) % N;
  /* Distance of frame f from the middle, -5..4, so every frame takes the shortest way round. */
  const dist = (f: number) => ((((f - i + N / 2) % N) + N) % N) - N / 2;

  return (
    <div
      ref={root}
      className="fc-root"
      role="region"
      aria-roledescription="carousel"
      aria-label="Topics"
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={() => setHold(false)}
    >
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div ref={view} className="fc-view" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <ul className="fc-track">
          {FRAMES.map((f, k) => {
            const d = dist(k);
            const on = d === 0;
            const gone = Math.abs(d) >= 3;
            return (
              <li key={f.key} className={`fc-item${on ? " fc-on" : ""}${gone ? " fc-gone" : ""}`} style={drum(d)}>
                <Link to={f.href} className="fc-link" tabIndex={-1} aria-hidden="true">
                  <span className="fc-frame">
                    <span className="fc-photo">
                      {f.img ? (
                        <img src={f.img} srcSet={f.srcSet} sizes="(max-width: 699px) 62vw, (max-width: 999px) 33vw, 250px" alt="" width={640} height={427} loading={Math.abs(k - START) <= 2 ? "eager" : "lazy"} decoding="async" style={f.pos ? { objectPosition: f.pos } : undefined} />
                      ) : (
                        <span className="fc-ph" aria-hidden="true"><Home strokeWidth={1.4} /></span>
                      )}
                    </span>
                    <span className="fc-num" aria-hidden="true">{24 + k}{k % 2 ? "A" : ""}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="fc-caps">
          {FRAMES.map((f, k) => {
            const d = dist(k);
            const on = d === 0;
            const gone = Math.abs(d) >= 3;
            const p = projected(d);
            return (
              <Link
                key={f.key}
                to={f.href}
                data-home-tile={f.key}
                className={`fc-cap${on ? " fc-on" : ""}${gone ? " fc-gone" : ""}`}
                tabIndex={gone ? -1 : undefined}
                aria-label={`${f.title}. ${f.line}`}
                style={{ "--cx": p.x.toFixed(4), "--cs": Math.min(1, p.s).toFixed(3), "--cw": p.w.toFixed(3), "--cop": gone ? 0 : 1 } as React.CSSProperties}
              >
                <span className="fc-title">{f.title}</span>
                <span className="fc-more">
                  <span className="fc-line">{f.line}</span>
                  <span className="fc-go">Learn more <RppArrow size={24} /></span>
                </span>
              </Link>
            );
          })}
        </div>
      </div>
      <div className="fc-ctl">
        <button type="button" className="fc-arrow fc-prev" aria-label="Move the strip left" onClick={() => manual(1)}><RppArrow size={26} /></button>
        <button type="button" className="fc-pause" onClick={() => setStopped((s) => !s)} aria-label={stopped ? "Start the topics turning" : "Stop the topics turning"}>
          {stopped ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
          {stopped ? "Play" : "Pause"}
        </button>
        <button type="button" className="fc-arrow fc-next" aria-label="Move the strip right" onClick={() => manual(-1)}><RppArrow size={26} /></button>
      </div>
      <p className="sr-only" aria-live="polite">{stopped ? `${FRAMES[active].title}: ${FRAMES[active].line}` : ""}</p>
    </div>
  );
}
