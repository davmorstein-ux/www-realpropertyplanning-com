import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Header from "@/components/Header";
import Footer, { HomeChecklistSignup } from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import AskBox from "@/components/AskBox";
import { HomeNewOnSite, HomeFounder } from "@/components/home/HomeNewAndFounder";
import HomeTileIntro from "@/components/HomeTileIntro";
import FilmCarousel from "@/components/home/FilmCarousel";
import { ArrowRight, Calculator, ClipboardCheck, HandHeart, KeyRound, Scale, Stethoscope, ChevronRight } from "lucide-react";
import { HOMEPAGE_CALCULATOR_CLAIM } from "@/data/calculatorIndex";
import { HOMEPAGE_GUIDE_CLAIM } from "@/data/guideLibrary";
import field1200 from "@/assets/hero/hero-care-1200.webp"; /* iStock 1684211965 (licensed Dec 17, 2026) */
import field1800 from "@/assets/hero/hero-care-1800.webp"; /* iStock 1684211965 (licensed Dec 17, 2026) */
import field2400 from "@/assets/hero/hero-care-2400.webp"; /* iStock 1684211965 (licensed Dec 17, 2026) */
import fieldPhone480 from "@/assets/hero/hero-care-phone-480.webp";
import fieldPhone800 from "@/assets/hero/hero-care-phone-800.webp";
import fieldPhone1200 from "@/assets/hero/hero-care-phone-1200.webp";
import afhGlyph from "@/assets/perf/afh-club-glyph.webp";
/* Hero slides (Dec 17, 2026): David's licensed iStock photos. */
import slideExecutor from "@/assets/hero/slide-executor-1600.webp"; /* iStock 2238131359 (licensed) */
import slideProbate from "@/assets/hero/slide-probate-1600.webp"; /* iStock 2196693088 (licensed) */
import slideInherited from "@/assets/hero/slide-inherited-1600.webp"; /* iStock 2152356157 (licensed), mirrored so the hand is on the right, white added below */
/* Dec 18, 2026: phone-size copies, so a phone downloads an 800-pixel photo instead of the 1600-pixel laptop one. */
import slideExecutorSm from "@/assets/hero/slide-executor-800.webp";
import slideProbateSm from "@/assets/hero/slide-probate-800.webp";
import slideInheritedSm from "@/assets/hero/slide-inherited-800.webp";

/**
 * Homepage "B2" (Dec 10, 2026, David, from mock-ups modelled on the feel of
 * Apple's product pages). Replaces RPPHomeV3, which is kept so the route in
 * App.tsx can be switched back in one line.
 *
 * What David decided, and why:
 *  - Phones first: over 80% of visitors are on phones.
 *  - Room to breathe. The old goal of fitting all four tiles on the first phone
 *    screen is what made the top of the page look congested; it is dropped.
 *  - White page, no tinted boxes behind titles. Photo, then title, nothing else.
 *  - "Life, continued." with the three topics as bold bullets beside the door.
 *    The four-line sentence was "too heavy"; do not bring a sentence back here.
 *  - The door (later the same day): David's own image, a still picture. It opens
 *    INWARD, toward the viewer, as real front doors and the logo's door do. Its
 *    bright red was shifted to the page's garnet and the greens calmed a little.
 *    Square corners, no floor: the door and its frame stand on the white page.
 *    Walnut-brown trim: white trim vanished into the page, and the honey-oak he
 *    first sent was darkened so it would not compete with the garnet.
 *    Dec 11, 2026 (David): navy frame so the door looks less like a typical
 *    door and echoes the logo's red door in a navy "A". Same day he replaced
 *    the picture with his new render (modern squared trim with a cap). Its blue
 *    was matched to the logo navy (trim median now 1,41,92 vs logo #00295C) and
 *    the door's red shifted to the site garnet, as with the walnut version.
 *    door-navy-*.webp come from a 985x1478 master cut from his 1024x1536 file;
 *    door-walnut-*.webp are kept in case he wants the walnut frame back.
 *    Do not round it like the photos (David: rounded frame corners "look odd").
 *    The old swinging door (DoorHero, door-open/ frames) is only used by V3.
 *  - One button colour, garnet. AFH Club stays hunter green.
 *  - Dec 15, 2026 (David): the door gave way to a licensed iStock photo (adult
 *    daughter between her parents in an open field), chosen over many others for
 *    visible faces, no cane, a setting that could pass for Washington and a pale
 *    sky. The sky was whitened in the image files (hair edges kept) so the photo
 *    rises out of the white page; laptops fade its left and bottom edges into the
 *    page. Headline: "Life" in Kaushan Script, garnet, larger and tilted (its comma is
 *    hidden from view but kept for screen readers and search); then
 *    "continued." in bold charcoal #3d3d3d. The lead is a small charcoal capitals
 *    label with a thin black rule ("WASHINGTON STATE GUIDANCE ON", no colon), and
 *    the three topics with no bullets (garnet house bullets were tried and
 *    removed the same day so "Life" is the only red). He chose all of these; the door files stay
 *    in src/assets/hero for V3 and in case he wants it back.
 *
 * The h1 holds the slogan, the state and the three topics, so the subject of the
 * page is in its main heading. vite.config.ts ROUTE_METADATA["/"].h1 matches it.
 *
 * CSS: everything is scoped under main#main-content.hb, whose id outranks the
 * !important element rules in index.css. Class names start hb- and avoid the
 * substrings index.css restyles (card, tile, section, btn, cta). The homepage
 * looks of the header and footer live in those components (rpp-hdr-home,
 * rpp-ftr-home). No backticks inside the CSS.
 */

/* Edge print under each film frame (Dec 17, 2026, David wanted the film's markings back, small). */

/* Dec 15, 2026 (David): garnet line art instead of the AI-generated object photos
   (outside feedback: they looked AI-made, and the Medicare/Medicaid picture showed
   made-up benefit cards). Same icon set as the journey hubs (lucide-react). White
   with a thin outline: no tinted boxes on this page. Photos are for people (hero,
   four choices); line art is for topics and tools. */
const GUIDES = [
  { title: "I’m the executor. Where do I start?", guide: "Executor's 10-step checklist", href: "/resources/washington-executors-10-step-checklist", Icon: ClipboardCheck },
  { title: "The house has to go through probate", guide: "How probate sales work", href: "/guides/how-probate-real-estate-works", Icon: Scale },
  { title: "Mom or Dad needs more care", guide: "Senior housing & care options", href: "/understanding-housing-care-options", Icon: HandHeart },
  { title: "We inherited a house.\nWhat do we do?", guide: "What to do with it", href: "/guides/inherited-house-washington", Icon: KeyRound },
];

const FIELD_SET = `${field1200} 1200w, ${field1800} 1800w, ${field2400} 2400w`;
const FIELD_PHONE_SET = `${fieldPhone480} 480w, ${fieldPhone800} 800w, ${fieldPhone1200} 1200w`;

