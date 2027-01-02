import { Children, ElementType, ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { sectionStripFor, stripInHeader } from "@/lib/sectionStrip";
import { SectionBand, SectionTabs } from "@/components/SectionStrip";
import BackToTopics from "@/components/BackToTopics";
import ProbateStartHere from "@/components/ProbateStartHere";
import { PROBATE_START_HERE_ROUTES } from "@/data/probateStartHere";

interface HeroBandTitleProps {
  children: ReactNode;
  as?: ElementType;
  bare?: boolean;
  compact?: boolean;
  className?: string;
}

const AFH_ROUTE = /\/afh-(club|marketplace|submit)(\/|$)/i;

const KEEP_LOWER = new Set([
  "to",
  "a",
  "an",
  "of",
  "the",
  "and",
  "or",
  "nor",
  "but",
  "as",
  "at",
  "by",
  "for",
  "in",
  "into",
  "on",
  "onto",
  "with",
]);
/* Business suffixes and Roman numerals stay in capitals. Adult family home
   names in the directory are shown in this band, and "Specialized Home Care II"
   was rendering as "Care Ii" (and every "LLC" as "Llc") until Oct 5, 2026. */
const KEEP_UPPER = new Set([
  "CPA", "CPAS", "POA", "FAQ", "WA", "AFH", "AFHS",
  "LLC", "PLLC",
  "II", "III", "IV", "VI", "VII", "VIII", "IX", "XI", "XII",
  /* Street directions in listing addresses ("10702 SE 318th Place" was
     rendering as "Se 318Th", Oct 6, 2026). */
  "NE", "NW", "SE", "SW",
  /* Trademark: always "REALTOR®" in capitals (Dec 16, 2026). */
  "REALTOR", "REALTORS",
]);

const capitalizeWord = (part: string): string => {
  const lowered = part.toLowerCase();
  /* A word that starts with a digit keeps its letters lowercase: "1st",
     "318th", "6-bed". Capitalising the first letter gave "1St" and "318Th". */
  if (/^[^A-Za-z]*\d/.test(part)) return lowered;
  const idx = lowered.search(/[a-z]/);
  if (idx === -1) return part;
  return lowered.slice(0, idx) + lowered.charAt(idx).toUpperCase() + lowered.slice(idx + 1);
};

export const titleCase = (input: string): string => {
  const parts = input.split(/(\s+)/);
  let firstWordSeen = false;
  let afterStop = false;
  return parts.map((part) => {
    if (!part || /^\s+$/.test(part)) return part;
    const m = part.match(/^([^A-Za-z0-9]*)([A-Za-z0-9]*)([^A-Za-z0-9]*)$/);
    const [, lead = "", core = "", trail = ""] = m || [];
    if (core && KEEP_UPPER.has(core.toUpperCase())) {
      firstWordSeen = true;
      return lead + core.toUpperCase() + trail;
    }
    const upper = part.toUpperCase();
    if (KEEP_UPPER.has(upper)) { firstWordSeen = true; return upper; }
    const lower = part.toLowerCase();
    if (!firstWordSeen) { firstWordSeen = true; afterStop = /[?!:]$/.test(part); return capitalizeWord(part); }
    /* A word after "?", "!" or ":" starts a new clause, so it is capitalised even
       if it is a small word ("…in Washington? A REALTOR®…", Dec 16, 2026). */
    const startsClause = afterStop;
    afterStop = /[?!:]$/.test(part);
    if (!startsClause && KEEP_LOWER.has(lower)) return lower;
    return capitalizeWord(part);
  }).join("");
};

const transformChildren = (children: ReactNode): ReactNode =>
  Children.map(children, (child) => (typeof child === "string" ? titleCase(child) : child));

/* THE canonical band text. Two tiers, plus one modifier:
   - H1: DM Sans 500, Title Case (via the transform below), sized to one
     clamp. All-caps at heading length was dropped on the typography
     review's explicit rule — sentence-length capitals are measurably harder
     for older readers, who are this site's audience.
   - Non-H1 (compact eyebrow labels): small uppercase DM Sans, the one place
     the review permits caps.
   - compact + H1: the slim attorney-family variant. Same face and case, one
     step down in size and padding. `compact` was accepted and IGNORED for a
     long stretch — seven attorney pages passed it and rendered at full H1
     height, which is why that family read as taller than intended. It is
     wired now. `compact` on a NON-H1 band is deliberately a no-op: those are
     already 15px eyebrows (AttorneyEducationalPage passes it that way) and
     shrinking them further would break them.
   index.css carries matching !important overrides near the end of the file
   (search "CANONICAL HERO BAND" and "HERO BAND HEIGHT") because global rules
   there would otherwise repaint this; change BOTH places or neither. */
const bandTextStyle = (isH1: boolean, isCompactH1: boolean) => ({
  color: "#FFFFFF",
  /* ONE FAMILY SITEWIDE. This band is DM Sans, like everything else.

     Worth knowing the history, because this value has moved four times and
     each move broke something:

     Source Serif 4 -> DM Sans, without updating the `serif` token in
     tailwind.config.ts. 209 files still asked for `font-serif`, so those
     headings did not follow the band to DM Sans — they fell through to the
     Georgia fallback and stayed there, unnoticed, for four days.

     Back to Source Serif 4, token and font load agreeing this time, giving a
     serif editorial layer over a DM Sans interface. That worked, and was
     rejected on preference: one family, hierarchy from size and weight.

     Now DM Sans, with tailwind.config.ts, index.css and RPPHomeV3.tsx all
     moved in the same pass. Source Serif 4 is no longer loaded at all.

     The rule that matters: this value is hardcoded in four other places and
     they do not follow each other. HeroBandTitle.tsx (here), the h1 and
     --compact band rules in index.css, and the #rpp-tagline rule in index.css
     that the homepage depends on. Change all of them or none of them. */
  fontFamily: "'DM Sans', 'DM Sans Fallback', system-ui, sans-serif",
  /* 500, calibrated for DM Sans at this size.

     History so it is not re-litigated: serif 600 -> DM Sans 700, which
     overcorrected (700 at 46px across a full-width navy field read as heavy
     rather than authoritative) -> DM Sans 500, which is right. It went to 600
     briefly while the band was serif, since Source Serif at 500 goes thin.
     Back on DM Sans, 500 is the value again. */
  fontWeight: 500,
  fontSize: isCompactH1 ? "clamp(24px, 3vw, 28px)" : isH1 ? "clamp(32px, 4.5vw, 46px)" : "15px",
  letterSpacing: isH1 ? "0.01em" : "0.16em",
  lineHeight: isCompactH1 ? 1.1 : isH1 ? 1.12 : 1.2,
  opacity: 1,
  margin: 0,
  padding: 0,
  textTransform: isH1 ? ("none" as const) : ("uppercase" as const),
  textAlign: "center" as const,
});

const HeroBandTitle = ({
  children,
  as: Tag = "div",
  bare = false,
  compact = false,
  className = "",
}: HeroBandTitleProps) => {
  /* Top of the component, before any conditional return. React requires hooks
     to run in the same order on every render; calling this inside the `bare`
     branch would break that the moment a page toggled the prop. */
  const { pathname } = useLocation();
  const isAfhSection = AFH_ROUTE.test(pathname);
  const isH1 = Tag === "h1";
  /* COMPACT IS NEUTRALISED — every h1 band is now the same size and padding.

     The attorney family (seven pages) passes `compact`, which rendered those
     bands at clamp(24px, 3vw, 28px) with 6px/8px padding while every other
     page ran clamp(32px, 4.5vw, 46px) with 8px/10px. Two standards, so the
     bands never matched no matter how carefully either one was tuned.

     Pinned to false rather than ripped out: the prop stays in the signature
     and the seven pages keep passing it, so nothing needs editing page-side
     and nothing breaks. Because the `--compact` classes are only attached
     when this is true, the compact rules in index.css now never match — they
     are dead, harmless, and can be deleted whenever that file is next opened.

     To bring the variant back, restore `isH1 && compact` here. Do not
     reintroduce a second set of values anywhere else. */
  const isCompactH1 = false;
  const textStyle = bandTextStyle(isH1, isCompactH1);
  /* className was also destructured-and-dropped before; it now reaches the
     text element so a page can add a hook without forking the component. */
  const textClass = [
    "rpp-hero-band-text",
    isCompactH1 ? "rpp-hero-band-text--compact" : "",
    className,
  ].filter(Boolean).join(" ");

  /* SECTION PHOTO BAND (owner, Oct 28, 2026, option "E"). On a page that a
     topic dropdown links to, the dark band gives way to that section's photo
     band with the title on it, followed by the section tabs. Rules and the page
     list: src/lib/sectionStrip.ts. The "New to probate?" bar, which those
     estate pages render above this band, hides itself there and is drawn
     after the tabs instead, so the photo sits directly under the site menu. */
  const strip = !bare && isH1 && !stripInHeader(pathname) ? sectionStripFor(pathname) : null;
  /* On the custom-header strip pages (Long-Term Care, Downsizing, ...) the
     header already draws the photo band and tabs; a dark LABEL band there only
     repeated the page title under the tabs, so it stands down (owner, Oct 28,
     2026). Their own h1 below is untouched. */
  if (!bare && !isH1 && stripInHeader(pathname) && sectionStripFor(pathname)) return null;
  if (strip) {
    return (
      <>
        <SectionBand
          photo={strip.photo}
          title={<Tag className={["rppbd-title", className].filter(Boolean).join(" ")}>{transformChildren(children)}</Tag>}
        />
        <SectionTabs strip={strip} />
        {PROBATE_START_HERE_ROUTES.includes(pathname.replace(/\/+$/, "") || "/") && <ProbateStartHere inBand />}
        <BackToTopics />
      </>
    );
  }

  if (bare) {
    return (
      <Tag className={textClass} style={textStyle}>
        {transformChildren(children)}
      </Tag>
    );
  }
  return (
    <>
      {/* Solid navy, not the old white-edged gradient: the gradient made the
          band's apparent width vary with screen size, which read as different
          bands on different pages. One colour, one height, everywhere. */}
      <div
        className={`rpp-hero-band${isCompactH1 ? " rpp-hero-band--compact" : ""}`}
        style={{
          /* Slimmed from 26/28 after side-by-side review: the thinner band
             reads cleaner and was preferred. The class above exists so the
             matching !important rule at the end of index.css can ENFORCE this
             height — bands were rendering at visibly different heights on
             different pages and the interfering rules were never fully traced,
             so the height is now pinned rather than inherited. Change it in
             BOTH places or the enforcement fights this inline value. */
          /* AFH Club section runs hunter green instead of the sitewide navy.
             Sampled from the bottom-left of the AFH Club hero photograph so
             the band reads as a continuation of it.
             Keyed off the route rather than a prop, so all 40 AFH pages pick
             it up without touching 40 files — and any AFH page added later
             gets it automatically. The test tolerates a locale prefix
             (/es/afh-club, etc.), which path-based i18n produces. */
          /* #272F2B, not the old navy #1B3A6B. Navy was formally retired in
             July 2026 (see the palette note in index.css) and the bands were
             the last large element still carrying it. A saturated mid-blue
             also competed with the four coloured funnel tiles it sits above on
             the homepage — five saturated colours in a row, no hierarchy.

             This is the site charcoal #302b26 at the same lightness, hue
             rotated to 150deg at 10% saturation: neutral enough to read as a
             header rather than a colour, with just enough green to look
             chosen. Deliberately distinct from the AFH section green #182B19,
             which is darker and more saturated, so that marker still works. */
          background: isAfhSection ? "#182B19" : "#272F2B",
          padding: isCompactH1 ? "6px 24px 8px" : isH1 ? "8px 24px 10px" : "6px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          lineHeight: 0,
        }}
      >
        <Tag className={textClass} style={textStyle}>
          {transformChildren(children)}
        </Tag>
      </div>
      {isH1 && <BackToTopics />}
    </>
  );
};

export default HeroBandTitle;
