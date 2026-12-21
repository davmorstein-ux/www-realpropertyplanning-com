import { Link } from "react-router-dom";
import HomepagePoints from "@/components/HomepagePoints";

/**
 * AboutTheHub
 *
 * Short orienting statement for the homepage: what Real Property Planning is
 * and who it serves. Sits below the "What brings you here today?" funnel tiles
 * and above the Cost of Care Calculator band.
 *
 * STRUCTURE — why a lead sentence plus a list rather than a paragraph.
 * The earlier version was one dense paragraph. Readers arriving here are often
 * mid-crisis and scanning, not reading. The situations that make someone
 * recognise themselves ("aging, illness, probate, or settling an estate") now
 * sit in the lead sentence, where they are read first, and the list carries
 * three short items instead of long ones. Every item completes the phrase
 * "Real Property Planning is…", so the stem and the items form real sentences.
 * Keep items to roughly ten words: past that they wrap and the list stops
 * being scannable, which is the whole reason it is a list.
 *
 * "Directory" is deliberate, and so is the absence of "trusted". The About
 * page states that inclusion is not an endorsement or guarantee, so language
 * here that implies vetting would contradict the site's own disclaimer.
 *
 * COLOUR — no gold. The rule and the markers use the same navy (#1B3A6B) as
 * the site name in the lead sentence, so the three elements read as one unit
 * rather than as separate decoration. Gold was rejected here deliberately:
 * it is overused across the site and reads dated on cream. Navy measures
 * 11.27:1 on white, clear of both the 4.5:1 text floor and the 3:1 floor for
 * meaningful graphics. Do not reintroduce gold in this card.
 *
 * The border stays a quiet stone rather than the burgundy used on the Cost of
 * Care card — that card is clickable and this one is not, so a matching border
 * would imply an action that doesn't exist. The single navy rule under the
 * lead is the only ornament: enough to catch the eye between four saturated
 * funnel tiles above and a bordered card below, without adding another
 * competing block of colour.
 *
 * TYPE — serif lead, sans list. The lead is a statement and reads as prose;
 * the list is meant to be scanned, and DM Sans scans faster at a glance. Both
 * families are already loaded, so the pairing costs nothing.
 *
 * Doubled class names follow the pattern this page already uses to defeat the
 * global "main p font-size !important" rule in index.css.
 *
 * The scale line under the list is hardcoded English too, and its figures are
 * counts of real pages — do not inflate them. An unverifiable claim on the
 * homepage is the kind of thing a journalist checks first.
 *
 * Copy is hardcoded English for now — the rest of this page uses i18next keys,
 * so this block still needs keys added to translate with the other 7 locales.
 */
