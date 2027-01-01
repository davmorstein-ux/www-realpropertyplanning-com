import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Home } from "lucide-react";
import RppArrow from "@/components/RppArrow";
import FilmSlides, { CLOSE_MS, FILM_SLIDES } from "@/components/home/FilmSlides";
import { FLOAT_GROW, LOOK } from "@/components/home/filmLook";
import { FROM_STRIP_KEY } from "@/lib/fromStrip";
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
import standPapers from "@/assets/hero/film-end-couple-800.webp";
/* Dec 23, 2026 (owner): four frames now use the hero's licensed iStock photos, cropped
   3:2, so each picture matches its topic. */
import frameInherited from "@/assets/hero/frame-inherited-960.webp";
import frameCare from "@/assets/hero/frame-care-960.webp";
import frameSelling from "@/assets/hero/frame-probate-960.webp";
import frameLotRent from "@/assets/hero/frame-lot-rent-960.webp";
import tileMortgage from "@/assets/tiles/tile-behind-on-mortgage-v1.webp";
import tileMortgageSm from "@/assets/tiles/tile-behind-on-mortgage-v1-640.webp";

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
  cta?: string; // the link row in the laptop panel; default "Read the guide"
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
  { key: "handlingEstate", title: "I’m handling an estate", line: "For anyone helping after a death: first steps, probate and the house.", href: "/estate-probate-inherited-property", img: tileEstateSm, srcSet: `${tileEstateSm} 640w, ${tileEstate} 1160w`, alt: "Two women smiling as they look through an old family photo album" },
  { key: "planAhead", title: "I’m planning ahead", line: "Wills, powers of attorney and the family home, before a crisis.", href: "/planning-before-a-crisis", img: tilePlanningSm, srcSet: `${tilePlanningSm} 640w, ${tilePlanning} 1160w`, alt: "Smiling older woman watering pink flowers in her garden" },
  { key: "needProfessional", cta: "See the professionals", title: "I need a professional", line: "Independent professionals families contact directly.", href: "/building-your-professional-team", img: tileProSm, srcSet: `${tileProSm} 640w, ${tilePro} 1160w`, alt: "Advisor holding a document and talking with an older couple" },
  { key: "inherited", title: "We inherited a house", line: "Keep it, rent it or sell it: what each choice means.", href: "/guides/inherited-house-washington", img: frameInherited, alt: "A hand turning a key in a white front door, a small wooden house-shaped key ring hanging from it" },
  { key: "moreCare", title: "Mom or Dad needs more care", line: "Compare in-home care, assisted living and adult family homes.", href: "/understanding-housing-care-options", img: frameCare, alt: "An older father and his adult son talking and smiling on a balcony" },
  { key: "payForCare", title: "How will we pay for care?", line: "How Medicaid and long-term care work in Washington.", href: "/long-term-care/medicaid-and-long-term-care", img: standPapers, alt: "An older couple going over papers at the kitchen table" },
  { key: "sellParentsHome", title: "I’m selling a parent’s home", line: "Using the house to pay for senior living.", href: "/sell-house-fund-senior-living", img: frameSelling, alt: "A brick craftsman bungalow with a Home for Sale sign in the front yard" },
  { key: "mortgage", title: "I’m behind on my mortgage", line: "Options and deadlines when foreclosure is close.", href: "/facing-foreclosure", img: tileMortgageSm, srcSet: `${tileMortgageSm} 640w, ${tileMortgage} 1160w`, alt: "An older couple going over a letter while she makes a phone call" },
  /* Dec 25, 2026: added as an 11th topic. Photo: iStock 2214611317, licensed by the owner.
     Dec 30, 2026 (owner): back to 10 topics ("I'm the executor" removed; "I'm handling an
     estate" covers it), so every topic has its own button, five on each side. */
  { key: "lotRent", title: "My lot rent keeps rising", line: "Manufactured homes on rented land: rights, rent limits and options.", href: "/articles/manufactured-home-on-rented-land", img: frameLotRent, alt: "An older couple walking across the deck of their gray-blue manufactured home" },
];

const N = FRAMES.length;
const H = Math.floor(N / 2); // farthest distance back round the loop
const HF = N - 1 - H; // farthest distance forward (one less than H when N is even, so no topic shows twice)
const START = 2; // the middle frame on first view ("I'm planning ahead", with the other original three around it)
/* The middle frame stays still this long, time to read its caption (Dec 22, 2026). */
const HOLD_MS = 5000;
/* The first turn comes sooner, so visitors see at once that the strip moves. */
const FIRST_MS = 2600;
const SLIDE_MS = 2000; // one frame's slide (Dec 29, 2026: slowed from 1s, which looked jerky)
/* Dec 25, 2026 (David: a tap made the strip race to its frame, which felt rigid and
   stressful). Slower and calmer: the strip may lag behind the tap, and it eases past the
   middle and settles back, like a prize wheel coming to rest. */
/* The swing past the middle (a tenth of a frame) and the slow drift back (Dec 25, 2026:
   David asked for a slower settle). */
const OVER_FRAMES = 0.07; // Dec 29, 2026: smaller swing past for a smoother settle
/* Dec 29, 2026 (owner): when a topic is chosen, the question box over the photo fades out
   quickly first, and the strip starts turning only once it has gone. */
const LEAVE_MS = 450;
const OVER_BACK_MS = 1100; // Dec 29, 2026: the gentle swing back after passing the middle
/* A gentle ease-in-out (sine-shaped): lower top speed than a sharper curve, so the turn reads
   as one calm glide. */
const GLIDE = "cubic-bezier(.37,0,.63,1)";
/* The same curves as functions of time, so the back holes can be moved in step with the front
   by the code (CSS cubic-bezier, solved for x). */
const bezier = (x1: number, y1: number, x2: number, y2: number) => (t: number) => {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  let u = t;
  for (let k = 0; k < 8; k++) {
    const x = ((ax * u + bx) * u + cx) * u - t;
    const dx = (3 * ax * u + 2 * bx) * u + cx;
    if (Math.abs(x) < 1e-5 || dx === 0) break;
    u -= x / dx;
  }
  u = Math.min(1, Math.max(0, u));
  return ((ay * u + by) * u + cy) * u;
};
const EASE_GLIDE = bezier(0.37, 0, 0.63, 1);
/* Dec 29, 2026 (owner): a tap's turn is ONE continuous motion that swings just past the middle
   and flows straight back, with no stop at the far point. The curve's second handle rises above
   1, so the strip passes the target and returns in the same movement. y2 is worked out per turn
   so the swing past is about OVER_FRAMES of a frame whatever the distance. */
const SPIN_X1 = 0.33, SPIN_X2 = 0.2;
const spinY2 = (n: number) => {
  const want = 1 + OVER_FRAMES / Math.max(1, n);
  let lo = 1, hi = 3;
  for (let k = 0; k < 30; k++) {
    const y2 = (lo + hi) / 2;
    const f = bezier(SPIN_X1, 0, SPIN_X2, y2);
    let m = 0;
    for (let t = 0.5; t <= 1; t += 0.005) m = Math.max(m, f(t));
    if (m > want) hi = y2; else lo = y2;
  }
  return (lo + hi) / 2;
};
/* Dec 29, 2026 (owner: "a little bit smoother"): a single curve that starts gently, swings just
   past the middle, and comes back to rest with no bump at either end (speed and acceleration both
   reach zero on arrival). f(s) = 1 - (1-s)^4 (1 + 4s + c s^2); c sets the swing past. Played by
   CSS linear() where supported, with the bezier above as the fallback. */
/* Dec 29, 2026 (second pass): the curve is built from its speed. Speed rises and falls in one
   smooth wave that carries the strip a little past the middle, then a small, gentle wave the
   other way brings it back; speed and acceleration are zero where the waves meet and at the
   end, so nothing jolts, and the travel is spread evenly instead of rushing at the start. */
