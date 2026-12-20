import { Link, useLocation } from "react-router-dom";
import { GUIDE_LIBRARY } from "@/data/guideLibrary";
import { HOME_CALCULATORS, FAMILY_EXTRA_CALCULATORS, FAMILY_CALCULATOR_HREFS } from "@/data/calculatorIndex";

/**
 * "Did this help?" line (Dec 20, 2026, David's request after the ChatGPT
 * audit): asks for a testimonial at the moment someone has just been helped,
 * instead of leaving /share-your-experience reachable only from the About
 * menu, the footer and the bottom of /testimonials.
 *
 * Rendered by <Footer> just above the footer, so it reaches every page without
 * each page having to include it. Shows ONLY on:
 *   - the family-side guides listed in src/data/guideLibrary.ts, and
 *   - the family-side calculators in src/data/calculatorIndex.ts
 *     (home, cost of care and the AFH cost lookup on the family side).
 * Never on AFH Club pages: those are for owners/buyers and stay green-only.
 * Add or remove a page by editing those two data files, not this component.
 *
 * The link carries ?from=<page> so the submission says which page helped.
 * Style follows the Dec 15 rule: navy pill with an arrow, white page, thin
 * neutral line.
 */
const HELPED_PATHS = new Set<string>([
  ...GUIDE_LIBRARY.flatMap((g) => [...g.pieces.map((p) => p.href), ...(g.landing ? [g.landing.href] : [])]),
  ...HOME_CALCULATORS.map((c) => c.href),
  ...FAMILY_EXTRA_CALCULATORS.map((c) => c.href),
  ...FAMILY_CALCULATOR_HREFS,
  "/cost-of-care-calculator",
]);

/** Strip a trailing slash and a two-letter locale prefix (/es/...). */
export const helpedKey = (pathname: string): string => {
  let p = pathname.replace(/\/+$/, "") || "/";
  const m = p.match(/^\/[a-z]{2}(\/.*)$/);
  if (m && HELPED_PATHS.has(m[1])) p = m[1];
  return p;
};

export const showsHelpedPrompt = (pathname: string): boolean => {
  const p = helpedKey(pathname);
  return !p.startsWith("/afh-club") && HELPED_PATHS.has(p);
};

const HelpedPrompt = () => {
  const { pathname } = useLocation();
  if (!showsHelpedPrompt(pathname)) return null;
  const from = encodeURIComponent(helpedKey(pathname));
  return (
    <section
      aria-label="Share your experience"
      style={{
        background: "#ffffff",
        borderTop: "1px solid #e7e5e4",
        padding: "28px 20px 32px",
        fontFamily: "'DM Sans', 'DM Sans Fallback', system-ui, sans-serif",
      }}
    >
      <div style={{ maxWidth: 720, margin: "0 auto", textAlign: "center" }}>
        <p style={{ margin: "0 0 6px", fontSize: 22, fontWeight: 700, color: "#1c1917", lineHeight: 1.3 }}>
          Did this help?
        </p>
        <p style={{ margin: "0 0 16px", fontSize: 18, color: "#44403c", lineHeight: 1.5 }}>
          A few sentences about how it helped you can help the next family find it.
        </p>
        <Link
          to={`/share-your-experience?from=${from}`}
          className="rpp-helped-pill rpp-dark-surface"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            background: "#1B3A6B",
            color: "#ffffff",
            fontSize: 17,
            fontWeight: 700,
            padding: "12px 22px",
            borderRadius: 999,
            textDecoration: "none",
            minHeight: 48,
          }}
        >
          Share your experience
          <span aria-hidden="true" style={{ fontSize: 18, lineHeight: 1 }}>→</span>
        </Link>
      </div>
    </section>
  );
};

export default HelpedPrompt;
