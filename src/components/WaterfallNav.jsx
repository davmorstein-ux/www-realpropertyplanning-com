import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";

import RppArrow from "@/components/RppArrow";
import logo640 from "@/assets/perf/rpp-logo-v30-640.webp";
import { PRIMARY_NAV } from "@/lib/primaryNav";

/* ONE MENU ON EVERY SCREEN (Nov 1, 2026, David). This drawer used to carry
   its own, older list (attorneys first, then "Real Estate & Professionals",
   "Senior Housing", "Senior Care", "Long-Term Care", "More") that had drifted
   far from the laptop menu: no Helping an Aging Parent, no probate guide, and
   "Find a Professional" pointed at a different page. It now reads the same
   PRIMARY_NAV list as the laptop dropdowns (src/lib/primaryNav.ts), so the
   two cannot drift again. Edit menus there, not here. */
const CATEGORIES = PRIMARY_NAV.filter((entry) => entry.items?.length).map((entry) => ({
  label: entry.lines.join(" "),
  color: entry.color || "#1B3A6B",
  items: entry.items,
}));

/* The section a page belongs to, so the drawer opens on it instead of always
   on the first one. First match wins; falls back to the first section. */
const sectionIndexFor = (pathname) => {
  const path = (pathname || "/").replace(/\/$/, "") || "/";
  const i = CATEGORIES.findIndex((cat) => cat.items.some((item) => item.href.split("#")[0] === path));
  return i; // -1: no section matches (the homepage), so all start closed
};

/* "Start here" (Nov 1, 2026): the homepage's doorways, one tap from the top of
   the drawer on every page, plus Contact. Same pages as the homepage tiles. */
const QUICK_LINKS = [
  { name: "I\u2019m helping a parent", href: "/helping-an-aging-parent" },
  { name: "I\u2019m handling an estate", href: "/estate-probate-inherited-property" },
  { name: "I\u2019m planning ahead", href: "/planning-before-a-crisis" },
  { name: "Get a free step-by-step plan", href: "/my-plan" },
];

/* Two timings, and they ADD UP — the menu lingered for 1500 + 1400 = 2.9
   seconds after the cursor left, which read as the menu being stuck.

   PANEL_HOVER_CLOSE_DELAY is grace time: the gap between the trigger and the
   panel, and the diagonal path a cursor takes to reach a link, both need
   forgiveness or the menu snaps shut mid-reach. That matters more here than on
   most sites, since readers with tremor or imprecise pointing need the slack.
   400ms is the usual comfortable value and still covers an unsteady hand.

   PANEL_FADE_MS is the animation itself. 1400ms is a long time to watch
   something leave; 260ms out reads as responsive without being abrupt. Note
   this constant drives BOTH the in and out animations — a slow, graceful
   entrance is fine, but it is the same number, so keep it short and let the
   easing carry the polish. */
const PANEL_FADE_MS = 260;
const PANEL_HOVER_CLOSE_DELAY = 400;

/* Hamburger bars (Oct 29, 2026 header refresh): three flat navy bars with
   rounded ends, matching the navy search and call rings beside the logo.
   They replace the "etched into the stone" bars of Oct 24, which went with
   the heavier marble. The name is kept so nothing else has to change. */
const CHISELED_BAR = {
  display: "block",
  height: "2.5px",
  width: "100%",
  borderRadius: "2px",
  background: "#1B3A6B",
};

/* WHITE MENU (Dec 10, 2026, David chose it from a mock-up to match the B2
   homepage). Replaced the cream/pink drawer with coloured side stripes, a
   two-column section grid and uppercase labels. Now: white, logo and a large X,
   the four starting points (worded like the homepage tiles), then the six menu
   sections as a list that opens one section at a time, then Get Connected and
   the phone number. Contact is reached through Get Connected (David's call).
   AFH Club's name stays green. Text is 18px or larger. Class names avoid
   card/tile/section/btn/cta. No backticks in this block. */
