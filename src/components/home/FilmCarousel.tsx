import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Link, useNavigate } from "react-router-dom";
import { Home, ChevronRight } from "lucide-react";
import RppArrow from "@/components/RppArrow";
import FilmSlides, { CLOSE_MS, EASE_OPEN, FILM_SLIDES, OPEN_MS } from "@/components/home/FilmSlides";
import { BENT, edges, EYE, path, PERSP, PHOTO, poseCss, TALL } from "@/components/home/ringPath";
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
 * "What brings you here today?": ten photos standing in a full ring that turns (Jan 1, 2027).
 * It began as a strip of film (Dec 2026); the owner then asked for the photos alone, "as if the
 * entire filmstrip contents were there just no filmstrip", with the backs of the far ones
 * showing. So all ten topics stand on one circle, once each: the chosen one in front, the far
 * side seen from behind above and between the near ones. The ring turns as ONE piece (a single
 * transform), which keeps it smooth on iPhones. It never turns by itself: a topic button, an
 * arrow, a swipe or a click on a photo turns it.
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
  /* What to keep when the photo is trimmed: across (0 left, 1 right) and down (0 top, 1 bottom).
     Chosen photo by photo so no head or face is cut off (owner, Jan 1, 2027). */
  focus: [number, number];
  /* On the wide overview slide the words cover the left side, so the picture is enlarged (first
     number) and slid (second, 0 keeps its left edge) until the people stand clear of them. */
  wide: [number, number];
}

const FRAMES: Frame[] = [
  { key: "helpingParent", focus: [0.3, 0.1], wide: [1.3, 0], title: "I’m helping a parent", line: "Care, money and housing choices, one step at a time.", href: "/helping-an-aging-parent", img: tileHelpingSm, srcSet: `${tileHelpingSm} 640w, ${tileHelping} 1160w`, alt: "Adult daughter hugging her senior mother on a couch" },
  { key: "handlingEstate", focus: [0.58, 0], wide: [1.25, 0.1], title: "I’m handling an estate", line: "For anyone helping after a death: first steps, probate and the house.", href: "/estate-probate-inherited-property", img: tileEstateSm, srcSet: `${tileEstateSm} 640w, ${tileEstate} 1160w`, alt: "Two women smiling as they look through an old family photo album" },
  { key: "planAhead", focus: [0.35, 0], wide: [1.4, 0], title: "I’m planning ahead", line: "Wills, powers of attorney and the family home, before a crisis.", href: "/planning-before-a-crisis", img: tilePlanningSm, srcSet: `${tilePlanningSm} 640w, ${tilePlanning} 1160w`, alt: "Smiling older woman watering pink flowers in her garden" },
  { key: "needProfessional", focus: [0.08, 0.2], wide: [1, 0.5], cta: "See the professionals", title: "I need a professional", line: "Independent professionals families contact directly.", href: "/building-your-professional-team", img: tileProSm, srcSet: `${tileProSm} 640w, ${tilePro} 1160w`, alt: "Advisor holding a document and talking with an older couple" },
  { key: "inherited", focus: [0.77, 0.9], wide: [1.25, 0], title: "We inherited a house", line: "Keep it, rent it or sell it: what each choice means.", href: "/guides/inherited-house-washington", img: frameInherited, alt: "A hand turning a key in a white front door, a small wooden house-shaped key ring hanging from it" },
  { key: "moreCare", focus: [0.7, 0], wide: [1.15, 0], title: "Mom or Dad needs more care", line: "Compare in-home care, assisted living and adult family homes.", href: "/understanding-housing-care-options", img: frameCare, alt: "An older father and his adult son talking and smiling on a balcony" },
  { key: "payForCare", focus: [0.46, 0], wide: [1.3, 0], title: "How will we pay for care?", line: "How Medicaid and long-term care work in Washington.", href: "/long-term-care/medicaid-and-long-term-care", img: standPapers, alt: "An older couple going over papers at the kitchen table" },
  { key: "sellParentsHome", focus: [0.5, 0.5], wide: [1.3, 0], title: "I’m selling a parent’s home", line: "Using the house to pay for senior living.", href: "/sell-house-fund-senior-living", img: frameSelling, alt: "A brick craftsman bungalow with a Home for Sale sign in the front yard" },
  { key: "mortgage", focus: [0.52, 0], wide: [1.25, 0], title: "I’m behind on my mortgage", line: "Options and deadlines when foreclosure is close.", href: "/facing-foreclosure", img: tileMortgageSm, srcSet: `${tileMortgageSm} 640w, ${tileMortgage} 1160w`, alt: "An older couple going over a letter while she makes a phone call" },
  /* Dec 25, 2026: added as an 11th topic. Photo: iStock 2214611317, licensed by the owner.
     Dec 30, 2026 (owner): back to 10 topics ("I'm the executor" removed; "I'm handling an
     estate" covers it), so every topic has its own button, five on each side. */
  { key: "lotRent", focus: [0.22, 0.6], wide: [1.4, 0], title: "My lot rent keeps rising", line: "Manufactured homes on rented land: rights, rent limits and options.", href: "/articles/manufactured-home-on-rented-land", img: frameLotRent, alt: "An older couple walking across the deck of their gray-blue manufactured home" },
];