const CSS = `
main#main-content.hb { background: #ffffff; color: #1c1917; font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif; --hb-red: #8F1A2B; --hb-red-dark: #741422; --hb-navy: #0D3A76; --hb-navy-dark: #082A57; overflow-x: clip; }
main#main-content.hb :is(h1, h2, h3, p, span, a, li, b) { font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif !important; }
main#main-content.hb .hb-wrap { width: min(1180px, calc(100% - 40px)); margin: 0 auto; padding: 0; }
main#main-content.hb a { text-decoration: none !important; }
/* One even rhythm between sections (Dec 18, 2026): 64px apart on phones, 88px on laptops. */
main#main-content.hb section.hb-band.hb-start { padding-bottom: 14px !important; }
main#main-content.hb section.hb-band { background: #ffffff !important; padding: 32px 0 !important; margin: 0 !important; }
/* The checklist signup sits just above the AFH Club band (Dec 17, 2026): one band's gap between them, not three. */

main#main-content.hb section.hb-news .rpp-footer-news { margin-bottom: 0 !important; }
main#main-content.hb section.hb-news .rpp-news-fine.rpp-news-fine a { font-weight: 400 !important; text-decoration: underline !important; text-underline-offset: 3px; }
main#main-content.hb h2.hb-h { font-size: 33px !important; font-weight: 700 !important; line-height: 1.1 !important; letter-spacing: -0.03em !important; color: #1c1917 !important; margin: 0 !important; padding: 0 !important; text-wrap: balance; }
main#main-content.hb p.hb-p { font-size: 19px !important; font-weight: 400 !important; line-height: 1.5 !important; color: #44403c !important; margin: 14px auto 0 !important; max-width: 23em !important; text-wrap: balance; }
main#main-content.hb a:focus-visible { outline: 3px solid var(--hb-red) !important; outline-offset: 5px !important; border-radius: 14px; }

/* Navy pill (Dec 15, 2026, David: buttons navy like the header Get Connected,
   garnet for line art and "Life"). Right arrow after the words; Send keeps a
   send arrow. */
main#main-content.hb .hb-pill { display: inline-flex !important; align-items: center; justify-content: center; gap: 10px; min-height: 52px; padding: 12px 24px 12px 28px !important; border-radius: 999px !important; border: 0 !important; background: var(--hb-navy) !important; color: #ffffff !important; font-size: 18px !important; font-weight: 600 !important; line-height: 1.2 !important; letter-spacing: 0 !important; white-space: nowrap; box-shadow: none !important; transition: background-color 0.15s ease; }
main#main-content.hb a.hb-more { display: inline-flex !important; align-items: center; gap: 10px; min-height: 44px; font-size: 19px !important; font-weight: 600 !important; line-height: 1.3 !important; color: var(--hb-red) !important; }
main#main-content.hb a.hb-more svg { width: 25px; height: 25px; flex: none; }
main#main-content.hb .hb-pill svg.hb-pill-arrow { width: 19px; height: 19px; flex: none; }

/* HERO (Dec 15, 2026). Phones and tablets: headline, label, topics, then the
   photo full width. Laptops (1000px+): text on the left, photo on the right 58%,
   its left and bottom edges fading into the white page. The sky is white in the
   files themselves. */
main#main-content.hb div.rpp-door-hero { position: relative; background: #ffffff !important; padding: 34px 0 0 !important; margin: 0 !important; border: 0 !important; }
main#main-content.hb div.rpp-door-hero div.rpp-door-inner { display: block !important; position: relative; z-index: 2; width: min(480px, calc(100% - 40px)) !important; max-width: none !important; margin: 0 auto !important; padding: 0 !important; }
main#main-content.hb div.hb-h1 { margin: 0 !important; padding: 0 !important; text-align: left !important; font-size: 23px !important; line-height: 1.2 !important; color: #1c1917 !important; max-width: none !important; }
main#main-content.hb div.hb-h1 p.hb-slogan { display: block; white-space: nowrap; font-size: clamp(36px, 10.6vw, 52px) !important; font-weight: 700 !important; line-height: 1.1 !important; letter-spacing: -0.045em !important; color: #3d3d3d !important; margin: 0; padding: 0.12em 0 0 0.17em; }
main#main-content.hb div.hb-h1 p.hb-slogan span.hb-life { display: inline-block; font-family: 'Kaushan Life', 'Kaushan Script', 'DM Sans', 'DM Sans Fallback', cursive !important; font-size: 1.62em !important; font-weight: 400 !important; letter-spacing: 0 !important; line-height: 1 !important; color: var(--hb-red) !important; margin-right: 0.04em; transform: rotate(-7deg); transform-origin: left bottom; }
main#main-content.hb div.hb-h1 p.hb-slogan span.hb-cont { font-size: inherit !important; font-weight: inherit !important; letter-spacing: inherit !important; line-height: inherit !important; color: #3d3d3d !important; }
/* Dec 22, 2026 (David, from real users' feedback: say what the site is right after the slogan).
   His wording; "guidance", never "help". Logo navy (#00295C) so it stands apart from the grey slogan and topics. */
main#main-content.hb div.hb-h1 span.hb-tagline { display: block; max-width: 30em; margin: 18px 0 0 0.2em; white-space: normal; font-size: clamp(17px, 4.6vw, 21px) !important; font-weight: 600 !important; line-height: 1.38 !important; letter-spacing: -0.01em !important; color: #00295C !important; }
main#main-content.hb div.hb-h1 .hb-topics { display: block; margin: 28px 0 0; }
main#main-content.hb div.hb-h1 span.hb-topicrow { display: contents; }
main#main-content.hb div.hb-h1 a.hb-topic svg { flex: none; color: #0D3A76; opacity: .55; transition: opacity .2s ease, transform .2s ease; }
@media (hover: hover) { main#main-content.hb div.hb-h1 a.hb-topic:hover { color: #0D3A76 !important; } main#main-content.hb div.hb-h1 a.hb-topic:hover svg { opacity: 1; transform: translateX(3px); } }
main#main-content.hb div.hb-h1 span.hb-lead { display: inline-block; text-transform: uppercase; font-size: 15px !important; font-weight: 700 !important; line-height: 1.3 !important; letter-spacing: 0.16em !important; color: #3d3d3d !important; padding: 0 0 10px; margin: 0 0 12px; border-bottom: 1px solid #1c1917; white-space: nowrap; }
main#main-content.hb div.hb-h1 a.hb-topic { display: flex; align-items: center; gap: 10px; width: max-content; text-decoration: none !important; position: relative; padding: 7px 0; white-space: nowrap; font-size: clamp(22px, 6.4vw, 27px) !important; font-weight: 700 !important; line-height: 1.2 !important; letter-spacing: -0.02em !important; color: #3d3d3d !important; }
main#main-content.hb div.hb-h1 span.hb-sr { position: absolute !important; width: 1px !important; height: 1px !important; overflow: hidden !important; clip-path: inset(50%) !important; white-space: nowrap !important; }
main#main-content.hb div.rpp-door-hero picture { position: relative; display: block; line-height: 0; margin: 26px 0 0; }
/* Hero slides (Dec 17, 2026): the pictures share one box; .hb-rot carries the margin. */
main#main-content.hb div.rpp-door-hero div.hb-rot { position: relative; margin: 26px 0 0; }
main#main-content.hb div.rpp-door-hero div.hb-rot picture { margin: 0; }
/* Dec 18, 2026: only two photos are ever showing: the one fading in (on top) and the one it covers.
   Older ones drop out instantly while hidden, so going from the last photo back to the first
   no longer uncovers the photo before it. */
main#main-content.hb div.rpp-door-hero picture.hb-slide { position: absolute; inset: 0; z-index: 1; opacity: 0; transition: none; }
main#main-content.hb div.rpp-door-hero picture.hb-slide img.rpp-door-img { height: 100% !important; aspect-ratio: auto; }
main#main-content.hb div.rpp-door-hero picture.hb-slide.hb-on { opacity: 1; z-index: 2; transition: opacity 3s cubic-bezier(.4,0,.6,1); }
main#main-content.hb div.rpp-door-hero picture.hb-slide.hb-hold { opacity: 1; }
main#main-content.hb div.rpp-door-hero picture.hb-slide.hb-out { opacity: 0; transition: opacity 3s cubic-bezier(.4,0,.6,1); }
/* The field photo's sky is already near-white; other slides get a soft top fade so they don't start on a hard line. */
main#main-content.hb div.rpp-door-hero div.hb-rot picture::before { content: ""; position: absolute; inset: 0 0 auto 0; height: 14%; z-index: 1; pointer-events: none; background: linear-gradient(180deg, #ffffff 0%, rgba(255,255,255,0.6) 35%, rgba(255,255,255,0) 100%); }
/* Dec 19, 2026 (David): each caption fades exactly like its photo: same 3s, same easing,
   at the same moment. The new caption fades in while the old one fades out, just as the
   new photo fades in over the old one. */
/* Dec 19, 2026 (David): Safari draws fading text on its own layer, then redraws it on the
   page when the fade ends, a hair off: the caption seemed to jump as each photo finished.
   Keeping every caption on its own layer the whole time means it is never redrawn. */
/* Dec 25, 2026 (David: the caption under the still photo looked jumpy on his iPhone).
   With HERO_STILL nothing fades, so the caption no longer needs its own layer; on iOS a
   layered line of text can shift a pixel or two against the page while scrolling. */
/* Dec 20, 2026: the dot is a real <span> inside the button. It used to be the
   button's ::before (absolutely positioned, will-change: transform), and on
   David's iPhone Safari cut every dot off at its middle: WebKit clips
   generated content inside an empty <button>. Do not move it back to ::before. */
/* Dec 21, 2026 (David, iPhone: "take a look at the dots"): the current dot grew by scale(1.15), which
   Safari draws as a soft, slightly blurred circle with a faint ring. It now grows by its real size
   (9px to 11px), so every dot is a crisp circle, centred in the same 26 x 44 tap area. */
/* Dec 19, 2026 (David): the dots change with the same 3s fade as the photo and caption:
   the old dot fades to grey and shrinks back while the new one fades to navy and grows,
   instead of jumping across in a third of a second. */
/* A sitewide rule adds an arrow-in-a-circle after buttons; not here. */
main#main-content.hb div.rpp-door-hero picture::after { content: ""; position: absolute; inset: 0; pointer-events: none; background: linear-gradient(0deg, rgba(255,255,255,1.000) 0.0%, rgba(255,255,255,0.969) 3.3%, rgba(255,255,255,0.884) 6.7%, rgba(255,255,255,0.762) 10.0%, rgba(255,255,255,0.619) 13.3%, rgba(255,255,255,0.470) 16.7%, rgba(255,255,255,0.330) 20.0%, rgba(255,255,255,0.209) 23.3%, rgba(255,255,255,0.115) 26.7%, rgba(255,255,255,0.051) 30.0%, rgba(255,255,255,0.016) 33.3%, rgba(255,255,255,0.002) 36.7%, rgba(255,255,255,0.000) 40.0%); }
main#main-content.hb div.rpp-door-hero img.rpp-door-img { display: block !important; position: static !important; width: 100% !important; height: auto !important; aspect-ratio: 1200 / 1000; max-width: none !important; max-height: none !important; margin: 0 !important; object-fit: cover; object-position: 50% 40%; border-radius: 0 !important; }

/* FOUR CHOICES, and the guides below: photo, then title. No box. */
main#main-content.hb section.hb-start { padding: 60px 0 50px !important; }
main#main-content.hb section.hb-start h2.hb-h { text-align: center !important; font-size: clamp(23px, 6.9vw, 34px) !important; letter-spacing: -0.035em !important; margin: 0 0 32px !important; }
/* Dec 22, 2026 (David): a line under the question. */
main#main-content.hb section.hb-start h2.hb-h { margin-bottom: 14px !important; }
/* Stacked on every screen (the question, then the link under it), in the page's dark text. */
/* Dec 28, 2026 (owner): "Ask a question" is a small raised navy pill, like the other buttons. */
main#main-content.hb section.hb-start p.hb-sub { display: block; width: 100%; max-width: none !important; text-align: center !important; margin: 0 auto 18px !important; font-size: 18px !important; font-weight: 500 !important; line-height: 1.35 !important; color: #57534e !important; }
main#main-content.hb .hb-four { display: grid !important; grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 36px 16px !important; margin: 0 !important; padding: 0 !important; list-style: none !important; }
main#main-content.hb .hb-four > li { margin: 0 !important; padding: 0 !important; list-style: none !important; }
main#main-content.hb a.hb-pic { display: block !important; background: none !important; border: 0 !important; box-shadow: none !important; padding: 0 !important; height: 100%; }
main#main-content.hb a.hb-pic img { display: block !important; width: 100% !important; height: auto !important; max-width: none !important; margin: 0 !important; border-radius: 18px !important; object-fit: cover; background: #efeeec; }
main#main-content.hb .hb-start a.hb-pic img { aspect-ratio: 1160 / 793; }
main#main-content.hb .hb-guides span.hb-glyph { display: flex; align-items: center; justify-content: center; aspect-ratio: 16 / 10; background: #ffffff; border: 1px solid #d6d3d1; border-radius: 18px; color: var(--hb-red); transition: border-color 0.15s ease; }
/* Guide titles centred under their icon cards (Dec 15, 2026, David). */
/* Titles centred under every photo tile and icon card (Dec 15, 2026, David); on
   laptops the ring arrow sits right after the title. */
main#main-content.hb a.hb-pic span.hb-name { text-align: center !important; }
main#main-content.hb .hb-guides a.hb-pic span.hb-name { text-align: center !important; white-space: pre-line; }
main#main-content.hb .hb-guides span.hb-glyph svg { width: 40%; height: 40%; max-width: 72px; max-height: 72px; flex: none; }
main#main-content.hb a.hb-pic span.hb-row { display: flex; justify-content: center; text-align: center; align-items: flex-start; gap: 10px; padding: 13px 2px 0; }
main#main-content.hb a.hb-pic span.hb-name { font-size: clamp(18px, 5.1vw, 22px) !important; font-weight: 700 !important; line-height: 1.18 !important; letter-spacing: -0.015em !important; color: #1c1917 !important; text-wrap: balance; }
/* Ring arrows on laptops only: on phones they were clutter (David saw both). */
main#main-content.hb a.hb-pic span.hb-go { display: none; color: var(--hb-red) !important; line-height: 0 !important; flex: none; }

/* ASK A QUESTION */
main#main-content.hb section.hb-ask { text-align: center; }
main#main-content.hb .hb-ask .rpp-ask.rpp-ask { background: #ffffff; border: 0; border-radius: 0; box-shadow: none; padding: 0; max-width: 760px; }
main#main-content.hb .hb-ask .rpp-ask-headrow { display: block; margin: 0 0 24px; }
main#main-content.hb .hb-ask p.rpp-ask-privacy.rpp-ask-privacy { text-align: center; }
main#main-content.hb .hb-ask h2.rpp-ask-h { text-align: center !important; font-size: 33px !important; font-weight: 700 !important; line-height: 1.1 !important; letter-spacing: -0.03em !important; color: #1c1917 !important; }
main#main-content.hb .hb-ask .rpp-ask-headrow p.rpp-ask-sub { text-align: center !important; font-size: 19px !important; line-height: 1.5 !important; color: #44403c !important; margin: 14px auto 0 !important; max-width: none !important; text-wrap: balance; }
main#main-content.hb .hb-ask .rpp-ask-form { display: flex; flex-direction: column; flex-wrap: nowrap; gap: 8px; border: 1.5px solid #78716c; border-radius: 28px; padding: 10px; background: #ffffff; }
main#main-content.hb .hb-ask .rpp-ask-form:focus-within { border-color: var(--hb-navy); box-shadow: 0 0 0 3px rgba(13, 58, 118, 0.2); }
main#main-content.hb .hb-ask textarea.rpp-ask-input { flex: none !important; width: 100% !important; height: 58px !important; min-height: 0 !important; padding: 7px 14px !important; font-size: 17px !important; line-height: 1.3 !important; border: 0 !important; outline: none !important; box-shadow: none !important; background: transparent !important; }
main#main-content.hb .hb-ask textarea.rpp-ask-input::placeholder { color: #57534e; opacity: 1; }
main#main-content.hb .hb-ask button.rpp-ask-send { display: inline-flex; align-items: center; justify-content: center; gap: 9px; width: 100%; min-height: 54px; padding: 10px 28px 10px 24px !important; border-radius: 999px !important; background: var(--hb-navy) !important; color: #ffffff !important; font-size: 18px !important; font-weight: 600 !important; }
main#main-content.hb .hb-ask button.rpp-ask-send::before { content: ""; width: 17px; height: 17px; flex: none; background: #ffffff; clip-path: polygon(10.4% 46.7%, 89.6% 14.6%, 57.5% 93.7%, 48.3% 56.7%); }
main#main-content.hb .hb-ask .rpp-ask-result { text-align: left; }
main#main-content.hb .hb-ask .rpp-ask-answer { background: #ffffff; border: 1px solid #d6d3d1; border-radius: 20px; }
main#main-content.hb .hb-ask .rpp-ask-result a.rpp-ask-link { color: var(--hb-red) !important; text-decoration: underline !important; }
main#main-content.hb .hb-ask a.hb-more { margin-top: 30px; }

/* GUIDES */
main#main-content.hb .hb-top { margin: 0 0 26px; }
main#main-content.hb .hb-top a.hb-more { margin-top: 8px; }

/* TWO PANELS */
main#main-content.hb .hb-two { display: grid; grid-template-columns: minmax(0, 1fr); gap: 20px; }
main#main-content.hb a.hb-panel { display: flex !important; flex-direction: column; align-items: center; text-align: center; background: #ffffff !important; border: 1px solid #d6d3d1 !important; border-radius: 24px !important; box-shadow: none !important; padding: 38px 22px 40px !important; transition: border-color 0.15s ease; }
main#main-content.hb a.hb-panel span.hb-badge { display: flex; align-items: center; justify-content: center; width: 84px; height: 84px; border-radius: 50%; border: 1.5px solid rgba(143, 26, 43, 0.2); color: var(--hb-red); margin: 0 0 22px; }
main#main-content.hb a.hb-panel span.hb-badge svg { width: 44px; height: 44px; flex: none; }
main#main-content.hb a.hb-panel .hb-pill { margin: 24px 0 0; }

/* WHAT IS HERE */
main#main-content.hb section.hb-offers h2.hb-h { text-align: center !important; font-size: clamp(23px, 6.9vw, 34px) !important; letter-spacing: -0.035em !important; margin: 0 0 32px !important; }
main#main-content.hb .hb-nums { display: grid !important; grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 40px 14px !important; margin: 0 !important; padding: 0 !important; list-style: none !important; }
main#main-content.hb .hb-nums > li { margin: 0 !important; padding: 0 !important; list-style: none !important; }
main#main-content.hb ul.hb-nums { position: relative; }
main#main-content.hb ul.hb-nums > li.hb-pointer-slot { position: absolute !important; left: 0; top: 0; width: 0; height: 0; pointer-events: none; }
main#main-content.hb span.hb-pointer { position: absolute; left: 0; top: 0; z-index: 2; display: block; width: 30px; height: 30px; opacity: 0; pointer-events: none; color: #0D3A76; filter: drop-shadow(0 2px 3px rgba(13, 58, 118, 0.28)); }
/* Newsletter envelope (Dec 16, 2026, David): the flap flips open and a letter rises
   when the pointer lands on it (or on hover), and closes when the pointer moves on. */
/* Dec 28, 2026 (David): pages flip in the book, and the calculator keys blink as if
   pressed, in place of counting the numbers up (which re-wrapped the pills). */
main#main-content.hb svg .hb-leaf { opacity: 0; transform-box: view-box; transform-origin: 12px 12px; }
@keyframes hb-leaf { 0% { opacity: 1; transform: scaleX(1); } 85% { opacity: 1; } 100% { opacity: 0; transform: scaleX(-1); } }
main#main-content.hb .hb-nums li.hb-flip svg .hb-leaf1 { animation: hb-leaf .95s ease-in-out 0.20s 1 both; }
main#main-content.hb .hb-nums li.hb-flip svg .hb-leaf2 { animation: hb-leaf .95s ease-in-out 0.62s 1 both; }
main#main-content.hb .hb-nums li.hb-flip svg .hb-leaf3 { animation: hb-leaf .95s ease-in-out 1.04s 1 both; }
main#main-content.hb .hb-nums li.hb-flip svg .hb-leaf4 { animation: hb-leaf .95s ease-in-out 1.46s 1 both; }
main#main-content.hb .hb-nums li.hb-flip svg .hb-leaf5 { animation: hb-leaf .95s ease-in-out 1.88s 1 both; }
main#main-content.hb .hb-nums li.hb-flip svg .hb-leaf6 { animation: hb-leaf .95s ease-in-out 2.30s 1 both; }
@keyframes hb-key { 0%, 100% { opacity: 1; } 45%, 60% { opacity: 0; } }
main#main-content.hb .hb-nums li.hb-press svg .hb-k1 { animation: hb-key .2s linear .05s 3; }
main#main-content.hb .hb-nums li.hb-press svg .hb-k5 { animation: hb-key .2s linear .25s 2; }
main#main-content.hb .hb-nums li.hb-press svg .hb-k3 { animation: hb-key .2s linear .4s 3; }
main#main-content.hb .hb-nums li.hb-press svg .hb-k4 { animation: hb-key .2s linear .15s 2; }
main#main-content.hb .hb-nums li.hb-press svg .hb-k2 { animation: hb-key .2s linear .55s 2; }
main#main-content.hb .hb-nums li.hb-press svg .hb-k6 { animation: hb-key .2s linear .85s 2; }
@media (hover: hover) {
  main#main-content.hb .hb-nums a:hover svg .hb-leaf1 { animation: hb-leaf .95s ease-in-out 0.05s 1 both; }
  main#main-content.hb .hb-nums a:hover svg .hb-leaf2 { animation: hb-leaf .95s ease-in-out 0.47s 1 both; }
  main#main-content.hb .hb-nums a:hover svg .hb-leaf3 { animation: hb-leaf .95s ease-in-out 0.89s 1 both; }
  main#main-content.hb .hb-nums a:hover svg .hb-leaf4 { animation: hb-leaf .95s ease-in-out 1.31s 1 both; }
  main#main-content.hb .hb-nums a:hover svg .hb-leaf5 { animation: hb-leaf .95s ease-in-out 1.73s 1 both; }
  main#main-content.hb .hb-nums a:hover svg .hb-leaf6 { animation: hb-leaf .95s ease-in-out 2.15s 1 both; }
  main#main-content.hb .hb-nums a:hover svg .hb-k1 { animation: hb-key .2s linear 0s 3; }
  main#main-content.hb .hb-nums a:hover svg .hb-k5 { animation: hb-key .2s linear .2s 2; }
  main#main-content.hb .hb-nums a:hover svg .hb-k3 { animation: hb-key .2s linear .35s 3; }
  main#main-content.hb .hb-nums a:hover svg .hb-k4 { animation: hb-key .2s linear .1s 2; }
  main#main-content.hb .hb-nums a:hover svg .hb-k2 { animation: hb-key .2s linear .5s 2; }
  main#main-content.hb .hb-nums a:hover svg .hb-k6 { animation: hb-key .2s linear .8s 2; }
}
@media (prefers-reduced-motion: reduce) { main#main-content.hb svg .hb-leaf, main#main-content.hb svg .hb-key { animation: none !important; } }
main#main-content.hb svg.hb-env { overflow: visible; }
main#main-content.hb svg.hb-env .hb-env-flap { transform-box: view-box; transform-origin: 12px 6.2px; transition: transform 0.35s ease 0s; }
main#main-content.hb svg.hb-env .hb-env-letter { opacity: 0; transform: translateY(4px); transition: transform 0.35s ease 0s, opacity 0.2s ease 0s; }
main#main-content.hb .hb-nums li.hb-here svg.hb-env .hb-env-flap { transform: scaleY(-1); transition-delay: 0.75s; }
main#main-content.hb .hb-nums li.hb-here svg.hb-env .hb-env-letter { opacity: 1; transform: translateY(-5px); transition-delay: 1.05s; }
@media (hover: hover) {
  main#main-content.hb .hb-nums a:hover svg.hb-env .hb-env-flap { transform: scaleY(-1); transition-delay: 0s; }
  main#main-content.hb .hb-nums a:hover svg.hb-env .hb-env-letter { opacity: 1; transform: translateY(-5px); transition-delay: 0.25s; }
}
@media (prefers-reduced-motion: reduce) {
  main#main-content.hb svg.hb-env .hb-env-flap, main#main-content.hb svg.hb-env .hb-env-letter { transition: none !important; }
}
main#main-content.hb .hb-nums span.hb-num { display: inline-block; }
@keyframes hb-pop { 0% { transform: scale(1); } 40% { transform: scale(1.12) translateY(-3px); } 70% { transform: scale(0.98); } 100% { transform: scale(1); } }
main#main-content.hb svg.hb-pro { overflow: visible; }
main#main-content.hb svg.hb-pro .hb-wave { opacity: 0; transform-box: view-box; transform-origin: 17.5px 15.3px; transform: rotate(75deg); transition: transform 0.3s ease, opacity 0.2s ease; }
@keyframes hb-wave { 0%, 100% { transform: rotate(0deg); } 25% { transform: rotate(-22deg); } 75% { transform: rotate(14deg); } }
main#main-content.hb .hb-nums li.hb-here svg.hb-pro .hb-wave { opacity: 1; transform: rotate(0deg); transition-delay: 0.8s; animation: hb-wave 0.6s ease-in-out 1.15s 2; }
@media (hover: hover) {
  main#main-content.hb .hb-nums a:hover span.hb-num { animation: hb-pop 0.55s ease 0s 1 both; }
  main#main-content.hb .hb-nums a:hover svg.hb-pro .hb-wave { opacity: 1; transform: rotate(0deg); transition-delay: 0s; animation: hb-wave 0.6s ease-in-out 0.3s 2; }
}
@media (prefers-reduced-motion: reduce) {
  main#main-content.hb .hb-nums span.hb-num, main#main-content.hb svg.hb-pro .hb-wave { animation: none !important; transition: none !important; }
}
main#main-content.hb span.hb-pointer svg { display: block; width: 30px; height: 30px; fill: currentColor; stroke: #ffffff; stroke-width: 1.4; stroke-linejoin: round; transform: rotate(-90deg); }
main#main-content.hb .hb-nums a { display: flex !important; flex-direction: column; align-items: center; text-align: center; min-height: 44px; }
main#main-content.hb .hb-nums span.hb-fig { display: flex; align-items: center; justify-content: center; height: 58px; font-size: 54px !important; font-weight: 700 !important; line-height: 1 !important; letter-spacing: -0.04em !important; color: var(--hb-red) !important; }
main#main-content.hb .hb-nums span.hb-fig svg { width: 52px; height: 52px; }
main#main-content.hb .hb-nums span.hb-what span.hb-n, main#main-content.hb .hb-nums span.hb-what span.hb-n span.hb-count { font-weight: 700 !important; color: var(--hb-red) !important; }
main#main-content.hb .hb-nums span.hb-what { margin-top: 8px; font-size: 18px !important; font-weight: 500 !important; line-height: 1.35 !important; color: #1c1917 !important; }
/* Dec 28, 2026 (owner): "Get answer" and "Sign me up" are raised navy buttons, matching the
   chosen-topic pill and the AFH Club button. */
main#main-content.hb .hb-ask button.rpp-ask-send, main#main-content.hb section.hb-news button.rpp-news-submit { background: linear-gradient(180deg, #2a5ca3 0%, #12458a 38%, #0D3A76 62%, #0a2f61 100%) !important; border: 0 !important; box-shadow: inset 0 1.5px 0 rgba(255,255,255,.35), inset 0 -2px 4px rgba(0,0,0,.18), 0 5px 0 #061f45, 0 12px 18px -6px rgba(6,31,69,.55) !important; margin-bottom: 5px; text-shadow: 0 1px 1px rgba(0,0,0,.3); transition: transform .12s ease, box-shadow .12s ease, filter .2s ease !important; }
main#main-content.hb .hb-ask button.rpp-ask-send:active, main#main-content.hb section.hb-news button.rpp-news-submit:active { transform: translateY(4px); box-shadow: inset 0 1.5px 0 rgba(255,255,255,.3), inset 0 -1px 3px rgba(0,0,0,.2), 0 1px 0 #061f45, 0 5px 10px -5px rgba(6,31,69,.5) !important; }
@media (hover: hover) { main#main-content.hb .hb-ask button.rpp-ask-send:hover, main#main-content.hb section.hb-news button.rpp-news-submit:hover { filter: brightness(1.1); background: linear-gradient(180deg, #2a5ca3 0%, #12458a 38%, #0D3A76 62%, #0a2f61 100%) !important; } }
/* Dec 29, 2026 (Section 3 review): the newsletter button is a plain solid navy pill with a light shadow, no raised edge. */
main#main-content.hb section.hb-news button.rpp-news-submit.rpp-news-big { background: #0D3A76 !important; background-image: none !important; box-shadow: 0 2px 6px -2px rgba(13,58,118,.35) !important; filter: none !important; }
@media (hover: hover) { main#main-content.hb section.hb-news button.rpp-news-submit.rpp-news-big:hover { background: #0a2f60 !important; background-image: none !important; filter: none !important; box-shadow: 0 3px 8px -3px rgba(13,58,118,.45) !important; } }
/* Dec 29, 2026 (Section 4 review). Get an answer: the same plain solid navy pill as
   Subscribe for free, no paper plane. Cards: simple navy chevrons, charcoal lines. Resource
   pills: darker borders like the topic pills, navy labels, a little larger, no icon. A bit less
   space above Ask a question and above What you'll find here. */
main#main-content.hb .hb-ask button.rpp-ask-send.rpp-ask-send { background: #0D3A76 !important; background-image: none !important; box-shadow: 0 2px 6px -2px rgba(13,58,118,.35) !important; filter: none !important; margin-bottom: 0 !important; font-weight: 600 !important; }
@media (hover: hover) { main#main-content.hb .hb-ask button.rpp-ask-send.rpp-ask-send:hover { background: #0a2f60 !important; background-image: none !important; filter: none !important; box-shadow: 0 3px 8px -3px rgba(13,58,118,.45) !important; } }
main#main-content.hb .hb-ask button.rpp-ask-send.rpp-ask-send:active { transform: none; box-shadow: 0 1px 3px -1px rgba(13,58,118,.4) !important; }
main#main-content.hb .hb-ask button.rpp-ask-send.rpp-ask-send::before { content: none !important; display: none !important; }
main#main-content.hb .hb-ask p.rpp-ask-lede.rpp-ask-lede { margin: 10px auto 0 !important; max-width: 620px; text-align: center !important; font-size: 18px !important; font-weight: 500 !important; line-height: 1.45 !important; color: #252525 !important; }
main#main-content.hb .hb-ask .rpp-ask-headrow { flex-direction: column; align-items: center; }
main#main-content.hb a.hb-plan span.hb-plan-s.hb-plan-s { color: #333333 !important; }
main#main-content.hb a.hb-plan span.hb-plan-go svg.hb-chev { width: 24px; height: 24px; }
main#main-content.hb .hb-nums span.hb-what.hb-what { border-color: #8a857f; color: #0D3A76 !important; font-size: 17.5px !important; padding: 9px 18px !important; gap: 0; }
main#main-content.hb .hb-nums span.hb-what.hb-what::after { content: none !important; display: none !important; }
main#main-content.hb .hb-nums a:focus-visible { outline: none; }
main#main-content.hb .hb-nums a:focus-visible span.hb-what { outline: 3px solid var(--hb-red); outline-offset: 3px; }
main#main-content.hb section.hb-band.hb-ask, main#main-content.hb section.hb-band.hb-offers { padding-top: 18px !important; }
@media (min-width: 900px) { main#main-content.hb section.hb-band.hb-ask, main#main-content.hb section.hb-band.hb-offers { padding-top: 28px !important; } }
@media (max-width: 420px) { main#main-content.hb .hb-nums span.hb-what.hb-what { font-size: 16px !important; padding: 8px 14px !important; } }
/* Dec 29, 2026 (Section 5 review): the share button with a 3px border, and a little less
   space between the ripple banner and the founder's statement. */
main#main-content.hb .hb-ripple a.hb-sharepill.hb-sharepill { border-width: 3px; padding: 0 22px !important; min-height: 48px; }
main#main-content.hb .hb-ripple a.hb-sharepill.hb-sharepill:focus-visible { outline: 3px solid var(--hb-red); outline-offset: 3px; }
main#main-content.hb section.hb-band.hb-founder-band { padding-top: 32px !important; }
@media (min-width: 900px) { main#main-content.hb section.hb-band.hb-founder-band { padding-top: 44px !important; } }
/* Dec 29, 2026 (final resource refinement): four identical two-line buttons, gently
   rounded rectangles, each line kept whole; the grid changes rather than the text shrinking. */
main#main-content.hb .hb-nums span.hb-what.hb-what.hb-what2 { display: flex !important; flex-direction: column; align-items: center; justify-content: center; box-sizing: border-box; width: 100%; max-width: 230px; height: 64px; margin: 14px auto 0; padding: 0 10px !important; border: 1.5px solid #8a857f; border-radius: 12px; background: #ffffff; color: #0D3A76 !important; font-size: 17px !important; font-weight: 600 !important; line-height: 1.25 !important; text-align: center; box-shadow: none; }
main#main-content.hb .hb-nums span.hb-what2 > span.hb-l1, main#main-content.hb .hb-nums span.hb-what2 > span.hb-l2 { display: block; white-space: nowrap; font-size: inherit !important; font-weight: inherit !important; line-height: inherit !important; color: inherit !important; }
main#main-content.hb .hb-nums > li > a { display: flex !important; flex-direction: column; align-items: center; text-decoration: none !important; }
@media (hover: hover) { main#main-content.hb .hb-nums a:hover span.hb-what.hb-what2 { border-color: #0D3A76; color: #0D3A76 !important; background: #f6f9fd; } }
main#main-content.hb .hb-nums a:active span.hb-what.hb-what2 { border-color: #0D3A76; box-shadow: none; }
@media (max-width: 380px) { main#main-content.hb .hb-nums span.hb-what.hb-what.hb-what2 { padding: 0 6px !important; } main#main-content.hb .hb-nums { gap: 32px 10px !important; } }
@media (max-width: 359px) { main#main-content.hb .hb-nums { grid-template-columns: minmax(0, 1fr) !important; gap: 28px !important; } }
main#main-content.hb .hb-ripple { margin: 40px auto 8px; max-width: 980px; border-radius: 18px; overflow: hidden; background: #ffffff; border: 1px solid #dde8f1; box-shadow: 0 14px 30px -22px rgba(23,103,156,.4); }
main#main-content.hb img.hb-ripple-img { display: block; width: 100%; height: auto; aspect-ratio: 3 / 2; object-fit: cover; object-position: 50% 20%; -webkit-mask-image: linear-gradient(180deg, #000 82%, transparent 100%); mask-image: linear-gradient(180deg, #000 82%, transparent 100%); }
main#main-content.hb .hb-ripple-text { padding: 22px 20px 26px; text-align: center; }
main#main-content.hb h2.hb-ripple-h { margin: 0 !important; font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif !important; font-size: 27px !important; font-weight: 600 !important; line-height: 1.2 !important; letter-spacing: -0.02em !important; color: #0b4a5e !important; text-wrap: balance; }
main#main-content.hb p.hb-ripple-p { max-width: 30em !important; margin: 12px auto 18px !important; font-size: 18px !important; font-weight: 500 !important; line-height: 1.5 !important; color: #292524 !important; text-wrap: balance; }
main#main-content.hb .hb-ripple p.hb-sharewrap { margin: 0 !important; }
@media (max-width: 480px) { main#main-content.hb .hb-ripple a.hb-sharepill { white-space: nowrap; font-size: 15.5px !important; padding: 0 10px 0 16px !important; gap: 6px; } main#main-content.hb .hb-ripple-text { padding-left: 14px; padding-right: 14px; } }
@media (min-width: 760px) {
  main#main-content.hb .hb-ripple { display: grid; grid-template-columns: 50% 1fr; align-items: center; }
  main#main-content.hb img.hb-ripple-img { height: 100%; min-height: 312px; aspect-ratio: auto; -webkit-mask-image: linear-gradient(90deg, #000 74%, transparent 100%); mask-image: linear-gradient(90deg, #000 74%, transparent 100%); }
  main#main-content.hb .hb-ripple-text { padding: 34px 40px 36px 16px; }
  main#main-content.hb h2.hb-ripple-h { font-size: 32px !important; }
}
main#main-content.hb p.hb-shareline { max-width: none !important; margin: 72px auto 14px !important; text-align: center !important; font-size: 25px !important; line-height: 1.3 !important; font-weight: 700 !important; color: #292524 !important; }
main#main-content.hb p.hb-sharewrap { max-width: none !important; margin: 0 auto 8px !important; text-align: center !important; }
main#main-content.hb a.hb-sharepill { display: inline-flex; align-items: center; gap: 8px; min-height: 46px; padding: 0 14px 0 22px !important; border-radius: 999px; background: #ffffff !important; border: 5px solid #0b4a5e; box-shadow: 0 6px 14px -8px rgba(11,74,94,.4); font-size: 17px !important; font-weight: 700 !important; color: #0b4a5e !important; text-decoration: none !important; transition: transform .12s ease, box-shadow .12s ease, filter .2s ease; }
@property --hb-glint { syntax: "<angle>"; inherits: false; initial-value: 0deg; }
main#main-content.hb a.hb-sharepill { position: relative; }
main#main-content.hb a.hb-sharepill svg, main#main-content.hb a.hb-sharepill svg * { color: #0b4a5e !important; stroke: #0b4a5e !important; }
/* The glint runs along the teal outline itself. */
main#main-content.hb a.hb-sharepill::after { content: ""; position: absolute; inset: -5px; border-radius: inherit; padding: 5px; pointer-events: none; opacity: 0;
  background: conic-gradient(from var(--hb-glint), rgba(255,255,255,0) 0deg, rgba(255,255,255,.95) 14deg, rgba(255,255,255,0) 32deg, rgba(255,255,255,0) 360deg);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0); }
@keyframes hb-glint { 0% { --hb-glint: -20deg; opacity: 0; } 2% { opacity: 1; } 92% { opacity: 1; } 100% { --hb-glint: 340deg; opacity: 0; } }
@media (hover: hover) { main#main-content.hb a.hb-sharepill:hover { background: #eef5fb !important; color: #0b4a5e !important; } }
main#main-content.hb a.hb-sharepill:active { transform: translateY(2px); box-shadow: 0 2px 6px -4px rgba(11,74,94,.4); }
/* Dec 28, 2026 (owner): each label sits in a thin pill with the site's circled arrow, so the
   four read as things to tap. Thin and light on purpose; navy outline when pressed or hovered. */
main#main-content.hb .hb-nums span.hb-what { display: inline-flex !important; align-items: center; gap: 7px; max-width: 100%; margin-top: 12px; padding: 7px 9px 7px 15px !important; border: 1px solid #d3cdc0; border-radius: 999px; background: #ffffff; font-size: 16.5px !important; font-weight: 600 !important; line-height: 1.2 !important; text-align: center; transition: border-color .2s ease, box-shadow .2s ease; }
main#main-content.hb .hb-nums span.hb-what > span.hb-wl { display: block; min-width: 0; font-size: inherit !important; font-weight: 600 !important; line-height: inherit !important; color: inherit !important; }
main#main-content.hb .hb-nums span.hb-what::after { content: ""; flex: none; width: 22px; height: 22px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%230D3A76' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='12' r='10'/%3E%3Cpath d='M10.5 8l4 4-4 4'/%3E%3C/svg%3E") center / 22px no-repeat; }
main#main-content.hb .hb-nums a:active span.hb-what { border-color: #0D3A76; box-shadow: 0 0 0 1px #0D3A76; }
@media (hover: hover) { main#main-content.hb .hb-nums a:hover span.hb-what { border-color: #0D3A76; } }
@media (max-width: 420px) { main#main-content.hb .hb-nums span.hb-what { font-size: 15px !important; padding: 7px 7px 7px 12px !important; gap: 5px; border-radius: 22px; } main#main-content.hb .hb-nums span.hb-what::after { width: 20px; height: 20px; background-size: 20px; } }

/* AFH CLUB: its own audience, its own green. */
main#main-content.hb a.hb-afh { display: flex !important; flex-direction: column; align-items: center; gap: 24px; text-align: center; background: #0a5648 !important; border: 0 !important; border-radius: 24px !important; padding: 38px 22px !important; box-shadow: none !important; }
main#main-content.hb a.hb-afh span.hb-afh-name { display: flex; align-items: center; justify-content: center; font-size: 32px !important; font-weight: 600 !important; line-height: 1.1 !important; letter-spacing: 0.02em !important; color: #ffffff !important; }
main#main-content.hb a.hb-afh span.hb-afh-name img { height: 0.95em !important; width: auto !important; margin: 0 1px 0 0 !important; display: block; }
main#main-content.hb a.hb-afh span.hb-afh-who { display: block; margin-top: 10px; font-size: 19px !important; font-weight: 400 !important; line-height: 1.45 !important; color: #ffffff !important; text-wrap: balance; }
main#main-content.hb a.hb-afh span.hb-afh-what { display: block; margin-top: 10px; max-width: 34em; font-size: 16px !important; font-weight: 400 !important; line-height: 1.5 !important; color: #e3efeb !important; text-wrap: pretty; }
main#main-content.hb a.hb-afh span.hb-pill { background: #ffffff !important; color: #0a5648 !important; flex: none; }

@media (hover: hover) {
  main#main-content.hb .hb-pill:hover, main#main-content.hb a.hb-panel:hover .hb-pill, main#main-content.hb .hb-ask button.rpp-ask-send:hover { background: var(--hb-navy-dark) !important; }
  main#main-content.hb a.hb-afh:hover span.hb-pill { background: #e7f0ed !important; }
  main#main-content.hb a.hb-pic img { transition: opacity 0.18s ease; }
  /* !important: index.css has img { opacity: revert !important }, which had silently
     cancelled this dimming since Dec 10. */
  main#main-content.hb a.hb-pic:hover img { opacity: 0.86 !important; }
  main#main-content.hb .hb-guides a.hb-pic:hover span.hb-glyph, main#main-content.hb a.hb-panel:hover { border-color: var(--hb-red) !important; }
  main#main-content.hb a.hb-pic:hover span.hb-name, main#main-content.hb .hb-nums a:hover span.hb-what { color: var(--hb-red) !important; }
}

/* TABLETS AND LAPTOPS */
@media (min-width: 761px) {
  main#main-content.hb section.hb-band { padding: 44px 0 !important; }
  main#main-content.hb section.hb-band.hb-start { padding-top: 42px !important; padding-bottom: 28px !important; }
  @media (min-width: 1000px) { main#main-content.hb section.hb-band.hb-start { padding-top: 24px !important; } }
  main#main-content.hb h2.hb-h, main#main-content.hb .hb-ask h2.rpp-ask-h { font-size: clamp(38px, 3.6vw, 52px) !important; }
  main#main-content.hb p.hb-p, main#main-content.hb .hb-ask .rpp-ask-headrow p.rpp-ask-sub { font-size: 21px !important; }
  main#main-content.hb div.rpp-door-hero { padding-top: 44px !important; }
  main#main-content.hb div.rpp-door-hero div.rpp-door-inner { width: min(640px, calc(100% - 80px)) !important; }
  main#main-content.hb div.hb-h1 p.hb-slogan { font-size: 62px !important; }
  main#main-content.hb div.hb-h1 span.hb-lead { font-size: 16px !important; }
  main#main-content.hb div.hb-h1 a.hb-topic { font-size: 30px !important; }
  main#main-content.hb div.rpp-door-hero picture { margin-top: 34px; }
  main#main-content.hb div.rpp-door-hero div.hb-rot { margin-top: 34px; }
  main#main-content.hb div.rpp-door-hero img.rpp-door-img { aspect-ratio: 155 / 100; object-position: 50% 0; }
  main#main-content.hb section.hb-start { padding: 28px 0 60px !important; }
  main#main-content.hb section.hb-start h2.hb-h { font-size: 38px !important; margin-bottom: 10px !important; }
  main#main-content.hb section.hb-offers h2.hb-h { font-size: 38px !important; margin-bottom: 24px !important; }
  main#main-content.hb .hb-four { gap: 44px 20px !important; }
  main#main-content.hb a.hb-pic img { border-radius: 24px !important; }
  main#main-content.hb a.hb-pic span.hb-row { padding: 16px 4px 0; }
  /* Dec 15, 2026: no ring arrow beside the centred titles (it pushed them off
     centre); the whole photo and title are the link, as on the guide cards. */
  main#main-content.hb a.hb-pic span.hb-name { font-size: 23px !important; }
  main#main-content.hb .hb-ask .rpp-ask-form { flex-direction: row; align-items: center; border-radius: 999px; padding: 9px 9px 9px 26px; }
  main#main-content.hb .hb-ask textarea.rpp-ask-input { flex: 1 1 auto !important; width: auto !important; height: 54px !important; padding: 13px 6px !important; font-size: 19px !important; }
  main#main-content.hb .hb-ask .rpp-ask-form:has(textarea) button.rpp-ask-send { width: auto; align-self: center; }
  main#main-content.hb .hb-top { display: flex; justify-content: space-between; align-items: flex-end; gap: 20px; margin-bottom: 36px; }
  main#main-content.hb .hb-two { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; }
  main#main-content.hb .hb-two h2.hb-h { font-size: clamp(30px, 3vw, 42px) !important; }
  main#main-content.hb .hb-two p.hb-p { font-size: 20px !important; }
  main#main-content.hb a.hb-panel { border-radius: 28px !important; padding: 46px 32px 48px !important; }
  main#main-content.hb .hb-guides span.hb-glyph { border-radius: 22px; }
  main#main-content.hb .hb-guides span.hb-glyph svg { width: 30%; height: 30%; }
  main#main-content.hb .hb-nums { grid-template-columns: repeat(4, minmax(0, 1fr)) !important; }
  main#main-content.hb .hb-nums span.hb-fig { height: 70px; font-size: 66px !important; }
  main#main-content.hb .hb-nums span.hb-fig svg { width: 62px; height: 62px; }
  main#main-content.hb a.hb-afh { flex-direction: row; justify-content: space-between; text-align: left; border-radius: 30px !important; padding: 42px 56px !important; max-width: 760px; margin-left: auto !important; margin-right: auto !important; }
  main#main-content.hb a.hb-afh span.hb-afh-name { justify-content: flex-start; font-size: 36px !important; }
}
@media (min-width: 1000px) {
  main#main-content.hb .hb-four { grid-template-columns: repeat(4, minmax(0, 1fr)) !important; }
  /* Dec 15, 2026 (David): on wide screens the photo ran to the window's edge while
     everything below sits in the 1180px column, so the page looked pushed left.
     The hero now shares that column (a little wider), centred. */
  main#main-content.hb div.rpp-door-hero { padding: 0 !important; min-height: clamp(660px, 52vw, 790px); display: flex; align-items: center; max-width: 1240px; margin: 0 auto !important; }
  main#main-content.hb div.rpp-door-hero div.rpp-door-inner { width: min(1180px, calc(100% - 40px)) !important; padding: 40px 0 56px !important; }
  main#main-content.hb div.hb-h1 { max-width: 44% !important; }
  main#main-content.hb div.hb-h1 p.hb-slogan { font-size: clamp(54px, 4.9vw, 70px) !important; }
  main#main-content.hb div.hb-h1 .hb-topics { margin-top: 56px; }
  main#main-content.hb div.rpp-door-hero picture { position: absolute; z-index: 1; top: 0; right: 0; bottom: 150px; width: 58%; margin: 0; }
  main#main-content.hb div.rpp-door-hero picture::after { background:
    linear-gradient(90deg, #ffffff 0%, rgba(255,255,255,0.93) 5%, rgba(255,255,255,0.72) 11%, rgba(255,255,255,0.4) 18%, rgba(255,255,255,0.14) 25%, rgba(255,255,255,0) 31%),
    linear-gradient(0deg, rgba(255,255,255,1.000) 0.0%, rgba(255,255,255,0.969) 3.0%, rgba(255,255,255,0.884) 6.0%, rgba(255,255,255,0.762) 9.0%, rgba(255,255,255,0.619) 12.0%, rgba(255,255,255,0.470) 15.0%, rgba(255,255,255,0.330) 18.0%, rgba(255,255,255,0.209) 21.0%, rgba(255,255,255,0.115) 24.0%, rgba(255,255,255,0.051) 27.0%, rgba(255,255,255,0.016) 30.0%, rgba(255,255,255,0.002) 33.0%, rgba(255,255,255,0.000) 36.0%); }
  main#main-content.hb div.rpp-door-hero img.rpp-door-img { width: 100% !important; height: 100% !important; aspect-ratio: auto; object-position: 60% 30%; }
  /* Dec 19, 2026 (David): the first photo (father and son) is anchored to its top edge so
     neither man's head is cropped. Only this photo; the other slides keep their framing. */
  main#main-content.hb div.rpp-door-hero div.hb-rot > picture:not(.hb-slide) img.rpp-door-img { object-position: 60% 0; }
  /* Wide screens: the photo is absolute in the hero, so the slide box is too (static wrapper). */
  main#main-content.hb div.rpp-door-hero div.hb-rot { position: static; margin: 0; }
  main#main-content.hb div.rpp-door-hero picture.hb-slide { inset: 0 0 150px auto; z-index: 1; }
  /* Dec 19, 2026 (David): the headline sits above the photo, so the period after
     "continued" is never covered by the photo's edge when the two overlap. */
  main#main-content.hb div.hb-h1 { position: relative; z-index: 5; }
  /* Dec 19, 2026 (David): the showing carousel photo (z-index 2) was painting over the whole
     headline block (also z-index 2, earlier in the page), cutting off that period again. The block
     now sits above the photos; its empty area lets clicks through so the photos stay clickable. */
  main#main-content.hb div.rpp-door-hero div.rpp-door-inner { z-index: 3; pointer-events: none; }
  main#main-content.hb div.rpp-door-hero div.rpp-door-inner > * { pointer-events: auto; }
  /* Laptop (Dec 19, 2026, David): the caption sits centred under the photo again, as it first did,
     but raised about 70px into the photo's soft white bottom fade so it reads as the photo's label
     and the hero stays shorter than before. The photo keeps its earlier height. */
  /* Dec 26, 2026 (David: too much empty space above "What brings you here today?"): the
     hero is 24px shorter; the photo keeps its height. Its caption sits up in the photo's soft
     bottom fade, centred under the photo. */
  main#main-content.hb div.rpp-door-hero { min-height: clamp(510px, calc(47vw - 80px), 640px); } /* Jan 1, 2027: 56px shorter, now that no caption sits under the photo */
  main#main-content.hb div.rpp-door-hero picture, main#main-content.hb div.rpp-door-hero picture.hb-slide { bottom: 0; }
}
/* Dec 15, 2026 (David): the bottom fade is longer and eased so the photo melts into
   the page instead of ending in a white band. */
/* Wider than the hero column: its right edge would show as a hard line, so it fades too. */
@media (min-width: 1280px) {
  main#main-content.hb div.rpp-door-hero picture::after { background:
    linear-gradient(90deg, #ffffff 0%, rgba(255,255,255,0.93) 5%, rgba(255,255,255,0.72) 11%, rgba(255,255,255,0.4) 18%, rgba(255,255,255,0.14) 25%, rgba(255,255,255,0) 31%),
    linear-gradient(270deg, #ffffff 0%, rgba(255,255,255,0.6) 3%, rgba(255,255,255,0) 9%),
    linear-gradient(0deg, rgba(255,255,255,1.000) 0.0%, rgba(255,255,255,0.969) 3.0%, rgba(255,255,255,0.884) 6.0%, rgba(255,255,255,0.762) 9.0%, rgba(255,255,255,0.619) 12.0%, rgba(255,255,255,0.470) 15.0%, rgba(255,255,255,0.330) 18.0%, rgba(255,255,255,0.209) 21.0%, rgba(255,255,255,0.115) 24.0%, rgba(255,255,255,0.051) 27.0%, rgba(255,255,255,0.016) 30.0%, rgba(255,255,255,0.002) 33.0%, rgba(255,255,255,0.000) 36.0%); }
}

/* Dec 18, 2026: softer photo edges. The right edge was a hard cut and the bottom read
   as a straight line; both now fade like the left side. Laptop: the headline block is
   centred on the photo (not photo + caption), and sits a little higher. */
@media (min-width: 1000px) {
  main#main-content.hb div.rpp-door-hero picture::after { background:
    linear-gradient(90deg, #ffffff 0%, rgba(255,255,255,0.93) 5%, rgba(255,255,255,0.72) 11%, rgba(255,255,255,0.4) 18%, rgba(255,255,255,0.14) 25%, rgba(255,255,255,0) 31%),
    linear-gradient(270deg, #ffffff 0%, rgba(255,255,255,0.9) 2.5%, rgba(255,255,255,0.62) 6%, rgba(255,255,255,0.3) 10%, rgba(255,255,255,0.08) 14%, rgba(255,255,255,0) 17%),
    linear-gradient(0deg, #ffffff 0%, rgba(255,255,255,0.97) 4%, rgba(255,255,255,0.86) 9%, rgba(255,255,255,0.66) 15%, rgba(255,255,255,0.42) 22%, rgba(255,255,255,0.2) 30%, rgba(255,255,255,0.06) 38%, rgba(255,255,255,0) 44%) !important; }
  main#main-content.hb div.rpp-door-hero div.hb-rot picture::before { height: 18%; background: linear-gradient(180deg, #ffffff 0%, rgba(255,255,255,0.75) 30%, rgba(255,255,255,0.3) 65%, rgba(255,255,255,0) 100%); }
  main#main-content.hb div.rpp-door-hero div.rpp-door-inner { padding: 0 0 250px !important; }
  /* Dec 19, 2026 (David): the photo now ends 80px above the hero's bottom (it was 150px), so the
     headline and topics move down to sit centred against the photo, instead of leaving a
     large empty gap under "Probate". */
  main#main-content.hb div.rpp-door-hero div.rpp-door-inner { padding: 0 0 80px !important; }
}
@media (max-width: 999px) {
  main#main-content.hb div.rpp-door-hero picture::after { background: linear-gradient(0deg, #ffffff 0%, rgba(255,255,255,0.9) 6%, rgba(255,255,255,0.6) 14%, rgba(255,255,255,0.28) 23%, rgba(255,255,255,0.08) 31%, rgba(255,255,255,0) 37%) !important; }
}

/* FILM STRIP (Dec 17, 2026, David: nostalgia, and black makes the photos' colours pop).
   Each photo sits in its own black frame; frames touch, so a row reads as one strip.
   Sprocket holes are drawn per frame, a fixed number per frame, so the spacing stays
   even across the joins. Laptop: one strip of four. Phone and tablet: two strips of two.
   Captions stay under each frame, outside the black. */
main#main-content.hb .hb-start .hb-four { column-gap: 0 !important; row-gap: 30px !important; }
main#main-content.hb .hb-start span.hb-slices { display: none; }
/* Dec 20, 2026 (David, test version, from a Google suggestion): warm charcoal-brown
   film base (#161311, was neutral #0f0f0f) with a faint glossy sheen: lighter at the
   top edge, deepest at the bottom. The curved laptop strip's slices are copies of this
   frame, so they pick it up too. The side extensions below use the same base colour. */
main#main-content.hb .hb-start span.hb-frame { position: relative; display: block; background: linear-gradient(180deg, #2a241f 0%, #1b1714 18%, #161311 45%, #161311 72%, #0e0b09 100%); padding: 20px 4px; box-shadow: 0 10px 18px -10px rgba(0,0,0,0.45); --hb-holes: 5; }
main#main-content.hb .hb-start span.hb-frame::before, main#main-content.hb .hb-start span.hb-frame::after { content: ""; position: absolute; left: 0; right: 0; height: 7px; background: linear-gradient(90deg, transparent 0 24%, #f4f2ee 24% 76%, transparent 76%) 0 0 / calc(100% / var(--hb-holes)) 100% repeat-x; border-radius: 1px; }
main#main-content.hb .hb-start span.hb-frame::before { top: 7px; }
main#main-content.hb .hb-start span.hb-frame::after { bottom: 7px; }
main#main-content.hb .hb-start a.hb-pic span.hb-frame img { border-radius: 5px !important; }
/* Dec 21, 2026 (David chose option 2 of two): a slow "Ken Burns" drift, played ONCE as
   the strip scrolls into view (phones too, unlike a hover effect), then the photos rest
   at their normal framing. Each photo starts zoomed in (1.18x, David asked for more than the first 1.09x) and off-centre and settles
   over 6s, one after another. span.hb-kb clips the zoom inside the frame. The curved
   laptop strip's slices each hold a full copy of the photo, so the same rule moves them
   all in step. Classes are added by script only, and never when the visitor asked for
   reduced motion, so without the script the photos simply sit still. */
main#main-content.hb .hb-start span.hb-kb { display: block; overflow: hidden; border-radius: 5px; line-height: 0; }
main#main-content.hb .hb-start span.hb-kb img { display: block; }
main#main-content.hb section.hb-start.hb-kb-ready span.hb-kb img { transform: translate(var(--kx), var(--ky)) scale(1.18); transform-origin: 50% 50%; }
main#main-content.hb section.hb-start.hb-kb-run span.hb-kb img { animation: hb-kb-drift var(--kt, 14s) cubic-bezier(.45,.05,.55,.95) var(--kd) both; }
main#main-content.hb .hb-start .hb-four > li:nth-child(1) { --kx: 2.5%; --ky: 1.5%; --kd: .35s; }
main#main-content.hb .hb-start .hb-four > li:nth-child(2) { --kx: -2.5%; --ky: 1%; --kd: .7s; }
main#main-content.hb .hb-start .hb-four > li:nth-child(3) { --kx: 2%; --ky: -1.5%; --kd: 1.05s; }
main#main-content.hb .hb-start .hb-four > li:nth-child(4) { --kx: -2%; --ky: -1%; --kd: 1.4s; }
/* Dec 21, 2026 (David): the decorative end frames on laptops drift too, so the wave
   runs left to right across all six: left end, the four photos, right end. */
main#main-content.hb .hb-start .hb-four > li:first-child span.hb-xframe { --kx: -2%; --ky: 1%; --kd: 0s; }
main#main-content.hb .hb-start .hb-four > li:last-child span.hb-xframe { --kx: 2%; --ky: -1%; --kd: 1.75s; }
/* Dec 21, 2026 (David, iPhone: "a tiny jump as the images move" and the strip "not straight",
   one frame sitting a pixel or two lower than its neighbour while the photos drift). Safari moved
   each frame onto its own layer only while its photo was animating, at a slightly different pixel
   position, and dropped it again when the drift ended (transform: none), so frames shifted and then
   snapped back. Now the drift ends at an explicit identity transform, and on phones and tablets each
   frame and its photo box stay on their own layers the whole time, so nothing moves but the photo. */
@keyframes hb-kb-drift { from { transform: translate(var(--kx), var(--ky)) scale(1.18); } to { transform: translate(0, 0) scale(1); } }
@media (max-width: 999px) {
  main#main-content.hb .hb-start span.hb-frame { transform: translateZ(0); -webkit-backface-visibility: hidden; backface-visibility: hidden; }
  main#main-content.hb .hb-start span.hb-kb { transform: translateZ(0); -webkit-mask-image: -webkit-radial-gradient(white, black); }
  main#main-content.hb .hb-start span.hb-kb img { will-change: transform; -webkit-backface-visibility: hidden; backface-visibility: hidden; }
}
@media (prefers-reduced-motion: reduce) {
  main#main-content.hb section.hb-start span.hb-kb img { transform: none !important; animation: none !important; }
}
main#main-content.hb .hb-start .hb-four > li:nth-child(odd) span.hb-frame { border-radius: 12px 0 0 12px; box-shadow: -4px 0 0 0 #161311, 0 10px 18px -10px rgba(0,0,0,0.45); }
main#main-content.hb .hb-start .hb-four > li:nth-child(even) span.hb-frame { border-radius: 0 12px 12px 0; box-shadow: 4px 0 0 0 #161311, 0 10px 18px -10px rgba(0,0,0,0.45); }
main#main-content.hb .hb-start a.hb-pic span.hb-row { padding-left: 6px !important; padding-right: 6px !important; }
/* Dec 20, 2026 (David, from a ChatGPT review): film-strip captions are navy, the
   site's colour for "clickable"; with a mouse, hovering a frame brightens its photo
   (rule below) and turns its caption garnet. Film strip only, not the guide cards. */
main#main-content.hb .hb-start a.hb-pic span.hb-name { color: var(--hb-navy) !important; transition: color 0.2s ease; }
@media (hover: hover) {
  main#main-content.hb .hb-start a.hb-pic:hover span.hb-name { color: var(--hb-red) !important; }
}
@media (hover: hover) {
  main#main-content.hb .hb-start a.hb-pic span.hb-frame img { transition: filter 0.2s ease; }
  main#main-content.hb .hb-start a.hb-pic:hover span.hb-frame img { opacity: 1 !important; filter: brightness(1.08) saturate(1.05); }
}
@media (min-width: 1000px) {
  main#main-content.hb .hb-start span.hb-frame { padding: 30px 7px; --hb-holes: 8; box-shadow: 0 14px 24px -14px rgba(0,0,0,0.45); }
  main#main-content.hb .hb-start span.hb-frame::before, main#main-content.hb .hb-start span.hb-frame::after { height: 11px; }
  main#main-content.hb .hb-start span.hb-frame::before { top: 10px; }
  main#main-content.hb .hb-start span.hb-frame::after { bottom: 10px; }
  main#main-content.hb .hb-start .hb-four > li span.hb-frame { border-radius: 0 !important; padding-left: 7px !important; padding-right: 7px !important; }
  /* Same padding on every frame so all four photos are the same height; the ends get
     their extra black edge from a solid shadow instead. */
  main#main-content.hb .hb-start .hb-four > li:first-child span.hb-frame { border-radius: 14px 0 0 14px !important; box-shadow: -9px 0 0 0 #161311, 0 14px 24px -14px rgba(0,0,0,0.45); }
  main#main-content.hb .hb-start .hb-four > li:last-child span.hb-frame { border-radius: 0 14px 14px 0 !important; box-shadow: 9px 0 0 0 #161311, 0 14px 24px -14px rgba(0,0,0,0.45); }
  /* Dec 19, 2026 (David, test version): the strip curves smoothly, like film wrapped
     around a drum that faces the viewer. Each frame is drawn as 8 thin vertical slices
     (32 across the strip), and each slice stands on the same imaginary cylinder, so the
     bend is spread evenly instead of folding at the gaps. The ends recede and taper in
     perspective and darken slightly, as light falls off a curve. The real frame stays
     in place, invisible, for layout, the link and screen readers; the slices are copies
     hidden from assistive technology. Laptops only; phones keep the flat strip. */
  main#main-content.hb .hb-start ul.hb-four { container-type: inline-size; perspective: 1400px; perspective-origin: 50% 45%; }
  main#main-content.hb .hb-start ul.hb-four > li, main#main-content.hb .hb-start ul.hb-four a.hb-pic, main#main-content.hb .hb-start span.hb-fwrap { transform-style: preserve-3d; }
  main#main-content.hb .hb-start span.hb-fwrap { position: relative; display: block; }
  main#main-content.hb .hb-start span.hb-fwrap > span.hb-frame:not(.hb-slice) { opacity: 0; }
  main#main-content.hb .hb-start span.hb-slices { display: block; position: absolute; inset: 0; transform-style: preserve-3d; pointer-events: none; }
  /* The curve pulls the end photos' centres about half a percent inward; their captions follow. */
  main#main-content.hb .hb-start ul.hb-four > li:first-child span.hb-row { transform: translateX(0.5cqw); }
  main#main-content.hb .hb-start ul.hb-four > li:last-child span.hb-row { transform: translateX(-0.5cqw); }
  /* Each slice is a narrow window (span.hb-col) onto a full-size copy of the frame. */
  main#main-content.hb .hb-start span.hb-col { position: absolute; top: 0; bottom: 0; overflow: hidden;
    /* Slices overlap by about a pixel (0.75px each side) so no hairline seams show between them;
       each turns about the centre of its own slice, not the centre of its widened window. */
    left: calc(var(--m) * 3.125cqw - var(--pl, 0px) - 0.75px); width: calc(3.125cqw + var(--pl, 0px) + var(--pr, 0px) + 1.5px);
    transform-origin: calc(var(--pl, 0px) + 0.75px + 1.5625cqw) 50%;
    transform: translateX(calc(var(--dx) * 1cqw)) translateZ(calc(var(--dz) * 1cqw)) rotateY(calc(var(--rot) * 1deg)) scaleX(var(--sx, 1));
    /* Dec 21, 2026 (David): plus a soft specular highlight (--spec) that peaks where the
       curve faces the viewer, as light catches glossy film, so the drum reads as solid. */
    filter: brightness(calc(1 - var(--shade) + var(--spec, 0))); }
  /* Dec 21, 2026 (David): a soft shadow on the page under each frame, darkest under the
     middle two, so the strip seems to float just above the page. The frames overlap
     their neighbours' shadows so it reads as one shadow under the whole strip. */
  main#main-content.hb .hb-start span.hb-fwrap::after { content: ""; position: absolute; left: -9%; right: -9%; bottom: -16px; height: 24px; pointer-events: none; z-index: -1;
    background: radial-gradient(50% 50% at 50% 40%, rgba(20,15,10,0.34), rgba(20,15,10,0.12) 55%, rgba(20,15,10,0) 100%); }
  main#main-content.hb .hb-start ul.hb-four > li:first-child span.hb-fwrap::after,
  main#main-content.hb .hb-start ul.hb-four > li:last-child span.hb-fwrap::after { opacity: 0.6; bottom: -12px; }
  main#main-content.hb .hb-start span.hb-frame.hb-slice { position: absolute; top: 0; bottom: 0; width: 25cqw; left: calc(var(--pl, 0px) + 0.75px - var(--mm) * 3.125cqw); box-shadow: none !important; }
  main#main-content.hb .hb-start span.hb-col.hb-end-l, main#main-content.hb .hb-start span.hb-col.hb-xend-l { border-radius: 14px 0 0 14px; }
  main#main-content.hb .hb-start span.hb-col.hb-end-r, main#main-content.hb .hb-start span.hb-col.hb-xend-r { border-radius: 0 14px 14px 0; }
  main#main-content.hb .hb-start span.hb-xcol { display: none; }
  main#main-content.hb .hb-start span.hb-xframe img { width: 100%; height: 100%; object-fit: cover; }
}
@media (min-width: 1360px) {
  main#main-content.hb .hb-start span.hb-xcol { display: block; }
  main#main-content.hb .hb-start span.hb-col.hb-end-l, main#main-content.hb .hb-start span.hb-col.hb-end-r { border-radius: 0; --pl: 0px !important; --pr: 0px !important; }
  main#main-content.hb .hb-start span.hb-col:not(.hb-xcol) span.hb-frame.hb-slice { border-radius: 0 !important; }
  main#main-content.hb .hb-start span.hb-col:not(.hb-xcol) span.hb-edge-top { display: none; }
}
/* Between 1360 and 1699px the extra frames run past the screen edge, so the strip fades
   softly into white there, as if the film continues out of view. */
@media (min-width: 1360px) and (max-width: 1699px) {
  main#main-content.hb section.hb-start { position: relative; }
  main#main-content.hb section.hb-start::before, main#main-content.hb section.hb-start::after { content: ""; position: absolute; top: 0; bottom: 0; width: 11vw; z-index: 4; pointer-events: none; }
  main#main-content.hb section.hb-start::before { left: 0; background: linear-gradient(90deg, #fff 18%, rgba(255,255,255,0)); }
  main#main-content.hb section.hb-start::after { right: 0; background: linear-gradient(270deg, #fff 18%, rgba(255,255,255,0)); }
  main#main-content.hb .hb-start span.hb-col:not(.hb-xcol) span.hb-edge-top { display: block; }
  main#main-content.hb .hb-start span.hb-xcol span.hb-edge-top { display: none; }
}

/* Film edge print: small, muted amber, in the black band outside the sprocket holes. */
main#main-content.hb .hb-start span.hb-frame { padding-bottom: 30px; }
main#main-content.hb .hb-start span.hb-frame::after { bottom: 17px; }
main#main-content.hb .hb-start span.hb-edge { position: absolute; z-index: 1; font-family: 'DM Sans','DM Sans Fallback',system-ui,sans-serif !important; font-size: 9px !important; font-weight: 700 !important; line-height: 1 !important; letter-spacing: 0.12em; text-transform: uppercase; color: #c8933a !important; opacity: 0.85; white-space: nowrap; pointer-events: none; }
main#main-content.hb .hb-start span.hb-edge-top { display: none; }
main#main-content.hb .hb-start span.hb-edge-num { bottom: 4px; left: 50%; transform: translateX(-50%); }
@media (min-width: 1000px) {
  main#main-content.hb .hb-start span.hb-frame { padding-top: 44px !important; padding-bottom: 44px !important; }
  main#main-content.hb .hb-start span.hb-frame::before { top: 22px; }
  main#main-content.hb .hb-start span.hb-frame::after { bottom: 22px; }
  main#main-content.hb .hb-start span.hb-edge { font-size: 10.5px !important; }
  main#main-content.hb .hb-start span.hb-edge-top { display: block; top: 7px; }
  main#main-content.hb .hb-start span.hb-edge-left { left: 6px; }
  main#main-content.hb .hb-start span.hb-edge-right { right: 6px; }
  main#main-content.hb .hb-start span.hb-edge-num { bottom: 7px; }
}

/* PHONES (Dec 18, 2026, David on an iPhone 15 Pro Max: "What brings you here today?"
   should show without scrolling). Tighter spacing, a shorter photo, a smaller caption. */
@media (max-width: 699px) {
  main#main-content.hb div.rpp-door-hero { padding-top: 14px !important; }
  main#main-content.hb div.hb-h1 .hb-topics { margin-top: 22px; }
  /* Dec 25, 2026: centred over the three pills, larger and heavier. */
  main#main-content.hb div.hb-h1 span.hb-lead { display: table; margin: 0 auto 22px !important; padding-left: 0.18em !important; font-size: 16.5px !important; font-weight: 800 !important; letter-spacing: 0.18em !important; color: #1c1917 !important; }
  main#main-content.hb div.hb-h1 a.hb-topic { padding: 3px 0; font-size: 23px !important; }
  /* Dec 25, 2026 (David, test version): the three topics on one line on phones. */
  main#main-content.hb div.hb-h1 .hb-topics { margin-top: 30px; }
  /* Then (same day, David): pills instead of arrows, matching the film-strip topic buttons
     below (white, thin warm border, navy text). */
  main#main-content.hb div.hb-h1 span.hb-topicrow { display: flex; flex-wrap: nowrap; align-items: center; gap: 6px; margin-top: 10px; }
  main#main-content.hb div.hb-h1 a.hb-topic { flex: 1 1 auto; justify-content: center; white-space: nowrap; min-height: 44px; padding: 0 8px !important; border: 1.5px solid #8a857f; border-radius: 999px; background: #ffffff; box-shadow: 0 1px 2px rgba(28,25,23,.06); font-size: clamp(12.5px, 3.75vw, 16px) !important; font-weight: 600 !important; letter-spacing: -0.01em !important; color: #0D3A76 !important; }
  main#main-content.hb div.hb-h1 a.hb-topic svg { display: none !important; }
  main#main-content.hb div.hb-h1 a.hb-topic:active { background: #0D3A76; border-color: #0D3A76; color: #ffffff !important; }
  main#main-content.hb div.rpp-door-hero div.hb-rot { margin-top: 12px; }
  main#main-content.hb div.rpp-door-hero img.rpp-door-img { aspect-ratio: 16 / 10; object-position: 50% 30%; }
  main#main-content.hb div.rpp-door-hero div.hb-rot > picture:not(.hb-slide) img.rpp-door-img { object-position: 50% 0; }
  /* Dec 19, 2026 (David): an old phone rule in index.css (#rpp-hero-image, object-position
     34% center !important, written for an earlier hero photo) outranked the rule above and
     cropped from the middle, cutting off both men's heads. The id and !important here win.
     The top fade is a little shorter so the older man's white hair stays crisp. */
  main#main-content.hb div.rpp-door-hero img#rpp-hero-image.rpp-door-img { object-position: 50% 0 !important; }
  main#main-content.hb div.rpp-door-hero div.hb-rot > picture:not(.hb-slide)::before { height: 9%; }
  main#main-content.hb section.hb-start { padding-top: 22px !important; }
  /* Dec 25, 2026 (David, test version): bring the top of the film strip onto the first
     phone screen. Shorter photo crop that keeps both faces, tighter spacing, and the
     caption under the photo hidden on phones (the same topic is in the film strip). */
  main#main-content.hb div.rpp-door-hero img.rpp-door-img { aspect-ratio: 16 / 7 !important; }
  main#main-content.hb div.rpp-door-hero div.hb-rot { margin-top: 8px; }
  main#main-content.hb section.hb-start { padding-top: 10px !important; }
  main#main-content.hb section.hb-start h2.hb-h { margin-bottom: 16px !important; }
}
/* Dec 26, 2026: laptops and tablets show the three topics as pills in one row too, matching
   phones (white with a thin warm border and navy words; navy with white words on hover). */
@media (min-width: 700px) {
  /* "Washington State" centred over the row of pills (the pair is one block, left-aligned). */
  main#main-content.hb div.hb-h1 .hb-topics { display: inline-flex !important; flex-direction: column; align-items: center; }
  main#main-content.hb div.hb-h1 span.hb-lead { margin: 0 auto 18px !important; }
  /* The caption under the photo: centred, each line. */
  main#main-content.hb div.hb-h1 span.hb-topicrow { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; }
  main#main-content.hb div.hb-h1 a.hb-topic { justify-content: center; min-height: 50px; padding: 0 22px !important; border: 1.5px solid #8a857f; border-radius: 999px; background: #ffffff; box-shadow: 0 1px 2px rgba(28,25,23,.06); font-size: 18px !important; font-weight: 600 !important; letter-spacing: -0.01em !important; color: #0D3A76 !important; transition: background .2s ease, color .2s ease, border-color .2s ease; }
  main#main-content.hb div.hb-h1 a.hb-topic svg { display: none !important; }
}
/* Laptops from 1000 to 1279px and small tablets: the text column is narrow, so the pills
   shrink a little to keep all three on one row. */
@media (min-width: 1000px) and (max-width: 1279px), (min-width: 700px) and (max-width: 859px) {
  main#main-content.hb div.hb-h1 a.hb-topic { padding: 0 clamp(13px, 1.6vw, 20px) !important; font-size: clamp(15.5px, 1.45vw, 18px) !important; }
  main#main-content.hb div.hb-h1 span.hb-topicrow { gap: 8px; flex-wrap: nowrap; }
}
/* Dec 29, 2026 (owner's hero review): four topics in two even rows of two at every size,
   so no pill shrinks or spills over; the gap above "Washington State" is about 28% smaller
   and its letters a little closer. */
main#main-content.hb div.hb-h1 span.hb-topicrow { display: grid !important; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px !important; flex-wrap: initial; }
main#main-content.hb div.hb-h1 span.hb-topicrow a.hb-topic { width: auto; justify-content: center; white-space: nowrap; }
main#main-content.hb div.hb-h1 .hb-topics { margin-top: 20px; }
main#main-content.hb div.hb-h1 span.hb-lead { letter-spacing: 0.13em !important; }
@media (min-width: 700px) {
  main#main-content.hb div.hb-h1 span.hb-topicrow { display: inline-grid !important; grid-template-columns: repeat(2, 1fr); }
  main#main-content.hb div.hb-h1 a.hb-topic { padding: 0 22px !important; font-size: 18px !important; }
}
@media (min-width: 1280px) { main#main-content.hb div.hb-h1 .hb-topics { margin-top: 40px; } }
/* Jan 1, 2027 (owner): more breathing room between the lines of hero text on laptops. */
@media (min-width: 1000px) {
  main#main-content.hb div.rpp-door-hero div.rpp-door-inner { padding: 44px 0 40px !important; }
  /* "Life", the line under it, the links and the topic box below all start at the same left edge. */
  main#main-content.hb div.hb-h1 p.hb-slogan { padding-left: 0; margin-left: -0.085em; }
  main#main-content.hb div.hb-h1 span.hb-tagline { margin-top: 30px; margin-left: 0; line-height: 1.5 !important; }
  main#main-content.hb div.hb-h1 .hb-topics { margin-top: 48px; }
  main#main-content.hb div.hb-h1 span.hb-lead { margin-bottom: 28px !important; }
  main#main-content.hb div.hb-h1 span.hb-topicrow { gap: 14px !important; }
}
@media (max-width: 699px) {
  main#main-content.hb div.hb-h1 .hb-topics { margin-top: 22px; }
  main#main-content.hb div.hb-h1 span.hb-lead { margin-bottom: 16px !important; letter-spacing: 0.15em !important; }
  main#main-content.hb div.hb-h1 span.hb-topicrow { margin-top: 0; gap: 8px !important; }
  main#main-content.hb div.hb-h1 a.hb-topic { padding: 0 10px !important; }
}
/* The question under the photo: its link is now a plain outlined button (no arrow), matching
   "Ask a question" further down. */
@media (min-width: 700px) and (hover: hover) {
  main#main-content.hb div.hb-h1 a.hb-topic:hover { background: #0D3A76; border-color: #0D3A76; color: #ffffff !important; }
}
/* Jan 1, 2027 (owner's reference picture): WASHINGTON STATE with the evergreen outline to its
   right, together about 80% as wide as the four links under them, centered. The links are
   lines of text, two by two, each with a chevron at the far right and a thin gray line under it.
   Sizes follow the width of the links (cqw), so the proportions hold on every screen. */
main#main-content.hb div.hb-h1 .hb-topics.hb-topics { display: flex !important; flex-direction: column; align-items: center; width: 100%; max-width: 560px; container-type: inline-size; }
main#main-content.hb div.hb-h1 span.hb-lead.hb-lead { display: flex !important; align-items: center; justify-content: center; gap: 8cqw; width: 100%; border: 0; padding: 0 !important; margin: 0 0 10px !important; white-space: nowrap; font-size: 4.8cqw !important; font-weight: 600 !important; line-height: 1 !important; letter-spacing: max(2px, .52cqw) !important; color: #343434 !important; }
main#main-content.hb div.hb-h1 span.hb-lead.hb-lead svg.hb-wa { flex: none; width: 16cqw; height: auto; }
main#main-content.hb div.hb-h1 span.hb-topicrow.hb-topicrow { display: grid !important; grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 2px 18px !important; width: 100%; }
main#main-content.hb div.hb-h1 span.hb-topicrow a.hb-topic.hb-topic { display: flex; align-items: center; justify-content: space-between; gap: 6px; width: auto; min-height: 50px; padding: 7px 0 !important; border: 0; border-bottom: 1px solid #b9b9b9; border-radius: 0; background: none; box-shadow: none; white-space: normal; text-align: left; text-wrap: balance; font-family: "Lora RPP", Georgia, "Times New Roman", serif !important; font-size: 17px !important; font-weight: 600 !important; line-height: 1.25 !important; letter-spacing: 0 !important; color: #0a2f61 !important; } /* 600 and darker: the regular weight was hard to read (owner) */
main#main-content.hb div.hb-h1 span.hb-topicrow a.hb-topic.hb-topic svg { display: block !important; flex: none; margin-right: -6px; opacity: 1; }
main#main-content.hb div.hb-h1 span.hb-topicrow a.hb-topic.hb-topic:active { background: none; color: #8F1A2B !important; }
main#main-content.hb div.hb-h1 span.hb-topicrow a.hb-topic.hb-topic:focus-visible { outline: 3px solid #8F1A2B; outline-offset: 3px; border-radius: 3px; }
@media (hover: hover) { main#main-content.hb div.hb-h1 span.hb-topicrow a.hb-topic.hb-topic:hover { background: none; border-color: #8F1A2B; color: #8F1A2B !important; } main#main-content.hb div.hb-h1 span.hb-topicrow a.hb-topic.hb-topic:hover svg { color: #8F1A2B; } }
@media (max-width: 385px) { main#main-content.hb div.hb-h1 span.hb-topicrow a.hb-topic.hb-topic { font-size: 16px !important; } }
@media (max-width: 349px) { main#main-content.hb div.hb-h1 span.hb-topicrow.hb-topicrow { grid-template-columns: minmax(0, 1fr) !important; } }
@media (min-width: 700px) and (max-width: 999px) { main#main-content.hb div.hb-h1 span.hb-topicrow a.hb-topic.hb-topic { font-size: 18px !important; text-wrap: nowrap; } }
@media (min-width: 1000px) {
  main#main-content.hb div.hb-h1 .hb-topics.hb-topics { width: min(47vw, 620px); max-width: none; }
  main#main-content.hb div.hb-h1 span.hb-lead.hb-lead { margin-bottom: 14px !important; }
  main#main-content.hb div.hb-h1 span.hb-topicrow.hb-topicrow { gap: 6px 26px !important; }
  main#main-content.hb div.hb-h1 span.hb-topicrow a.hb-topic.hb-topic { min-height: 52px; font-size: clamp(16px, 1.42vw, 19.5px) !important; }
}

/* "Get a free step-by-step plan" (Dec 18, 2026, David: the plain garnet link looked "cheap
   and weak"): now a full-width row in the same white outlined style as the Medicare and
   care-cost panels, with a garnet line icon, a bold title, one short line and the navy arrow. */
main#main-content.hb a.hb-plan { display: flex !important; align-items: center; gap: 16px; max-width: 760px; margin: 12px auto 0; padding: 18px 20px; background: #fff; border: 1.5px solid #d6d3d1; border-radius: 18px; text-align: left; text-decoration: none !important; box-shadow: 0 1px 2px rgba(0,0,0,0.04); transition: border-color .2s ease, box-shadow .2s ease; }
main#main-content.hb a.hb-plan span.hb-plan-icon { flex: none; display: flex; align-items: center; justify-content: center; width: 52px; height: 52px; color: var(--hb-red); }
main#main-content.hb a.hb-plan span.hb-plan-icon svg { width: 40px; height: 40px; }
main#main-content.hb a.hb-plan span.hb-plan-text { flex: 1; display: flex; flex-direction: column; gap: 3px; }
main#main-content.hb a.hb-plan span.hb-plan-t { font-size: 20px !important; font-weight: 700 !important; line-height: 1.2 !important; letter-spacing: -0.015em; color: #1c1917 !important; }
main#main-content.hb a.hb-plan span.hb-plan-s { font-size: 16px !important; font-weight: 500 !important; line-height: 1.35 !important; color: #57534e !important; }
main#main-content.hb a.hb-plan span.hb-plan-go { flex: none; display: flex; color: var(--hb-navy); transition: transform .2s ease; }
@media (hover: hover) { main#main-content.hb a.hb-plan:hover { border-color: var(--hb-navy); box-shadow: 0 6px 18px rgba(13,58,118,0.10); } main#main-content.hb a.hb-plan:hover span.hb-plan-go { transform: translateX(3px); } }
main#main-content.hb a.hb-plan:focus-visible { outline: 3px solid var(--hb-red); outline-offset: 3px; }
main#main-content.hb .hb-ask .rpp-ask + a.hb-plan, main#main-content.hb .hb-ask a.hb-plan:first-of-type { margin-top: 28px; }
@media (max-width: 699px) { main#main-content.hb a.hb-plan { gap: 12px; padding: 16px 14px 16px 12px; } main#main-content.hb a.hb-plan span.hb-plan-icon { width: 40px; height: 44px; } main#main-content.hb a.hb-plan span.hb-plan-icon svg { width: 34px; height: 34px; } main#main-content.hb a.hb-plan span.hb-plan-t { font-size: 19px !important; } }
@media (prefers-reduced-motion: reduce) { main#main-content.hb * { transition: none !important; } }
/* Dec 26, 2026 (David): the AFH Club tile in the AFH Club hero's look: its deep green, the
   spaced wordmark, the spaced tagline and the copper rule; AFH Club's six path cubes as
   shortcuts (each opens its page) instead of a photo; "Explore AFH Club" opens the section.
   Laptops: words on the left, the six cubes in a row on the right. Phones and tablets: words,
   then the cubes three by two, then nothing else. */
main#main-content.hb div.hb-afh3 { display: grid; gap: 26px; background: #192A19; border-radius: 22px; padding: 30px 24px 26px; text-align: left; }
main#main-content.hb div.hb-afh3 span.hb-afh-name { display: flex; align-items: flex-end; font-size: 40px !important; font-weight: 500 !important; line-height: 1 !important; letter-spacing: 0.16em !important; color: #F3F0EA !important; }
main#main-content.hb div.hb-afh3 span.hb-afh-name img { height: 1.08em !important; width: auto !important; margin: 0 0.06em 0 0 !important; display: block; }
main#main-content.hb div.hb-afh3 span.hb-afh-tag { display: block; margin-top: 14px; font-size: 11.5px !important; font-weight: 600 !important; line-height: 1.6 !important; letter-spacing: 0.3em !important; text-transform: uppercase; color: #F3F0EA !important; }
main#main-content.hb div.hb-afh3 span.hb-afh-who { display: block; margin-top: 16px; font-size: 19px !important; font-weight: 600 !important; line-height: 1.4 !important; color: #F3F0EA !important; }
/* Dec 27, 2026 (owner): the pill's edge is made of the six path colours, from the cubes,
   and it is raised like the cubes: a glossy top, a darker lower half, and a visible
   coloured "side" under it that sinks when pressed. */
main#main-content.hb div.hb-afh3 a.hb-pill { position: relative; margin: 0 !important; border: 3px solid transparent !important; color: #192A19 !important;
  background: linear-gradient(180deg, #ffffff 0%, #F6F3EC 45%, #E4DED1 100%) padding-box, conic-gradient(from 200deg, #E5383F, #F4B21B, #1BB7A6, #4DBA2B, #2A80E6, #A54CDA, #E5383F) border-box !important;
  box-shadow: inset 0 2px 0 rgba(255,255,255,.95), inset 0 -3px 6px rgba(120,105,80,.18), 0 12px 18px -8px rgba(0,0,0,.6) !important;
  text-shadow: 0 1px 0 rgba(255,255,255,.8); transition: transform .12s ease, box-shadow .12s ease, background .2s ease; }
/* Dec 28, 2026 (owner: a little too high): the coloured side is 4px, not 7px. */
main#main-content.hb div.hb-afh3 span.hb-pill3d { position: relative; isolation: isolate; display: inline-block; margin: 20px 0 5px; border-radius: 999px; }
main#main-content.hb div.hb-afh3 span.hb-pill3d::before { content: ""; position: absolute; z-index: -1; left: 0; right: 0; top: 4px; bottom: -4px; border-radius: 999px; background: conic-gradient(from 200deg, #E5383F, #F4B21B, #1BB7A6, #4DBA2B, #2A80E6, #A54CDA, #E5383F); filter: brightness(.62) saturate(1.1); transition: bottom .12s ease; pointer-events: none; }
/* Dec 27, 2026 (owner: "more elegant"): spaced capitals, in the style of the AFH Club
   tagline above it. */
main#main-content.hb div.hb-afh3 a.hb-pill { font-size: 15px !important; font-weight: 600 !important; letter-spacing: 0.16em !important; text-transform: uppercase; padding: 14px 30px 14px 34px !important; color: #1f2d1f !important; }
main#main-content.hb div.hb-afh3 a.hb-pill::after { content: ""; position: absolute; left: 14px; right: 14px; top: 3px; height: 42%; border-radius: 999px; background: linear-gradient(180deg, rgba(255,255,255,.75), rgba(255,255,255,0)); pointer-events: none; }
main#main-content.hb div.hb-afh3 a.hb-pill:active { transform: translateY(3px); box-shadow: inset 0 2px 0 rgba(255,255,255,.9), inset 0 -2px 5px rgba(120,105,80,.2), 0 6px 12px -6px rgba(0,0,0,.55) !important; }
@media (hover: hover) { main#main-content.hb div.hb-afh3 a.hb-pill:hover { transform: translateY(-1px); background: linear-gradient(180deg, #ffffff 0%, #FBF9F4 45%, #ECE7DC 100%) padding-box, conic-gradient(from 200deg, #E5383F, #F4B21B, #1BB7A6, #4DBA2B, #2A80E6, #A54CDA, #E5383F) border-box !important; } }
/* Dec 29, 2026 (final homepage refinements): "Explore AFH Club" in normal capitals, dark
   forest-green semibold on solid ivory, a slightly thinner multicoloured border, and a light
   shadow instead of the raised 3D look. The six cubes below are unchanged. */
main#main-content.hb div.hb-afh3 a.hb-pill.hb-pill { text-transform: none !important; letter-spacing: 0 !important; font-size: 17px !important; font-weight: 600 !important; color: #192A19 !important; text-shadow: none !important; border-width: 2px !important; padding: 13px 28px !important;
  background: #FBF9F4 padding-box, conic-gradient(from 200deg, #E5383F, #F4B21B, #1BB7A6, #4DBA2B, #2A80E6, #A54CDA, #E5383F) border-box !important; box-shadow: 0 3px 8px -4px rgba(0,0,0,.45) !important; }
main#main-content.hb div.hb-afh3 a.hb-pill.hb-pill::after { content: none !important; display: none !important; }
main#main-content.hb div.hb-afh3 span.hb-pill3d::before { display: none !important; }
main#main-content.hb div.hb-afh3 span.hb-pill3d { margin-bottom: 0 !important; }
main#main-content.hb div.hb-afh3 a.hb-pill.hb-pill:active { transform: translateY(1px); box-shadow: 0 1px 4px -2px rgba(0,0,0,.45) !important; }
@media (hover: hover) { main#main-content.hb div.hb-afh3 a.hb-pill.hb-pill:hover { transform: none; background: #ffffff padding-box, conic-gradient(from 200deg, #E5383F, #F4B21B, #1BB7A6, #4DBA2B, #2A80E6, #A54CDA, #E5383F) border-box !important; } }
main#main-content.hb div.hb-afh3 ul.hb-afh3-paths { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px 10px; margin: 0 !important; padding: 0 !important; list-style: none !important; }
main#main-content.hb div.hb-afh3 ul.hb-afh3-paths li { margin: 0 !important; padding: 0 !important; list-style: none !important; }
main#main-content.hb div.hb-afh3 ul.hb-afh3-paths li::before { content: none !important; }
main#main-content.hb div.hb-afh3 ul.hb-afh3-paths a { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 8px 4px 6px; border-radius: 14px; text-decoration: none !important; transition: background .2s ease, transform .2s ease; }
main#main-content.hb div.hb-afh3 ul.hb-afh3-paths img { width: 72px !important; height: auto !important; display: block; filter: drop-shadow(0 6px 10px rgba(0,0,0,.35)); }
main#main-content.hb div.hb-afh3 ul.hb-afh3-paths span { font-size: 14.5px !important; font-weight: 600 !important; line-height: 1.2 !important; color: #F3F0EA !important; }
@media (hover: hover) {
  main#main-content.hb div.hb-afh3 ul.hb-afh3-paths a:hover { background: #192A19 !important; transform: translateY(-2px); }
  main#main-content.hb div.hb-afh3 ul.hb-afh3-paths a:hover span { text-decoration: underline; text-underline-offset: 3px; }
}
main#main-content.hb div.hb-afh3 ul.hb-afh3-paths a:focus-visible { outline: 3px solid #E3A35B; outline-offset: 2px; }
/* Dec 29, 2026 (owner): no lighter box behind an icon when it is hovered, tapped or clicked; the box is the panel's own colour. */
main#main-content.hb div.hb-afh3 ul.hb-afh3-paths a, main#main-content.hb div.hb-afh3 ul.hb-afh3-paths a:active, main#main-content.hb div.hb-afh3 ul.hb-afh3-paths a:focus, main#main-content.hb div.hb-afh3 ul.hb-afh3-paths a:visited { background: #192A19 !important; box-shadow: none !important; -webkit-tap-highlight-color: transparent; }
@media (min-width: 761px) { main#main-content.hb div.hb-afh3 { max-width: 760px; margin: 0 auto; padding: 38px 44px 34px; } }
@media (min-width: 1100px) {
  main#main-content.hb div.hb-afh3 { max-width: none; grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr); align-items: center; gap: 40px; padding: 40px 48px; border-radius: 26px; }
  main#main-content.hb div.hb-afh3 span.hb-afh-name { font-size: 46px !important; }
  main#main-content.hb div.hb-afh3 span.hb-afh-tag { font-size: 11px !important; letter-spacing: 0.22em !important; }
  main#main-content.hb div.hb-afh3 ul.hb-afh3-paths { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px 14px; }
  main#main-content.hb div.hb-afh3 ul.hb-afh3-paths img { width: 84px !important; }
}
/* Jan 1, 2027 (owner: small text in this section too hard to read): the line under the
   wordmark goes from 11px to 16px on two even lines, with less space between its letters;
   the six labels go from 14.5px to 17px. */
main#main-content.hb div.hb-afh3 span.hb-afh-tag.hb-afh-tag { font-size: 16px !important; letter-spacing: 0.08em !important; line-height: 1.5 !important; }
main#main-content.hb div.hb-afh3 span.hb-afh-tag span { display: inline-block; text-wrap: balance; font: inherit !important; letter-spacing: inherit !important; line-height: inherit !important; color: inherit !important; }
main#main-content.hb div.hb-afh3 span.hb-afh-who { text-wrap: balance; }
main#main-content.hb div.hb-afh3 ul.hb-afh3-paths.hb-afh3-paths span { font-size: 17px !important; white-space: nowrap; }
@media (max-width: 374px) { main#main-content.hb div.hb-afh3 ul.hb-afh3-paths.hb-afh3-paths span { font-size: 15.5px !important; } main#main-content.hb div.hb-afh3 ul.hb-afh3-paths { gap: 14px 4px; } main#main-content.hb div.hb-afh3 ul.hb-afh3-paths a { padding-left: 0; padding-right: 0; } }
@media (max-width: 420px) { main#main-content.hb div.hb-afh3 span.hb-afh-tag.hb-afh-tag { font-size: 15px !important; letter-spacing: 0.05em !important; } }
/* Jan 1, 2027 (owner): ONE heading style for every section below the hero (they had been black,
   red, navy and teal, 28 to 49px, one of them on the left): charcoal black, bold, centred, 38px
   (phones: sized so "What brings you here today?" fits one line). And TWO widths: 1180px for
   photos, rows and bands, 760px for reading and forms (newsletter, questions, founder). */
html body main#main-content.hb :is(section.hb-start h2.hb-h, section.hb-offers h2.hb-h, .hn-wrap h2.hn-title, .hb-ask h2.rpp-ask-h, .hb-ripple h2.hb-ripple-h, section.hb-news .rpp-news .rpp-news-eyebrow.rpp-news-eyebrow.rpp-news-eyebrow) {
  font-family: 'DM Sans', 'DM Sans Fallback', system-ui, sans-serif !important; font-size: clamp(23px, 6.9vw, 34px) !important; font-weight: 700 !important; line-height: 1.15 !important; letter-spacing: -0.035em !important; text-transform: none !important; text-align: center !important; text-wrap: balance; color: #1c1917 !important; }
@media (min-width: 761px) { html body main#main-content.hb :is(section.hb-start h2.hb-h, section.hb-offers h2.hb-h, .hn-wrap h2.hn-title, .hb-ask h2.rpp-ask-h, .hb-ripple h2.hb-ripple-h, section.hb-news .rpp-news .rpp-news-eyebrow.rpp-news-eyebrow.rpp-news-eyebrow) { font-size: 38px !important; } }
@media (min-width: 761px) and (max-width: 1099px) { html body main#main-content.hb .hb-ripple h2.hb-ripple-h.hb-ripple-h { font-size: 34px !important; } }
main#main-content.hb .hn-wrap h2.hn-title { margin-bottom: 22px !important; }
main#main-content.hb section .hn-wrap { box-sizing: border-box; max-width: 1220px; }
main#main-content.hb section.hb-founder-band .hn-wrap { max-width: 800px; }
main#main-content.hb .hb-ripple.hb-ripple { max-width: none; }
@media (min-width: 1000px) { main#main-content.hb .hb-ripple img.hb-ripple-img.hb-ripple-img { min-height: 380px; } }
main#main-content.hb .hn-wrap .hn-more { text-align: center; }
main#main-content.hb .fc-root p.fc-prompt { text-wrap: balance; }
@media (min-width: 761px) { main#main-content.hb div.hb-afh3.hb-afh3 { max-width: none; } }
html body main#main-content.hb h1.hb-h1t { display: block; margin: 0 !important; padding: 0 !important; font-size: inherit !important; line-height: inherit !important; max-width: none !important; }
html body main#main-content.hb p.hb-slogan.hb-slogan { max-width: none !important; margin-top: 0 !important; margin-bottom: 0 !important; margin-right: 0 !important; }
/* Jan 1, 2027 (owner): the three tools sit side by side on laptops, stacked on phones and tablets. */
main#main-content.hb .hb-tools { margin-top: 28px; }
main#main-content.hb .hb-tools a.hb-plan:first-of-type { margin-top: 0; }
@media (min-width: 1000px) {
  main#main-content.hb .hb-tools { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
  main#main-content.hb .hb-tools a.hb-plan.hb-plan { margin: 0; max-width: none; gap: 14px; padding: 18px 18px; }
  main#main-content.hb .hb-tools a.hb-plan span.hb-plan-t { font-size: 19px !important; }
}
/* Jan 1, 2027 (owner): a smaller newsletter box: one checklist page beside two short lines, then the form. */
main#main-content.hb section.hb-news .rpp-news-intro { display: grid; grid-template-columns: 96px minmax(0, 1fr); gap: 0 28px; align-items: center; margin-bottom: 22px; }
main#main-content.hb section.hb-news .rpp-news-intro > p { grid-column: 2; }
main#main-content.hb section.hb-news .rpp-news-strip { grid-column: 1; grid-row: 2 / 4; width: 96px; margin: 0; }
main#main-content.hb section.hb-news .rpp-news-intro > div:last-child { grid-column: 2; }
main#main-content.hb section.hb-news .rpp-news-np { display: none; }
main#main-content.hb section.hb-news .rpp-news-input.rpp-news-input { flex-basis: min(260px, 100%); min-width: 0; box-sizing: border-box; }
main#main-content.hb a.hb-plan span.hb-plan-s { text-wrap: pretty; }
html body main#main-content.hb section.hb-news .rpp-news .rpp-news-intro p:is(.rpp-news-eyebrow, .rpp-news-sub, .rpp-news-body) { text-align: left !important; margin: 0 !important; }
html body main#main-content.hb section.hb-news .rpp-news .rpp-news-intro p.rpp-news-sub { margin: 8px 0 6px !important; }
html body main#main-content.hb section.hb-news .rpp-news .rpp-news-intro p.rpp-news-eyebrow.rpp-news-eyebrow { grid-column: 1 / 3; text-align: center !important; margin: 0 0 22px !important; }
@media (max-width: 699px) {
  main#main-content.hb section.hb-news .rpp-news-intro { grid-template-columns: 76px minmax(0, 1fr); gap: 0 18px; }
  main#main-content.hb section.hb-news .rpp-news-strip { width: 76px; --rpp-np-w: 76px; grid-row: 2 / 3; }
  html body main#main-content.hb section.hb-news .rpp-news .rpp-news-intro p.rpp-news-eyebrow.rpp-news-eyebrow { grid-column: 1 / 3; text-align: center !important; margin: 0 0 18px !important; }
  main#main-content.hb section.hb-news .rpp-news-intro > div:last-child { grid-column: 1 / 3; margin-top: 14px; }
}
/* Jan 1, 2027 (owner, version C): "Life, continued." in one typeface, Lora: "Life," garnet italic,
   "continued." charcoal, comma visible again. The brush script read like a drug advertisement. */
html body main#main-content.hb div.hb-h1 p.hb-slogan.hb-slogan { margin-left: 0; padding-left: 0; }
html body main#main-content.hb div.hb-h1 span.hb-tagline.hb-tagline { margin-left: 0; }
html body main#main-content.hb div.hb-h1 p.hb-slogan.hb-slogan span.hb-life { font-family: 'Lora Life', 'Lora RPP', Georgia, serif !important; font-style: italic !important; font-weight: 600 !important; font-size: 1.12em !important; letter-spacing: -0.01em !important; margin-right: 0; transform: none; }
html body main#main-content.hb div.hb-h1 p.hb-slogan.hb-slogan span.hb-cont { font-family: 'Lora Life', 'Lora RPP', Georgia, serif !important; font-weight: 600 !important; font-size: 1.06em !important; letter-spacing: -0.02em !important; }
main#main-content.hb section.hb-band.hb-start.hb-start { padding-bottom: 34px !important; }
@media (min-width: 900px) { main#main-content.hb section.hb-band.hb-start.hb-start { padding-bottom: 48px !important; } }
main#main-content.hb .hb-ask p.rpp-ask-sub { text-wrap: balance; }
/* Jan 1, 2027 (owner): "What you'll find here" kept but slimmer: smaller icons and plain linked
   words with a small chevron, no outlined boxes. */
html body main#main-content.hb section.hb-offers ul.hb-nums span.hb-what.hb-what.hb-what2 { height: auto; max-width: none; margin: 6px auto 0; padding: 0 !important; border: 0; border-radius: 0; background: none; box-shadow: none; color: #0a2f61 !important; font-size: 18px !important; font-weight: 600 !important; line-height: 1.3 !important; }
html body main#main-content.hb section.hb-offers ul.hb-nums span.hb-what2 > span.hb-l2::after { content: ""; display: inline-block; width: 7px; height: 7px; margin: 0 0 2px 8px; border: solid #0a2f61; border-width: 2px 2px 0 0; transform: rotate(45deg); }
main#main-content.hb section.hb-offers ul.hb-nums.hb-nums { gap: 22px 12px !important; }
main#main-content.hb section.hb-offers ul.hb-nums.hb-nums span.hb-fig { height: 48px; }
main#main-content.hb section.hb-offers ul.hb-nums.hb-nums span.hb-fig svg { width: 44px; height: 44px; }
main#main-content.hb section.hb-offers ul.hb-nums span.hb-pointer svg { width: 24px; height: 24px; }
@media (hover: hover) { html body main#main-content.hb section.hb-offers ul.hb-nums a:hover span.hb-what.hb-what2 { background: none; text-decoration: underline; text-underline-offset: 4px; } }
@media (max-width: 420px) { html body main#main-content.hb section.hb-offers ul.hb-nums span.hb-what.hb-what.hb-what2 { font-size: 17px !important; } }
`;