const CSS = `
  .wf-wrap { position: relative; display: inline-block; z-index: 10001; }
  .wf-trigger { background: transparent; border: none; cursor: pointer; padding: 0; min-width: 48px; min-height: 48px; display: flex; align-items: center; justify-content: center; border-radius: 8px; transition: background 0.2s ease; }
  .wf-trigger:hover { background: rgba(39,36,33,0.08); }

  .wf-overlay { position: fixed; inset: 0; background: rgba(28,25,23,0.35); z-index: 999998; cursor: pointer; }
  .wf-panel {
    position: fixed; top: 0; left: 0; z-index: 999999;
    width: 440px; max-width: 100vw; height: 100vh; height: 100dvh;
    background: #ffffff; display: flex; flex-direction: column; overflow: hidden;
    box-shadow: 0 0 40px rgba(28,25,23,0.18);
    font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; color: #1c1917;
  }
  .wf-panel-entering { animation: wfIn ${PANEL_FADE_MS}ms cubic-bezier(0.22,1,0.36,1) forwards; }
  .wf-panel-exiting { animation: wfOut ${PANEL_FADE_MS}ms cubic-bezier(0.22,1,0.36,1) forwards; }
  @keyframes wfIn { from { opacity: 0; transform: translateX(-24px); } to { opacity: 1; transform: none; } }
  @keyframes wfOut { from { opacity: 1; transform: none; } to { opacity: 0; transform: translateX(-24px); } }

  .wf-top { flex-shrink: 0; display: flex; align-items: center; justify-content: space-between; height: 65px; padding: 0 12px 0 20px; }
  .wf-top img { display: block; width: 168px; height: auto; }
  .wf-panel button.wf-x { width: 48px; height: 48px; display: grid; place-items: center; background: none; border: 0; border-radius: 8px; cursor: pointer; color: #1c1917; padding: 0; }
  .wf-panel button.wf-x svg { width: 26px; height: 26px; }
  .wf-scroll { flex: 1; overflow-y: auto; overscroll-behavior: contain; padding: 6px 20px 32px; }

  .wf-panel button.wf-go { display: flex; width: 100%; align-items: center; justify-content: space-between; gap: 12px; min-height: 58px; padding: 0; background: none; border: 0; cursor: pointer; text-align: left; font-family: inherit; font-size: 23px !important; font-weight: 700; letter-spacing: -0.02em; line-height: 1.2; color: #1c1917; }
  .wf-panel button.wf-go svg { width: 28px; height: 28px; flex: none; color: #8F1A2B; }
  .wf-starts { display: block; }
  .wf-rule { height: 1px; background: #e7e5e4; margin: 14px 0 0; }

  .wf-panel button.wf-sec { display: flex; width: 100%; align-items: center; justify-content: space-between; min-height: 60px; padding: 0; background: none; border: 0; border-bottom: 1px solid #e7e5e4; cursor: pointer; text-align: left; font-family: inherit; font-size: 20px !important; font-weight: 600; color: #1c1917; }
  .wf-panel button.wf-sec svg { width: 20px; height: 20px; flex: none; }
  .wf-panel button.wf-sec.wf-afh { color: #0a5648; }
  .wf-panel button.wf-sec[aria-expanded="true"] { color: #8F1A2B; border-bottom-color: transparent; }
  .wf-panel button.wf-sec.wf-afh[aria-expanded="true"] { color: #0a5648; }
  .wf-links { border-bottom: 1px solid #e7e5e4; padding: 0 0 12px; }
  .wf-panel button.wf-item { display: flex; width: 100%; align-items: center; min-height: 48px; padding: 6px 2px; background: none; border: 0; cursor: pointer; text-align: left; font-family: inherit; font-size: 18px !important; font-weight: 400; line-height: 1.35; color: #44403c; }

  .wf-end { display: flex; flex-direction: column; gap: 10px; margin-top: 28px; }
  .wf-panel button.wf-connect { min-height: 54px; border: 0; border-radius: 999px; background: #8F1A2B; color: #ffffff; font-family: inherit; font-size: 18px !important; font-weight: 600; cursor: pointer; }
  .wf-panel a.wf-call { display: flex; justify-content: center; align-items: center; gap: 10px; min-height: 48px; font-size: 18px; font-weight: 600; color: #1c1917 !important; text-decoration: none !important; }
  .wf-panel a.wf-call svg { width: 20px; height: 20px; }

  .wf-panel :is(button, a):focus-visible { outline: 3px solid #8F1A2B; outline-offset: 2px; border-radius: 8px; }
  @media (hover: hover) {
    .wf-panel button.wf-go:hover, .wf-panel button.wf-sec:hover, .wf-panel button.wf-item:hover { color: #8F1A2B; }
    .wf-panel button.wf-x:hover { background: #f5f5f4; }
    .wf-panel button.wf-connect:hover { background: #741422; }
  }
  @media (max-width: 640px) { .wf-panel { width: 100vw; box-shadow: none; } }
  @media (prefers-reduced-motion: reduce) { .wf-panel { animation: none !important; opacity: 1 !important; } }
`;

const PLUS = (open) => (
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d={open ? "M4 10h12" : "M4 10h12M10 4v12"} />
  </svg>
);

