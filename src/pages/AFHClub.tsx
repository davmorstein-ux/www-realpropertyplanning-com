import HandbookDownload from "@/components/afh/HandbookDownload";
import AskBox from "@/components/AskBox";
import AFHBuyerSteps from "@/components/AFHBuyerSteps";
import { Link } from "react-router-dom";
import { AFH_CITY_PAGES } from "@/data/afhCityPages";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import CTASection from "@/components/CTASection";
import DisclaimerSection from "@/components/DisclaimerSection";
import { useTranslation } from "react-i18next";
import AFHGetApp from "@/components/AFHGetApp";
import AFHNewsletterBand from "@/components/AFHNewsletterBand";
import { FEATURED_BROKER, brokerageAttribution, appraisalAttribution } from "@/data/featuredProfessionals";

import RppArrow from "@/components/RppArrow";
import afhGlyph from "@/assets/perf/afh-club-glyph.webp";
import RouteFAQ from "@/components/RouteFAQ";
/**
 * PAGE-SCOPED STYLES
 *
 * Two rules in index.css were breaking this page:
 *
 * 1. TINY TEXT
 *      main [style*="letter-spacing"],
 *      main [class*="uppercase"] { font-size: max(0.875rem, 14px) !important; }
 *    0.875rem IS 14px, so max() always returns 14px — the rule reads like a
 *    floor but behaves as a fixed size. Any element carrying letterSpacing or
 *    textTransform in its inline style was flattened to 14px, including the
 *    teal band's h2 and the hero eyebrow.
 *    Fixed here by moving those declarations OUT of the inline style objects
 *    and into the classes below, so the selectors no longer match.
 *
 * 2. DARK TEXT ON THE TEAL BAND
 *      body p:not(nav *)...   { color: #1c1917 !important }
 *      body h2, body h3, body h4 { color: #0a5648 !important }
 *    The section sets color: #ffffff, but that reaches children only by
 *    inheritance, and inheritance loses to any rule targeting the element
 *    directly. Hence brown paragraphs and a near-black heading on teal.
 *
 * Deleting the revision-2 block from index.css is the real fix for #2. These
 * styles make the page correct either way.
 */
/* The three first-screen choices (Oct 7, 2026). */
const CHOICES = [
  {
    title: "Buy a home",
    sub: "Adult family homes for sale now, and what to check before you buy.",
    href: "/afh-club/listings",
    more: { label: "Buying guide", href: "/afh-club/washington-adult-family-home-guide/buying" },
  },
  {
    title: "Sell a home",
    sub: "How a sale works, what homes are selling for, and how to sell quietly.",
    href: "/afh-club/washington-adult-family-home-guide/selling",
    more: { label: "Recent sales", href: "/afh-club/sold" },
  },
  {
    title: "Run a home",
    sub: "Rules, payments, staffing and the professionals owners call.",
    href: "/afh-club/washington-adult-family-home-guide/running",
    more: { label: "Find a professional", href: "/afh-club/find-a-professional" },
  },
];

