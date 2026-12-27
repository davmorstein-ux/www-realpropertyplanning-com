import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { sectionStripFor, stripInHeader, type BandPhoto, type SectionStrip as Strip } from "@/lib/sectionStrip";
import { setFetchPriority } from "@/lib/imgPriority";
import estateBand from "@/assets/section-bands/estate-band.webp";
import estateBandMobile from "@/assets/section-bands/estate-band-mobile.webp";
import seniorBand from "@/assets/section-bands/senior-band.webp";
import seniorBandMobile from "@/assets/section-bands/senior-band-mobile.webp";
import professionalBand from "@/assets/section-bands/professional-band.webp";
import professionalBandMobile from "@/assets/section-bands/professional-band-mobile.webp";
import guidesBand from "@/assets/section-bands/guides-band.webp";
import guidesBandMobile from "@/assets/section-bands/guides-band-mobile.webp";

/**
 * Section photo band + section tabs. Rules, labels and the owner's decisions:
 * src/lib/sectionStrip.ts.
 *
 * Two places draw them:
 * - HeroBandTitle (most strip pages): the photo band WITH the page's h1 on it,
 *   then the tabs. It replaces the dark title band on those pages.
 * - Header.tsx, via the default export below, only on CUSTOM_HEADER_ROUTES:
 *   the photo band without a title, then the tabs, above the page's own header.
 *
 * Computers: photo 150px tall, title over a soft cream glow on the left, 25%
 * cream fade over the whole photo. Phones: photo 130px tall (its own crop), the
 * title sits under the photo on cream, the tabs scroll sideways with a fade +
 * chevron on the right and the current tab scrolled into view.
 *
 * index.css traps avoided: class prefixes rppbd- / rpptb- hold none of the
 * btn/cta/card/tile/section substrings; tab links carry .no-underline (main a
 * is underlined sitewide) and are listed in PULSE_TARGETS so every tab pulses
 * (Dec 26, 2026); the nav is a div with role="navigation"
 * because <nav> is styled as the site header; no uppercase/letter-spacing
 * (forced to 14px eyebrow text). The h1 uses its own class, not
 * rpp-hero-band-text, so the white band-title rules do not repaint it.
 */
const INK = "#292524"; // warm charcoal, matches the homepage headline
const DOOR = "#B0352A"; // brick-red front-door colour (brand)
const CREAM = "250,248,244";

const PHOTOS: Record<BandPhoto, { desktop: string; mobile: string }> = {
  estate: { desktop: estateBand, mobile: estateBandMobile },
  senior: { desktop: seniorBand, mobile: seniorBandMobile },
  professional: { desktop: professionalBand, mobile: professionalBandMobile },
  guides: { desktop: guidesBand, mobile: guidesBandMobile },
};