/* "What you'll find here" pointer (Dec 15, 2026, David's idea): a navy arrow, the
   same shape as the Get Connected arrow, rests on the first figure. When the
   row comes into view it glides to each figure in turn (0.9 s move, 0.8 s
   pause; shortened Dec 16, 2026 at David's request). Dec 16: the guides count up
   from 0 as the row comes into view (the page's HTML keeps the real figures);
   the calculators count when the pointer lands, the envelope opens, the person waves
   (each only when the pointer reaches it); on laptops a hovered number pops and stays on the last. Decoration only: hidden from screen readers,
   never takes clicks, and absent for people who ask for reduced motion. */
/* Dec 29, 2026 (David): a soft glint travels once, clockwise, around the edge of the
   teal "Share your experience" pill when it first scrolls into view. */
const SharePill = () => (
  <Link to="/share-your-experience" className="hb-sharepill">Share your experience</Link>
);

const OfferPointer = ({ listRef }: { listRef: React.RefObject<HTMLUListElement> }) => {
  const ptr = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const list = listRef.current, el = ptr.current;
    if (!list || !el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.style.display = "none"; return; }
    let idx = 0, started = false;
    const timers: number[] = [];
    const place = (i: number) => {
      const figs = list.querySelectorAll<HTMLElement>("span.hb-fig");
      const f = figs[i]; if (!f) return;
      list.querySelectorAll(":scope > li").forEach((li, n) => li.classList.toggle("hb-here", n === i));
      const lr = list.getBoundingClientRect(), fr = f.getBoundingClientRect();
      const inner = f.querySelector("svg") ? f.querySelector("svg")!.getBoundingClientRect() : (() => { const r = document.createRange(); r.selectNodeContents(f); return r.getBoundingClientRect(); })();
      /* Dec 18, 2026: the tip rests on the icon's lower right, clear of the label below it. */
      el.style.transform = `translate(${Math.round(inner.right - lr.left - 12)}px, ${Math.round(inner.bottom - lr.top - 24)}px)`;
    };
    el.style.transition = "none";
    place(0);
    el.style.opacity = "1";
    /* Count a figure up from 0. The guides count as the row comes into view (the
       pointer starts there); the calculators wait at 0 until the pointer lands. */
    const run = () => {
      if (started) return; started = true;
      /* Tell the checklist box below when this row is finished, so its pages wait
         (Dec 17, 2026, David: too much motion at once). */
      (window as unknown as { __rppOffers?: string }).__rppOffers = "running";
      /* Dec 28, 2026 (David): the count-up made his iPhone screen glitch, so the
         figures now simply show their final numbers. */
      const items = list.querySelectorAll(":scope > li");
      items[0]?.classList.add("hb-flip");
      el.style.transition = "transform 0.75s cubic-bezier(0.45, 0, 0.25, 1)";
      /* Dec 29, 2026 (David): the pointer moves on as soon as each icon's animation ends
         (pages flipping, keys blinking, envelope opening, the wave), with a backstop timer. */
      const whenDone = (sel: string, kind: "animationend" | "transitionend", backstop: number, next: () => void, pause = 150) => {
        let fired = false;
        const go = () => { if (fired) return; fired = true; if (pause) timers.push(window.setTimeout(next, pause)); else next(); };
        const target = list.querySelector(sel);
        target?.addEventListener(kind, (e) => { if (kind === "transitionend" && (e as TransitionEvent).propertyName !== "transform") return; go(); });
        timers.push(window.setTimeout(go, backstop));
      };
      const finish = () => {
        (window as unknown as { __rppOffers?: string; __rppOffersDone?: boolean; __rppOffersAt?: number }).__rppOffers = "done";
        (window as unknown as { __rppOffersDone?: boolean }).__rppOffersDone = true;
        (window as unknown as { __rppOffersAt?: number }).__rppOffersAt = performance.now();
        window.dispatchEvent(new Event("rpp-offers-done"));
        /* Fade the pointer away so it doesn't sit there like a stray mouse cursor. */
        if (ptr.current) { ptr.current.style.transition = "opacity .7s ease"; ptr.current.style.opacity = "0"; }
      };
      const step = (i: number) => {
        idx = i; place(i);
        if (i === 1) {
          timers.push(window.setTimeout(() => items[1]?.classList.add("hb-press"), 700));
          whenDone("li.hb-press .hb-k6, li:nth-child(2) .hb-k6", "animationend", 2600, () => step(2));
        } else if (i === 2) {
          whenDone("li:nth-child(3) .hb-env-letter", "transitionend", 2200, () => step(3));
        } else {
          whenDone("li:nth-child(4) .hb-wave", "animationend", 3200, finish, 0);
        }
      };
      whenDone("li:nth-child(1) .hb-leaf6", "animationend", 3800, () => step(1));
    };
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { run(); io.disconnect(); } }, { threshold: 0.6 });
    io.observe(list);
    const onResize = () => { const t = el.style.transition; el.style.transition = "none"; place(idx); void el.offsetWidth; el.style.transition = t; };
    window.addEventListener("resize", onResize);
    return () => { io.disconnect(); timers.forEach(clearTimeout); window.removeEventListener("resize", onResize); };
  }, [listRef]);
  return (
    <span ref={ptr} className="hb-pointer" aria-hidden="true">
      <svg viewBox="0 0 24 24"><path d="M2.5 11.2 21.5 3.5 13.8 22.5 11.6 13.6z" /></svg>
    </span>
  );
};