const PAGE_CSS = `
/* Linked cube tiles (Oct 26, 2026). Neutral frame, arrow in the cube's own
   colour (David: too much green). Leasing (teal) and Buying swapped so the
   teal and green cubes are not side by side. */
.rpp-afh-lane-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; margin-top: 8px; }
html body main a.rpp-afh-lane-tile.rpp-afh-lane-tile {
  position: relative; display: flex !important; flex-direction: row !important; align-items: center !important; justify-content: flex-start !important; text-align: left !important; gap: 14px;
  padding: 12px 58px 12px 12px; background: #fff; border: 1px solid #d9d2c7; border-radius: 16px;
  text-decoration: none !important; color: #272421 !important;
  box-shadow: 0 4px 14px -10px rgba(39,36,33,.45); transition: transform .18s ease, box-shadow .18s ease, border-color .18s ease;
}
html body main a.rpp-afh-lane-tile img.rpp-afh-lane-cube { width: 96px !important; height: auto !important; flex: 0 0 96px; margin: 0 !important; }
html body main a.rpp-afh-lane-tile span.rpp-afh-lane-line.rpp-afh-lane-line { font-size: 20px !important; font-weight: 800 !important; line-height: 1.25 !important; color: #272421 !important; }
html body main a.rpp-afh-lane-tile span.rpp-afh-lane-arrow { position: absolute; right: 14px; top: 50%; margin-top: -17px; width: 34px; height: 34px; color: var(--lane-c, #0a5648); display: inline-flex; transition: transform .18s ease; }
@media (hover: hover) {
  html body main a.rpp-afh-lane-tile.rpp-afh-lane-tile:hover { transform: translateY(-3px); border-color: var(--lane-c); box-shadow: 0 16px 30px -14px rgba(39,36,33,.45); }
  html body main a.rpp-afh-lane-tile:hover span.rpp-afh-lane-arrow { transform: translateX(2px); }
}
html body main a.rpp-afh-lane-tile.rpp-afh-lane-tile:focus-visible { outline: 3px solid #0a5648; outline-offset: 3px; }
@media (max-width: 900px) { .rpp-afh-lane-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 600px) {
  .rpp-afh-lane-grid { grid-template-columns: minmax(0, 1fr); gap: 12px; }
  html body main a.rpp-afh-lane-tile img.rpp-afh-lane-cube { width: 76px !important; flex-basis: 76px; }
  html body main a.rpp-afh-lane-tile span.rpp-afh-lane-line.rpp-afh-lane-line { font-size: 19px !important; }
}

  /* WHAT BRINGS YOU HERE (Oct 7, 2026). Doubled classes and !important because
     index.css forces margins and sizes on every section, h2, p and link. */
  section.rpp-afh-choose.rpp-afh-choose { background: #ffffff; padding: 26px 20px 30px !important; border-bottom: 1px solid #e7e5e4; }
  .rpp-afh-choose .rpp-afh-choose-inner { max-width: 1000px; margin: 0 auto; }
  .rpp-afh-choose h2.rpp-afh-choose-heading.rpp-afh-choose-heading { font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif !important; font-size: clamp(24px, 3vw, 32px) !important; font-weight: 700 !important; line-height: 1.2 !important; color: #1c1917 !important; text-align: center; margin: 0 0 16px !important; }
  .rpp-afh-choose ul.rpp-afh-choose-list { list-style: none; margin: 0; padding: 0; display: grid; gap: 14px; grid-template-columns: 1fr; }
  @media (min-width: 820px) { .rpp-afh-choose ul.rpp-afh-choose-list { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; } }
  /* Each choice fills its grid row so the three green boxes are the same
     height and the small links beneath them line up (owner, Oct 7, 2026). */
  .rpp-afh-choose li.rpp-afh-choose-item { display: flex; flex-direction: column; gap: 6px; height: 100%; }
  .rpp-afh-choose li.rpp-afh-choose-item > a.rpp-afh-choose-main { flex: 1 1 auto; }
  .rpp-afh-choose a.rpp-afh-choose-main.rpp-afh-choose-main { position: relative; display: block; background: #0a5648; color: #fff !important; border-radius: 12px; padding: 16px 64px 16px 18px; text-decoration: none !important; min-height: 64px; box-shadow: 0 6px 16px -10px rgba(10,86,72,.7); }
  @media (hover: hover) { .rpp-afh-choose a.rpp-afh-choose-main.rpp-afh-choose-main:hover { background: #084539; } }
  .rpp-afh-choose a.rpp-afh-choose-main:focus-visible { outline: 3px solid #f0b429; outline-offset: 2px; }
  .rpp-afh-choose .rpp-afh-choose-title { display: block; font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 22px !important; font-weight: 700; line-height: 1.2; color: #fff !important; }
  .rpp-afh-choose .rpp-afh-choose-sub { display: block; margin-top: 4px; font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 16px !important; font-weight: 400; line-height: 1.4; color: #e6f1ee !important; }
  .rpp-afh-choose .rpp-afh-choose-arrow { position: absolute; right: 18px; top: 50%; transform: translateY(-50%); font-size: 24px !important; color: #fff !important; }
  /* Secondary links under each choice (Oct 26, 2026, David: too easy to
     overlook). Outlined green pill with the site's arrow circle, no underline;
     fills green on hover. */
  .rpp-afh-choose a.rpp-afh-choose-more.rpp-afh-choose-more { align-self: flex-start; display: inline-flex; align-items: center; gap: 10px; font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 17px !important; font-weight: 700; color: #0a5648 !important; text-decoration: none !important; background: #ffffff; border: 1px solid #d9d2c7; border-radius: 999px; padding: 7px 8px 7px 18px; min-height: 44px; box-shadow: 0 2px 6px -3px rgba(39,36,33,.35); transition: border-color .15s ease; }
  .rpp-afh-choose a.rpp-afh-choose-more svg.rpp-arrow { width: 26px; height: 26px; }
  @media (hover: hover) { .rpp-afh-choose a.rpp-afh-choose-more.rpp-afh-choose-more:hover { border-color: #0a5648; } }
  @media (max-width: 640px) {
    section.rpp-afh-choose.rpp-afh-choose { padding: 18px 16px 22px !important; }
    .rpp-afh-choose h2.rpp-afh-choose-heading.rpp-afh-choose-heading { font-size: 24px !important; margin: 0 0 12px !important; }
    .rpp-afh-choose ul.rpp-afh-choose-list { gap: 10px; }
    .rpp-afh-choose a.rpp-afh-choose-main.rpp-afh-choose-main { padding: 12px 60px 12px 16px; }
    .rpp-afh-choose .rpp-afh-choose-title { font-size: 21px !important; }
    .rpp-afh-choose .rpp-afh-choose-sub { font-size: 15px !important; margin-top: 2px; }
    /* Phones: the smaller links move to one line under all three choices. */
    .rpp-afh-choose a.rpp-afh-choose-more.rpp-afh-choose-more { display: none; }
    /* html body prefix: the base rule below sets display:none at the same
       weight and comes later, so the phone line never showed (found Oct 26). */
    html body .rpp-afh-choose p.rpp-afh-choose-also.rpp-afh-choose-also { display: block; }
  }
  .rpp-afh-choose p.rpp-afh-choose-also.rpp-afh-choose-also { display: none; font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; font-size: 16px !important; line-height: 1.6 !important; color: #1c1917 !important; text-align: center; margin: 12px 0 0 !important; }
  .rpp-afh-choose p.rpp-afh-choose-also a { display: inline-flex; align-items: center; gap: 8px; margin: 4px; color: #0a5648 !important; font-weight: 700; text-decoration: none !important; font-size: 16px !important; background: #fff; border: 1px solid #d9d2c7; border-radius: 999px; padding: 6px 7px 6px 14px; min-height: 44px; }
  .rpp-afh-choose p.rpp-afh-choose-also a svg.rpp-arrow { width: 24px; height: 24px; }

  .rpp-afh-eyebrow.rpp-afh-eyebrow {
    font-size: 20px !important;
    font-family: 'DM Sans', 'DM Sans Fallback', sans-serif !important;
    font-weight: 700 !important;
    letter-spacing: 0.22em !important;
    text-transform: uppercase !important;
    color: #084238 !important;
  }
  .rpp-afh-kicker.rpp-afh-kicker {
    font-size: 15px !important;
    font-weight: 700 !important;
    letter-spacing: 0.15em !important;
    text-transform: uppercase !important;
    /* index.css caps every paragraph in <main> at 75ch above 1280px — about
       780px — to keep running prose readable. A kicker is a label, not prose,
       and the cap left it in a 780px box flush against the left of a 1000px
       container, so its centred text sat ~105px left of the heading beneath it.
       Longer paragraphs on this page escape the cap because they carry their
       own inline maxWidth; these short labels did not. */
    max-width: none !important;
    margin-inline: auto !important;
  }
  /* Lead kicker only — the one above "More ways of doing business".
     A MODIFIER, not a change to .rpp-afh-kicker: that class is used six times
     on this page, including an inline span in a card and two left-aligned
     eyebrows, so enlarging and centring the shared class would have altered
     all of them. */
  .rpp-afh-kicker.rpp-afh-kicker-lead {
    font-size: clamp(16px, 1.4vw, 19px) !important;
    font-weight: 800 !important;
    letter-spacing: 0.16em !important;
    text-align: center !important;
    display: block !important;
    width: 100% !important;
    line-height: 1.45 !important;
  }
  /* LEAD BLOCK SPACING: kicker -> heading -> intro -> cubes.

     index.css opens with two sitewide rules:
         h1,h2,h3,h4 { margin-bottom: 0.4rem !important }   (6.4px)
         p           { margin-bottom: 0.6rem !important }   (9.6px)
     !important beats an inline style, so the 20 / 18 / 52px written on these
     three elements was never applied: the browser rendered 10 / 6 / 10px and
     the block read as cramped, with the cubes jammed under the sentence.

     The gaps have to be set HERE, in a class with !important, to win. The
     inline margins on the elements below are kept in step with these values
     so the JSX does not lie about what renders; change both together.

     Rhythm: the kicker and heading are one unit, so that gap is the smallest;
     the intro sentence belongs to the heading but needs air; the cubes start a
     new group, so that gap is the largest. */
  .rpp-afh-paths .rpp-afh-kicker.rpp-afh-kicker-lead { margin-bottom: 26px !important; }
  .rpp-afh-paths h2.rpp-afh-paths-heading { margin-bottom: 26px !important; }
  .rpp-afh-paths p.rpp-afh-paths-intro { margin-bottom: 64px !important; }
  @media (max-width: 640px) {
    .rpp-afh-paths .rpp-afh-kicker.rpp-afh-kicker-lead { margin-bottom: 20px !important; }
    .rpp-afh-paths h2.rpp-afh-paths-heading { margin-bottom: 20px !important; }
    .rpp-afh-paths p.rpp-afh-paths-intro { margin-bottom: 44px !important; }
  }

  .rpp-afh-marketplace h2,
  .rpp-afh-marketplace p,
  .rpp-afh-marketplace h2 span,
  .rpp-afh-marketplace p span {
    color: #ffffff !important;
    opacity: 1 !important;
  }
  .rpp-afh-marketplace h2.rpp-afh-marketplace-heading {
    font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif !important;
    font-size: clamp(28px, 4vw, 40px) !important;
    font-weight: 600 !important;
    letter-spacing: -0.01em !important;
    line-height: 1.2 !important;
    margin: 0 0 12px !important;
  }
  .rpp-afh-marketplace p {
    font-size: 19px !important;
    line-height: 1.7 !important;
  }
  /* Buttons sit ON the dark band and must not be swept white by the rule
     above — the solid one would become white on white. */
  .rpp-afh-marketplace .rpp-afh-btn-solid,
  .rpp-afh-marketplace .rpp-afh-btn-solid span {
    color: #0a5648 !important;
  }
  /* White on the dark band (flat navy buttons, Oct 2026). The class holds
     "btn", so the global button rule would paint it navy into the band. */
  html body .rpp-afh-marketplace a.rpp-afh-btn-solid.rpp-afh-btn-solid,
  html body .rpp-afh-marketplace a.rpp-afh-btn-solid.rpp-afh-btn-solid span { background-color: #ffffff !important; color: #0a5648 !important; box-shadow: none !important; }
  html body .rpp-afh-marketplace a.rpp-afh-btn-outline.rpp-afh-btn-outline { background-color: transparent !important; border: 2px solid #ffffff !important; }
  .rpp-afh-marketplace .rpp-afh-btn-outline,
  .rpp-afh-marketplace .rpp-afh-btn-outline span {
    color: #ffffff !important;
  }
  .rpp-afh-marketplace a { text-decoration: none !important; }

  /* ---- Paths + Network sections (added with the professional network) ---- */
  .rpp-afh-paths h2,
  .rpp-afh-paths h3,
  .rpp-afh-network h2,
  .rpp-afh-network h3 { color: #084238 !important; }
  .rpp-afh-paths p,
  .rpp-afh-network p { color: #1c1917 !important; }
  .rpp-afh-paths li,
  .rpp-afh-network li { color: #1c1917 !important; }

  .rpp-afh-disclosure p {
    color: #1c1917 !important;
    font-size: 17px !important;
    font-weight: 500 !important;
    line-height: 1.7 !important;
  }
  .rpp-afh-disclosure strong { color: #1c1917 !important; }

  /* ── HERO ────────────────────────────────────────────────────────────────
     The badge is gone; the hero is the photograph, with the wordmark set as
     LIVE TEXT over it rather than baked into the file.

     Why not just use the artwork with its text baked in: the words are the
     page's H1. As pixels they give no H1 to search engines or screen readers,
     they cannot translate into the other seven locales, they do not grow when
     a reader enlarges their browser font, and at phone width the subtitle
     rendered under 3px tall. All four are fixed by setting the type in CSS.

     The section paints its own #192A19 — the green sampled from the artwork —
     and the photograph sits to the RIGHT and fades into it. That guarantees
     the text is always on flat green at every width, instead of depending on
     where a background crop happens to land.

     The house-A cannot be set in type, so it stays an image. The H1 still
     contains the real string "AFH CLUB"; the letter A is visually hidden and
     the glyph sits in its place, so assistive tech reads the whole word. */
  .rpp-afh-hero {
    position: relative;
    /* Flush against the navy band beneath it — no stray baseline gap. */
    display: block;
    margin-bottom: 0;
    background-color: #192A19;
    /* LIGHT scrim, and deliberately so. The artwork already carries its own
       green gradient — the left 35% of the file measures 31-34 brightness and
       only opens up after 45%. The previous stops (solid to 34%, clear at 72%)
       laid a second scrim on top of that one, which is what buried the house.

       Not removed entirely: at narrower widths background-size: cover crops
       from the LEFT, which is exactly where the file's own green sits, so
       without this the wordmark could land on the photograph. This layer is
       insurance for those widths, not the primary scrim. */
    background-image: linear-gradient(
        to right,
        rgba(25, 42, 25, 0.90) 0%,
        rgba(25, 42, 25, 0.72) 30%,
        rgba(25, 42, 25, 0.25) 42%,
        rgba(25, 42, 25, 0) 52%
      ),
      url("/afh-club-hero-v2.webp");
    background-repeat: no-repeat;
    background-position: right center;
    background-size: auto 100%, cover;
    /* Bottom padding is deliberately small: the band below butts straight up
       against the hero, so any spare space here shows as a white gap. */
    /* Left padding tracks the viewport so the wordmark holds the same
       position the artwork had — text starting ~6.5% in — instead of drifting
       toward the middle as the screen widens. */
    padding: 30px clamp(20px, 6.5vw, 150px) 40px;
  }
  /* index.css has:
       #main-content > section:first-child { padding-top/bottom: 0 !important }
     This hero IS that first child, so both paddings were being stripped —
     which is why the rule ended up sitting on the bottom edge. Same id +
     element, plus a doubled class, so this out-specifies it. Do not remove.
     Flex centring puts the wordmark in the middle of the visible green rather
     than low in the box. */
  #main-content > section.rpp-afh-hero.rpp-afh-hero {
    display: flex !important;
    align-items: center !important;
    /* Hero height comes from HERE, not from the image. The photo is a
       background at cover, so a shorter file just scales up to fill the same
       box — cropping the artwork does nothing for height.
       Content needs ~280px (title, two subtitle lines, rule, padding), so this
       is close to the floor without crowding. */
    min-height: clamp(220px, 16vw, 300px) !important;
    /* No header offset here. The header sits in normal flow directly above
       this section, so reserving --header-height on top of it double-counted
       and was part of why the hero read as too tall. */
    padding-top: 34px !important;
    padding-bottom: 44px !important;
    margin-bottom: 0 !important;
  }
  .rpp-afh-hero-inner {
    /* margin: 0, NOT 0 auto. Auto-centring inside a 1180px box is what pushed
       the wordmark to roughly 25% from the left on wide screens and left the
       dead space beside it. */
    max-width: 1180px;
    margin: 0;
  }
  .rpp-afh-hero h1.rpp-afh-hero-title {
    display: flex;
    align-items: center;
    /* em, NOT px. Every other dimension in this lockup scales with font-size,
       so a fixed gap makes the wordmark's width/size ratio drift as the type
       shrinks — 2% of the width at 106px, 7% at 34px. That drift is what threw
       the rule's length off on phones, since the rule is derived from that
       ratio. 0.132em equals the original 14px at 106px type. */
    gap: 0.132em;
    font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif !important;
    /* Derived by rendering DM Sans and matching the artwork, not estimated.
       Artwork "F" cap height is 75px in a 1999px frame -> 106px type = 5.30vw.
       Letter gaps measure 31px and the word gap 69px, so letter-spacing and
       word-spacing are set separately; a single tracking value spreads "AFH"
       and "CLUB" evenly and loses the artwork's grouping. */
    font-size: clamp(34px, 5.3vw, 106px) !important;
    font-weight: 300 !important;
    letter-spacing: 0.180em !important;
    /* NEGATIVE, and correctly so. letter-spacing already applies to the space
       character, on top of the space's own advance width. A positive value
       here triple-counts the gap and blows "AFH" and "CLUB" apart. Solved
       against the artwork's measured 69px word gap. */
    word-spacing: -0.121em !important;
    line-height: 1 !important;
    color: #F3F0EA !important;
    margin: 0 0 10px !important;
    padding: 0 !important;
  }
  .rpp-afh-hero-glyph {
    height: 0.98em;
    width: auto;
    display: block;
    flex-shrink: 0;
  }
  /* The "A" the glyph replaces — present for screen readers and search, not
     painted. Not display:none, which would remove it from the accessible name. */
  .rpp-afh-hero-a {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    clip-path: inset(50%);
    white-space: nowrap;
  }
  .rpp-afh-hero-sub {
    font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif !important;
    /* Same derivation: cap height 14px -> 19px type = 0.95vw, letter gap 13px,
       word gap 32px. */
    font-size: clamp(11px, 0.95vw, 19px) !important;
    font-weight: 400 !important;
    /* 0.5157em, solved so line 2 ("FAMILY HOME RESOURCE NETWORK") measures
       exactly as wide as the wordmark above it — so the K of NETWORK, the B of
       CLUB, and the right end of the rule all land on the same edge.
       The subtitle is 0.95vw and the title 5.3vw, and the title measures 5.64x
       its own size, so line 2 has to be 5.2/(0.95/5.3) = 29.01em wide. Re-solved
       when the wordmark changed to mixed case. */
    letter-spacing: 0.4248em !important;
    /* Solved against the artwork's measured 32px word gap — see the note on
       the title above for why this is far smaller than it looks like it
       should be. */
    word-spacing: 0.272em !important;
    text-transform: uppercase !important;
    color: #F3F0EA !important;
    margin: 0 0 12px !important;
    padding: 0 !important;
    /* Exactly two lines, split in JS below rather than left to the wrapper.
       text-wrap: balance evens the lines but does NOT control how many there
       are — that follows from the available width, which is how this ended up
       at three. nowrap on each line pins it at two in every locale. */
    max-width: none;
    white-space: nowrap;
  }
  /* Rule under the subtitle. ONE VALUE — change here only. Currently the
     artwork's orange; switch to the door colour if those should match. */
  .rpp-afh-hero-rule {
    /* Spans the width of "AFH CLUB" rather than an arbitrary fraction.
       The wordmark measures 679px wide at 106px type in the artwork, a ratio
       so multiplying the title's own clamp by that ratio keeps the rule locked
       to the wordmark at every viewport width as the type scales.
       5.2, re-solved for the mixed-case "AFH Club": lowercase letters are
       narrower than caps, so the wordmark lost 7.7% of its width. */
    width: calc(clamp(34px, 5.3vw, 106px) * 5.2);
    max-width: 100%;
    height: 2px;
    background: #C0703C;
    border: 0;
    /* Space above so it clears the type, and the section's bottom padding
       keeps it off the edge of the hero. */
    margin: 16px 0 0 !important;
  }
  @media (max-width: 860px) {
    .rpp-afh-hero {
      /* Phone (Dec 20, 2026): the photo is a BAND BELOW the wordmark, not a
         layer under it. Text overlapping the photo meant the green had to
         cover the roof and the rule ran across the porch. The file
         (afh-hero-phone-v2.webp, 900x340, licensed iStock rambler with the
         flag removed and the porch shadow lifted; master in the Dec 20 chat)
         is shown full width at its own proportions: 340/900 = 37.78vw tall.
         The green is solid down to where the photo starts, then fades into it
         over 18px so the join is soft. Padding-bottom reserves exactly the
         photo's height, so the text can never sit on the house. */
      background-image: linear-gradient(
          to bottom,
          #192A19 calc(100% - 37.78vw),
          rgba(25, 42, 25, 0) calc(100% - 37.78vw + 18px)
        ),
        url("/afh-hero-phone-v2.webp");
      background-position: bottom center;
      background-size: auto, 100% auto;
      padding: 24px 20px calc(37.78vw + 16px);
    }
    /* Same id + doubled class as the rule above, which otherwise forces
       padding-bottom to 44px at every width and would put the text on the
       photo. */
    #main-content > section.rpp-afh-hero.rpp-afh-hero {
      padding-bottom: calc(37.78vw + 16px) !important;
      min-height: 0 !important;
    }
    /* ── MOBILE LOCKUP ──────────────────────────────────────────────────
       All three elements — wordmark, subtitle line 2, and the rule — are
       driven off ONE size expression so their right edges stay flush at every
       phone width. They previously drifted because the title floored at 34px
       while the subtitle floored at 11px, so below ~640px they stopped
       scaling together.

       The title is also LARGER here than the shared clamp allowed. At a 34px
       title the wordmark is only ~183px, and a subtitle wide enough to match
       it would have to shrink to ~9px — too small for this readership. Sizing
       the title up to 40-56px lets the subtitle sit at 11-15px and still line
       up.

       If any of these four numbers changes, the others must be re-solved:
         --afh-t   the one size expression
         5.38      wordmark width / title size (measured on device)
         0.2655    subtitle size / title size
         0.12em    subtitle tracking, which sets that 0.2655
       ──────────────────────────────────────────────────────────────────── */
    .rpp-afh-hero { --afh-t: clamp(40px, 11vw, 56px); }
    .rpp-afh-hero h1.rpp-afh-hero-title {
      font-size: var(--afh-t) !important;
      /* Tighter A-to-F gap: at phone sizes 0.132em reads as a space between
         two separate marks rather than one lockup. */
      gap: 0.06em;
    }
    .rpp-afh-hero-sub {
      font-size: calc(var(--afh-t) * 0.2655) !important;
      letter-spacing: 0.12em !important;
      word-spacing: 0.10em !important;
    }
    .rpp-afh-hero-rule { width: calc(var(--afh-t) * 5.38); }
  }
  /* The old 480px override is gone. It pinned the subtitle to a fixed 10px,
     which broke the proportional relationship above and was the reason line 2
     ran past the rule on a phone. */

  /* Lane cells — 3 across, 2 rows. Was six full-width rows, which made six
     short sentences into a long scroll and forced the eye down the page one
     item at a time. The point of this section is breadth, so the reader should
     be able to take all six in at once.
     All six cube files share an identical canvas and content bounding box, so
     a fixed aspect-ratio box aligns every cell without per-image nudging. Do
     not re-crop one of them individually. */
  .rpp-afh-lane-list {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 30px 26px;
    max-width: 1040px;
    margin: 0 auto;
  }
  .rpp-afh-lane-row {
    display: block;
  }
  .rpp-afh-cube-img {
    display: block;
    width: 100%;
    max-width: 172px;
    height: auto;
    /* Matches the files (688x626), so each cell reserves its space before the
       image arrives and the grid does not reflow as six lazy images load.
       -v4 (Sept 21, 2026): what each cube SITS ON was rebuilt so all six are
       grounded identically. Each source render came with its own shadow: a long
       grey smear trailing right under Selling and Retiring, almost nothing under
       Leasing and Managing. The cube's own pixels are kept down to its dark
       contact line; beneath it is one recipe for all six, modelled on
       measurements of the original glows: a near-black band hugging the base
       and wrapping the rounded corners, and a pool of the cube's own colour
       centred under its light bar. The layers run up BEHIND the cube rather
       than starting at a flat row, or a ruler-straight edge shows past the
       rounded corners. No cast shadow to the side: hover already adds a
       drop-shadow, and the two doubled up.
       -v3 (Sept 21, 2026): five cubes were re-rendered to match Selling's
       lighting; Selling's pixels are unchanged and only renamed so all six share
       one filename pattern. WHEN PREPARING A CUBE, find its bottom edge from the
       dark contact line with the ground, not from where the opaque pixels stop
       being cube-wide: these renders have a solid reflection underneath, and on
       three of the five that fooled the width test by 15-38px, which would have
       left those cubes floating above the others.
       The cubes were normalised when they were prepared:
       every cube body is the same width, centred, and sits on the same baseline
       inside an identical canvas, because the source renders varied in scale by
       up to 9%. If a cube is ever replaced, normalise it the same way or it will
       stand taller or shorter than its neighbours. */
    aspect-ratio: 688 / 626;
    /* The -v2 canvas has 82px of transparent padding left of the cube (of 688).
       At 172px wide that is ~21px, so this pulls the visible cube flush with the
       text beneath it. Measured, not guessed: at -10px (the value tuned for the
       old artwork) the cube sat 11px to the right of the text. */
    margin: 0 0 12px -21px;
    /* Hover: a plain lift. A 3D tilt was tried first (Sept 2026) and
       skewed the isometric artwork into an odd shape — David said the cubes
       looked "frightened". No rotation; just rise and grow slightly. */
    transform-origin: 50% 85%;
    transition: transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1), filter 0.45s ease;
    will-change: transform;
    backface-visibility: hidden;
  }
  .rpp-afh-lane-row:hover .rpp-afh-cube-img,
  .rpp-afh-lane-row:focus-within .rpp-afh-cube-img {
    transform: translateY(-8px) scale(1.05);
    filter: drop-shadow(0 14px 14px rgba(10, 22, 40, 0.22));
  }
  @media (prefers-reduced-motion: reduce) {
    .rpp-afh-cube-img { transition: none; }
    .rpp-afh-lane-row:hover .rpp-afh-cube-img,
    .rpp-afh-lane-row:focus-within .rpp-afh-cube-img { transform: none; }
  }
  /* Titles are baked into the artwork, so the heading is carried here for
     assistive tech and search rather than painted. Not display:none, which
     would drop it from the accessibility tree entirely. */
  .rpp-afh-lane-row h3.rpp-afh-lane-heading {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    clip-path: inset(50%);
    white-space: nowrap;
    margin: 0 !important;
    padding: 0 !important;
  }
  .rpp-afh-lane-row p {
    font-family: 'DM Sans', 'DM Sans Fallback', sans-serif !important;
    font-size: 18px !important;
    line-height: 1.6 !important;
    color: #1c1917 !important;
    margin: 0 !important;
    padding: 0 !important;
    min-height: 0 !important;
    transition: color 0.25s ease, text-shadow 0.25s ease;
  }
  /* Hover highlight for the lane's text, coordinated with the cube lift.
     Deliberately NOT a font-weight change: semibold DM Sans is wider and
     would rewrap the paragraph and jump the grid. A hairline text-shadow in
     the text colour fakes a heavier weight at identical metrics, and the
     colour goes to near-black. Heading darkens with it. */
  .rpp-afh-lane-row:hover p,
  .rpp-afh-lane-row:focus-within p {
    color: #141210 !important;
    text-shadow: 0 0 0.45px #141210, 0 0 0.45px #141210;
  }
  .rpp-afh-lane-row h3.rpp-afh-lane-heading { transition: color 0.25s ease; }
  .rpp-afh-lane-row:hover h3.rpp-afh-lane-heading,
  .rpp-afh-lane-row:focus-within h3.rpp-afh-lane-heading { color: #0a5648 !important; }
  @media (max-width: 900px) {
    .rpp-afh-lane-list { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }
  @media (max-width: 560px) {
    .rpp-afh-lane-list { grid-template-columns: minmax(0, 1fr); gap: 26px; }
    /* 82/688 of 140px is ~17px: keeps the cube flush with the text on phones. */
    .rpp-afh-cube-img { max-width: 140px; margin-left: -17px; }
    .rpp-afh-lane-row p { font-size: 17px !important; }
  }

  /* Destination cards — replaced the carousel.
     A carousel showed two of five at a time, moved on its own, and hid the
     rest behind arrows and dots. For a readership that is largely older
     adults, content that moves or hides is the wrong default; these are five
     links and all five should simply be visible. */
  /* Flex rather than grid so an incomplete last row centres instead of
     leaving a hole on the right. Card width matches a 3-column grid. */
  .rpp-afh-dest-grid {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 24px;
    max-width: 1040px;
    margin: 0 auto;
  }
  /* Four destinations since Oct 9, 2026 (Management Companies retired): four
     across on desktop, two by two below 900px. */
  .rpp-afh-dest-card { flex: 0 1 calc((100% - 72px) / 4); }
  .rpp-afh-dest-card {
    display: flex;
    flex-direction: column;
    background: #ffffff;
    border: 1px solid #e2dcd4;
    border-radius: 6px;
    overflow: hidden;
    text-decoration: none !important;
    transition: box-shadow 0.18s ease, transform 0.18s ease, border-color 0.18s ease;
  }
  .rpp-afh-dest-card:hover {
    border-color: #0a5648;
    box-shadow: 0 6px 18px rgba(39, 36, 33, 0.13);
    transform: translateY(-2px);
  }
  .rpp-afh-dest-card:focus-visible {
    outline: 3px solid #0a5648;
    outline-offset: 3px;
  }
  /* The destination images are portrait posters with text in them, so they
     are shown whole (3:4, contain) rather than cropped to a landscape band.
     The placeholder colour fills any letterboxing on the one 2:3 image. */
  .rpp-afh-dest-card img {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 3 / 4;
    object-fit: contain;
    object-position: center;
  }
  .rpp-afh-dest-body { padding: 18px 20px 20px; }
  .rpp-afh-dest-card h3 {
    font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif !important;
    font-size: 21px !important;
    font-weight: 700 !important;
    line-height: 1.3 !important;
    color: #084238 !important;
    margin: 0 0 8px !important;
  }
  .rpp-afh-dest-card p {
    font-family: 'DM Sans', 'DM Sans Fallback', sans-serif !important;
    font-size: 17px !important;
    line-height: 1.6 !important;
    color: #1c1917 !important;
    margin: 0 !important;
  }
  @media (max-width: 900px) {
    .rpp-afh-dest-card { flex-basis: calc((100% - 24px) / 2); }
  }
  /* Phones (Nov 22, 2026, David): one card per row, a small cover on the
     left and the title and one short line beside it. Two covers per row
     (Oct 5) squeezed the text into a column two or three words wide. */
  @media (max-width: 639px) {
    .rpp-afh-dest-grid.rpp-afh-dest-grid { flex-direction: column; gap: 10px; }
    .rpp-afh-dest-card.rpp-afh-dest-card { flex: none !important; display: flex !important; flex-direction: row !important; align-items: center !important; width: 100% !important; max-width: none; }
    .rpp-afh-dest-card.rpp-afh-dest-card img { width: 88px !important; flex: 0 0 88px !important; height: auto !important; aspect-ratio: 3 / 4; }
    .rpp-afh-dest-body.rpp-afh-dest-body { padding: 10px 14px !important; flex: 1; min-width: 0; }
    .rpp-afh-dest-card h3 { font-size: 19px !important; line-height: 1.2 !important; margin: 0 0 2px !important; }
    .rpp-afh-dest-card p { font-size: 17px !important; line-height: 1.35 !important; }
  }
`;