const N = FRAMES.length;
const H = Math.floor(N / 2); // farthest distance back round the loop
const START = 2; // the middle frame on first view ("I'm planning ahead", with the other original three around it)
const SLIDE_MS = 2000; // one frame's slide (Dec 29, 2026: slowed from 1s, which looked jerky)
/* A breath between the tap (its button lights at once) and the turn. */
const LEAVE_MS = 120;
/* A tap's turn: one place 1.7 s, five places 3.2 s. */
const turnMs = (n: number) => 1300 + 380 * n;
/* Starts gently, slows softly and stops right on the chosen photo. Jan 1, 2027 (owner): the small
   swing past the middle and drift back is gone; it read as a miss and made the photo wait. */
const GLIDE = "cubic-bezier(.42,0,.2,1)";
const BENT_MASK = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1000 600' preserveAspectRatio='none'%3E%3Cpath d='${BENT}'/%3E%3C/svg%3E")`;

const CSS = `
.fc-root { position: relative; margin: 0 auto; max-width: 1240px; overflow: hidden; overflow: clip; container-type: inline-size; }
/* Dec 25, 2026 (David: the hero caption above the strip jumped each time the strip turned,
   on his iPhone). Safari re-layers the page around the 3D slices on every turn and redraws
   nearby text a hair off. One permanent layer for the whole strip, isolated from the page,
   keeps those redraws inside the strip. */
.fc-root { isolation: isolate; transform: translateZ(0); -webkit-backface-visibility: hidden; backface-visibility: hidden; }
/* The ring itself: .fc-ring turns, the photos are fixed to it. */
.fc-view { position: relative; --vis: 3.6; --fw: calc(100cqw / var(--vis)); --ph: calc(var(--fw) * ${PHOTO} * ${TALL}); --ft: calc(var(--fw) * .255);
  height: calc(var(--ft) + var(--ph) * 1.04 + 34px); perspective: calc(var(--fw) * ${PERSP});
  /* The eye is above the ring, so the far side shows over the near photos. */
  perspective-origin: 50% calc(var(--ft) + var(--ph) / 2 - var(--fw) * ${EYE}); }
@media (max-width: 999px) { .fc-view { --vis: 3.2; } }
@media (max-width: 699px) { .fc-view { --vis: 1.5; } }
.fc-track { position: absolute; inset: 0; margin: 0 !important; padding: 0 !important; list-style: none; pointer-events: none; transform-style: preserve-3d; }
.fc-item { position: absolute; top: var(--ft); left: 50%; width: calc(var(--fw) * ${PHOTO}); height: var(--ph); margin: 0 0 0 calc(var(--fw) * -${PHOTO} / 2) !important; padding: 0 !important; list-style: none;
  will-change: transform; }
.fc-item::before { content: none !important; }
.fc-photo { position: relative; display: block; width: 100%; height: 100%; }
/* The bent picture, its light (a little darker toward the turned-away sides) and its soft shadow. */
.fc-bent { position: absolute; inset: 0; display: block; background: #ffffff; -webkit-mask: ${BENT_MASK} 0 0 / 100% 100% no-repeat; mask: ${BENT_MASK} 0 0 / 100% 100% no-repeat; }
.fc-bent::after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, rgba(28,25,23,.16) 0%, rgba(28,25,23,.03) 18%, rgba(255,255,255,.07) 50%, rgba(28,25,23,.03) 82%, rgba(28,25,23,.16) 100%); }
.fc-photo::before { content: ""; position: absolute; left: 3%; right: 3%; bottom: -11%; height: 24%; background: radial-gradient(closest-side, rgba(28,25,23,.34), rgba(28,25,23,0)); }
svg.fc-line2 { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; opacity: 0; transition: opacity .35s ease; }
.fc-root .fc-photo img { display: block; width: 100%; height: 100%; object-fit: cover; opacity: .62 !important; transition: opacity 1.2s cubic-bezier(.45,.05,.55,.95) !important; }
/* The far side: seen from behind (so mirrored, as film is) and fainter. */
.fc-root .fc-item.fc-far .fc-photo img { opacity: .3 !important; }
.fc-root .fc-item.fc-lit .fc-photo img { opacity: 1 !important; }
.fc-item.fc-far .fc-photo::before { opacity: .45; }
.fc-ph { display: flex; height: 100%; align-items: center; justify-content: center; color: #8F1A2B; }
.fc-ph svg { width: 34%; height: 34%; }
/* The ring is drawn only; clicks and hovers land on flat, invisible zones over the near photos. */
.fc-hits { position: absolute; left: 0; right: 0; top: var(--ft); height: var(--ph); z-index: 3; }
a.fc-hit { position: absolute; top: calc(50% - var(--fw) * (var(--hu) + var(--hh) / 2)); height: calc(var(--fw) * var(--hh)); left: calc(50% + var(--fw) * var(--hl)); width: calc(var(--fw) * var(--hw)); display: block; }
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
  .fc-photo, .fc-photo img, a.fc-cap { transition: none !important; animation: none !important; }
}
/* Jan 1, 2027 (owner): the line under the middle topic is gone (the picture show replaces
   it), so the laptop panel becomes the same plain pill phones have. */
@media (min-width: 700px) {
  .fc-root .fc-under .fc-capwrap { align-self: center; justify-self: center; width: 100%; background: none !important; border: 0 !important; box-shadow: none !important; padding: 0 !important; margin: 0 !important; }
  .fc-root .fc-capwrap a.fc-cap { text-align: center; }
  .fc-root .fc-capwrap a.fc-cap .fc-title { display: inline-flex !important; align-items: center; justify-content: center; min-height: 54px; max-width: 100%; padding: 8px 26px !important; border-radius: 999px; background: #ffffff; border: 4px solid #0D3A76; font-size: 21px !important; line-height: 1.2 !important; letter-spacing: -0.01em !important; }
}
.fc-ctl { margin: 0; }
/* One box (Jan 1, 2027): a visitor asked by the owner "did not know the image selection and
   images were connected". So the photos and the topic buttons share one warm panel; the topic's
   name sits right under its photo at every width; and the front photo wears the same navy
   outline as its button. Wide screens put the ten topics in two rows of five, so the photos and
   every topic are in view together. */
.fc-root { box-sizing: border-box; border-radius: 22px; padding: 16px 20px 24px; }
/* The panel is drawn in two parts so its bottom edge can glide with the topics as a photo opens:
   .fc-box is the whole panel; .fc-foot is its bottom edge, with plain page white hanging below. */
.fc-box, .fc-foot { position: absolute; z-index: -1; left: 0; right: 0; pointer-events: none; }
.fc-box { top: 0; bottom: 0; box-sizing: border-box; background: #f8f6f2; border: 1px solid #ddd6cb; border-radius: 22px; }
.fc-foot { bottom: 0; height: 40px; background: #ffffff; }
.fc-foot::before { content: ""; position: absolute; left: 0; right: 0; top: 100%; height: 900px; background: #ffffff; }
.fc-foot::after { content: ""; position: absolute; inset: 0; box-sizing: border-box; background: #f8f6f2; border: 1px solid #ddd6cb; border-top: 0; border-radius: 0 0 22px 22px; }
.fc-root:not(.fc-spin):not(.fc-soon):not(.fs-has) .fc-item.fc-on svg.fc-line2 { opacity: 1; }
.fc-root a.fc-cap:focus-visible { outline-offset: 0; }
@media (min-width: 700px) {
  .fc-prev { left: 14px; } .fc-next { right: 14px; }
  .fc-root .fc-under { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); grid-template-areas: "c c" "p p" "l r"; gap: 0 16px; padding: 0; margin-top: 0; }
  .fc-root .fc-under .fc-capwrap { margin: 0 0 10px !important; }
  .fc-root p.fc-prompt { margin: 4px auto 14px !important; }
  .fc-root .fc-list.fc-l, .fc-root .fc-list.fc-r { justify-self: stretch; max-width: none; }
}
@media (min-width: 1100px) {
  .fc-root { max-width: 1140px; padding: 14px 28px 26px; }
  .fc-root .fc-under { grid-template-columns: repeat(5, minmax(0, 1fr)); grid-template-areas: none; gap: 10px 12px; }
  .fc-root .fc-under .fc-capwrap { grid-area: 1 / 1 / 2 / -1; margin: 0 !important; }
  .fc-root p.fc-prompt { grid-area: 2 / 1 / 3 / -1; margin: 0 auto 4px !important; }
  .fc-root .fc-list.fc-l, .fc-root .fc-list.fc-r { display: contents; }
  .fc-root .fc-l li { grid-row: 3; } .fc-root .fc-r li { grid-row: 4; }
  .fc-root .fc-list li { display: flex; }
  .fc-root button.fc-topic { height: 100%; min-height: 58px; padding: 6px 14px !important; border-radius: 16px; justify-content: center; text-align: center; font-size: 17px !important; text-wrap: balance; }
}
@media (max-width: 699px) { .fc-root { margin: 0 -12px; padding: 12px 10px 16px; } }
/* Jan 1, 2027 (owner): no pills. The topic's name is plain text under its photo, and the ten
   topics are lines of text like the four links beside the headline. The chosen one is on white
   with a navy line, the same navy as its photo's outline. */
.fc-root .fc-capwrap a.fc-cap .fc-title { min-height: 44px; padding: 4px 12px !important; border: 0; background: none !important; box-shadow: none; margin-bottom: 0; font-size: 23px !important; }
.fc-root button.fc-topic, .fc-root button.fc-topic.fc-now { justify-content: space-between; gap: 8px; text-align: left; border: 0 !important; border-bottom: 1px solid #a8a198 !important; border-radius: 0; background: transparent !important; box-shadow: none; padding: 8px 4px 8px 6px !important; text-wrap: pretty; transition: background .3s ease, box-shadow .3s ease, color .2s ease; }
.fc-root button.fc-topic.fc-now { background: #ffffff !important; border-bottom-color: #0D3A76 !important; border-radius: 8px 8px 0 0; box-shadow: inset 0 -3px 0 #0D3A76; font-weight: 700 !important; }
.fc-root button.fc-topic::after { display: none; }
@media (max-width: 699px) { .fc-root .fc-capwrap a.fc-cap .fc-title { font-size: 21px !important; padding: 4px 0 !important; } }
.fc-root button.fc-topic.fc-now span { font-weight: 700 !important; }
.fc-root button.fc-topic svg { flex: none; color: #0D3A76; }
@media (hover: hover) { .fc-root button.fc-topic:not(.fc-now):hover { background: #ffffff !important; border-bottom-color: #8F1A2B !important; } .fc-root button.fc-topic:not(.fc-now):hover svg { color: #8F1A2B; } }
@media (min-width: 700px) { .fc-root .fc-under .fc-list.fc-l, .fc-root .fc-under .fc-list.fc-r { gap: 4px; } }
@media (min-width: 1100px) { .fc-root .fc-under { gap: 8px 24px; } }
`;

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
  const root = useRef<HTMLDivElement | null>(null);
  const view = useRef<HTMLDivElement | null>(null);
  const touchX = useRef<number | null>(null);

  /* Keep the arrows level with the middle of the photos. */
  useEffect(() => {
    const v = view.current;
    if (!v || !("ResizeObserver" in window)) return;
    const set = () => {
      const img = v.querySelector<HTMLElement>(".fc-item.fc-on");
      if (!img || !root.current) return;
      const top = v.getBoundingClientRect().top - root.current.getBoundingClientRect().top + img.offsetTop + img.offsetHeight / 2 - 24;
      root.current.style.setProperty("--fc-arrow-top", `${Math.max(0, top)}px`);
    };
    const ro = new ResizeObserver(set);
    ro.observe(v);
    set();
    return () => ro.disconnect();
  }, []);

  /* The turn: every photo runs along its own path to its next place, all on one clock. If a new
     turn starts midway, they carry on from where they are. */
  const ring = useRef<HTMLUListElement | null>(null);
  const spinRef = useRef<number | null>(null);
  const run = useRef<{ from: number; to: number; anims: Animation[] }>({ from: begin, to: begin, anims: [] });
  useLayoutEffect(() => {
    const was = run.current;
    if (was.to === i) return;
    const done = was.anims[0]?.playState === "running" ? was.anims[0].effect?.getComputedTiming().progress ?? 1 : 1;
    const from = was.from + (was.to - was.from) * done;
    was.anims.forEach((a) => a.cancel());
    const els = ring.current ? (Array.from(ring.current.children) as HTMLElement[]) : [];
    const calm = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const anims = calm || typeof els[0]?.animate !== "function" ? [] : els.map((el, k) =>
      el.animate(path(k - from, k - i), { duration: spinRef.current ?? SLIDE_MS, easing: GLIDE }));
    run.current = { from, to: i, anims };
  }, [i]);

  const step = useCallback((d: number) => setI((x) => x + d), []);
  const manual = (d: number) => step(d);

  /* A click on any photo or caption turns that frame to the middle, lets it grow, then
     opens its page (Dec 22, 2026). Ctrl/Cmd-click and middle-click still open a new tab,
     and with reduced motion the page opens at once. */
  const spinT = useRef<number[]>([]);
  /* Dec 25, 2026: a tap turns the strip in ONE continuous motion straight to its frame,
     instead of a chain of one-frame steps; the chosen frame lights at once. */
  const [spinMs, setSpinMs] = useState<number | null>(null);
  /* Dec 31, 2026 (owner): a chosen topic that has slides opens into a short overview once the
     strip has turned to it. openK is that topic; slideK stays set while it closes. */
  const [openK, setOpenK] = useState<number | null>(null);
  const [slideK, setSlideK] = useState<number>(() => Math.max(0, FRAMES.findIndex((f) => FILM_SLIDES[f.key])));
  const hovLock = useRef<{ x: number; y: number } | null>(null);
  const openT = useRef<number | undefined>(undefined);
  const soonT = useRef<number | undefined>(undefined);
  const [soon, setSoon] = useState(false); // the name under the ring fades just before the photo opens
  const unopen = () => { window.clearTimeout(openT.current); window.clearTimeout(soonT.current); setSoon(false); };
  useEffect(() => () => { window.clearTimeout(openT.current); window.clearTimeout(soonT.current); }, []);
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
    unopen();
    if (!hasSlides(k)) return;
    setSlideK(k);
    toStrip();
    const calm = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const wait = calm ? 60 : d === 0 ? 380 : LEAVE_MS + turnMs(Math.abs(d)) + 80;
    soonT.current = window.setTimeout(() => setSoon(true), Math.max(0, wait - 360));
    openT.current = window.setTimeout(() => glide(() => { setOpenK(k); setSoon(false); }, OPEN_MS), wait);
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
  const shut = (e?: React.MouseEvent) => { lockHover(e); unopen(); glide(() => setOpenK(null), CLOSE_MS); };
  const spin = (d: number) => {
    spinT.current.forEach((t) => window.clearTimeout(t));
    spinT.current = [];
    const n = Math.abs(d);
    if (n === 0) return;
    const T = turnMs(n);
    spinT.current.push(window.setTimeout(() => {
      spinRef.current = T;
      setSpinMs(T);
      setI(i + d);
      spinT.current.push(window.setTimeout(() => { spinRef.current = null; setSpinMs(null); }, T + 40));
    }, LEAVE_MS));
  };
  useEffect(() => () => spinT.current.forEach((t) => window.clearTimeout(t)), []);

  /* Opening and closing the overview (Jan 1, 2027; the owner's iPhone recording showed the
     enlarging photo shaking). The page below used to be re-laid out on every frame while the
     photo grew. Now the new layout is set once, in one go, and everything below then glides from
     its old place to its new one on the same clock and curve as the photo. */
  const glides = useRef<Animation[]>([]);
  const resetT = useRef<number | undefined>(undefined);
  const glide = (change: () => void, ms: number) => {
    const el = root.current;
    const calm = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (!el || calm || typeof el.animate !== "function") { change(); return; }
    const below: HTMLElement[] = Array.from(el.querySelectorAll<HTMLElement>(".fc-prompt, .fc-list li, .fc-foot"));
    for (let a: HTMLElement | null = el; a && a !== document.body; a = a.parentElement) {
      for (let b = a.nextElementSibling; b; b = b.nextElementSibling) {
        if (b instanceof HTMLElement && b.offsetHeight > 0 && !["fixed", "absolute"].includes(getComputedStyle(b).position)) below.push(b);
      }
    }
    const near = below.filter((b) => b.getBoundingClientRect().top < window.innerHeight + 900);
    const was = near.map((b) => b.getBoundingClientRect().top);
    const y0 = window.scrollY;
    const h0 = el.offsetHeight;
    flushSync(change);
    glides.current.forEach((g) => g.cancel());
    const foot = el.querySelector<HTMLElement>(".fc-foot");
    const reset = () => { el.style.minHeight = ""; el.style.marginBottom = ""; if (foot) foot.style.bottom = ""; };
    reset();
    /* Closing: the panel stays tall underneath until the topics have glided home, so none of them
       is cut off on the way; the page below already has its final place. */
    const less = h0 - el.offsetHeight;
    if (less > 1) {
      el.style.minHeight = `${h0}px`;
      el.style.marginBottom = `${-less}px`;
      if (foot) foot.style.bottom = `${less}px`;
    }
    window.clearTimeout(resetT.current);
    resetT.current = window.setTimeout(reset, ms + 30);
    const off = window.scrollY - y0;
    glides.current = near.flatMap((b, k) => {
      const d = was[k] - b.getBoundingClientRect().top - off;
      return Math.abs(d) < 1 ? [] : [b.animate([{ transform: `translateY(${d}px)` }, { transform: "translateY(0px)" }], { duration: ms, easing: EASE_OPEN })];
    });
  };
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
    /* Opening the middle topic: keep the choice first, because the sitewide pulse may already
       have taken over the click (and will open the page itself). */
    if (d === 0 && e.button === 0) { remember(); if (!hasSlides(k)) fromStrip(href); }
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (chosen) return;
    setHov(null);
    if (d !== 0) { lockHover(e); setPicked(k); spin(d); openAfter(k, d); return; }
    if (hasSlides(k)) { if (openK !== k) openAfter(k, 0); return; } // the middle frame or its pill plays the show
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) { navigate(href); return; }
    setChosen(true);
    setGoing(true);
    window.setTimeout(() => navigate(href), 950);
  };

  const onTouchStart = (e: React.TouchEvent) => { touchX.current = e.touches[0].clientX; };
  const onTouchEnd = (e: React.TouchEvent) => {
    const x0 = touchX.current;
    touchX.current = null;
    if (x0 == null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40 && openK == null) { unopen(); manual(dx < 0 ? 1 : -1); }
  };

  const active = ((i % N) + N) % N;
  /* A topic in the list turns the strip, the shortest way, until that topic is in the middle. */
  const goTo = (k: number, e?: React.MouseEvent) => {
    lockHover(e); // the page may scroll the strip under a still mouse
    const d = dist(k);
    setPicked(k);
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
      <button type="button" className={`fc-topic${k === shown ? " fc-now" : ""}`} aria-pressed={k === shown} onClick={(e) => goTo(k, e)}><span>{f.title}</span><ChevronRight size={20} aria-hidden="true" /></button>
    </li>
  );
  /* The lit frame: the one under the mouse, otherwise the middle one. */
  const litK = chosen || hov == null ? (picked ?? active) : hov;
  /* Distance of topic f from the middle, -5..5: the shortest way round (for choosing a turn). */
  const dist = (f: number) => ((((f - i + H) % N) + N) % N) - H;
  return (
    <div
      ref={root}
      className={`fc-root${going ? " fc-going" : ""}${spinMs ? " fc-spin" : ""}${soon ? " fc-soon" : ""}${openK != null ? " fs-has" : ""}`}
      style={{ "--spd": `${spinMs ?? 1000}ms` } as React.CSSProperties}
      role="region"
      aria-roledescription="carousel"
      aria-label="Topics"
      onPointerMove={onMove}
    >
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <span className="fc-box" aria-hidden="true" /><span className="fc-foot" aria-hidden="true" />
      <FilmSlides
        open={openK != null}
        slides={FILM_SLIDES[FRAMES[slideK].key] ?? []}
        title={FRAMES[slideK].title}
        href={FRAMES[slideK].href}
        img={FRAMES[slideK].img}
        srcSet={FRAMES[slideK].srcSet}
        alt={FRAMES[slideK].alt}
        focus={FRAMES[slideK].focus}
        wide={FRAMES[slideK].wide}
        onClose={shut}
        onGo={() => { remember(); fromStrip(FRAMES[slideK].href); }}
      >
      <div ref={view} className="fc-view" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <ul className="fc-track" aria-hidden="true" ref={ring}>
          {FRAMES.map((f, k) => {
            const d = dist(k);
            const on = d === 0;
            const lit = k === (spinMs != null || hov == null ? (picked ?? active) : hov);
            return (
              <li key={f.key} className={`fc-item${on ? " fc-on" : ""}${lit ? " fc-lit" : ""}${Math.abs(d) >= 3 ? " fc-far" : ""}`} style={{ transform: poseCss(d) }}>
                <span className="fc-photo">
                  <span className="fc-bent">
                  {f.img ? (
                    <img src={f.img} srcSet={f.srcSet} sizes="(max-width: 699px) 66vw, (max-width: 999px) 38vw, 360px" alt="" width={640} height={427} loading="lazy" decoding="async" style={{ objectPosition: `${f.focus[0] * 100}% ${f.focus[1] * 100}%` }} />
                  ) : (
                    <span className="fc-ph"><Home strokeWidth={1.4} /></span>
                  )}
                  </span>
                  {on ? <svg className="fc-line2" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true"><path d={BENT} fill="none" stroke="#0D3A76" strokeWidth="2.5" vectorEffect="non-scaling-stroke" /></svg> : null}
                </span>
              </li>
            );
          })}
        </ul>
        <div className="fc-hits">
          {FRAMES.map((f, k) => {
            const d = dist(k);
            const z = edges(d);
            return (
              <Link
                key={f.key}
                to={f.href}
                className="fc-hit"
                data-home-tile={f.key}
                data-no-pulse
                tabIndex={-1}
                aria-hidden="true"
                style={{ "--hl": z.l.toFixed(4), "--hw": z.w.toFixed(4), "--hu": z.up.toFixed(4), "--hh": z.h.toFixed(4), zIndex: 6 - Math.abs(d) } as React.CSSProperties}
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
        <button type="button" className="fc-arrow fc-prev" aria-label="Move the strip left" onClick={() => { unopen(); manual(1); }}><RppArrow size={26} /></button>
        <button type="button" className="fc-arrow fc-next" aria-label="Move the strip right" onClick={() => { unopen(); manual(-1); }}><RppArrow size={26} /></button>
      </div>
      <p className="sr-only" aria-live="polite">{`${FRAMES[active].title}: ${FRAMES[active].line}`}</p>
    </div>
  );
}
