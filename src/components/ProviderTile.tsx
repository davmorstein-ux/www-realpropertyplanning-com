import { useState, useRef, useEffect } from "react";
import { bioPanelTop, bioTransition, isOverHeadshot } from "@/lib/bioHoverZone";
import { trackProviderClick, withReferralParams } from "@/lib/providerTracking";

interface ProviderTileProps {
  name: string;
  title: string;
  company: string;
  photo?: string;
  photoAlt?: string;
  photo2?: string;
  photoAlt2?: string;
  name2?: string;
  title2?: string;
  logo?: string;
  logoAlt?: string;
  phone?: string;
  phone2?: string;
  email?: string;
  email2?: string;
  website: string;
  emailHref?: string;
  bio?: string;
  specialty?: string;
  /** Headshot ring color. AFH Club pages pass AFH_HEADSHOT_RING (owner, Sept 30, 2026). */
  ringColor?: string;
}

export default function ProviderTile({
  name,
  title,
  company,
  photo,
  photoAlt,
  ringColor,
  photo2,
  photoAlt2,
  name2,
  title2,
  logo,
  logoAlt,
  phone,
  phone2,
  email,
  email2,
  website,
  emailHref,
  bio,
  specialty,
}: ProviderTileProps) {
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);

  const handleEnter = () => {
    if (!bio) return;
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setHovered(true);
    setTimeout(() => setVisible(true), 10);
  };
  const handleLeave = () => {
    if (!bio) return;
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
    // Immediate: no delay and no fade-out.
    setVisible(false);
    setHovered(false);
  };

  // Dismissal: while open, watch the pointer anywhere on the page and close the
  // instant it is no longer over the headshot zone (see src/lib/bioHoverZone.ts).
  useEffect(() => {
    if (!hovered || !bio) return;
    const onMove = (e: MouseEvent) => {
      // Only the headshot (plus a small margin) keeps it open. The panel does not.
      const insideTile = isOverHeadshot(wrapperRef.current, e.clientX, e.clientY);

      if (insideTile) {
        // Pointer is safely inside one of the two zones — cancel any close
        // timer that was armed while briefly passing through the gap
        // between them, so it doesn't fire late and close the panel out
        // from under the user after they've already reached it.
        if (closeTimer.current) {
          clearTimeout(closeTimer.current);
          closeTimer.current = null;
        }
      } else {
        handleLeave();
      }
    };
    const onLeaveWindow = () => handleLeave();
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeaveWindow);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeaveWindow);
    };
  }, [hovered, bio]);

  const panelTop = hovered ? bioPanelTop() : 80;
  const hasTwoPeople = !!(photo2 && name2);

  return (
    <div
      style={{
        position: "relative",
        background: "#fff",
        borderRadius: 8,
        boxShadow: hovered ? "0 8px 32px rgba(10,22,40,0.14)" : "0 4px 20px rgba(10,22,40,0.08)",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        padding: "24px 24px 20px",
        transition: "box-shadow 0.3s ease",
      }}
    >
      {/* Bio overlay */}
      {hovered && bio && (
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
            {/* Modal header */}
            <div
              className="rpp-dark-surface"
              style={{
                background: "var(--rpp-accent-dark, #142c52)",
                padding: "20px 24px",
                borderRadius: "8px 8px 0 0",
                display: "flex",
                alignItems: "center",
                gap: 16,
              }}
            >
              {/* Photos */}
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
                        border: ringColor ? `3px solid ${ringColor}` : "2px solid #6b84ad",
                      }}
                      sizes="100vw"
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
                        border: ringColor ? `3px solid ${ringColor}` : "2px solid #6b84ad",
                      }}
                      sizes="100vw"
                      decoding="async"
                    />
                    <span style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 16, color: "rgba(255,255,255,0.7)" }}>
                      {name2}
                    </span>
                  </div>
                )}
              </div>

              {/* Name / title */}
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
              </div>

              {logo && (
                <img
                  src={logo}
                  alt={logoAlt || company}
                  style={{ height: 40, width: "auto", objectFit: "contain", flexShrink: 0 }}
                  sizes="100vw"
                  decoding="async"
                />
              )}
            </div>

            {/* Modal body */}
            <div style={{ padding: "20px 24px" }}>
              <p
                style={{
                  fontFamily: "'DM Sans', 'DM Sans Fallback', system-ui, sans-serif",
                  fontSize: 17,
                  color: "#1c1917",
                  lineHeight: 1.75,
                  marginBottom: specialty ? 16 : 0,
                }}
              >
                {bio}
              </p>
              {specialty && (
                <div
                  style={{
                    padding: "12px 14px",
                    background: "#f7f4ef",
                    borderLeft: "3px solid var(--rpp-accent, #1B3A6B)",
                    borderRadius: "0 4px 4px 0",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif",
                      fontSize: 16,
                      fontWeight: 700,
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: "var(--rpp-accent, #1B3A6B)",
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
        </>
      )}

      {/* Top portion — hover trigger scoped to here only, not the contact section below */}
      <div
        ref={wrapperRef}
        onMouseMove={(e) => {
          if (!bio) return;
          const over = isOverHeadshot(wrapperRef.current, e.clientX, e.clientY);
          e.currentTarget.style.cursor = over ? "pointer" : "";
          if (over) handleEnter();
        }}
        onMouseLeave={handleLeave}
        className="marquee-hover"
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          width: "100%",
        }}
      >
        {/* Tile: logo */}
        {logo && (
          <div
            style={{
              minHeight: 80,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 16,
              width: "100%",
            }}
          >
            <img
              src={logo}
              alt={logoAlt || company}
              style={{ height: 88, width: "auto", objectFit: "contain" }}
              loading="lazy"
              sizes="100vw"
              decoding="async"
            />
          </div>
        )}

        {/* Tile: photo(s) */}
        {hasTwoPeople ? (
          <div
            style={{
              minHeight: 200,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              marginBottom: 12,
              width: "100%",
            }}
          >
            <div style={{ display: "flex", justifyContent: "center", gap: 16 }}>
              {photo && (
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                  <img
                    src={photo}
                    alt={photoAlt || name}
                    style={{
                      width: 100,
                      height: 100,
                      borderRadius: "50%",
                      objectFit: "cover",
                      border: ringColor ? `3px solid ${ringColor}` : hovered ? "3px solid #6b84ad" : "2px solid #dfc9cb",
                      transform: hovered ? "scale(1.05)" : "scale(1)",
                      transition: "transform 0.3s ease, border-color 0.3s ease",
                    }}
                    loading="lazy"
                    sizes="100vw"
                    decoding="async"
                  />
                  <div style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', system-ui, sans-serif", fontSize: 17, fontWeight: 700, color: "var(--rpp-accent-dark, #142c52)" }}>
                    {name}
                  </div>
                  <div style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 16, color: "#1c1917" }}>{title}</div>
                </div>
              )}
              {photo2 && (
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                  <img
                    src={photo2}
                    alt={photoAlt2 || name2}
                    style={{
                      width: 100,
                      height: 100,
                      borderRadius: "50%",
                      objectFit: "cover",
                      border: ringColor ? `3px solid ${ringColor}` : hovered ? "3px solid #6b84ad" : "2px solid #dfc9cb",
                      transform: hovered ? "scale(1.05)" : "scale(1)",
                      transition: "transform 0.3s ease, border-color 0.3s ease",
                    }}
                    loading="lazy"
                    sizes="100vw"
                    decoding="async"
                  />
                  <div style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', system-ui, sans-serif", fontSize: 17, fontWeight: 700, color: "var(--rpp-accent-dark, #142c52)" }}>
                    {name2}
                  </div>
                  <div style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 16, color: "#1c1917" }}>{title2}</div>
                </div>
              )}
            </div>
          </div>
        ) : (
          photo && (
            <div
              style={{
                height: 120,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 12,
                width: "100%",
              }}
            >
              <img
                src={photo}
                alt={photoAlt || name}
                style={{
                  width: 112,
                  height: 112,
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: ringColor ? `3px solid ${ringColor}` : hovered ? "3px solid #6b84ad" : "2px solid #dfc9cb",
                  transform: hovered ? "scale(1.05)" : "scale(1)",
                  transition: "transform 0.3s ease, border-color 0.3s ease",
                }}
                loading="lazy"
                sizes="100vw"
                decoding="async"
              />
            </div>
          )
        )}

        {/* Tile: name/title/company — only shown for single-person tiles */}
        {!hasTwoPeople && (
          <>
            <div
              style={{
                minHeight: 60,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 2,
                width: "100%",
              }}
            >
              <div style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', system-ui, sans-serif", fontSize: 18, fontWeight: 700, color: "var(--rpp-accent-dark, #142c52)" }}>
                {name}
              </div>
              {name2 && (
                <div
                  style={{
                    fontFamily: "'DM Sans', 'DM Sans Fallback', system-ui, sans-serif",
                    fontSize: 18,
                    fontWeight: 700,
                    color: "var(--rpp-accent-dark, #142c52)",
                    marginBottom: 4,
                  }}
                >
                  {name2}
                </div>
              )}
            </div>
            <div
              style={{
                minHeight: 48,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 2,
                width: "100%",
              }}
            >
              <div style={{ fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 17, color: "#1c1917" }}>{title}</div>
            </div>
          </>
        )}

        <div
          style={{
            minHeight: 32,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 10,
            width: "100%",
          }}
        >
          <div
            style={{
              fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif",
              fontSize: 17,
              fontWeight: 700,
              color: "var(--rpp-accent-dark, #142c52)",
            }}
          >
            {company}
          </div>
        </div>

        {specialty && (
          <div
            style={{
              minHeight: 100,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 8,
              width: "100%",
            }}
          >
            <div
              style={{
                fontFamily: "'DM Sans', 'DM Sans Fallback', system-ui, sans-serif",
                fontSize: 17,
                color: "#1c1917",
                fontStyle: "italic",
                lineHeight: 1.5,
              }}
            >
              {specialty}
            </div>
          </div>
        )}
      </div>

      {/* Contact section */}
      <div
        style={{
          marginTop: "auto",
          paddingTop: 16,
          borderTop: "1px solid #dfc9cb",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: 6,
          alignItems: "center",
        }}
      >
        {phone && (
          <a
            href={`tel:${phone.replace(/\D/g, "")}`}
            data-provider-tracked=""
            onClick={(e) => {
              e.stopPropagation();
              trackProviderClick({ provider: name, company, kind: "phone" });
            }}
            style={{ fontSize: 17, color: "var(--rpp-accent, #1B3A6B)", textDecoration: "none", fontWeight: 600 }}
          >
            {phone}
          </a>
        )}
        {phone2 && (
          <a
            href={`tel:${phone2.replace(/\D/g, "")}`}
            data-provider-tracked=""
            onClick={(e) => {
              e.stopPropagation();
              trackProviderClick({ provider: name2 || name, company, kind: "phone" });
            }}
            style={{ fontSize: 17, color: "var(--rpp-accent, #1B3A6B)", textDecoration: "none", fontWeight: 600 }}
          >
            {phone2}
          </a>
        )}
        {email && (
          <a
            href={emailHref || `mailto:${email}`}
            data-provider-tracked=""
            onClick={(e) => {
              e.stopPropagation();
              trackProviderClick({ provider: name, company, kind: "email" });
            }}
            style={{ fontSize: 17, color: "var(--rpp-accent, #1B3A6B)", textDecoration: "none", overflowWrap: "anywhere", maxWidth: "100%" }}
          >
            {email}
          </a>
        )}
        {email2 && (
          <a
            href={`mailto:${email2}`}
            data-provider-tracked=""
            onClick={(e) => {
              e.stopPropagation();
              trackProviderClick({ provider: name2 || name, company, kind: "email" });
            }}
            style={{ fontSize: 17, color: "var(--rpp-accent, #1B3A6B)", textDecoration: "none", overflowWrap: "anywhere", maxWidth: "100%" }}
          >
            {email2}
          </a>
        )}
        <a
          /* withReferralParams tags the outbound URL so the professional sees
             realpropertyplanning.com as a referral source in THEIR analytics.
             The visible text stays the bare domain — the parameters are for
             their reporting, not for reading. */
          href={withReferralParams(website)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => {
            e.stopPropagation();
            trackProviderClick({ provider: name, company, kind: "website" });
          }}
          style={{ fontSize: 17, color: "var(--rpp-accent, #1B3A6B)", textDecoration: "none" }}
        >
          {website.replace(/^https?:\/\//, "")}
        </a>
        <a
          href={withReferralParams(website)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => {
            e.stopPropagation();
            trackProviderClick({ provider: name, company, kind: "website" });
          }}
          className="gold-cta"
          style={{ marginTop: 8 }}
        >
          Learn More
        </a>
      </div>
    </div>
  );
}
