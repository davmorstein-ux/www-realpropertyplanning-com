import { useState, useRef, useEffect, type ReactNode } from "react";
import { bioPanelTop, bioTransition, isOverHeadshot } from "@/lib/bioHoverZone";
import { createPortal } from "react-dom";
import ProviderVideoTrigger from "./ProviderVideoTrigger";

/**
 * ProviderHoverPanel
 *
 * Wraps any provider card and adds the hover bio panel that ProviderTile
 * already provides on the nine dedicated provider pages. Extracted so the
 * directory pages (/featured-professionals, /medicare-providers,
 * /mortgage-lenders, /for-divorce-attorneys) can gain the same behavior
 * WITHOUT having to adopt ProviderTile's full tile layout, which is built
 * for wide provider pages and would break the compact directory grids.
 *
 * Behavior is intentionally identical to ProviderTile:
 *   - hover the headshot (plus a small margin) to open; see src/lib/bioHoverZone.ts
 *   - fixed-position centered panel, so it is not constrained by tile width
 *   - closes the instant the pointer leaves the headshot; the panel takes no
 *     pointer events and does not hold it open (Sept 27, 2026)
 *   - renders nothing extra when `bio` is absent, so cards without a bio
 *     degrade cleanly to their normal appearance
 *
 * The overlay is rendered through a portal to document.body. This matters:
 * on the directory pages the entire card is an <a>/<Link>, and a panel
 * rendered inside that anchor would make every word of the bio behave as
 * part of the link (and nest interactive content inside an anchor). The
 * portal lifts it out of the anchor entirely.
 *
 * VIDEO SUPPORT
 * Pass `videoUrl` to add a "Watch introduction" button ON THE TILE, under the
 * wrapped content (it was in the panel body until Sept 27, 2026, but a panel
 * that closes on leaving the headshot cannot hold a button).
 * While that video modal is open, every close path is suppressed — the
 * delayed close timer, the mousemove watcher, and the window mouseleave
 * handler. This is required, not optional: ProviderVideoTrigger lives
 * inside this component's portal, so if the panel unmounted the modal
 * would unmount with it and the video would vanish mid-playback. A portal
 * relocates the DOM node but does not detach it from the React tree.
 *
 * IMPORTANT: the wrapped children must NOT include the card's contact
 * links. Keep the trigger scoped to the presentational top portion, matching
 * ProviderTile, or the panel will open when someone reaches for a phone
 * number.
 */
export interface ProviderHoverPanelProps {
  name: string;
  title?: string;
  company?: string;
  photo?: string;
  photoAlt?: string;
  /** Second person, for paired providers such as Ginny's Girls. */
  photo2?: string;
  photoAlt2?: string;
  name2?: string;
  logo?: string;
  logoAlt?: string;
  bio?: string;
  specialty?: string;
  /**
   * Full YouTube URL for this provider's introduction video.
   * When present, a "Watch introduction" button appears below the bio.
   * When absent, nothing is rendered and the panel is unchanged.
   */
  videoUrl?: string;
  children: ReactNode;
  /** Optional style overrides for the trigger wrapper. */
  style?: React.CSSProperties;
}