export default function WaterfallNav() {
  const [open, setOpen] = useState(false);
  const [exiting, setExiting] = useState(false);
  /* The one section that is open; -1 = none. */
  const [activeIndex, setActiveIndex] = useState(-1);
  const exitTimerRef = useRef(null);
  const hoverTimerRef = useRef(null);

  const openPanel = () => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
    setExiting(false);
    if (!open) setActiveIndex(sectionIndexFor(typeof window !== "undefined" ? window.location.pathname : "/"));
    setOpen(true);
  };

  const closePanel = () => {
    if (!open || exiting) return;
    setExiting(true);
    exitTimerRef.current = setTimeout(() => {
      setOpen(false);
      setExiting(false);
      setActiveIndex(-1);
    }, PANEL_FADE_MS);
  };

  const cancelClose = () => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
  };

  /* Hover-to-close only where a real mouse hovers (Oct 31, 2026). On touch
     screens a tap counts as a hover, and the overlay that appears under the
     finger then counted as "leaving", so on tablets the menu closed itself
     about a second after opening. Touch users close it with the X, the
     button at the bottom or a tap outside. */
  const canHover = () => typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches;
  const scheduleClose = () => {
    if (!canHover()) return;
    hoverTimerRef.current = setTimeout(closePanel, PANEL_HOVER_CLOSE_DELAY);
  };

  const handleNavigate = (href) => {
    setOpen(false);
    setExiting(false);
    setActiveIndex(-1);
    if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    window.location.href = href;
  };

  /* Freeze the page behind the menu. Without this, a scroll gesture that
     starts inside the panel but reaches the end of its list keeps going and
     scrolls the homepage underneath — so the reader's flick appears to move
     the wrong thing, and on returning the page has wandered.

     Restores the previous value rather than blindly setting "auto", so this
     cannot clobber an overflow rule set elsewhere. The cleanup also runs on
     unmount, which matters because navigating away closes the panel by
     unmounting rather than by animating out. */
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.body.classList.add("wf-menu-open");
    return () => {
      document.body.style.overflow = previous;
      document.body.classList.remove("wf-menu-open");
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") closePanel();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, exiting]);

  useEffect(
    () => () => {
      if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
      if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    },
    [],
  );

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      <div className="wf-wrap" onMouseEnter={openPanel} onMouseLeave={scheduleClose}>
        <button
          className="wf-trigger"
          aria-label="Open navigation menu"
          aria-expanded={open}
          onClick={openPanel}
          title="Menu"
        >
          {/* Hamburger icon only — no MENU text */}
          <span
            style={{
              display: "inline-flex",
              flexDirection: "column",
              justifyContent: "space-between",
              width: "22px",
              height: "16px",
              padding: 0,
              flexShrink: 0,
            }}
          >
            <span
              style={CHISELED_BAR}
            />
            <span
              style={CHISELED_BAR}
            />
            <span
              style={CHISELED_BAR}
            />
          </span>
        </button>
      </div>

      {/* PORTALLED TO document.body — this is load-bearing, not tidiness.

          WaterfallNav renders inside Header, and Header is position:sticky
          with zIndex 50 AND backdropFilter: blur(10px). Either one alone
          creates a stacking context; the panel's z-index 9999 was therefore
          never measured against the page, only against its siblings inside
          the header. The entire menu was effectively pinned at z-index 50, so
          homepage tiles kept painting over the top of it no matter how opaque
          the overlay was made.

          Raising the number would not have fixed it — 999999 inside a capped
          context is still capped. The panel has to leave the header, which is
          what the portal does.

          If this is ever un-portalled, the tiles come straight back. */}
      {open && createPortal(
        <>
          <style dangerouslySetInnerHTML={{ __html: CSS }} />
          <div className="wf-overlay" onClick={closePanel} aria-hidden="true" />
          <div
            className={`wf-panel${exiting ? " wf-panel-exiting" : " wf-panel-entering"}`}
            role="dialog"
            aria-label="Site navigation"
            onMouseEnter={cancelClose}
            onMouseLeave={scheduleClose}
          >
            <div className="wf-top">
              <img src={logo640} alt="Real Property Planning" width={1280} height={264} />
              <button className="wf-x" data-nav-button onClick={closePanel} aria-label="Close menu">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19" /></svg>
              </button>
            </div>
            <div className="wf-scroll">
              <div className="wf-starts" role="group" aria-label="Where to start">
                {QUICK_LINKS.map((item) => (
                  <button key={item.href} data-nav-button className="wf-go" onClick={() => handleNavigate(item.href)}>
                    {item.name}
                    <RppArrow />
                  </button>
                ))}
              </div>
              <div className="wf-rule" />
              {CATEGORIES.map((cat, i) => {
                const isOpen = activeIndex === i;
                return (
                  <div key={cat.label}>
                    <button
                      data-nav-button
                      className={`wf-sec${cat.label === "AFH Club" ? " wf-afh" : ""}`}
                      aria-expanded={isOpen}
                      aria-controls={`wf-links-${i}`}
                      onClick={() => setActiveIndex(isOpen ? -1 : i)}
                    >
                      {cat.label}
                      {PLUS(isOpen)}
                    </button>
                    {isOpen && (
                      <div className="wf-links" id={`wf-links-${i}`}>
                        {cat.items.map((item) => (
                          <button key={item.href} data-nav-button className="wf-item" onClick={() => handleNavigate(item.href)}>
                            {item.name}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
              <div className="wf-end">
                <button className="wf-connect" data-nav-button onClick={() => handleNavigate("/contact?reason=other")}>Get Connected</button>
                <a className="wf-call" href="tel:2069003015" aria-label="Call Real Property Planning at (206) 900-3015">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.7a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.4-1.2a2 2 0 0 1 2.1-.4c.9.3 1.8.5 2.7.6A2 2 0 0 1 22 16.9z" /></svg>
                  (206) 900-3015
                </a>
              </div>
            </div>
          </div>
        </>,
        document.body,
      )}
    </>
  );
}