const settleFn = (c: { o: number; p: number }) => (s: number) => {
  if (s <= 0) return 0;
  if (s >= 1) return 1;
  const w = (u: number) => u - Math.sin(2 * Math.PI * u) / (2 * Math.PI);
  if (s <= c.p) return (1 + c.o) * w(s / c.p);
  return 1 + c.o - c.o * w((s - c.p) / (1 - c.p));
};
const settleC = (n: number, T: number) => ({ o: OVER_FRAMES / Math.max(1, n), p: T / (T + OVER_BACK_MS) });
const settleCss = (c: { o: number; p: number }) => {
  const f = settleFn(c);
  const pts: string[] = [];
  for (let k = 0; k <= 60; k++) pts.push(f(k / 60).toFixed(4));
  return `linear(${pts.join(", ")})`;
};
const HAS_LINEAR = typeof window !== "undefined" && typeof window.CSS?.supports === "function" && window.CSS.supports("transition-timing-function", "linear(0, 1)");
const EASE_SLIDE = bezier(0.45, 0.05, 0.35, 1);
/* Each frame is a flat panel on a drum; ALPHA is the angle between neighbouring frames.
   With radius W / (2 tan(ALPHA/2)) the frames' edges touch, so the strip reads as one roll. */
const ALPHA = (21 * Math.PI) / 180;
/* Perspective distance in frame widths (the CSS below uses the same number). Closer = deeper curve. */
const PERSP = 4.2;
/* Each frame is drawn as SLICES narrow vertical strips, each on its own place on the drum,
   so the film bends smoothly instead of in flat panels with corners (Dec 22, 2026: "edges
   should be curved, not edgy"). R is the drum's radius in frame widths: one frame spans ALPHA. */
const SLICES: number = LOOK === "float" ? 1 : 7; // B: each photo is one flat picture on the curve
const R = 1 / ALPHA;
/* Where a frame's centre lands on screen (in frame widths from the middle), how large it
   looks there, and how wide: captions sit flat under that point. */
const projected = (d: number) => {
  const th = d * ALPHA;
  const tz = R * (Math.cos(th) - 1);
  const s = PERSP / (PERSP - tz);
  return { x: R * Math.sin(th) * s, s };
};
const slice = (d: number, m: number): React.CSSProperties => {
  const phi = (d + (m + 0.5) / SLICES - 0.5) * ALPHA;
  /* Shade at each edge of the slice, so the darkening runs smoothly across the strip
     instead of in bands (Dec 22, 2026: vertical lines appeared while it turned). */
  return {
    "--tx": (R * Math.sin(phi)).toFixed(4),
    "--tz": (R * (Math.cos(phi) - 1)).toFixed(4),
    "--ry": `${((phi * 180) / Math.PI).toFixed(2)}deg`,
    "--sh": Math.min(0.62, 0.1 * (phi / ALPHA) ** 2).toFixed(3),
    /* Slices past the side face away from the eye, and the browser hides them (backface). */
    "--m": m,
  } as React.CSSProperties;
};

/* The back of the roll: plain film seen from inside, from one side of the drum round the
   back to the other. Seen from slightly above, a band of it shows over the front frames, so
   the strip reads as a real loop of film (Dec 22, 2026). It does not turn: it has no photos. */
const BACK_STEP = ALPHA / SLICES;
/* Seen from in front, the drum's outline is where a line from the eye just touches it,
   short of the sides (about 67 degrees round): from there on the inside of the film shows. */
const SIL = Math.acos(R / (PERSP + R)) - 0.03;
const BACK = Array.from({ length: Math.ceil((2 * Math.PI - 2 * SIL) / BACK_STEP) + 1 }, (_, n) => {
  const phi = SIL + n * BACK_STEP;
  const shade = 0.1 + 0.25 * Math.abs(Math.cos(phi)); // darker at the very back
  return {
    "--tx": (R * Math.sin(phi)).toFixed(4),
    "--tz": (R * (Math.cos(phi) - 1)).toFixed(4),
    "--ry": `${((phi * 180) / Math.PI).toFixed(2)}deg`,
    "--bs": shade.toFixed(3),
    "--n": n,
  } as React.CSSProperties;
});