/* HERO SLIDES (Dec 17, 2026, David, TEST): the hero photo becomes four slides that
   cross-fade, one per former "Popular guides" item, each with a caption that links to
   its guide. The first slide is the existing photo (unchanged <picture>, so the build's
   preload still finds it); the other three load after the page has, and are stacked
   on top of it in the same box. Every 5.5s with a 2.2s fade (David, Dec 17: shorter, slower fade); a pause button and dots; no auto-advance for
   reduced motion. Captions are close to the old guide titles, not verbatim. */
const HERO_SLIDES: { caption: string; sub: string; href: string; img?: string; imgSm?: string; alt?: string; pos?: string }[] = [
  { caption: "Is it time for more care?", sub: "Explore housing and care options", href: "/understanding-housing-care-options" },
  { caption: "I’m the executor. Where do I start?", sub: "The executor’s 10-step checklist", href: "/resources/washington-executors-10-step-checklist", img: slideExecutor, imgSm: slideExecutorSm, alt: "A man in a green shirt reading a letter at his kitchen table, a laptop open beside him", pos: "38% 30%" },
  { caption: "The house has to go through probate.", sub: "How a probate sale works", href: "/guides/how-probate-real-estate-works", img: slideProbate, imgSm: slideProbateSm, alt: "A brick craftsman bungalow with a small Home for Sale sign in the front yard", pos: "18% 35%" },
  { caption: "We inherited a house. What do we do?", sub: "Your options, step by step", href: "/guides/inherited-house-washington", img: slideInherited, imgSm: slideInheritedSm, alt: "A hand turning a key in a white front door, a small wooden house-shaped key ring hanging from it", pos: "60% 0%" },
];