const CSS = `
.rppbd { position: relative; background: #faf8f4; }
.rppbd .rppbd-photo { position: relative; height: 150px; overflow: hidden; }
.rppbd .rppbd-photo img { display: block; width: 100%; height: 150px; object-fit: cover; object-position: center; }
.rppbd .rppbd-fade { position: absolute; inset: 0; background: rgba(${CREAM},0.25); pointer-events: none; }
.rppbd .rppbd-glow { position: absolute; top: 0; bottom: 0; left: 0; width: 62%; pointer-events: none;
  background: linear-gradient(to right, rgba(${CREAM},0.88) 0%, rgba(${CREAM},0.7) 45%, rgba(${CREAM},0) 100%); }
.rppbd .rppbd-head { position: absolute; top: 0; bottom: 0; left: 0; display: flex; align-items: center; padding: 0 56px; max-width: 58%; box-sizing: border-box; }
html body .rppbd h1.rppbd-title.rppbd-title, html body .rppbd .rppbd-title.rppbd-title {
  margin: 0 !important; padding: 0 !important; color: ${INK} !important; background: none !important;
  font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif !important; font-weight: 700 !important;
  font-size: clamp(30px, 3.2vw, 42px) !important; line-height: 1.1 !important; letter-spacing: 0 !important;
  text-transform: none !important; text-align: left !important; }
@media (max-width: 767px) {
  .rppbd .rppbd-photo, .rppbd .rppbd-photo img { height: 130px; }
  .rppbd .rppbd-glow { display: none; }
  .rppbd .rppbd-head { position: static; max-width: none; padding: 16px 16px 14px; }
  html body .rppbd h1.rppbd-title.rppbd-title, html body .rppbd .rppbd-title.rppbd-title { font-size: 30px !important; line-height: 1.15 !important; }
}
.rpptb { background: #ffffff; border-bottom: 1px solid #e2dccf; border-top: 1px solid #e2dccf; position: relative; }
.rpptb .rpptb-in { display: flex; flex-wrap: wrap; justify-content: center; column-gap: 28px; padding: 0 24px; }
html body .rpptb a.rpptb-link.no-underline { display: inline-flex !important; align-items: center; min-height: 52px; box-sizing: border-box; padding: 3px 2px 0 !important;
  border-bottom: 3px solid transparent; color: ${INK} !important; background: none !important; text-decoration: none !important;
  font-family: 'DM Sans', 'DM Sans Fallback', sans-serif !important; font-size: 16px !important; font-weight: 600 !important; line-height: 1.2 !important; white-space: nowrap; }
html body .rpptb a.rpptb-link.no-underline[aria-current="page"] { color: ${DOOR} !important; font-weight: 700 !important; border-bottom-color: ${DOOR}; }
@media (hover: hover) { html body .rpptb a.rpptb-link.no-underline:not([aria-current="page"]):hover { color: ${DOOR} !important; } }
html body .rpptb a.rpptb-link:focus-visible { outline: 3px solid ${INK}; outline-offset: 2px; }
.rpptb .rpptb-more, .rpptb .rpptb-list { display: none; }
/* Phones (Dec 27, 2026, David: "the only way to know they are there is by swiping"):
   no sideways scroll. The current tab first, then the tabs that fit, then a "More" button
   that opens the full list. */
@media (max-width: 767px) {
  .rpptb .rpptb-in { flex-wrap: nowrap; justify-content: flex-start; align-items: center; column-gap: 20px; overflow: hidden; padding: 0 12px 0 16px; }
  html body .rpptb a.rpptb-link.no-underline { flex: 0 0 auto; }
  html body .rpptb a.rpptb-link.no-underline[aria-current="page"] { order: -1; }
  html body .rpptb a.rpptb-link.no-underline.rpptb-off { display: none !important; }
  html body .rpptb .rpptb-measure a.rpptb-link.no-underline.rpptb-off { display: inline-flex !important; }
  html body .rpptb button.rpptb-more { display: inline-flex !important; align-items: center; gap: 6px; flex: 0 0 auto; margin-left: auto !important;
    min-height: 36px; padding: 0 12px 0 14px !important; border: 1.5px solid ${INK} !important; border-radius: 999px !important; background: #ffffff !important;
    color: ${INK} !important; font-family: 'DM Sans', 'DM Sans Fallback', sans-serif !important; font-size: 15px !important; font-weight: 700 !important;
    line-height: 1 !important; cursor: pointer; box-shadow: none !important; white-space: nowrap; }
  html body .rpptb button.rpptb-more.rpptb-allfit { display: none !important; }
  html body .rpptb button.rpptb-more[aria-expanded="true"] { background: ${INK} !important; color: #ffffff !important; }
  html body .rpptb button.rpptb-more svg { transition: transform .2s ease; }
  html body .rpptb button.rpptb-more[aria-expanded="true"] svg { transform: rotate(180deg); }
  .rpptb .rpptb-list.rpptb-open { display: block; position: absolute; left: 0; right: 0; top: 100%; z-index: 40; background: #ffffff;
    border-bottom: 1px solid #e2dccf; box-shadow: 0 14px 28px rgba(41,37,36,0.14); padding: 6px 0 10px; }
  html body .rpptb .rpptb-list a.rpptb-mlink.no-underline { display: flex !important; align-items: center; justify-content: space-between; min-height: 50px; padding: 0 20px !important;
    color: ${INK} !important; background: none !important; text-decoration: none !important; border-bottom: 1px solid #f0ebe1;
    font-family: 'DM Sans', 'DM Sans Fallback', sans-serif !important; font-size: 17px !important; font-weight: 600 !important; line-height: 1.25 !important; }
  html body .rpptb .rpptb-list a.rpptb-mlink.no-underline:last-child { border-bottom: 0; }
  html body .rpptb .rpptb-list a.rpptb-mlink.no-underline[aria-current="page"] { color: ${DOOR} !important; font-weight: 700 !important; box-shadow: inset 4px 0 0 ${DOOR}; }
  html body .rpptb .rpptb-list span.rpptb-here { font-size: 13px !important; font-weight: 600 !important; color: ${DOOR} !important; }
}
`;