const CSS = `
.fc-root { position: relative; margin: 0 auto; max-width: 1240px; overflow: hidden; overflow: clip; overflow-clip-margin: 24px; container-type: inline-size; }
/* Dec 25, 2026 (David: the hero caption above the strip jumped each time the strip turned,
   on his iPhone). Safari re-layers the page around the 3D slices on every turn and redraws
   nearby text a hair off. One permanent layer for the whole strip, isolated from the page,
   keeps those redraws inside the strip. */
.fc-root { isolation: isolate; transform: translateZ(0); -webkit-backface-visibility: hidden; backface-visibility: hidden; }
/* The strip is a drum: frames are flat panels around a cylinder that turns. Each frame's
   place on the drum comes from its distance from the middle (--d), worked out in JS. */
/* Dec 28, 2026 (owner: keep the frames as wide, just shorter): photos are a wider 1.8:1 crop
   instead of 3:2 (--ar), so the strip is about 8% shorter at the same width. */
/* The width units (cqw) measure .fc-root, so the strip and its own height agree. */
.fc-view { position: relative; --ar: .56; --vis: 4.3; --fw: calc(100cqw / var(--vis)); --hole-h: clamp(11px, calc(var(--fw) * 0.074), 19px); --ft: calc(var(--fw) * .1);
  height: calc(var(--ft) + (var(--fw) - 8px) * var(--ar) + 72px + 22px); perspective: calc(var(--fw) * 4.2);
  /* Eye a little above the strip, so the back of the roll peeks over the front. */
  perspective-origin: 50% calc(var(--ft) - var(--fw) * .13); }
@media (max-width: 999px) { .fc-view { --vis: 3; } }
@media (max-width: 699px) { .fc-view { --vis: 1.7; } }
.fc-track { position: absolute; inset: 0; margin: 0; padding: 0; list-style: none; transform-style: preserve-3d; }
.fc-item, .fc-back { position: absolute; top: var(--ft); left: 50%; width: var(--fw); height: calc((var(--fw) - 8px) * var(--ar) + 72px); margin: 0 0 0 calc(var(--fw) / -2) !important; padding: 0 !important; list-style: none;
  transform-style: preserve-3d; transform: scale(1); transform-origin: calc(50% + var(--fw) * var(--ox)) 50% calc(var(--fw) * var(--oz));
  transition: transform .35s ease, opacity ${SLIDE_MS}ms ease; opacity: var(--op); }
/* The lit frame: the one the mouse is over, otherwise the middle one. It grows and
   brightens; the others stay a little dimmer (Dec 22, 2026). */
/* The lit frame only brightens; nothing grows, so no lines or gaps show at its edges
   (Dec 22, 2026). The others stay a little dimmer. */
/* Chosen: once it reaches the middle its photo flashes brighter, then its page opens. */
@keyframes fc-pulse { 0%, 50%, 100% { filter: brightness(1); } 22%, 72% { filter: brightness(1.3); } }
.fc-going .fc-item.fc-on .fc-photo { animation: fc-pulse .9s ease-in-out both; }
.fc-going .fc-item.fc-on .fc-sl::after { opacity: 0; }
.fc-spin .fc-sl { transition-duration: var(--spd) !important; transition-timing-function: var(--spc, ${GLIDE}) !important; }
.fc-link { position: absolute; inset: 0; display: block; transform-style: preserve-3d; }
/* Each slice sits on the drum by turning round its axis (move to the axis, turn, move out to
   the rim), so while the strip turns every slice travels along the circle and the film never
   pulls apart at the sides (Dec 22, 2026). */
.fc-sl { position: absolute; top: 0; height: 100%; left: calc(50% - var(--fw) / ${SLICES} / 2 - 1px); width: calc(var(--fw) / ${SLICES} + 3px); overflow: hidden; background: #161311;
  transform: translateZ(calc(var(--fw) * -${R.toFixed(4)})) rotateY(var(--ry)) translateZ(calc(var(--fw) * ${R.toFixed(4)}));
  transition: transform ${SLIDE_MS}ms cubic-bezier(.45,.05,.35,1); backface-visibility: hidden; -webkit-backface-visibility: hidden; }
/* Dec 29, 2026 (owner's iPhone recording: the turn looked like a time lapse with frames
   missing). The darkening used to be a gradient on every slice, redrawn on every frame of a
   turn. Now each slice's dimming is a plain dark layer whose opacity fades (the graphics chip
   does that without redrawing), and the shading toward the sides is a second plain layer per slice (below). */
.fc-sl::after { content: ""; position: absolute; inset: 0; z-index: 2; pointer-events: none; background: #000; opacity: .55; }
/* Dec 29, 2026 (owner): a tapped topic's photo lights the instant it is chosen and stays fully
   lit all the way round, with none of the side shading, until it settles in the middle. */
.fc-sl::after { transition: opacity 1.2s cubic-bezier(.45,.05,.55,.95); } /* Dec 29, 2026: slow, calm fades */
.fc-item.fc-lit .fc-sl::after { opacity: 0; }
.fc-item.fc-lit.fc-on .fc-sl::after { transition-delay: ${Math.round(SLIDE_MS * 0.45)}ms; }
.fc-spin .fc-item.fc-lit .fc-sl::after, .fc-litnow .fc-item.fc-lit .fc-sl::after { transition-delay: 0ms !important; }
/* Dec 29, 2026: the shading toward the drum's sides is a dark layer on each slice whose
   opacity (set from the slice's angle) changes along with the slice's turn, again without any
   redrawing. (A single overlay was tried first; on wide screens it showed as a grey box.) */
.fc-sl::before { content: ""; position: absolute; inset: 0; z-index: 2; pointer-events: none; background: #000; opacity: var(--sh, 0); transition: opacity ${SLIDE_MS}ms cubic-bezier(.45,.05,.35,1); }
.fc-spin .fc-sl::before { transition-duration: var(--spd) !important; transition-timing-function: var(--spc, ${GLIDE}) !important; }
.fc-item.fc-jump .fc-sl::before { transition: none !important; }
.fc-sl > .fc-frame { position: absolute; top: 0; left: calc(var(--fw) / ${SLICES} * var(--m) * -1 + 1px); width: var(--fw); height: 100%; box-sizing: border-box; }
.fc-item::before, .fc-back::before { content: none !important; }
.fc-item.fc-jump .fc-sl { transition: none !important; }
.fc-back { pointer-events: none; transform-style: preserve-3d; }
.fc-bk { position: absolute; top: 0; height: 100%; left: calc(50% - var(--fw) / ${SLICES} / 2 - 1px); width: calc(var(--fw) / ${SLICES} + 3px);
  transform: translateZ(calc(var(--fw) * -${R.toFixed(4)})) rotateY(var(--ry)) translateZ(calc(var(--fw) * ${R.toFixed(4)}));
  /* The top 1.5px fades in, so the back's top edge reads as one straight line instead of
     small steps where neighbouring slices round to different pixels (Dec 25, 2026). */
  background: linear-gradient(180deg, rgba(42,36,31,0) 0, #2a241f 1.5px, #141110 30%, #141110 70%, #0b0908);
  overflow: hidden; outline: 1px solid transparent; }
/* The back's sprocket holes slide as the strip turns, the opposite way on screen to the
   front, so front and back read as one loop (Dec 22, 2026). --sh is the turn count. */
/* Dec 26, 2026: the back holes now follow the front exactly. Each animation frame the code
   reads how far round the front frames actually are and sets --hx (0 to 1: where the holes are
   within one frame's worth of pattern; a whole frame looks identical, so it simply wraps). No
   transition of their own, so they can never move while the front stands still, or lag it.
   Laptops move a strip with one frame spare (drawn by the graphics card, no jitter); iPhones
   and iPads move the pattern inside each slice, which Safari always draws. */
.fc-bk::before, .fc-bk::after { content: ""; position: absolute; left: calc(var(--fw) * -1); right: 0; height: var(--hole-h); will-change: transform;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'%3E%3Crect x='29' y='0' width='42' height='100' rx='9' ry='7' fill='%23a9a39a'/%3E%3C/svg%3E") repeat-x;
  background-size: calc(var(--fw) / 8) 100%; background-position: calc(var(--fw) / ${SLICES} * var(--n) * -1) 0;
  transform: translateX(calc(var(--fw) * var(--hx, 0))); transition: none !important; }
@supports (-webkit-touch-callout: none) {
  .fc-bk::before, .fc-bk::after { left: 0; will-change: auto; transform: none;
    background-position: calc(var(--fw) * var(--hx, 0) - var(--fw) / ${SLICES} * var(--n)) 0; }
}
.fc-bk::before { top: calc((34px - var(--hole-h)) / 2); } .fc-bk::after { bottom: calc(38px - 6px - var(--hole-h)); }
.fc-bk > i { position: absolute; inset: 0; background: rgba(0,0,0,var(--bs)); }
.fc-item.fc-gone { pointer-events: none; }
/* 35mm film, after the owner's photo of real negatives (Dec 23, 2026): eight rounded,
   upright perforations per frame (each about 2 wide by 3 tall, as on real stock), and edge
   print in film-orange: the frame number and a "RPP 100" stock mark. */
.fc-frame { position: relative; display: block; padding: 34px 4px 38px; background: linear-gradient(180deg, #2a241f 0%, #1b1714 18%, #161311 45%, #161311 72%, #0e0b09 100%);
}
.fc-frame::before, .fc-frame::after { content: ""; position: absolute; left: 0; right: 0; height: var(--hole-h);
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'%3E%3Crect x='29' y='0' width='42' height='100' rx='9' ry='7' fill='%23f4f2ee'/%3E%3C/svg%3E") 0 0 / 12.5% 100% repeat-x; }
.fc-frame::before { top: calc((34px - var(--hole-h)) / 2); } .fc-frame::after { bottom: calc(38px - 6px - var(--hole-h)); }
.fc-num { position: absolute; left: 7%; right: 7%; bottom: 3px; display: flex; justify-content: space-between; align-items: baseline; font: 700 9px/1 'DM Sans', 'DM Sans Fallback', sans-serif; letter-spacing: .12em; color: #E0822E; z-index: 1; }
.fc-num b { font-weight: 800; font-size: 11px; letter-spacing: .08em; }
/* Dec 25, 2026 (David's iPhone): index.css forces span text to 18px, so the edge print
   grew over the sprocket holes. Pin the sizes, scaled to the frame width. */
.fc-root span.fc-num, .fc-root span.fc-num span { font-size: clamp(6px, calc(var(--fw) * 0.045), 9px) !important; line-height: 1 !important; font-weight: 700 !important; }
.fc-root span.fc-num b { font-size: clamp(7.5px, calc(var(--fw) * 0.055), 11px) !important; line-height: 1 !important; }
.fc-photo { display: block; aspect-ratio: 1 / .56; overflow: hidden; border-radius: 5px; background: #f7f4ef; }
.fc-photo img { display: block; width: 100%; height: 100%; object-fit: cover; }
.fc-ph { display: flex; height: 100%; align-items: center; justify-content: center; color: #8F1A2B; }
.fc-ph svg { width: 34%; height: 34%; }
/* The 3D film is drawn only; clicks and hovers land on flat, invisible zones laid over
   each frame (Dec 22, 2026: the browser could not reliably tell which turned panel was
   under the mouse). */
.fc-track { pointer-events: none; }
.fc-hits { position: absolute; left: 0; right: 0; top: var(--ft); height: calc((var(--fw) - 8px) * var(--ar) + 72px); z-index: 3; }
a.fc-hit { position: absolute; top: 0; height: 100%; left: calc(50% + var(--fw) * var(--hl)); width: calc(var(--fw) * var(--hw)); display: block; }
/* One caption, under the middle: the lit frame's title, a short sentence and "Learn more".
   It fades from one topic to the next instead of sliding (Dec 22, 2026). */
/* Under the strip: five topics on the left, the middle topic's caption in the centre, five
   on the right (Dec 22, 2026). Choosing a topic turns the strip until it is in the middle;
   the caption then links to its page. */
.fc-under { display: grid; grid-template-columns: minmax(0, 1fr) minmax(300px, 380px) minmax(0, 1fr); grid-template-areas: "p p p" "l c r"; align-items: start; gap: 0 44px; margin-top: 4px; padding: 0 8px; }
.fc-capwrap { grid-area: c; display: grid; }
/* Dec 26, 2026: the instruction moved from above the strip to right above the topic buttons,
   bolder and a little larger (laptops: across the whole row; phones: under the chosen topic). */
p.fc-prompt { grid-area: p; justify-self: center; max-width: none !important; width: auto; margin: 6px auto 18px !important; text-align: center !important; font-size: 20px !important; font-weight: 700 !important; line-height: 1.3 !important; color: #1c1917 !important; }
/* The chosen topic's title starts with the same gold marker as its button in the list. */
.fc-title::before { content: ""; display: inline-block; flex: none; width: 6px; height: 11px; margin-right: 10px; border-radius: 2px; background: #E3A35B; vertical-align: 1px; }
a.fc-cap { grid-area: 1 / 1; display: block; text-align: center; text-decoration: none !important; text-wrap: balance; opacity: 0; visibility: hidden; transition: opacity 1s cubic-bezier(.45,.05,.55,.95), visibility 0s 1s; }
a.fc-cap.fc-show { opacity: 1; visibility: visible; transition: opacity 1s cubic-bezier(.45,.05,.55,.95); }
a.fc-cap.fc-show.fc-wait { transition-delay: ${Math.round(SLIDE_MS * 0.45)}ms; }
.fc-title { display: block; font-size: 21px !important; font-weight: 700 !important; line-height: 1.25 !important; letter-spacing: -0.01em; color: #0D3A76 !important; }
/* Larger, bolder and darker for easy reading, and kept narrow so it never crowds the topic lists (Dec 22, 2026). */
.fc-line { display: block; max-width: 320px; margin: 6px auto 0; font-size: 18px !important; font-weight: 600 !important; line-height: 1.4 !important; color: #1c1917 !important; }
.fc-line .fc-nb { white-space: nowrap; font: inherit !important; color: inherit !important; }
.fc-go { display: inline-flex; align-items: center; gap: 6px; margin-top: 6px; font-size: 16px !important; font-weight: 700 !important; color: #0D3A76 !important; }
@media (hover: hover) { a.fc-cap:hover .fc-title { color: #8F1A2B !important; } }
a.fc-cap:focus-visible, a.fc-hit:focus-visible { outline: 3px solid #8F1A2B; outline-offset: 3px; border-radius: 6px; }
/* Dec 23, 2026 polish (owner: the topics "look not as good as they should"): each topic is
   a rounded pill of the same width in two tidy columns, the one in the middle of the strip
   filled navy; the caption sits in a white panel with a garnet top edge, the same height as
   the lists, so the three columns line up as one block. */
.fc-list { display: flex; flex-direction: column; gap: 10px; width: 100%; max-width: 330px; margin: 0 !important; padding: 0 !important; list-style: none; }
.fc-list.fc-l { grid-area: l; justify-self: end; } .fc-list.fc-r { grid-area: r; justify-self: start; }
.fc-list li { margin: 0 !important; padding: 0 !important; list-style: none; }
.fc-list li::before { content: none !important; }
button.fc-topic { display: flex; align-items: center; gap: 10px; width: 100%; min-height: 48px; padding: 0 18px !important; border: 1px solid #ddd6cb !important; border-radius: 999px; background: #ffffff !important; text-align: left; cursor: pointer;
  font-size: 18px !important; font-weight: 600 !important; line-height: 1.25 !important; color: #0D3A76 !important; box-shadow: 0 1px 2px rgba(28,25,23,.06);
  transition: color 1.2s ease, border-color 1.2s ease, box-shadow 1.2s ease, transform 1.2s ease, text-shadow 1.2s ease; position: relative; isolation: isolate; }
/* Dec 29, 2026 (David: the topic change looked jerky). A gradient can't fade, so the navy face is a
   layer that fades in and out under the words, at the same pace as the words change colour. */
button.fc-topic::after { content: ""; position: absolute; inset: -1px; border-radius: inherit; z-index: -1; pointer-events: none; opacity: 0; transition: opacity 1.2s ease;
  background: linear-gradient(180deg, #2a5ca3 0%, #12458a 38%, #0D3A76 62%, #0a2f61 100%); }
button.fc-topic.fc-now::after { opacity: 0; }
/* Dec 26, 2026 (David): the marker is a film sprocket hole (a small upright rounded
   rectangle, the shape along the strip) instead of a dot, here and on the chosen topic. */
button.fc-topic::before { content: ""; flex: none; width: 6px; height: 10px; border-radius: 2px; background: #cfc8bc; transition: background 1.2s ease; }
/* Dec 28, 2026 (owner): the chosen topic is a raised navy button, like the AFH Club button. */
/* Dec 29, 2026 (owner): the chosen topic is white with navy words and a navy outline, lighter than the filled navy. */
button.fc-topic.fc-now { position: relative; background: #ffffff !important; border-color: #0D3A76 !important; color: #0D3A76 !important; box-shadow: inset 0 0 0 4px #0D3A76, 0 6px 14px -8px rgba(13,58,118,.45); }
button.fc-topic.fc-now::before { background: #E3A35B; }
@media (hover: hover) { button.fc-topic:not(.fc-now):hover { border-color: #8F1A2B !important; color: #8F1A2B !important; } button.fc-topic:not(.fc-now):hover::before { background: #8F1A2B; } }
button.fc-topic:focus-visible { outline: 3px solid #8F1A2B; outline-offset: 2px; }
.fc-capwrap { align-self: stretch; background: #ffffff; border: 1px solid #e7e2d8; border-top: 4px solid #8F1A2B; border-radius: 16px; padding: 22px 22px 18px; box-shadow: 0 10px 24px -16px rgba(28,25,23,.35); align-content: center; }
.fc-eyebrow { display: none; }
/* Dec 26, 2026 (David chose this design, "#2"). Laptops and tablets: a white panel with a navy
   band across the top, read top to bottom on the left: a small grey "YOUR TOPIC" label with
   the gold dot of the chosen button, the title, a quieter sentence, then a row with what the
   link opens and the site's arrow. The whole panel is one link. Phones keep the navy pill. */
@media (min-width: 700px) {
  .fc-capwrap { align-self: center; background: linear-gradient(#0D3A76, #0D3A76) top / 100% 6px no-repeat, #ffffff !important; border: 1px solid #dcd6cb !important; border-radius: 14px; padding: 28px 26px 16px !important; box-shadow: 0 12px 26px -20px rgba(28,25,23,.4) !important; }
  .fc-capwrap a.fc-cap { text-align: left; text-wrap: pretty; }
  .fc-capwrap .fc-eyebrow { display: flex !important; align-items: center; gap: 9px; font-size: 12px !important; font-weight: 700 !important; line-height: 1 !important; letter-spacing: .16em !important; text-transform: uppercase; color: #5b6570 !important; }
  .fc-capwrap .fc-eyebrow::before { content: ""; flex: none; width: 6px; height: 10px; border-radius: 2px; background: #E3A35B; }
  .fc-capwrap .fc-title { margin-top: 14px; font-size: 25px !important; font-weight: 700 !important; line-height: 1.15 !important; letter-spacing: -0.02em !important; color: #0D3A76 !important; }
  .fc-capwrap .fc-title::before { display: none !important; }
  .fc-capwrap .fc-line { max-width: none; margin: 8px 0 0 !important; font-size: 16px !important; font-weight: 500 !important; line-height: 1.5 !important; color: #4b5560 !important; }
  .fc-capwrap .fc-go { display: flex !important; align-items: center; justify-content: space-between; gap: 12px; margin-top: 18px !important; padding-top: 12px; border-top: 1px solid #e4e0d8; color: #0D3A76 !important; }
  .fc-capwrap .fc-go .fc-gotext { font-size: 16px !important; font-weight: 700 !important; color: inherit !important; }
  .fc-capwrap .fc-go svg { transition: transform .2s ease; }
  .fc-capwrap a.fc-cap:focus-visible { outline-color: #8F1A2B; }
}
/* Dec 29, 2026 (owner's film strip review): readable for older eyes. Unselected pills get a
   medium-gray outline (about 3:1 on white, was a faint beige); the marker is gray, and navy on the
   chosen topic; the generic "YOUR TOPIC" label is gone (the headline names the topic). */
button.fc-topic { border-color: #8a857f !important; }
button.fc-topic::before { background: #8a857f; }
button.fc-topic.fc-now::before, .fc-title::before { background: #0D3A76 !important; }
.fc-capwrap .fc-eyebrow { display: none !important; }
/* Dec 29, 2026 (owner): the small sprocket markers are gone from the topic pills and the topic
   name under the strip; the outline alone shows the chosen topic. */
button.fc-topic::before, .fc-title::before { display: none !important; content: none !important; }
button.fc-topic { padding-left: 20px !important; }
.fc-capwrap .fc-title { margin-top: 0 !important; }
.fc-pause { font-weight: 700 !important; }
/* Dec 29, 2026 (owner): on tablets the three columns squeezed the topic labels until longer ones
   ran past their pills. From 700 to 1199px the topic card sits on its own row and the ten topics
   sit in two full-width columns below it. */
@media (min-width: 700px) and (max-width: 1199px) {
  .fc-under { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); grid-template-areas: "p p" "c c" "l r"; gap: 0 16px; padding: 0 16px; }
  .fc-capwrap { justify-self: center; width: 100%; max-width: 560px; margin-bottom: 22px !important; }
  .fc-list.fc-l, .fc-list.fc-r { justify-self: stretch; max-width: none; }
}
@media (min-width: 700px) and (hover: hover) {
  .fc-capwrap a.fc-cap:hover .fc-title, .fc-capwrap a.fc-cap:hover .fc-go { color: #8F1A2B !important; }
  .fc-capwrap a.fc-cap:hover .fc-go svg { transform: translateX(3px); }
}
@media (max-width: 699px) {
  .fc-under { grid-template-columns: 1fr 1fr; grid-template-areas: none; gap: 8px 8px; padding: 0; }
  /* Phones: the caption panel first, then the two lists sharing rows, so each left topic
     lines up with the right one beside it and both columns end together (Dec 22, 2026). */
  .fc-capwrap { grid-row: 1; grid-column: 1 / -1; margin-bottom: 8px; padding: 18px 16px 14px; }
  p.fc-prompt { grid-area: auto; grid-row: 2; grid-column: 1 / -1; margin: 6px 0 4px !important; font-size: clamp(15px, 4.2vw, 18px) !important; letter-spacing: -0.01em; }
  /* Dec 25, 2026 (David: save space without losing clarity). Phones: no boxed panel and no
     separate "Learn more" line; the title keeps its words and gains the arrow, the sentence
     stays under it, and the whole caption is still one link. */
  .fc-capwrap { background: transparent !important; border: 0 !important; box-shadow: none !important; padding: 2px 6px 6px !important; margin-bottom: 4px !important; }
  a.fc-cap .fc-go { display: none !important; }
  a.fc-cap .fc-tarrow { display: inline-flex !important; vertical-align: -5px; margin-left: 6px; }
  a.fc-cap .fc-line { margin-top: 4px !important; }
  /* Dec 25, 2026 (David): the arrows and Pause sit just above, so the title's own circled
     arrow made three in a row. The title becomes a solid navy pill instead (the same navy the
     chosen topic used in the list), which reads as the chosen topic and as something to tap. */
  a.fc-cap .fc-tarrow { display: none !important; }
  a.fc-cap .fc-title { display: inline-flex !important; align-items: center; justify-content: center; min-height: 46px; max-width: 100%; padding: 8px 20px !important; border-radius: 999px; background: #ffffff !important; border: 5px solid #0D3A76; color: #0D3A76 !important; font-size: 18.5px !important; line-height: 1.2 !important; text-align: center; box-shadow: 0 6px 14px -8px rgba(13,58,118,.45); margin-bottom: 5px; transition: transform .12s ease, box-shadow .12s ease; }
  a.fc-cap:active .fc-title { transform: translateY(2px); box-shadow: 0 2px 6px -4px rgba(13,58,118,.45); }
  a.fc-cap .fc-line { margin-top: 8px !important; }
  .fc-list.fc-l, .fc-list.fc-r { display: contents; }
  .fc-l li { grid-column: 1; } .fc-r li { grid-column: 2; }
  ${[1, 2, 3, 4, 5].map((n) => `.fc-list li:nth-child(${n}) { grid-row: ${n + 2}; }`).join(" ")}
  .fc-list li { display: flex !important; align-self: stretch !important; }
  button.fc-topic { min-height: 52px; height: 100%; padding: 6px 12px !important; border-radius: 14px; font-size: 15.5px !important; gap: 8px; }
}

/* A soft shadow under the drum so it floats, as the old strip did. */
.fc-view::after { content: ""; position: absolute; left: 8%; right: 8%; top: calc(var(--ft) + (var(--fw) - 8px) * var(--ar) + 72px - 6px); height: 26px; pointer-events: none;
  background: radial-gradient(50% 50% at 50% 50%, rgba(0,0,0,.30), rgba(0,0,0,0) 70%); filter: blur(2px); }
.fc-arrow { position: absolute; top: var(--fc-arrow-top, 30%); z-index: 5; display: flex !important; align-items: center; justify-content: center; width: 46px; height: 46px; padding: 0 !important; border-radius: 50%; cursor: pointer;
  /* Dec 28, 2026 (owner: the solid navy ones looked too heavy): a light, raised white
     button. Pearl-white face, hairline navy ring, a thin pale edge below and a soft
     shadow; a fine navy chevron. Fills navy on hover or press. */
  border: 2px solid #0D3A76 !important; color: #0D3A76 !important;
  background: linear-gradient(180deg, #ffffff 0%, #f7f6f3 55%, #ebe8e1 100%) !important;
  box-shadow: inset 0 1px 0 #ffffff, 0 3px 0 #d9d4c9, 0 8px 14px -6px rgba(28,25,23,.28);
  transition: transform .12s ease, box-shadow .12s ease, background .2s ease, color .2s ease, border-color .2s ease; }
.fc-arrow svg { width: 28px; height: 28px; }
.fc-arrow svg circle { display: none; }
.fc-arrow svg path { stroke: currentColor !important; stroke-width: 3.2; } /* Dec 29, 2026: thicker so the chevrons are easier to see */
@media (hover: hover) { .fc-arrow:hover { background: linear-gradient(180deg, #1f5299 0%, #0D3A76 60%, #0a2f61 100%) !important; border-color: #0a2f61 !important; color: #ffffff !important; box-shadow: inset 0 1px 0 rgba(255,255,255,.3), 0 3px 0 #061f45, 0 8px 14px -6px rgba(6,31,69,.45); } }
.fc-arrow:active { transform: translateY(2px); box-shadow: inset 0 1px 0 #ffffff, 0 1px 0 #d9d4c9, 0 4px 8px -4px rgba(28,25,23,.25); }
.fc-prev { left: 2px; } .fc-prev svg { transform: scaleX(-1); }
.fc-next { right: 2px; }
.fc-ctl { display: flex; justify-content: center; margin-top: 2px; }
.fc-pause { display: inline-flex !important; align-items: center; gap: 6px; height: 44px; padding: 0 12px !important; border: 0 !important; background: transparent !important; color: #252525 !important; font-size: 16px !important; font-weight: 600 !important; cursor: pointer; border-radius: 8px; }
.fc-pause svg { width: 18px; height: 18px; }
.fc-pin { display: none !important; }
.fc-arrow:focus-visible, .fc-pause:focus-visible, .fc-pin:focus-visible { outline: 3px solid #8F1A2B; outline-offset: 2px; }
@media (max-width: 699px) {
  .fc-ctl { align-items: center; gap: 18px; }
  .fc-arrow { position: static; width: 44px; height: 44px; }
  /* Dec 25, 2026: phones drop the arrows (swipe and the topic buttons do the same job);
     Pause stays, required for anything that moves by itself. */
  .fc-ctl .fc-arrow { display: none !important; }
  /* Dec 26, 2026: the Pause row is gone on phones, so the chosen topic sits right under the
     strip. Stopping the strip (needed for anything that moves by itself) is a small round
     button in the strip's bottom-right corner instead. */
  .fc-ctl { display: none !important; }
  .fc-pin { display: flex !important; position: absolute; right: 10px; bottom: 30px; z-index: 6; align-items: center; justify-content: center;
    width: 40px; height: 40px; padding: 0 !important; border-radius: 50%; border: 1.5px solid #0D3A76 !important; background: rgba(255,255,255,.94) !important; color: #0D3A76 !important;
    box-shadow: 0 2px 8px rgba(0,0,0,.28); cursor: pointer; }
  .fc-pin svg { width: 17px; height: 17px; fill: currentColor; }
  /* Phones: arrows and Pause sit right under the strip, above the caption and topics (Dec 22, 2026). */
  .fc-root { display: flex; flex-direction: column; }
  .fc-view { order: 1; } .fc-ctl { order: 2; margin: 0 0 10px; } .fc-under { order: 3; }
}
@media (prefers-reduced-motion: reduce) {
  .fc-item, .fc-sl, a.fc-cap { transition: none !important; animation: none !important; }
}
/* Jan 1, 2027 (owner): the line under the middle topic is gone (the picture show replaces
   it), so the laptop panel becomes the same plain pill phones have. */
@media (min-width: 700px) {
  .fc-root .fc-under .fc-capwrap { align-self: center; justify-self: center; width: 100%; background: none !important; border: 0 !important; box-shadow: none !important; padding: 0 !important; margin: 0 !important; }
  .fc-root .fc-capwrap a.fc-cap { text-align: center; }
  .fc-root .fc-capwrap a.fc-cap .fc-title { display: inline-flex !important; align-items: center; justify-content: center; min-height: 54px; max-width: 100%; padding: 8px 26px !important; border-radius: 999px; background: #ffffff; border: 4px solid #0D3A76; font-size: 21px !important; line-height: 1.2 !important; letter-spacing: -0.01em !important; }
}
.fc-ctl { margin: 0; }
${LOOK === "film" ? `
/* A (Jan 1, 2027, owner: the strip is overpowering): lighter, warm-gray film, and everything
   but the middle photo fades toward the white page instead of toward black. */