/* Dec 17, 2026 (David: the white caption card looked like a pop-up): the caption no
   longer sits on the photo. On a laptop it is part of the text column under the topics;
   on phones and tablets it sits under the photo as plain text. A thin line fills while
   each slide shows; pause and previous/next buttons sit beside "1 / 4". */
const HERO_STILL = true;
const SLIDE_MS = 6000; /* Dec 18, 2026: 3s fade + about 3s fully still on each photo */
type HeroRot = { on: number; ready: boolean; paused: boolean; reduce: boolean; go: (i: number) => void; togglePause: () => void };

const useHeroRotation = (): HeroRot => {
  const [on, setOn] = useState(0);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const firstDone = useRef(false);
  const reduce = typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  useEffect(() => {
    if (HERO_STILL) return;
    const start = () => window.setTimeout(() => setReady(true), 200); /* the first photo no longer lingers */
    if (document.readyState === "complete") { const t = start(); return () => clearTimeout(t); }
    let t = 0; const onLoad = () => { t = start(); };
    window.addEventListener("load", onLoad, { once: true });
    return () => { window.removeEventListener("load", onLoad); clearTimeout(t); };
  }, []);
  useEffect(() => {
    /* Dec 23, 2026: the hero is one still photo now; the film strip below is the one thing
       that moves. Set HERO_STILL to false to bring the rotation back. */
    if (HERO_STILL) return;
    if (!ready || paused || reduce) return;
    /* The very first photo, seen on arrival, moves on sooner than the rest (4s). */
    const t = window.setTimeout(() => { firstDone.current = true; setOn((n) => (n + 1) % HERO_SLIDES.length); }, firstDone.current ? SLIDE_MS : 4000);
    return () => clearTimeout(t);
  }, [ready, paused, reduce, on]);
  const n = HERO_SLIDES.length;
  return { on, ready, paused, reduce, go: (i) => { setReady(true); setOn(((i % n) + n) % n); }, togglePause: () => setPaused((p) => !p) };
};