/** The photo band. With `title`, the page title sits on it (computers) or under it (phones). */
export function SectionBand({ photo, title }: { photo: BandPhoto; title?: ReactNode }) {
  const src = PHOTOS[photo];
  return (
    <div className="rppbd" data-nosnippet={title ? undefined : "true"}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="rppbd-photo">
        <picture>
          <source media="(max-width: 767px)" srcSet={src.mobile} width={1170} height={390} />
          <img ref={setFetchPriority("high")} src={src.desktop} alt="" width={1920} height={225} decoding="async" />
        </picture>
        <div className="rppbd-fade" aria-hidden="true" />
        {title && <div className="rppbd-glow" aria-hidden="true" />}
      </div>
      {title && <div className="rppbd-head">{title}</div>}
    </div>
  );
}

/** The topic tabs: every page in the same dropdown, the current one in brick red.
    Always drawn straight after SectionBand, whose <style> block styles both. */
export function SectionTabs({ strip }: { strip: Strip }) {
  const { pathname } = useLocation();
  const box = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const more = useRef<HTMLButtonElement>(null);
  /* Phones: how many tabs besides the current one fit before the More button.
     Starts at 2 (what the first paint shows), then measured. Computers show every tab. */
  const [fit, setFit] = useState(2);
  const [open, setOpen] = useState(false);
  const others = strip.links.filter((l) => !l.current);
  const useIso = typeof window !== "undefined" ? useLayoutEffect : useEffect;

  useIso(() => {
    const el = row.current;
    if (!el) return;
    const measure = () => {
      if (!window.matchMedia("(max-width: 767px)").matches) return;
      const links = [...el.querySelectorAll<HTMLAnchorElement>("a.rpptb-link")];
      // Measure every tab's natural width with all of them shown (a class on the row
      // only, so React's own classes on the tabs are never touched).
      el.classList.add("rpptb-measure");
      const gap = 20;
      const cs = getComputedStyle(el);
      let room = el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) - (more.current?.offsetWidth ?? 90) - gap;
      const cur = links.find((a) => a.getAttribute("aria-current") === "page");
      if (cur) room -= cur.offsetWidth + gap;
      let n = 0;
      for (const a of links) {
        if (a === cur) continue;
        if (a.offsetWidth > room) break;
        room -= a.offsetWidth + gap;
        n += 1;
      }
      el.classList.remove("rpptb-measure");
      el.scrollLeft = 0;
      setFit(n);
    };
    measure();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    ro?.observe(el);
    document.fonts?.ready.then(measure).catch(() => undefined);
    return () => ro?.disconnect();
  }, [pathname, strip.links.length]);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const away = (e: Event) => {
      if (box.current && !box.current.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        more.current?.focus();
      }
    };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  const shownOthers = new Set(others.slice(0, fit).map((l) => l.href));
  const listId = `rpptb-list-${strip.heading.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`;
  return (
    <div className="rpptb" role="navigation" aria-label={`More in ${strip.heading}`} data-nosnippet="true" ref={box}>
      <div className="rpptb-in" ref={row}>
        {strip.links.map((l) => (
          <Link
            key={l.href}
            to={l.href}
            className={`rpptb-link no-underline${l.current || shownOthers.has(l.href) ? "" : " rpptb-off"}`}
            aria-current={l.current ? "page" : undefined}
          >
            {l.label}
          </Link>
        ))}
        <button
          type="button"
          ref={more}
          className={`rpptb-more${fit >= others.length ? " rpptb-allfit" : ""}`}
          aria-expanded={open}
          aria-controls={listId}
          onClick={() => {
            setOpen((v) => !v);
            if (row.current) row.current.scrollLeft = 0;
          }}
        >
          More
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
      </div>
      <div id={listId} className={`rpptb-list${open ? " rpptb-open" : ""}`}>
        {strip.links.map((l) => (
          <Link key={l.href} to={l.href} className="rpptb-mlink no-underline" aria-current={l.current ? "page" : undefined}>
            {l.label}
            {l.current && <span className="rpptb-here">You are here</span>}
          </Link>
        ))}
      </div>
    </div>
  );
}

/** Header version: only on custom-header strip pages (photo band without a title, then tabs). */
export default function SectionStrip() {
  const { pathname } = useLocation();
  const strip = sectionStripFor(pathname);
  if (!strip || !stripInHeader(pathname)) return null;
  return (
    <>
      <SectionBand photo={strip.photo} />
      <SectionTabs strip={strip} />
    </>
  );
}