const AboutTheHub = () => {
  // No bottom margin (Nov 13, 2026): this band is now the last thing in its
  // section (the calculators moved below the guides), so the next section
  // starts right under it.
  return (
    <div style={{ margin: "3.5rem 0 0" }}>
      <style dangerouslySetInnerHTML={{ __html: `
        /* Oct 8, 2026 (owner, after comparing Rocket Mortgage's homepage): no
           framed card. The section sits on a full-width soft band; the band is
           drawn with a spread shadow clipped to the sides, so the text keeps the
           page's column width. */
        /* Icons instead of arrows (Nov 21, 2026): gap and hover. */
        html body main li.rpp-hero-point a.rpp-hero-point-link.rpp-hero-point-link { gap: 10px; }
        html body main li.rpp-hero-point a.rpp-hero-point-link:hover svg.rpp-hero-icon,
        html body main li.rpp-hero-point a.rpp-hero-point-link:focus-visible svg.rpp-hero-icon { stroke: #8F1A2B; }
        html body main li.rpp-hero-point a.rpp-hero-point-link:hover span.rpp-hero-point-text.rpp-hero-point-text { text-decoration: underline !important; text-decoration-color: #8F1A2B !important; text-underline-offset: 4px; }
        .rpp-abouthub-card.rpp-abouthub-card {
          display: block;
          /* Band removed Nov 21, 2026 (David): the strip sits on the page's own
             ivory; the heading and the two hairlines set it apart. */
          background: transparent;
          padding: 1.1rem 0;
        }

        .rpp-abouthub-lead.rpp-abouthub-lead {
          font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif;
          font-size: clamp(19px, 1.5vw, 24px) !important;
          font-weight: 400;
          color: #272421;
          line-height: 1.5;
          margin: 0;
          max-width: 54em;
          text-align: left;
        }
        .rpp-abouthub-name.rpp-abouthub-name {
          font-weight: 700;
          color: #1B3A6B;
          white-space: nowrap;
        }

        /* The rule is the one decorative element. Short and left-aligned so it
           reads as a mark under the sentence rather than a divider across the
           card, which would cut the block in half. */
        .rpp-abouthub-rule.rpp-abouthub-rule {
          width: 64px;
          height: 3px;
          background: #1B3A6B;
          border: 0;
          border-radius: 2px;
          margin: 1.15rem 0 1.25rem;
        }

        .rpp-abouthub-list.rpp-abouthub-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }
        .rpp-abouthub-list.rpp-abouthub-list li {
          position: relative;
          padding-left: 1.75rem;
          font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif;
          font-size: clamp(17px, 1.3vw, 20px) !important;
          font-weight: 500;
          color: #272421;
          line-height: 1.45;
        }
        /* Rotated square rather than a disc: a disc reads as a default browser
           bullet, and the diamond is drawn in CSS rather than pulling in an
           image, so it scales with the text and costs no extra request. */
        .rpp-abouthub-list.rpp-abouthub-list li::before {
          content: "";
          position: absolute;
          left: 0.25rem;
          top: 0.62em;
          width: 9px;
          height: 9px;
          background: #1B3A6B;
          transform: rotate(45deg);
        }

        /* Scale line. Sits under the list, separated by a hairline so it reads
           as a footing rather than a fourth bullet. Figures verified against
           the repo (18 Sept 2026): 97 family-side editorial pages across
           guides, articles, long-term care, senior living, planning-before-
           a-crisis, executor responsibilities and estate/probate — AFH Club
           guides and articles are deliberately NOT counted here (David:
           anything about AFHs belongs to the AFH Club group only), and the
           one family-side AFH explainer (/senior-living/adult-family-homes)
           is excluded for the same reason. Shown as "90+" rather than the
           exact figure so it stays true as pages are added; re-check only if
           it could fall below 90. Calculators: no longer hand-counted. The
           figure comes from src/data/calculatorIndex.ts (six cost-of-care
           calculators plus the AFH tools), and a test fails if the real total
           drops below the "10+" shown here. 6,344 licensed homes in the DSHS data
           across all 39 counties (Dec 21, 2026; 6,069 in Sept 2026). "Over 6,000" is deliberate —
           the directory is a snapshot and homes open and close, so a precise
           figure would go stale. Re-check before changing any of these.

           Hardcoded rather than derived: counting the directory at runtime
           would mean importing 6,000+ records into the homepage bundle for
           the sake of one number. */
        .rpp-abouthub-stats.rpp-abouthub-stats {
          display: flex;
          flex-wrap: wrap;
          align-items: stretch;
          gap: 12px 12px;
          margin: 1.35rem 0 0;
          padding-top: 1.15rem;
          border-top: 1px solid #e4ddd1;
          font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif;
          font-size: clamp(17px, 1.3vw, 20px) !important;
          font-weight: 600;
          color: #272421;
          line-height: 1.4;
        }
        /* STAT BUTTONS. These began as underlined text and read as captions, not
           as something to press, so they are now pill buttons: a border, a tinted
           fill, an arrow, and a solid fill on hover. All three are the same element
           with the same padding, so the row lines up without any alignment tricks,
           and the padding itself is the touch target (no overlay needed).
           index.css carries !important rules on link colour, weight, size and
           underline, hence the doubled selector, the !important values, and the
           bg-transparent token on the element. The class name avoids "btn" and
           "cta", which index.css also targets by substring. */
        .rpp-abouthub-stats a.rpp-abouthub-statlink.rpp-abouthub-statlink {
          display: inline-flex;
          align-items: center;
          gap: 0.55em;
          min-height: 46px;
          box-sizing: border-box;
          padding: 9px 18px !important;
          margin: 0 !important;
          border: 2px solid #1B3A6B;
          border-radius: 999px;
          background: #eef3fb !important;
          color: #1f2a3d !important;
          font-weight: 600 !important;
          font-size: clamp(16px, 1.15vw, 18px) !important;
          line-height: 1.3 !important;
          text-decoration: none !important;
          box-shadow: 0 1px 0 rgba(27, 58, 107, 0.18);
          transition: background 0.15s ease, color 0.15s ease, box-shadow 0.15s ease;
        }
        .rpp-abouthub-stats a.rpp-abouthub-statlink.rpp-abouthub-statlink .rpp-abouthub-statarrow {
          font-weight: 700;
          color: #1B3A6B;
          transition: transform 0.15s ease;
        }
        @media (hover: hover) {
          .rpp-abouthub-stats a.rpp-abouthub-statlink.rpp-abouthub-statlink:hover { background: #1B3A6B !important; color: #ffffff !important; box-shadow: 0 6px 16px -8px rgba(27, 58, 107, 0.7); }
          .rpp-abouthub-stats a.rpp-abouthub-statlink.rpp-abouthub-statlink:hover strong,
          .rpp-abouthub-stats a.rpp-abouthub-statlink.rpp-abouthub-statlink:hover .rpp-abouthub-statarrow { color: #ffffff !important; }
          .rpp-abouthub-stats a.rpp-abouthub-statlink.rpp-abouthub-statlink:hover .rpp-abouthub-statarrow { transform: translateX(3px); }
        }
        .rpp-abouthub-stats a.rpp-abouthub-statlink.rpp-abouthub-statlink:active { background: #dbe6f7 !important; }
        .rpp-abouthub-stats a.rpp-abouthub-statlink.rpp-abouthub-statlink:focus-visible { outline: 3px solid #9db3d6; outline-offset: 3px; }
        .rpp-abouthub-stats.rpp-abouthub-stats > span { line-height: 1.4 !important; }
        .rpp-abouthub-card .rpp-abouthub-why { font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: clamp(15px, 1.15vw, 17px); line-height: 1.55 !important; color: #1c1917; margin: 1.1rem 0 0 !important; padding-top: 1rem; border-top: 1px solid #e6e0d6; }
        .rpp-abouthub-stats.rpp-abouthub-stats strong {
          font-weight: 700;
          color: #1B3A6B;
        }

        @media (max-width: 640px) {
          /* On phones the three buttons stack at full width, which makes each an
             easy target. The directory label wraps to two lines there, so the pill
             becomes a rounded rectangle; a two-line capsule looks pinched. */
          .rpp-abouthub-stats.rpp-abouthub-stats { gap: 10px; }
          .rpp-abouthub-stats a.rpp-abouthub-statlink.rpp-abouthub-statlink { width: 100%; justify-content: space-between; border-radius: 14px; padding: 11px 16px !important; }
          .rpp-abouthub-card.rpp-abouthub-card {
            padding: 1.3rem 1.25rem 1.25rem;
          }
          .rpp-abouthub-rule.rpp-abouthub-rule {
            margin: 1rem 0 1.1rem;
          }
        }

        /* CALM PASS (Oct 8, 2026): bolder lead, and the three points as flat,
           NOT clickable panels with a small label (no shadow, arrow or hover,
           so they never pass for buttons beside the guide cards below). */
        .rpp-abouthub-lead.rpp-abouthub-lead.rpp-abouthub-lead { font-size: clamp(22px, 2.2vw, 28px) !important; font-weight: 600 !important; color: #14283a !important; line-height: 1.35 !important; }
        .rpp-abouthub-name.rpp-abouthub-name.rpp-abouthub-name { color: #B0352A !important; font-weight: 700 !important; }
        .rpp-abouthub-list.rpp-abouthub-list.rpp-abouthub-list { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; margin-top: 0.5rem; }
        .rpp-abouthub-list.rpp-abouthub-list.rpp-abouthub-list li { padding: 18px 20px; background: #ffffff; border: 1px solid #e2dbcf; border-radius: 12px; font-size: 19px !important; font-weight: 600; color: #14283a; line-height: 1.4; }
        .rpp-abouthub-list.rpp-abouthub-list.rpp-abouthub-list li::before { content: none; display: none; }
        .rpp-abouthub-list .rpp-abouthub-tag.rpp-abouthub-tag { display: block; font-size: 14px !important; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #B0352A !important; margin-bottom: 6px; }
        .rpp-abouthub-card .rpp-abouthub-why.rpp-abouthub-why { font-size: 18px; color: #2b2825; border-top-color: #d9d1c3; margin-top: 1.5rem !important; }
        .rpp-abouthub-card .rpp-abouthub-why.rpp-abouthub-why + .rpp-abouthub-why.rpp-abouthub-why { border-top: 0; padding-top: 0; margin-top: 0.9rem !important; }
        /* Heading (Nov 21, 2026): a step smaller than "Popular guides" (32-48px) so the
           band reads as a quick overview and the guides keep their own section. */
        html body main h2.rpp-abouthub-h.rpp-abouthub-h.rpp-abouthub-h.rpp-abouthub-h { font-size: clamp(26px, 2.3vw, 36px) !important; line-height: 1.2 !important; color: #272421 !important; text-align: center !important; margin: 0.9rem 0 0.4rem !important; }
        @media (max-width: 760px) {
          .rpp-abouthub-list.rpp-abouthub-list.rpp-abouthub-list { grid-template-columns: 1fr; }
          .rpp-abouthub-card.rpp-abouthub-card { padding: 0.9rem 0; }
        }
      ` }} />

      <div className="rpp-abouthub-card rpp-abouthub-card">
        {/* Oct 27, 2026 (David): the three boxes that followed this line ("Free &
            independent", "Plain answers", "Who to call") were removed. They repeated the
            points strip higher on the page, and the third claimed a directory of
            fiduciaries the site does not have. The lead now finishes its own sentence. */}
        {/* Nov 20, 2026 (David, after an outside review): the band is now only
            the four points, so the popular guides sit closer to the start.
            Removed: the lead sentence ("... is a free, independent place to
            start", the line David had already taken out from under the
            headline on Nov 12) and the "no one looking at the whole picture"
            paragraph. The fuller explanation lives on the About page. */}
        {/* Heading (Nov 21, 2026, David): a step smaller than "Popular guides". */}
        <h2 className="rpp-pr-heading rpp-abouthub-h" style={{ textAlign: "center", margin: "0.6rem 0 0" }}>What you&rsquo;ll find here</h2>
        <HomepagePoints />
      </div>
    </div>
  );
};

export default AboutTheHub;