/* Dec 22, 2026: the curved four-frame strip, its drift and its decorative end frames were replaced by
   src/components/home/FilmCarousel.tsx. The old code is in git history (before this date). */

const HeroPictures = ({ rot, children }: { rot: HeroRot; children: React.ReactNode }) => {
  /* Remember which photo was showing before this one: it stays underneath while the new one fades in.
     Going back to the first photo (which always sits at the bottom), the last photo fades away instead. */
  const last = useRef(rot.on);
  const prev = useRef(-1);
  if (last.current !== rot.on) { prev.current = last.current; last.current = rot.on; }
  const cls = (i: number) => i === rot.on ? " hb-on" : i === prev.current ? (rot.on === 0 ? " hb-out" : " hb-hold") : "";
  return (
  <div className="hb-rot">
    {children}
    {rot.ready && HERO_SLIDES.slice(1).map((sl, k) => (
      <picture key={sl.href} className={`hb-slide${cls(k + 1)}`} aria-hidden={k + 1 !== rot.on}>
        <img className="rpp-door-img" src={sl.img} srcSet={sl.imgSm ? `${sl.imgSm} 800w, ${sl.img} 1600w` : undefined} sizes="(max-width: 999px) 100vw, 58vw" alt={sl.alt} decoding="async" style={sl.pos ? { objectPosition: sl.pos } : undefined} />
      </picture>
    ))}
  </div>
  );
};