const CATEGORY_META = [
  { key: "resources", href: "/afh-club/resources", img: "/afh-resources-v3.webp", placeholder: "#3f3a35" },
  { key: "listings", href: "/afh-club/listings", img: "/afh-listings-v3.webp", placeholder: "#3e3934" },
  // Was the broker card. Replaced Sept 22, 2026: AFH Club presents itself as a
  // network, and the broker is the first listing on the professionals page.
  // The cover is a placeholder until a magazine-style one arrives.
  { key: "professionals", href: "/afh-club/find-a-professional", img: "/afh-professionals-cover.webp", placeholder: "#2b3a2e" },
  {
    key: "calculators",
    href: "/afh-club/calculators",
    img: "/afh-calculators-cover-v5.webp",
    placeholder: "#433d37",
  },
] as const;

const AFHClub = () => {
  const { t } = useTranslation();
  const categories = CATEGORY_META.map((c) => ({
    title: t(`afhClubPage.categories.${c.key}.title`),
    description: t(`afhClubPage.categories.${c.key}.description`),
    href: c.href,
    img: c.img,
    placeholder: c.placeholder,
  }));
  return (
    <>
      <SEOHead
        title={t("afhClubPage.seo.title")}
        description={t("afhClubPage.seo.description")}
        canonical="https://realpropertyplanning.com/afh-club"
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://realpropertyplanning.com" },
          { name: "AFH Club", url: "https://realpropertyplanning.com/afh-club" },
        ]}
      />
      <Header />
      <style dangerouslySetInnerHTML={{ __html: PAGE_CSS }} />
      <main id="main-content">
        {/* Hero — photograph with the wordmark set as live text over it. */}
        <section className="rpp-afh-hero">
          <div className="rpp-afh-hero-inner">
            <h1 className="rpp-afh-hero-title">
              <img
                src={afhGlyph}
                alt=""
                aria-hidden="true"
                className="rpp-afh-hero-glyph"
                width={200}
                height={194}
              />
              {/* The styled "A" is split into its own span for the wordmark; screen
                  readers get the name in one piece from the visually hidden copy. */}
              <span className="sr-only">AFH Club</span>
              <span aria-hidden="true">
                <span className="rpp-afh-hero-a">A</span>FH Club
              </span>
            </h1>
            <p className="rpp-afh-hero-sub">
              {(() => {
                // Split into two lines at the most even word boundary. Done
                // here rather than with a hard-coded <br> so it stays correct
                // for the other seven locales, whose strings differ in length.
                const text = t("afhClubPage.hero.subtitle", {
                  defaultValue: "Adult Family Home Marketplace",
                });
                const words = String(text).trim().split(/\s+/);
                if (words.length < 2) return text;
                let cut = 1;
                let best = Infinity;
                for (let i = 1; i < words.length; i++) {
                  const diff = Math.abs(
                    words.slice(0, i).join(" ").length -
                      words.slice(i).join(" ").length
                  );
                  if (diff < best) {
                    best = diff;
                    cut = i;
                  }
                }
                return (
                  <>
                    {words.slice(0, cut).join(" ")}
                    <br />
                    {words.slice(cut).join(" ")}
                  </>
                );
              })()}
            </p>
            <hr className="rpp-afh-hero-rule" />
          </div>
        </section>

        {/* ==================================================================
            WHAT BRINGS YOU HERE — three choices, right under the hero (Oct 7,
            2026, from the phone first-screen audit: the page opened with no
            obvious next step). One destination each, plus one smaller link.
            Everything below is unchanged.
           ================================================================== */}
        <section className="rpp-afh-choose" aria-labelledby="afh-choose-heading">
          <div className="rpp-afh-choose-inner">
            <h2 id="afh-choose-heading" className="rpp-afh-choose-heading">What brings you here?</h2>
            <ul className="rpp-afh-choose-list">
              {CHOICES.map((c) => (
                <li key={c.href} className="rpp-afh-choose-item">
                  <Link to={c.href} className="rpp-afh-choose-main">
                    <span className="rpp-afh-choose-title">{c.title}</span>
                    <span className="rpp-afh-choose-sub">{c.sub}</span>
                    <span className="rpp-afh-choose-arrow" aria-hidden="true"><RppArrow /></span>
                  </Link>
                  <Link to={c.more.href} className="rpp-afh-choose-more">{c.more.label} <RppArrow /></Link>
                </li>
              ))}
            </ul>
            <p className="rpp-afh-choose-also">
              {CHOICES.map((c, i) => (
                <span key={c.more.href}>
                  <Link to={c.more.href}>{c.more.label} <RppArrow /></Link>
                </span>
              ))}
            </p>
          </div>
        </section>

        {/* Buyer path (Oct 8, 2026; Oct 7 outside audit: "add a Start Here: Buying
            Your First AFH pathway" — it existed only on the tools and buying pages,
            so a buyer landing here never saw it). Same component, same six steps. */}
        <section className="rpp-afh-buypath" style={{ background: "#ffffff", padding: "36px 20px 40px", borderBottom: "1px solid #e7e5e4" }}>
          <AFHBuyerSteps title="Buying your first adult family home? Start here, in this order." />
        </section>

        {/* Ask a question (Oct 8, 2026). */}
        <section style={{ background: "#ffffff", padding: "36px 20px 40px", borderBottom: "1px solid #e7e5e4" }}>
          <AskBox
            title="Ask an AFH question"
            accent="#0a5648"
            contactReason="afh-question"
            placeholder="How do I buy an AFH?"
            examples={["What is the license fee for an adult family home?", "Does the license transfer when I buy the home?", "What is a CHOW?"]}
          />
          {/* Question library link (Oct 11, 2026). */}
          <div style={{ maxWidth: 860, margin: "14px auto 0", fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif" }}>
            <Link to="/afh-club/questions" className="rpp-heading-link" style={{ color: "#0a5648", fontWeight: 700, fontSize: 18, textDecoration: "underline", textUnderlineOffset: 3 }}>
              Browse all AFH Club questions &amp; answers <RppArrow />
            </Link>
          </div>
        </section>

        {/* AFH Club newsletter band (Dec 23, 2026, owner wanted an exciting call to
            subscribe here, above the app note). */}
        <AFHNewsletterBand />

        {/* Get the Real Plan app (Oct 18, 2026): the installable Home Screen
            app and its listing alerts. Hidden inside the installed app. */}
        <section style={{ background: "#ffffff", padding: "32px 20px", borderBottom: "1px solid #e7e5e4" }}>
          <AFHGetApp />
        </section>

        {/* Welcome band removed. It sat directly beneath a hero that already
            says "AFH Club" in 106px type and repeated the same words, costing
            ~77px of height to add nothing. It was also the same green as the
            hero, so it read as an extension of it rather than a divider.

            To bring it back, restore:
              <HeroBandTitle as="h2">{t("afhClubPage.welcomeBanner")}</HeroBandTitle>
            The afhClubPage.welcomeBanner key is still present in all eight
            locale files, and the h2 band styling is still in index.css. */}

        {/* ==================================================================
            MORE WAYS TO CLOSE — audience lanes.
            Ordered by stated priority: sellers, buyers, investors, lessees.
            Reads as options unlocked, not as a roster of professionals.
           ================================================================== */}
        <section className="rpp-afh-paths" style={{ background: "#ffffff", padding: "72px 24px 16px" }}>
          <div style={{ maxWidth: 1180, margin: "0 auto" }}>
            {/* Gaps in this block are set in PAGE_CSS (LEAD BLOCK SPACING): a sitewide
                !important rule overrides inline margins on every p and heading. */}
            <p className="rpp-afh-kicker rpp-afh-kicker-lead" style={{ color: "#0a5648", marginBottom: 26 }}>
              Buying, selling, and leasing in Washington State
            </p>
            <h2
              className="rpp-afh-paths-heading"
              style={{
                fontSize: "clamp(30px, 3.6vw, 44px)",
                fontFamily: "'DM Sans', 'DM Sans Fallback', system-ui, sans-serif",
                fontWeight: 700,
                lineHeight: 1.15,
                margin: "0 0 26px",
                textAlign: "center",
              }}
            >
              More ways of doing business
            </h2>

            {/* Linked cube tiles (Oct 26, 2026, David: "look at all this text!").
                One short line per cube, each opening the page that explains it;
                the old paragraphs (some describing a different cube) now live on
                those pages. Investing opens the homes for sale, which links on
                to financing. */}
            <div className="rpp-afh-lane-grid">
              {[
                { title: "Selling", line: "Sell the home, the business, or both", to: "/afh-club/washington-adult-family-home-guide/selling", c: "#0a5648" },
                { title: "Retiring", line: "Step back without selling", to: "/afh-club/selling-your-business-at-retirement", c: "#0a5648" },
                { title: "Leasing", line: "Lease your house to an operator", to: "/afh-club/leasing-a-house-to-an-afh-operator", c: "#0a5648" },
                { title: "Investing", line: "Find homes before they list", to: "/afh-club/listings", c: "#0a5648" },
                { title: "Buying", line: "Buy your first home", to: "/afh-club/washington-adult-family-home-guide/buying", c: "#0a5648" },
                { title: "Managing", line: "Hire a management company", to: "/afh-club/hiring-an-afh-management-company", c: "#6a2aa6" },
              ].map((lane) => (
                <Link key={lane.title} to={lane.to} className="rpp-afh-lane-tile" aria-label={`${lane.title}: ${lane.line}`} style={{ ["--lane-c" as string]: lane.c }}>
                  <img
                    src={`/afh-cube-${lane.title.toLowerCase()}-v4.webp`}
                    alt=""
                    aria-hidden="true"
                    className="rpp-afh-lane-cube"
                    width={688}
                    height={626}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="rpp-afh-lane-line">{lane.line}</span>
                  <span className="rpp-afh-lane-arrow" aria-hidden="true"><RppArrow size="100%" /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ==================================================================
            WHERE TO GO NEXT — five destinations, all visible.
            Sits below "More ways of doing business" on purpose: explain what
            the Club is, then offer the links. The carousel used to run before
            any explanation, so a first-time visitor was asked to navigate
            before being told what they were navigating.
           ================================================================== */}
        <section style={{ background: "#ffffff", padding: "8px 24px 64px" }}>
          <div className="rpp-afh-dest-grid">
            {categories.map((c) => (
              <Link key={c.href} to={c.href} className="rpp-afh-dest-card">
                <img
                  src={c.img}
                  alt=""
                  aria-hidden="true"
                  className="rpp-cover-edge"
                  loading="lazy"
                  decoding="async"
                  style={{ backgroundColor: c.placeholder }}
                />
                <div className="rpp-afh-dest-body">
                  <h3>{c.title}</h3>
                  <p>{c.description}</p>
                </div>
              </Link>
            ))}
          </div>
          {/* Start-here links (Sept 29, 2026): the pillar guide and glossary are English-only pages. */}
          <p
            className="rpp-afh-starthere"
            style={{ maxWidth: 1000, margin: "28px auto 0", textAlign: "center", fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif", fontSize: 19, lineHeight: 1.7, color: "#1c1917" }}
          >
            <strong>{t("afhClubPage.startHere.lead")}</strong> {t("afhClubPage.startHere.start")}{" "}
            <Link to="/afh-club/washington-adult-family-home-guide" style={{ color: "#0a5648", textDecoration: "underline", textUnderlineOffset: 3 }}>
              {t("afhClubPage.startHere.guide")}
            </Link>{" "}
            {t("afhClubPage.startHere.and")}{" "}
            <Link to="/afh-club/glossary" style={{ color: "#0a5648", textDecoration: "underline", textUnderlineOffset: 3 }}>
              {t("afhClubPage.startHere.glossary")}
            </Link>
          </p>
        </section>

        {/* The AFH Club Handbook, free PDF (Oct 3, 2026). */}
        <section style={{ background: "#ffffff", padding: "0 24px 56px" }}>
          <HandbookDownload />
        </section>

        {/* ==================================================================
            THE NETWORK — described as capabilities held by INDEPENDENT
            professionals, never as staff or as services RPP provides.
            This wording is what keeps the page consistent with the neutral-hub
            architecture used across the rest of the site. Do not change
            "independent" to "our" / "we" / "my team".
           ================================================================== */}
        <section className="rpp-afh-network" style={{ background: "#ffffff", padding: "64px 24px 72px" }}>
          <div style={{ maxWidth: 1000, margin: "0 auto" }}>
            <p className="rpp-afh-kicker" style={{ color: "#0a5648", marginBottom: 14, textAlign: "center" }}>
              Professionals in the directory
            </p>
            <h2
              style={{
                fontSize: "clamp(28px, 3.2vw, 40px)",
                fontFamily: "'DM Sans', 'DM Sans Fallback', system-ui, sans-serif",
                fontWeight: 700,
                lineHeight: 1.2,
                margin: "0 0 18px",
                textAlign: "center",
              }}
            >
              Five professional categories, independently engaged
            </h2>
            <p
              style={{
                fontSize: "clamp(18px, 1.9vw, 21px)",
                fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif",
                lineHeight: 1.8,
                maxWidth: 720,
                margin: "0 auto 48px",
                textAlign: "center",
              }}
            >
              Explore the directory and contact the independent professionals appropriate for your
              needs. Each operates through a separate business and is responsible for their own
              services, fees, advice, and client relationships.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
              {[
                {
                  n: "01",
                  title: "Residential real estate brokerage",
                  who: "Independent real estate broker",
                  body: "Listing, marketing, and sale of the real property itself, including homes the broker markets quietly to buyers they already know.",
                },
                {
                  n: "02",
                  title: "Appraisal and valuation",
                  who: "Independent certified appraiser",
                  body: "Independent valuation of the real estate. Appraisal and brokerage are kept on separate transactions: the same property is never both appraised and brokered by the same person.",
                },
                {
                  n: "03",
                  title: "Business and lease brokerage",
                  who: "Independent commercial broker",
                  body: "Represents buyers and sellers of the business itself, and negotiates commercial leases. That lets the operation and the building be treated as two separately sellable assets.",
                },
                {
                  n: "04",
                  title: "Adult family home management",
                  who: "Independent management company",
                  body: "Runs the day-to-day operation. For sellers, a way to keep the asset without the work. For buyers, operational support while they build experience. It does not replace the provider's own licensing, training, or legal responsibilities.",
                },
                {
                  n: "05",
                  title: "Capital partners",
                  who: "Independent investors",
                  body: "There are investors interested in backing qualified buyers of adult family homes. Availability, structure, and terms vary by deal and are discussed individually. Nothing about these arrangements is offered or described on this site.",
                },
              ].map((row, i) => (
                <div
                  key={row.n}
                  style={{
                    display: "flex",
                    gap: 26,
                    alignItems: "flex-start",
                    padding: "28px 0",
                    borderTop: i === 0 ? "1px solid #e7e5e4" : "none",
                    borderBottom: "1px solid #e7e5e4",
                  }}
                >
                  <div
                    style={{
                      flexShrink: 0,
                      fontFamily: "'DM Sans', 'DM Sans Fallback', system-ui, sans-serif",
                      fontSize: 30,
                      fontWeight: 700,
                      color: "#0a5648",
                      lineHeight: 1,
                      width: 54,
                      paddingTop: 4,
                    }}
                    aria-hidden="true"
                  >
                    {row.n}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h3
                      style={{
                        fontSize: "clamp(21px, 2.1vw, 26px)",
                        fontFamily: "'DM Sans', 'DM Sans Fallback', system-ui, sans-serif",
                        fontWeight: 700,
                        lineHeight: 1.3,
                        margin: "0 0 6px",
                      }}
                    >
                      {row.title}
                    </h3>
                    <p
                      style={{
                        fontSize: 17,
                        fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif",
                        fontWeight: 600,
                        lineHeight: 1.6,
                        margin: "0 0 10px",
                      }}
                    >
                      {row.who}
                    </p>
                    <p
                      style={{
                        fontSize: 18,
                        fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif",
                        lineHeight: 1.7,
                        margin: 0,
                      }}
                    >
                      {row.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 28 }}>
              <Link
                to="/afh-club/find-a-professional"
                className="bg-transparent"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  minHeight: 50,
                  padding: "12px 24px",
                  border: "2px solid #0a5648",
                  borderRadius: 10,
                  background: "#0a5648",
                  color: "#fff",
                  fontFamily: "'DM Sans', 'DM Sans Fallback', system-ui, sans-serif",
                  fontSize: 18,
                  fontWeight: 700,
                  textDecoration: "none",
                }}
              >
                Meet the professionals <RppArrow />
              </Link>
            </div>

            {/* ------------------------------------------------------------------
                REQUIRED DISCLOSURE. The featured broker receives compensation from some of the
                parties described above, so this block is not optional and should
                not be moved below the fold or reduced in size.
               ------------------------------------------------------------------ */}
            <div
              className="rpp-afh-disclosure"
              style={{
                marginTop: 40,
                background: "#ffffff",
                border: "1px solid #e7e5e4",
                borderLeft: "4px solid #084238",
                borderRadius: 4,
                padding: "26px 28px",
              }}
            >
              <p style={{ margin: "0 0 12px" }}>
                <strong>How this works, and how people are paid.</strong> Real Property Planning is an
                educational hub. It is not a brokerage, a management company, or an investment firm, and
                it does not employ the professionals described above. Each is an independent business
                that you engage directly and on your own terms.
              </p>
              <p style={{ margin: "0 0 12px" }}>
                {brokerageAttribution} {appraisalAttribution} {FEATURED_BROKER.name} is paid a
                commission through {FEATURED_BROKER.brokerage} only when {FEATURED_BROKER.pronoun.subject} represents a
                buyer or seller and the property sells. No one else described on this page pays or is paid through
                Real Property Planning. You are always free to work with professionals of your own choosing.
              </p>
              <p style={{ margin: 0 }}>
                Nothing on this page is an offer to sell or a solicitation of an offer to buy any
                security, nor is it financial, legal, or tax advice. Any financing or investment
                arrangement is negotiated solely between you and that party, and you should consult your
                own attorney and accountant before entering into one.
              </p>
            </div>
          </div>
        </section>

        <section style={{ background: "#fff", padding: "48px 24px" }}>
          <div style={{ maxWidth: 960, margin: "0 auto", textAlign: "center" }}>
            <p className="rpp-afh-kicker" style={{ color: "#0a5648", marginBottom: 12 }}>
              {t("afhClubPage.marketplace.eyebrow")}
            </p>
            <h2
              style={{
                fontSize: "clamp(26px, 3vw, 36px)",
                fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif",
                fontWeight: 700,
                color: "#1c1917",
                marginBottom: 16,
              }}
            >
              {t("afhClubPage.marketplace.heading")}
            </h2>
            <p
              style={{
                fontSize: 18,
                fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif",
                color: "#1c1917",
                maxWidth: 600,
                margin: "0 auto 32px",
                lineHeight: 1.7,
              }}
            >
              {t("afhClubPage.marketplace.description")}
            </p>
            <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
              <Link
                to="/afh-club/listings"
                style={{
                  display: "inline-block",
                  background: "#0a5648",
                  color: "#fff",
                  fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif",
                  fontWeight: 700,
                  fontSize: 15,
                  letterSpacing: "0.08em",
                  padding: "14px 32px",
                  borderRadius: 3,
                  textDecoration: "none",
                }}
              >
                {t("afhClubPage.marketplace.browseListings")}
              </Link>
              <Link
                to="/afh-submit"
                style={{
                  display: "inline-block",
                  background: "transparent",
                  color: "#0a5648",
                  fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif",
                  fontWeight: 700,
                  fontSize: 15,
                  letterSpacing: "0.08em",
                  padding: "14px 32px",
                  borderRadius: 3,
                  textDecoration: "none",
                  border: "2px solid #0a5648",
                }}
              >
                {t("afhClubPage.marketplace.submitListing")}
              </Link>
            </div>

            {/* Directory of every licensed home, not just those for sale. Uses a
              defaultValue so it reads correctly in all locales without needing a
              new key added to each of the eight translation files. */}
            <p style={{ marginTop: 28, fontSize: 17, lineHeight: 1.7 }}>
              <Link
                to="/afh-club/homes"
                style={{ color: "#1c1917", textDecoration: "underline", textUnderlineOffset: 4, fontWeight: 600 }}
              >
                {t("afhClubPage.marketplace.browseDirectory", {
                  defaultValue: "Or browse every licensed adult family home in Washington by city",
                })}
                {" "}<RppArrow />
              </Link>
            </p>
            {/* Financing (Oct 26, 2026, David): the Investing cube opens the
                homes for sale; this is where a buyer goes next. */}
            <p style={{ marginTop: 10, fontSize: 17, lineHeight: 1.7 }}>
              <Link to="/afh-club/how-to-finance-an-afh" style={{ color: "#1c1917", fontWeight: 600 }}>
                How to finance an adult family home <RppArrow />
              </Link>
            </p>
          </div>
        </section>

        {/* Browse by city */}
        <section style={{ maxWidth: 900, margin: "0 auto", padding: "0 24px 56px" }}>
          <p className="rpp-afh-kicker" style={{ textAlign: "center", color: "#1c1917", marginBottom: 14 }}>
            {t("afhClubPage.browseByCity")}
          </p>
          <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
            {AFH_CITY_PAGES.map((c) => ({ name: c.city, href: `/afh-club/for-sale/${c.slug}` })).map((c) => (
              <Link
                key={c.href}
                to={c.href}
                style={{
                  display: "inline-block",
                  background: "#ffffff",
                  color: "#1c1917",
                  fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif",
                  fontWeight: 600,
                  fontSize: 15,
                  padding: "8px 16px",
                  borderRadius: 20,
                  textDecoration: "none",
                  border: "1px solid #e7e5e4",
                }}
              >
                {c.name}, WA
              </Link>
            ))}
          </div>
        </section>

        {/* Category list */}
        <section style={{ maxWidth: 900, margin: "0 auto", padding: "56px 24px 80px" }}>
          <h2
            style={{
              fontSize: "clamp(28px, 3vw, 38px)",
              fontFamily: "'DM Sans', 'DM Sans Fallback', system-ui, sans-serif",
              fontWeight: 700,
              color: "#084238",
              marginBottom: 48,
            }}
          >
            {t("afhClubPage.exploreHeading")}
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {categories.map((cat, i) => (
              <Link
                key={cat.href}
                to={cat.href}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 24,
                  padding: "22px 0",
                  borderBottom: "1px solid #e7e5e4",
                  borderTop: i === 0 ? "1px solid #e7e5e4" : "none",
                  textDecoration: "none",
                  transition: "background 0.2s ease",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.background = "rgba(184,115,51,0.04)")
                }
                onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.background = "transparent")}
              >
                <div
                  style={{
                    flexShrink: 0,
                    width: 90,
                    height: 120,
                    borderRadius: 4,
                    overflow: "hidden",
                    background: cat.placeholder,
                    boxShadow: "0 2px 12px rgba(10,22,40,0.12)",
                  }}
                >
                  <img
                    src={cat.img}
                    alt={cat.title}
                    className="rpp-cover-edge"
                    width={90}
                    height={120}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                    loading="lazy"
                  />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <h3
                    style={{
                      fontSize: "clamp(20px, 2vw, 24px)",
                      fontWeight: 700,
                      color: "#084238",
                      margin: "0 0 8px",
                      lineHeight: 1.3,
                      fontFamily: "'DM Sans', 'DM Sans Fallback', system-ui, sans-serif",
                    }}
                  >
                    {cat.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "clamp(18px, 1.8vw, 20px)",
                      color: "#1c1917",
                      margin: "0 0 12px",
                      lineHeight: 1.65,
                      fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif",
                      fontWeight: 400,
                    }}
                  >
                    {cat.description}
                  </p>
                  <span
                    className="rpp-afh-kicker"
                    style={{ color: "#084238", display: "inline-flex", alignItems: "center", gap: 5 }}
                  >
                    {t("afhClubPage.exploreLabel")}
                    <RppArrow />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* What is an AFH */}
        <section style={{ background: "#ffffff", padding: "80px 24px" }}>
          <div style={{ maxWidth: 720, margin: "0 auto" }}>
            <p className="rpp-afh-eyebrow" style={{ margin: "0 0 16px" }}>
              {t("afhClubPage.whatIsAfh.eyebrow")}
            </p>
            <h2
              style={{
                fontSize: "clamp(30px, 3.5vw, 42px)",
                fontFamily: "'DM Sans', 'DM Sans Fallback', system-ui, sans-serif",
                fontWeight: 700,
                color: "#084238",
                lineHeight: 1.2,
                margin: "0 0 20px",
              }}
            >
              {t("afhClubPage.whatIsAfh.heading")}
            </h2>
            <p
              style={{
                fontSize: "clamp(19px, 2vw, 22px)",
                fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif",
                fontWeight: 400,
                color: "#1c1917",
                lineHeight: 1.85,
                margin: "0 0 22px",
              }}
            >
              {t("afhClubPage.whatIsAfh.paragraph1")}
            </p>
            <p
              style={{
                fontSize: "clamp(19px, 2vw, 22px)",
                fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif",
                fontWeight: 400,
                color: "#1c1917",
                lineHeight: 1.85,
                margin: "0 0 22px",
              }}
            >
              {t("afhClubPage.whatIsAfh.paragraph2")}
            </p>
            <p
              style={{
                fontSize: "clamp(19px, 2vw, 22px)",
                fontFamily: "'DM Sans', 'DM Sans Fallback', sans-serif",
                fontWeight: 400,
                color: "#1c1917",
                lineHeight: 1.85,
                margin: 0,
              }}
            >
              {t("afhClubPage.whatIsAfh.paragraph3")}
            </p>
          </div>
        </section>

        {/* Featured: AFH Marketplace */}
        <section
          className="rpp-afh-marketplace"
          style={{
            /* Dark green, flat. Was a teal gradient; a gradient makes the
               band's apparent width shift with screen size, so it read as a
               different band on different pages. One colour, like the navy
               band component.

               The 1px rule along the top edge matches the homepage hero band:
               #14161A, a very dark neutral rather than true black. Against a
               field this deep, pure black reads as a hole rather than an edge.
               borderTop rather than a wrapper or pseudo-element, so it is part
               of the band's own box and cannot drift out of alignment. */
            background: "#1F4A34",
            borderTop: "1px solid #14161A",
            padding: "56px 24px",
            color: "#ffffff",
          }}
        >
          <div style={{ maxWidth: 920, margin: "0 auto", textAlign: "center" }}>
            {/* Size, weight and letter-spacing now live in the class. Keeping
                letterSpacing inline made this h2 match
                  main [style*="letter-spacing"] { font-size: 14px !important }
                and collapse from clamp(28px, 4vw, 40px) to 14px. */}
            <h2 className="rpp-afh-marketplace-heading">{t("afhClubPage.readyToBuySell.heading")}</h2>
            <p style={{ margin: "0 auto 28px", maxWidth: 640 }}>{t("afhClubPage.readyToBuySell.description")}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 14, justifyContent: "center" }}>
              <Link
                to="/afh-club/listings"
                className="rpp-afh-btn-solid"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: "#ffffff",
                  fontSize: 16,
                  fontWeight: 700,
                  padding: "14px 28px",
                  borderRadius: 10,
                  textDecoration: "none",
                  minHeight: 52,
                  boxShadow: "0 4px 14px rgba(0,0,0,0.15)",
                }}
              >
                {t("afhClubPage.readyToBuySell.browseListings")}
              </Link>
              <Link
                to="/afh-submit"
                className="rpp-afh-btn-outline"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: "transparent",
                  fontSize: 16,
                  fontWeight: 700,
                  padding: "14px 28px",
                  borderRadius: 10,
                  textDecoration: "none",
                  minHeight: 52,
                  border: "2px solid rgba(255,255,255,0.85)",
                }}
              >
                {t("afhClubPage.readyToBuySell.sellYourAfh")}
              </Link>
            </div>
          </div>
        </section>

        <CTASection />
        <RouteFAQ />
        <DisclaimerSection />
      </main>
      <Footer />
    </>
  );
};

export default AFHClub;