.fc-sl, .fc-frame { background: linear-gradient(180deg, #857b71 0%, #776d64 45%, #6b6159 100%) !important; }
.fc-sl::after { background: #ffffff !important; opacity: .58; }
.fc-sl::before { background: #ffffff !important; }
.fc-bk { background: linear-gradient(180deg, rgba(190,183,175,0) 0, #beb7af 1.5px, #b3aba2 60%, #a79f96) !important; }
.fc-bk > i { background: rgba(255,255,255,.25) !important; }
.fc-bk::before, .fc-bk::after { filter: brightness(1.45); }
.fc-num { color: #ffe3c4 !important; }
.fc-view::after { opacity: .55; }
` : `
/* B (Jan 1, 2027, the owner's idea: "remove the filmstrip so the images are just floating"):
   the photos keep their places on the curve; the middle one is larger and clear, the others
   smaller and softer. They hold still: floating is how they look, not something they do. */
.fc-back, .fc-num, .fc-frame::before, .fc-frame::after, .fc-view::after, .fc-sl::before, .fc-sl::after { display: none !important; content: none !important; }
.fc-sl { background: none !important; overflow: visible !important; }
.fc-frame { background: none !important; padding: 30px 14px 42px !important; }
.fc-photo { border-radius: 14px; background: #ffffff; box-shadow: 0 18px 30px -16px rgba(28,25,23,.5), 0 3px 10px -4px rgba(28,25,23,.22); transition: opacity .8s ease; }
.fc-root .fc-photo img { opacity: .55 !important; transition: opacity 1.1s cubic-bezier(.45,.05,.55,.95) !important; }
.fc-root .fc-item.fc-lit .fc-photo img { opacity: 1 !important; }
.fc-item { transform: scale(.9); transition: transform 1.4s cubic-bezier(.45,.05,.55,.95), opacity ${SLIDE_MS}ms ease; }
.fc-item.fc-on { transform: scale(${FLOAT_GROW}); }
/* While turning, the next photo grows only as it nears the middle, so it never overlaps its neighbour. */
.fc-spin .fc-item.fc-on { transition: transform 1.2s cubic-bezier(.45,.05,.55,.95) calc(var(--spd) * .42); }
.fc-spin .fc-item:not(.fc-on) { transition: transform .7s cubic-bezier(.45,.05,.55,.95); }
/* Photos leaving the back of the curve fade late in the turn, not at its start. */
.fc-item.fc-gone .fc-photo { opacity: 0; transition: opacity .7s ease .5s; }
.fc-spin .fc-item.fc-gone .fc-photo { transition: opacity .7s ease calc(var(--spd) * .3); }
/* Larger photos and less empty room, now that no film needs the space. */
.fc-view { --vis: 3.9; --ft: calc(var(--fw) * .02); margin-bottom: -34px; }
@media (max-width: 999px) { .fc-view { --vis: 2.7; } }
@media (max-width: 699px) { .fc-view { --vis: 1.42; } }
@media (prefers-reduced-motion: reduce) { .fc-photo, .fc-photo img { transition: none !important; } }
`}`;

/* Dec 28, 2026 (owner): the list of ten only changes when a visitor opens the topic in the
   middle. That choice is kept for the visit, so on coming back the chosen topic is still in
   the middle (strip stopped) and a different topic has taken its old place in the list. */
const MEMO_KEY = "rpp-film-choice";
type Memo = { center: number; slots: number[] };
function readMemo(): Memo | null {
  try {
    const m = JSON.parse(window.sessionStorage.getItem(MEMO_KEY) || "null") as Memo | null;
    if (m && Number.isInteger(m.center) && m.center >= 0 && m.center < N && Array.isArray(m.slots) && m.slots.length === N && new Set(m.slots).size === N && m.slots.every((k) => Number.isInteger(k) && k >= 0 && k < N)) return m;
  } catch { /* storage unavailable */ }
  return null;
}

export default function FilmCarousel({ prompt }: { prompt?: string } = {}) {
  const [memo] = useState<Memo | null>(() => (typeof window === "undefined" ? null : readMemo()));
  const begin = memo?.center ?? START;
  const [i, setI] = useState(begin); // the frame in the middle, counted without wrapping (it keeps growing)
  const [stopped, setStopped] = useState(true); // Jan 1, 2027 (owner: too much motion): the strip never turns by itself, only when a visitor turns it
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

  /* True from the moment a turn reaches its frame, so the photo's question fades up at once
     (Dec 27, 2026; restored Dec 28). */
  const [landed, setLanded] = useState(true);
  const landT = useRef<number | undefined>(undefined);
  const step = useCallback((d: number) => {
    setLitNow(false);
    setLanded(false);
    window.clearTimeout(landT.current);
    landT.current = window.setTimeout(() => setLanded(true), SLIDE_MS - 60);
    setI((x) => x + d);
  }, []);

  /* Auto-advance. The middle photo shrinks back first, then the strip turns (Dec 22, 2026). */
  const [settle, setSettle] = useState(false);
  const first = useRef(true);
  useEffect(() => {
    if (stopped || hold || !inView) return;
    const wait = first.current ? FIRST_MS : HOLD_MS + SLIDE_MS;
    const t = setTimeout(() => setSettle(true), wait - 1000); // Dec 29, 2026: the question fades out fully before the strip moves
    const u = setTimeout(() => { first.current = false; setSettle(false); step(1); }, wait);
    return () => { clearTimeout(t); clearTimeout(u); setSettle(false); };
  }, [i, stopped, hold, inView, step]);

  const manual = (d: number) => {
    setStopped(true);
    setSettle(true);
    setLeaving(true);
    window.setTimeout(() => { setLeaving(false); setSettle(false); step(d); }, LEAVE_MS);
  };

  /* A click on any photo or caption turns that frame to the middle, lets it grow, then
     opens its page (Dec 22, 2026). Ctrl/Cmd-click and middle-click still open a new tab,
     and with reduced motion the page opens at once. */
  /* A move of several frames goes one frame at a time in quick succession, so frames that
     wrap round the loop do it out of sight behind the drum (Dec 22, 2026). */
  const spinT = useRef<number[]>([]);
  /* Dec 25, 2026: a tap turns the strip in ONE continuous motion straight to its frame,
     instead of a chain of one-frame steps; the chosen frame lights at once. */
  const [spinMs, setSpinMs] = useState<number | null>(null);
  const [leaving, setLeaving] = useState(false); // the question box is fading out before a tap's turn // the turn's length while turning
  /* Dec 26, 2026 (laptops still showed breaks: the drum shows more of its round there, and
     eleven frames cannot cover it while turning five places). The strip is now an endless
     loop: every frame position u (…, -1, 0, 1, …) shows topic u mod 11, so a turn simply
     moves along it and new copies of the topics come round the back as needed. At rest the
     eleven positions around the middle are drawn; during a turn, also every position the
     turn passes (win). Two copies of one topic are eleven places apart, so never both in view. */
  const [win, setWin] = useState<{ lo: number; hi: number } | null>(null);
  /* How far past its place every frame is carried, in frames: the strip glides a little past
     the middle, then this eases back to 0 and the strip drifts home. */
  const [nudge] = useState(0);
  const [spinCurve, setSpinCurve] = useState<{ y2: number; c: { o: number; p: number } } | null>(null);
  const [litNow, setLitNow] = useState(false);
  /* Dec 31, 2026 (owner): a chosen topic that has slides opens into a short overview once the
     strip has turned to it. openK is that topic; slideK stays set while it closes. */
  const [openK, setOpenK] = useState<number | null>(null);
  const [slideK, setSlideK] = useState<number>(() => Math.max(0, FRAMES.findIndex((f) => FILM_SLIDES[f.key])));
  const hovLock = useRef<{ x: number; y: number } | null>(null);
  const openT = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(openT.current), []);
  const hasSlides = (k: number) => !!FILM_SLIDES[FRAMES[k].key];
  const toStrip = () => {
    const el = root.current;
    if (!el) return;
    const head = document.querySelector("header")?.getBoundingClientRect().height ?? 0;
    const y = el.getBoundingClientRect().top;
    const calm = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (Math.abs(y - head - 14) > 8) window.scrollBy({ top: y - head - 14, behavior: calm ? "auto" : "smooth" });
  };
  /* Opens topic k's overview after the turn (d frames) has come to rest. */
  const openAfter = (k: number, d: number) => {
    window.clearTimeout(openT.current);
    if (!hasSlides(k)) return;
    setSlideK(k);
    toStrip();
    const calm = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    openT.current = window.setTimeout(() => setOpenK(k), d === 0 || calm ? 60 : LEAVE_MS + 1300 + 380 * Math.abs(d) + OVER_BACK_MS + 60);
  };
  /* "Back to topics" lands here. The page above is still loading then and pushes the strip
     about, so line the heading and strip up under the site header again until the visitor
     scrolls (Jan 1, 2027). */
  useEffect(() => {
    if (window.location.hash !== "#rpp-start-here") return;
    let mine = true;
    hovLock.current = { x: -1, y: -1 };
    const stop = () => { mine = false; };
    const evs = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    evs.forEach((e) => window.addEventListener(e, stop, { passive: true }));
    const align = () => {
      const el = root.current?.closest("section")?.querySelector("h2") ?? root.current;
      if (!mine || !el) return;
      const head = document.querySelector("header")?.getBoundingClientRect().height ?? 0;
      const off = el.getBoundingClientRect().top - head - 16;
      if (Math.abs(off) > 4) window.scrollBy({ top: off, behavior: "auto" });
    };
    const ts = [60, 250, 600, 1200, 2000].map((t) => window.setTimeout(align, t));
    return () => { ts.forEach((t) => window.clearTimeout(t)); evs.forEach((e) => window.removeEventListener(e, stop)); };
  }, []);
  const shut = (e?: React.MouseEvent) => { lockHover(e); window.clearTimeout(openT.current); setOpenK(null); };
  const spin = (d: number) => {
    spinT.current.forEach((t) => window.clearTimeout(t));
    spinT.current = [];
    const n = Math.abs(d);
    if (n === 0) return;
    const T = 1300 + 380 * n; // one frame 1.7 s, five frames 3.2 s, then the drift back
    setLitNow(false);
    setLanded(false);
    window.clearTimeout(landT.current);
    setWin((w) => ({ lo: Math.min(w?.lo ?? Infinity, i - H, i + d - H), hi: Math.max(w?.hi ?? -Infinity, i + HF, i + d + HF) }));
    const y2 = spinY2(n);
    setSpinCurve({ y2, c: settleC(n, T) });
    setSpinMs(T + OVER_BACK_MS);
    setLeaving(true);
    /* Let the regrouping at the back paint first, then turn. Dec 26, 2026: on iPhone the two
       steps could land in one paint, and then the regrouped frames slid the long way round,
       across the front, through the others. So: make the browser take in the regrouping now
       (reading the layout forces it), then wait for two painted frames before turning. */
    const turn = () => {
      setI(i + d);
      spinT.current.push(window.setTimeout(() => { setLanded(true); }, T));
      spinT.current.push(window.setTimeout(() => { setLitNow(true); setSpinMs(null); setSpinCurve(null); setWin(null); }, T + OVER_BACK_MS + 60));
    };
    spinT.current.push(window.setTimeout(() => {
      setLeaving(false);
      void root.current?.offsetHeight;
      let go = true;
      spinT.current.push(window.setTimeout(() => { if (go) { go = false; turn(); } }, 250)); // if frames are throttled
      requestAnimationFrame(() => requestAnimationFrame(() => { if (go) { go = false; void root.current?.offsetHeight; turn(); } }));
    }, LEAVE_MS));
  };

  useEffect(() => () => spinT.current.forEach((t) => window.clearTimeout(t)), []);
  /* The back holes follow the front. The front's turn position is P = i - nudge; whenever it
     changes, the front's CSS starts a transition of known length and curve, so this replays the
     same motion in code each animation frame and sets --hx (the holes' place within one frame's
     worth of pattern). It reads nothing from the page, so it can't disturb the front's motion
     (Dec 26, 2026: reading the front's position every frame stopped iPhones animating it). */
  const back = useRef<HTMLLIElement | null>(null);
  const seg = useRef({ from: begin, to: begin, start: 0, dur: 1, ease: EASE_SLIDE }); // starts where the strip starts (Dec 26, 2026: it began at -START, so the holes spun on arrival)
  const posAt = (now: number) => {
    const g = seg.current;
    const t = Math.min(1, (now - g.start) / g.dur);
    return g.from + (g.to - g.from) * g.ease(t);
  };
  useLayoutEffect(() => {
    const now = performance.now();
    const P = i - nudge;
    if (P === seg.current.to) return;
    seg.current = { from: posAt(now), to: P, start: now, dur: spinMs ?? SLIDE_MS, ease: spinMs ? (spinCurve ? (HAS_LINEAR ? settleFn(spinCurve.c) : bezier(SPIN_X1, 0, SPIN_X2, spinCurve.y2)) : EASE_GLIDE) : EASE_SLIDE };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, nudge]);
  useEffect(() => {
    let raf = 0;
    let last = NaN;
    /* Dec 29, 2026: on iPhones and iPads moving the back's holes meant redrawing every back
       slice on every frame, which starved the front of frames; there the back stays still. */
    if (typeof window !== "undefined" && window.CSS?.supports?.("-webkit-touch-callout", "none")) return;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!back.current) return;
      const q = -posAt(performance.now());
      const hx = Math.round((q - Math.floor(q)) * 10000) / 10000;
      if (hx !== last) { last = hx; back.current.style.setProperty("--hx", String(hx)); }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  const navigate = useNavigate();
  const [going, setGoing] = useState(false);
  const [chosen, setChosen] = useState(false);
  const [hov, setHov] = useState<number | null>(null); // frame under the mouse
  /* After a frame is turned to the middle, another frame slides under the resting mouse;
     hover is ignored until the mouse really moves, so the chosen topic's caption stays. */
  const lockHover = (e?: { clientX: number; clientY: number }) => { hovLock.current = { x: e?.clientX ?? -1, y: e?.clientY ?? -1 }; };
  const onMove = (e: React.PointerEvent) => {
    const l = hovLock.current;
    if (l && Math.hypot(e.clientX - l.x, e.clientY - l.y) > 6) hovLock.current = null;
  };
  const enter = (e: React.PointerEvent, k: number) => { if (e.pointerType === "mouse" && !hovLock.current) setHov(k); };
  const leave = (e: React.PointerEvent, k: number) => { if (e.pointerType === "mouse") setHov((h) => (h === k ? null : h)); };
  /* A click on a photo or caption that is not in the middle turns it to the middle, so the
     visitor can read its caption. A click on the middle one pulses its photo twice, then
     opens its page (Dec 22, 2026). Ctrl/Cmd-click and middle-click still open a new tab. */
  const choose = (e: React.MouseEvent, k: number, href: string) => {
    const d = dist(k);
    /* Dec 29, 2026 (review: "visitors cannot accidentally open a different guide because the
       topic changed immediately before clicking"). A click on the card within a moment of the
       strip changing it by itself only stops the strip on that topic; a second click opens it. */
    if (e.button === 0 && !stopped && performance.now() - autoAt.current < 1500) {
      e.preventDefault();
      setStopped(true);
      return;
    }
    /* Opening the middle topic: keep the choice first, because the sitewide pulse may already
       have taken over the click (and will open the page itself). */
    if (d === 0 && e.button === 0) { remember(); if (!hasSlides(k)) fromStrip(href); }
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (chosen) return;
    setStopped(true);
    setHov(null);
    if (d !== 0) { lockHover(e); setPicked(k); spin(d); openAfter(k, d); return; }
    if (hasSlides(k)) { if (openK !== k) openAfter(k, 0); return; } // the middle frame or its pill plays the show
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) { navigate(href); return; }
    setChosen(true);
    setGoing(true);
    window.setTimeout(() => navigate(href), 950);
  };

  const onTouchStart = (e: React.TouchEvent) => { touchX.current = e.touches[0].clientX; setHold(true); };
  const onTouchEnd = (e: React.TouchEvent) => {
    const x0 = touchX.current;
    touchX.current = null;
    setHold(false);
    if (x0 == null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40 && openK == null) { window.clearTimeout(openT.current); manual(dx < 0 ? 1 : -1); }
  };

  const active = ((i % N) + N) % N;
  const autoAt = useRef(-1e9); // when the strip last changed topic by itself
  useEffect(() => { if (!stopped) autoAt.current = performance.now(); }, [active]); // eslint-disable-line react-hooks/exhaustive-deps
  /* A topic in the list turns the strip, the shortest way, until that topic is in the middle. */
  const goTo = (k: number, e?: React.MouseEvent) => {
    lockHover(e); // the page may scroll the strip under a still mouse
    const d = dist(k);
    setPicked(k);
    setStopped(true);
    setHov(null);
    if (openK === k) return;
    if (openK != null) {
      shut();
      spinT.current.push(window.setTimeout(() => { spin(d); openAfter(k, d); }, CLOSE_MS));
      return;
    }
    spin(d);
    openAfter(k, d);
  };
  /* The ten topics in the list below (one of the eleven is always left out). The list holds
     still while the strip turns, and when a topic is tapped it stays in its place, shown as the
     chosen one. It changes only when the visitor opens the middle topic (see remember). */
  /* The topic just tapped. While the strip turns to it, the list and the caption show only it,
     not each topic the strip passes on the way (which flickered like a short circuit). */
  const [picked, setPicked] = useState<number | null>(null);
  const shown = picked ?? active;
  /* Every topic has its own button (Dec 30, 2026: 10 topics, five each side). */
  const [slots] = useState<number[]>(() => memo?.slots ?? FRAMES.map((_, k) => k));
  /* Once the strip has turned to a tapped topic, the tap is done. */
  useEffect(() => { setPicked((p) => (p === active ? null : p)); }, [active]);
  /* Called as the visitor opens the middle topic: if it is in the list, the topic left out
     takes its place there, and both are kept for when the visitor comes back. */
  function fromStrip(href: string) {
    try { window.sessionStorage.setItem(FROM_STRIP_KEY, href); } catch { /* storage unavailable */ }
  }
  function remember() {
    try { window.sessionStorage.setItem(MEMO_KEY, JSON.stringify({ center: active, slots })); } catch { /* storage unavailable */ }
  }
  const topic = (f: Frame, k: number) => (
    <li key={f.key}>
      <button type="button" className={`fc-topic${k === shown ? " fc-now" : ""}`} aria-pressed={k === shown} onClick={(e) => goTo(k, e)}>{f.title}</button>
    </li>
  );
  /* The lit frame: the one under the mouse, otherwise the middle one. */
  const litK = chosen || hov == null ? (picked ?? active) : hov;
  /* Distance of topic f from the middle, -5..5: the shortest way round (for choosing a turn). */
  const dist = (f: number) => ((((f - i + H) % N) + N) % N) - H;
  /* The positions drawn: u, its topic k and its distance d from the middle. */
  const lo = win ? win.lo : i - H;
  const hi = win ? win.hi : i + HF;
  const cells = Array.from({ length: hi - lo + 1 }, (_, n) => {
    const u = lo + n;
    return { u, k: ((u % N) + N) % N, d: u - i };
  });

  return (
    <div
      ref={root}
      className={`fc-root${going ? " fc-going" : ""}${spinMs ? " fc-spin" : ""}${litNow ? " fc-litnow" : ""}${leaving ? " fc-leaving" : ""}${openK != null ? " fs-has" : ""}`}
      style={{ "--spd": `${spinMs ?? 1000}ms`, ...(spinCurve ? { "--spc": HAS_LINEAR ? settleCss(spinCurve.c) : `cubic-bezier(${SPIN_X1},0,${SPIN_X2},${spinCurve.y2.toFixed(4)})` } : {}) } as React.CSSProperties}
      role="region"
      aria-roledescription="carousel"
      aria-label="Topics"
      onMouseEnter={() => setHold(true)}
      onPointerMove={onMove}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={() => setHold(false)}
    >
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <FilmSlides
        open={openK != null}
        slides={FILM_SLIDES[FRAMES[slideK].key] ?? []}
        title={FRAMES[slideK].title}
        href={FRAMES[slideK].href}
        img={FRAMES[slideK].img}
        srcSet={FRAMES[slideK].srcSet}
        alt={FRAMES[slideK].alt}
        onClose={shut}
        onGo={() => { remember(); fromStrip(FRAMES[slideK].href); }}
      >
      <div ref={view} className="fc-view" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <ul className="fc-track">
          <li ref={back} className="fc-back" aria-hidden="true">
            {BACK.map((st, n) => <span key={n} className="fc-bk" style={st}><i /></span>)}
          </li>
          {cells.map(({ u, k, d }) => {
            const f = FRAMES[k];
            const on = d === 0;
            const gone = Math.abs(d) >= 3;
            const lit = chosen ? on : hov == null ? (spinMs ? (picked != null ? k === picked : on) : on && !settle) : hov === k;
            const th = (d + nudge) * ALPHA;
            return (
              <li key={u} className={`fc-item${on ? " fc-on" : ""}${lit ? " fc-lit" : ""}${gone ? " fc-gone" : ""}`} style={{ "--op": 1, "--ox": (R * Math.sin(th)).toFixed(4), "--oz": (R * (Math.cos(th) - 1)).toFixed(4) } as React.CSSProperties}>
                <span className="fc-link" aria-hidden="true">
                  {Array.from({ length: SLICES }, (_, m) => (
                    <span key={m} className="fc-sl" style={slice(d + nudge, m)}>
                      <span className="fc-frame">
                        <span className="fc-photo">
                          {f.img ? (
                            <img src={f.img} srcSet={f.srcSet} sizes="(max-width: 699px) 62vw, (max-width: 999px) 33vw, 250px" alt="" width={640} height={427} loading={Math.abs(k - START) <= 2 ? "eager" : "lazy"} decoding="async" style={f.pos ? { objectPosition: f.pos } : undefined} />
                          ) : (
                            <span className="fc-ph"><Home strokeWidth={1.4} /></span>
                          )}
                        </span>
                        <span className="fc-num"><b>{24 + k}</b><span>RPP 100</span><b>▷{24 + k}A</b></span>
                      </span>
                    </span>
                  ))}
                </span>
              </li>
            );
          })}
        </ul>
        <div className="fc-hits">
          {cells.map(({ u, k, d }) => {
            const f = FRAMES[k];
            if (Math.abs(d) > 2) return null;
            const a = projected(d - 0.5).x;
            const b = projected(d + 0.5).x;
            return (
              <Link
                key={u}
                to={f.href}
                className="fc-hit"
                data-home-tile={f.key}
                data-no-pulse
                tabIndex={-1}
                aria-hidden="true"
                style={{ "--hl": a.toFixed(4), "--hw": (b - a).toFixed(4) } as React.CSSProperties}
                onClick={(e) => choose(e, k, f.href)}
                onPointerEnter={(e) => enter(e, k)}
                onPointerLeave={(e) => leave(e, k)}
              />
            );
          })}
        </div>
      </div>
      </FilmSlides>
      <div className="fc-under">
        {prompt ? <p className="fc-prompt">{prompt}</p> : null}
        <ul className="fc-list fc-l" aria-label="Topics, first half">
          {slots.slice(0, 5).map((k) => topic(FRAMES[k], k))}
        </ul>
          <div className="fc-capwrap">
            {FRAMES.map((f, k) => {
              const show = k === litK;
              return (
                <Link
                  key={f.key}
                  to={f.href}
                  data-home-tile={f.key}
                  data-no-pulse
                  className={`fc-cap${show ? " fc-show" : ""}${hov == null ? " fc-wait" : ""}`}
                  tabIndex={show ? undefined : -1}
                  aria-hidden={show ? undefined : true}
                  onClick={(e) => choose(e, k, f.href)}
                >
                  <span className="fc-eyebrow" aria-hidden="true">Your topic</span>
                  <span className="fc-title">{f.title}<span className="fc-tarrow" aria-hidden="true" style={{ display: "none" }}><RppArrow size={24} /></span></span>
                </Link>
              );
            })}
          </div>
        <ul className="fc-list fc-r" aria-label="Topics, second half">
          {slots.slice(5).map((k) => topic(FRAMES[k], k))}
        </ul>
      </div>
      <div className="fc-ctl">
        <button type="button" className="fc-arrow fc-prev" aria-label="Move the strip left" onClick={() => manual(1)}><RppArrow size={26} /></button>
        <button type="button" className="fc-arrow fc-next" aria-label="Move the strip right" onClick={() => manual(-1)}><RppArrow size={26} /></button>
      </div>
      <p className="sr-only" aria-live="polite">{stopped ? `${FRAMES[active].title}: ${FRAMES[active].line}` : ""}</p>
    </div>
  );
}