/* A simple outline of Washington State, beside its name (owner's sketch and
   evergreen color, Jan 1, 2027). */
const WaOutline = () => (
  <svg className="hb-wa" viewBox="5 4.5 39 24" fill="none" stroke="#245B40" strokeWidth="2.2" strokeLinejoin="round" aria-hidden="true">
    <path vectorEffect="non-scaling-stroke" d="M6.7 7.2 9.2 8.9 12.3 9.8 14.3 8.8 13.8 6.4 16.5 7.4 17.3 11.3 19.3 12.3 19.4 9.2 23.4 6H42.3L42.5 24.1H33L30.2 25.6 26 24.9 23.6 26.7 19.8 25.7 17.2 23.2 13.7 23.3 11.3 21.2H9.2L7.9 18.5 8.1 13.5Z" />
  </svg>
);

/* AFH Club's six paths (the same cubes and pages as on the AFH Club page). */
const AFH_PATHS = [
  { label: "Selling", line: "Sell the home, the business, or both", to: "/afh-club/washington-adult-family-home-guide/selling" },
  { label: "Retiring", line: "Step back without selling", to: "/afh-club/selling-your-business-at-retirement" },
  { label: "Leasing", line: "Lease your house to an operator", to: "/afh-club/leasing-a-house-to-an-afh-operator" },
  { label: "Investing", line: "Find homes before they list", to: "/afh-club/listings" },
  { label: "Buying", line: "Buy your first home", to: "/afh-club/washington-adult-family-home-guide/buying" },
  { label: "Managing", line: "Hire a management company", to: "/afh-club/hiring-an-afh-management-company" },
];