export default function ProviderHoverPanel({
  name,
  title,
  company,
  photo,
  photoAlt,
  photo2,
  photoAlt2,
  name2,
  logo,
  logoAlt,
  bio,
  specialty,
  videoUrl,
  children,
  style,
}: ProviderHoverPanelProps) {
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);

  /**
   * Ref rather than state, because the mousemove listener is registered once
   * per hover and would otherwise close over a stale value.
   */
  const videoOpenRef = useRef(false);

  const handleEnter = () => {
    if (!bio) return;
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setHovered(true);
    setTimeout(() => setVisible(true), 10);
  };

  const handleLeave = () => {
    if (!bio) return;
    if (videoOpenRef.current) return;
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
    // Immediate: no delay and no fade-out.
    setVisible(false);
    setHovered(false);
  };

  const handleVideoOpenChange = (isOpen: boolean) => {
    videoOpenRef.current = isOpen;
    if (isOpen) {
      if (closeTimer.current) {
        clearTimeout(closeTimer.current);
        closeTimer.current = null;
      }
    } else {
      // Modal dismissed. The pointer is almost certainly no longer over the
      // panel, so hand control back to the normal delayed-close path.
      handleLeave();
    }
  };

  // Dismissal: while open, watch the pointer anywhere on the page and close the
  // instant it is no longer over the headshot zone (see src/lib/bioHoverZone.ts).
  useEffect(() => {
    if (!hovered || !bio) return;
    const onMove = (e: MouseEvent) => {
      if (videoOpenRef.current) return;
      // Only the headshot (plus a small margin) keeps it open. The panel does not.
      const insideTile = isOverHeadshot(wrapperRef.current, e.clientX, e.clientY);

      if (insideTile) {
        if (closeTimer.current) {
          clearTimeout(closeTimer.current);
          closeTimer.current = null;
        }
      } else {
        handleLeave();
      }
    };
    const onLeaveWindow = () => {
      if (videoOpenRef.current) return;
      handleLeave();
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeaveWindow);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeaveWindow);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hovered, bio]);

  useEffect(
    () => () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    },
    [],
  );

  const panelTop = hovered ? bioPanelTop() : 80;
  const hasTwoPeople = !!(photo2 && name2);

  return (
    <>
      {hovered &&
        bio &&
        typeof document !== "undefined" &&
        createPortal(
          <>
            <div
              style={{
                position: "fixed",
                inset: 0,
                zIndex: 2147483646,
                background: "rgba(10,22,40,0.5)",
                opacity: visible ? 1 : 0,
                transition: visible ? bioTransition(["opacity"]) : "none",
                pointerEvents: "none",
              }}
            />
            <div
              ref={overlayRef}
              className="rpp-provider-bio-scroll"
              role="dialog"
              aria-label={`About ${name}`}
              style={{
                position: "fixed",
                top: panelTop,
                left: "50%",
                transform: visible ? "translateX(-50%) scale(1)" : "translateX(-50%) scale(0.97)",
                zIndex: 2147483647,
                background: "#fff",
                borderRadius: 8,
                maxWidth: 1000,
                width: "92vw",
                maxHeight: `calc(100vh - ${panelTop + 24}px)`,
                overflowY: "auto",
                boxShadow: "0 24px 80px rgba(10,22,40,0.5)",
                opacity: visible ? 1 : 0,
                filter: visible ? "blur(0px)" : "blur(8px)",
                transition:
                  visible ? bioTransition(["opacity", "transform", "filter"]) : "none",
                pointerEvents: "none",
              }}
            >
              {/* Panel header */}
              <div
                className="rpp-dark-surface"
                style={{
                  background: "#142c52",
                  padding: "20px 24px",
                  borderRadius: "8px 8px 0 0",
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                }}
              >
                <div style={{ display: "flex", gap: 12, flexShrink: 0 }}>
                  {photo && (
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                      <img
                        src={photo}
                        alt={photoAlt || name}
                        style={{
                          width: 64,
                          height: 64,
                          borderRadius: "50%",
                          objectFit: "cover",
                          border: "2px solid #6b84ad",
                        }}
                        decoding="async"
                      />
                      {hasTwoPeople && (
                        <span
                          style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 16, color: "rgba(255,255,255,0.7)" }}
                        >
                          {name}
                        </span>
                      )}
                    </div>
                  )}
                  {hasTwoPeople && photo2 && (
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                      <img
                        src={photo2}
                        alt={photoAlt2 || name2}
                        style={{
                          width: 64,
                          height: 64,
                          borderRadius: "50%",
                          objectFit: "cover",
                          border: "2px solid #6b84ad",
                        }}
                        decoding="async"
                      />
                      <span
                        style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 16, color: "rgba(255,255,255,0.7)" }}
                      >
                        {name2}
                      </span>
                    </div>
                  )}
                </div>

                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontFamily: "'DM Sans', 'DM Sans Fallback', system-ui, sans-serif",
                      fontSize: 18,
                      fontWeight: 700,
                      color: "#fff",
                      marginBottom: 3,
                    }}
                  >
                    {name}
                  </div>
                  {name2 && (
                    <div
                      style={{
                        fontFamily: "'DM Sans', 'DM Sans Fallback', system-ui, sans-serif",
                        fontSize: 18,
                        fontWeight: 700,
                        color: "#fff",
                        marginBottom: 3,
                      }}
                    >
                      {name2}
                    </div>
                  )}
                  {title && (
                    <div
                      style={{
                        fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif",
                        fontSize: 17,
                        letterSpacing: "0.12em",
                        color: "#c9d6ea",
                        textTransform: "uppercase",
                      }}
                    >
                      {title}
                    </div>
                  )}
                  {company && (
                    <div
                      style={{
                        fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif",
                        fontSize: 17,
                        color: "rgba(255,255,255,0.65)",
                        marginTop: 2,
                      }}
                    >
                      {company}
                    </div>
                  )}
                </div>

                {/*
                White chip behind the logo. Several partner logos are dark
                burgundy on transparent (ALLSTAR Financial Insurance in
                particular), which is invisible against the #142c52 header.
                The chip guarantees contrast for every logo regardless of its
                own colors, so no per-provider special-casing is needed.
              */}
                {logo && (
                  <div
                    style={{
                      background: "#fff",
                      borderRadius: 6,
                      padding: "8px 12px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      maxWidth: 200,
                    }}
                  >
                    <img
                      src={logo}
                      alt={logoAlt || company || ""}
                      style={{
                        height: 40,
                        width: "auto",
                        maxWidth: "100%",
                        objectFit: "contain",
                        display: "block",
                      }}
                      decoding="async"
                    />
                  </div>
                )}
              </div>

              {/* Panel body */}
              <div style={{ padding: "20px 24px" }}>
                {/*
                Bios are authored with blank lines between paragraphs. Rendering
                them with whiteSpace: "pre-line" turned each blank line into a
                full empty line box (~25px at this line-height) that could not be
                tuned. Splitting into real <p> elements gives exact control over
                the gap and lets assistive technology announce paragraph
                boundaries instead of one undifferentiated block of text.
              */}
                <div style={{ marginBottom: specialty || videoUrl ? 16 : 0 }}>
                  {bio
                    .split(/\n\s*\n/)
                    .map((para) => para.trim())
                    .filter(Boolean)
                    .map((para, i, arr) => (
                      <p
                        key={i}
                        style={{
                          fontFamily: "'DM Sans', 'DM Sans Fallback', system-ui, sans-serif",
                          fontSize: 17,
                          color: "#1c1917",
                          lineHeight: 1.6,
                          margin: 0,
                          marginBottom: i === arr.length - 1 ? 0 : 10,
                          whiteSpace: "pre-line",
                        }}
                      >
                        {para}
                      </p>
                    ))}
                </div>
                {specialty && (
                  <div
                    style={{
                      padding: "12px 14px",
                      background: "#f7f4ef",
                      borderLeft: "3px solid #1B3A6B",
                      borderRadius: "0 4px 4px 0",
                      marginBottom: 0,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif",
                        fontSize: 16,
                        fontWeight: 700,
                        letterSpacing: "0.18em",
                        textTransform: "uppercase",
                        color: "#1B3A6B",
                        marginBottom: 5,
                      }}
                    >
                      Specialties
                    </div>
                    <div style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', system-ui, sans-serif", fontSize: 17, color: "#1c1917", lineHeight: 1.6 }}>
                      {specialty}
                    </div>
                  </div>
                )}

              </div>
            </div>
          </>,
          document.body,
        )}

      {/* Hover trigger — wrap ONLY the presentational top portion of a card */}
      <div
        ref={wrapperRef}
        onMouseMove={(e) => {
          if (!bio) return;
          const over = isOverHeadshot(wrapperRef.current, e.clientX, e.clientY);
          e.currentTarget.style.cursor = over ? "pointer" : "";
          if (over) handleEnter();
        }}
        onMouseLeave={handleLeave}
        style={{
          position: "relative",
          width: "100%",
          ...style,
        }}
      >
        {children}
        {/* On the tile, not in the bio: the bio closes the instant the pointer leaves the
            headshot, so a button inside it could never be reached (Sept 27, 2026). The card
            is often an <a>, so the trigger renders as a button that stops the card's link. */}
        {videoUrl && (
          <div style={{ marginTop: 4, marginBottom: 12 }}>
            <ProviderVideoTrigger
              videoUrl={videoUrl}
              providerName={name}
              providerRole={[title, company].filter(Boolean).join(", ")}
              onOpenChange={handleVideoOpenChange}
              insideLink
              label="Watch introduction"
            />
          </div>
        )}
      </div>
    </>
  );
}