const RPPHomeV4 = () => {
  const rot = useHeroRotation();
  const { t } = useTranslation();
  const offersRef = useRef<HTMLUListElement>(null);
  const sloganStart = t("hero.sloganStart");
  return (
    <>
      <SEOHead title={t("seo.title")} description={t("seo.description")} canonical="https://realpropertyplanning.com" />
      {/* Dec 17, 2026 (David): with the hero now changing on its own, the four photo
          tiles no longer pulse, and the Popular guides row moved into the hero slides. */}
      <HomeTileIntro selector="[data-home-panel]" storageKey="rpp-panel-wave-seen" afterHero={false} />
      <Header />
      <main id="main-content" className="hb">
        <style dangerouslySetInnerHTML={{ __html: CSS }} />

        {/* Slogan, state, topics and photo. The topics are plain text, not links:
            the four choices right below are where people tap. */}
        {/* data-door="open": HomeTileIntro waits for it (name kept from the door).
            Keep <picture> without a class and media/srcSet/sizes in this order:
            vite.config.ts reads them for the preload links. */}
        <div className="rpp-door-hero" data-door="open">
          <div className="rpp-door-inner">
          {/* Jan 1, 2027 (owner, from a ChatGPT review): the page's main heading is the sentence that says
              what the site is. The slogan above it and the links below it are no longer inside it. */}
          <div className="hb-h1">
            <p className="hb-slogan"><span className="hb-life">{sloganStart}</span> <span className="hb-cont">{t("hero.sloganAccent")}</span></p>{" "}
            <h1 id="rpp-hero-heading" className="hb-h1t"><span className="hb-tagline">{t("hero.tagline").replace(/\.$/, "")}<span className="hb-sr"> in Washington State</span>.</span></h1>
            <nav className="hb-topics" aria-label="Main Washington State topics">
              <span className="hb-lead">{t("hero.topicsLead")}<WaOutline /></span>{" "}
              {/* Dec 23, 2026: the three topics became links (they looked like links and did nothing). */}
              <span className="hb-topicrow">
              <Link to="/planning-before-a-crisis" className="hb-topic">{t("hero.topic1")}<ChevronRight size={20} aria-hidden="true" /><span className="hb-sr">, </span></Link>
              <Link to="/understanding-housing-care-options" className="hb-topic">{t("hero.topic2")}<ChevronRight size={20} aria-hidden="true" /><span className="hb-sr">, </span></Link>
              {/* Dec 29, 2026 (owner): inherited homes, since many inherit a house without probate. */}
              <Link to="/guides/inherited-house-washington" className="hb-topic">{t("hero.topic4", "Inherited Homes & Property")}<ChevronRight size={20} aria-hidden="true" /><span className="hb-sr"> and </span></Link>
              <Link to="/washington-probate-guide" className="hb-topic">{t("hero.topic3")}<ChevronRight size={20} aria-hidden="true" /></Link>
              </span>
            </nav>
          </div>
          </div>
          <HeroPictures rot={rot}>
          <picture>
            <source media="(max-width: 999px)" srcSet={FIELD_PHONE_SET} sizes="100vw" width={1200} height={1000} />
            <img id="rpp-hero-image" className="rpp-door-img" src={field1800} srcSet={FIELD_SET} sizes="58vw" width={1800} height={1202} alt={t("hero.photoAlt")} fetchPriority="high" decoding="sync" />
          </picture>
          </HeroPictures>
          {/* Jan 1, 2027 (owner): the question and button under the photo are gone; the topic ring
              right below says the same thing. */}
        </div>

        <section id="rpp-start-here" className="hb-band hb-start">
          <div className="hb-wrap">
            <h2 className="hb-h">{t("funnel.heading")}</h2>
            {/* Dec 22, 2026 (David): the four-frame curved strip became a rotating strip of ten
                topics (src/components/home/FilmCarousel.tsx). Dec 26, 2026: the instruction
                moved under the strip, right above the topic buttons. */}
            <FilmCarousel prompt="Select the topic that best fits your situation." />
          </div>
        </section>

        <section id="rpp-ask" className="hb-band hb-ask">
          <div className="hb-wrap">
            <AskBox demo accent="#8F1A2B" titleEnd="" sub="Don’t see your situation? Type your question below." />
            <div className="hb-tools">
            <Link to="/my-plan" className="hb-plan">
              <span className="hb-plan-icon" aria-hidden="true"><ClipboardCheck strokeWidth={1.6} /></span>
              <span className="hb-plan-text">
                <span className="hb-plan-t">Get a free plan</span>
                <span className="hb-plan-s">Answer a few questions for step-by-step help with a home or senior living move.</span>
              </span>
              <span className="hb-plan-go" aria-hidden="true"><svg className="hb-chev" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg></span>
            </Link>
            {/* Dec 18, 2026: the Medicare and care-cost panels became rows in the same
                style, grouped with the plan row. Only the icon pulses on first view. */}
            <Link to="/medicare-vs-medicaid" className="hb-plan">
              <span className="hb-plan-icon" data-home-panel aria-hidden="true"><Stethoscope strokeWidth={1.6} /></span>
              <span className="hb-plan-text">
                <span className="hb-plan-t">Medicare vs. Medicaid</span>
                <span className="hb-plan-s">Understand eligibility, coverage and help paying for long-term care.</span>
              </span>
              <span className="hb-plan-go" aria-hidden="true"><svg className="hb-chev" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg></span>
            </Link>
            <Link to="/cost-of-care-calculator" className="hb-plan">
              <span className="hb-plan-icon" data-home-panel aria-hidden="true"><Calculator strokeWidth={1.6} /></span>
              <span className="hb-plan-text">
                <span className="hb-plan-t">What does care cost?</span>
                <span className="hb-plan-s">Compare typical monthly costs for six care options in Washington State.</span>
              </span>
              <span className="hb-plan-go" aria-hidden="true"><svg className="hb-chev" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg></span>
            </Link>
            </div>
          </div>
        </section>

        {/* The two figures come from their data files, each with a test that
            fails if the site holds fewer than the homepage claims. */}
        <section className="hb-band hb-offers">
          <div className="hb-wrap">
            {/* Heading added Dec 14, 2026 (David: the figures had nothing above them
                saying what they describe). Neutral voice, no "we". */}
            <h2 className="hb-h" id="hb-offers-h">What you&rsquo;ll find here</h2>
            <ul className="hb-nums" aria-labelledby="hb-offers-h" ref={offersRef}>
              <li><Link to="/guides-and-resources"><span className="hb-fig" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z" /><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z" /><path className="hb-leaf hb-leaf1" d="M12 8a4 4 0 0 1 4-4h6v14h-7a3 3 0 0 0-3 3z" fill="#ffffff" /><path className="hb-leaf hb-leaf2" d="M12 8a4 4 0 0 1 4-4h6v14h-7a3 3 0 0 0-3 3z" fill="#ffffff" /><path className="hb-leaf hb-leaf3" d="M12 8a4 4 0 0 1 4-4h6v14h-7a3 3 0 0 0-3 3z" fill="#ffffff" /><path className="hb-leaf hb-leaf4" d="M12 8a4 4 0 0 1 4-4h6v14h-7a3 3 0 0 0-3 3z" fill="#ffffff" /><path className="hb-leaf hb-leaf5" d="M12 8a4 4 0 0 1 4-4h6v14h-7a3 3 0 0 0-3 3z" fill="#ffffff" /><path className="hb-leaf hb-leaf6" d="M12 8a4 4 0 0 1 4-4h6v14h-7a3 3 0 0 0-3 3z" fill="#ffffff" /></svg></span><span className="hb-what hb-what2"><span className="hb-l1"><span className="hb-n"><span className="hb-count" data-to={HOMEPAGE_GUIDE_CLAIM}>{HOMEPAGE_GUIDE_CLAIM}</span>+</span> free</span><span className="hb-l2">guides &amp; articles</span></span></Link></li>
              <li><Link to="/calculators"><span className="hb-fig" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="4.5" y="2.5" width="15" height="19" rx="2" /><path d="M8 6.5h8v3H8z" /><g strokeWidth="2.2"><path className="hb-key hb-k1" d="M8.5 13h.01" /><path className="hb-key hb-k2" d="M12 13h.01" /><path className="hb-key hb-k3" d="M15.5 13h.01" /><path className="hb-key hb-k4" d="M8.5 16.5h.01" /><path className="hb-key hb-k5" d="M12 16.5h.01" /><path className="hb-key hb-k6" d="M15.5 16.5v1.5" /></g></svg></span><span className="hb-what hb-what2"><span className="hb-l1"><span className="hb-n"><span className="hb-count" data-to={HOMEPAGE_CALCULATOR_CLAIM}>{HOMEPAGE_CALCULATOR_CLAIM}</span>+</span> planning</span><span className="hb-l2">calculators</span></span></Link></li>
              <li>
                <Link to="/newsletter">
                  <span className="hb-fig" aria-hidden="true">
                    <svg className="hb-env" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5.5" width="18" height="13" rx="2" /><path className="hb-env-flap" d="M3.5 7l8.5 6 8.5-6" /><g className="hb-env-letter"><rect x="6.5" y="7" width="11" height="8.5" rx="0.8" fill="#ffffff" /><path d="M9 10h6M9 12.6h4" /></g></svg>
                  </span>
                  <span className="hb-what hb-what2"><span className="hb-l1">Free newsletter</span><span className="hb-l2">&amp; updates</span></span>
                </Link>
              </li>
              <li>
                <Link to="/featured-professionals">
                  <span className="hb-fig" aria-hidden="true">
                    <svg className="hb-pro" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="7" r="3.9" /><path d="M4.3 20.6C4.7 15.6 7.9 12.9 12 12.9s7.3 2.7 7.7 7.7" /><path d="M10.5 14.2h3l-.75 1.3.85 4.8L12 22.2l-1.6-1.9.85-4.8z" fill="currentColor" stroke="none" /><g className="hb-wave"><path d="M17.5 15.3 20.6 10.7" /><circle cx="21.1" cy="9.7" r="1.15" /></g></svg>
                  </span>
                  <span className="hb-what hb-what2"><span className="hb-l1">Find a</span><span className="hb-l2">professional</span></span>
                </Link>
              </li>
              <li className="hb-pointer-slot" aria-hidden="true"><OfferPointer listRef={offersRef} /></li>
            </ul>
          </div>
        </section>

        {/* Dec 24, 2026 (test version): newest articles, from NEW_GUIDES. */}
        <section className="hb-band">
          <HomeNewOnSite />
        </section>

        {/* Dec 24, 2026 (test version): who is behind the site. */}
        <section className="hb-band hb-founder-band">
          <HomeFounder />
          {/* Jan 1, 2027 (owner): visitors found "One experience. Many lives touched." too vague, so the
              box asks one plain question, with a family photo, after the founder's statement.
              "Read what others have shared" is added once testimonials are published.
              Photo: iStock 2159172135, full-size file supplied by the owner. */}
          <div className="hb-wrap">
            <div className="hb-ripple">
              <img className="hb-ripple-img" src="/share-family.webp" srcSet="/share-family-800.webp 800w, /share-family.webp 1400w" sizes="(min-width: 760px) 590px, 100vw" alt="A woman with her arm around an older woman, foreheads touching, both smiling" width={1400} height={933} loading="lazy" decoding="async" />
              <div className="hb-ripple-text">
                <h2 className="hb-ripple-h">Did this website help you?</h2>
                <p className="hb-ripple-p">A sentence or two about what was useful can guide another family.</p>
                <p className="hb-sharewrap"><SharePill /></p>
              </div>
            </div>
          </div>
        </section>

        {/* Jan 1, 2027 (owner): the newsletter comes after the help, not before it. */}
        <section className="hb-band hb-news">
          <div className="hb-wrap">
            <HomeChecklistSignup />
          </div>
        </section>

        <section className="hb-band">
          <div className="hb-wrap">
            {/* Dec 26, 2026 (David): the AFH Club tile in the AFH Club hero's look (deep green,
                spaced wordmark and tagline; the copper rule came out Jan 1, 2027), with AFH Club's six path icons as
                shortcuts to their pages instead of a photo. */}
            <div className="hb-afh3 rpp-dark-surface">
              <div className="hb-afh3-text">
                <span className="hb-afh-name"><img src={afhGlyph} alt="" width={200} height={194} loading="lazy" decoding="async" />FH Club</span>
                <span className="hb-afh-tag"><span>Washington State</span> <span>adult family home resource network</span></span>
                <span className="hb-afh-who">Supporting every stage of adult family home ownership.</span>
                <span className="hb-pill3d"><Link to="/afh-club" data-pulse className="hb-pill">Explore AFH Club</Link></span>
              </div>
              <ul className="hb-afh3-paths" aria-label="AFH Club topics">
                {AFH_PATHS.map((p) => (
                  <li key={p.label}>
                    <Link to={p.to} aria-label={`${p.label}: ${p.line}`}>
                      <img src={`/afh-cube-${p.label.toLowerCase()}-v4-176.webp`} alt="" width={176} height={160} loading="lazy" decoding="async" />
                      <span>{p.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default RPPHomeV4;
